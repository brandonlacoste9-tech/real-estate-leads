import { z } from 'zod';
import { protectedProcedure, router } from './_core/trpc';
import { getDb } from './db';
import { subscriptions } from '../drizzle/schema';
import { eq } from 'drizzle-orm';
import Stripe from 'stripe';
import { STRIPE_PRODUCTS, getProductByTier, SubscriptionTier } from './stripe-products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

export const subscriptionsRouter = router({
  /**
   * Create a Stripe checkout session for subscription
   */
  createCheckoutSession: protectedProcedure
    .input(
      z.object({
        tier: z.enum(['basic', 'pro', 'enterprise']),
        currency: z.enum(['usd', 'cad']).default('usd'),
        origin: z.string().url(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        const product = getProductByTier(input.tier as SubscriptionTier);

        // Get price in cents
        const priceInCents =
          input.currency === 'cad' ? product.priceCAD : product.priceUSD;

        if (priceInCents === 0) {
          throw new Error('Enterprise tier requires custom pricing');
        }

        // Create checkout session
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [
            {
              price_data: {
                currency: input.currency,
                product_data: {
                  name: `${product.name} Plan - RealtyLeads`,
                  description: product.description,
                },
                unit_amount: priceInCents,
                recurring: {
                  interval: 'month',
                  interval_count: 1,
                },
              },
              quantity: 1,
            },
          ],
          mode: 'subscription',
          customer_email: ctx.user.email || undefined,
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: ctx.user.id.toString(),
            customer_email: ctx.user.email || '',
            customer_name: ctx.user.name || '',
            tier: input.tier,
          },
          success_url: `${input.origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${input.origin}/pricing`,
          allow_promotion_codes: true,
        });

        return {
          success: true,
          sessionId: session.id,
          url: session.url,
        };
      } catch (error) {
        console.error('Error creating checkout session:', error);
        throw new Error('Failed to create checkout session');
      }
    }),

  /**
   * Get current subscription
   */
  getCurrent: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    try {
      const sub = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, ctx.user.id))
        .limit(1);

      if (!sub || sub.length === 0) {
        return null;
      }

      const subscription = sub[0];

      // Fetch from Stripe to get current status
      if (subscription.stripeSubscriptionId) {
        try {
          const stripeSubscription = await stripe.subscriptions.retrieve(
            subscription.stripeSubscriptionId
          );

          return {
            id: subscription.id,
            userId: subscription.userId,
            tier: subscription.tier,
            status: stripeSubscription.status,
            currentPeriodStart: subscription.currentPeriodStart,
            currentPeriodEnd: subscription.currentPeriodEnd,
            canceledAt: subscription.canceledAt,
            createdAt: subscription.createdAt,
            updatedAt: subscription.updatedAt,
          };
        } catch (error) {
          console.error('Error fetching Stripe subscription:', error);
          return {
            id: subscription.id,
            userId: subscription.userId,
            tier: subscription.tier,
            status: subscription.status,
            currentPeriodStart: subscription.currentPeriodStart,
            currentPeriodEnd: subscription.currentPeriodEnd,
            canceledAt: subscription.canceledAt,
            createdAt: subscription.createdAt,
            updatedAt: subscription.updatedAt,
          };
        }
      }

      return {
        id: subscription.id,
        userId: subscription.userId,
        tier: subscription.tier,
        status: subscription.status,
        currentPeriodStart: subscription.currentPeriodStart,
        currentPeriodEnd: subscription.currentPeriodEnd,
        canceledAt: subscription.canceledAt,
        createdAt: subscription.createdAt,
        updatedAt: subscription.updatedAt,
      };
    } catch (error) {
      console.error('Error getting subscription:', error);
      throw new Error('Failed to get subscription');
    }
  }),

  /**
   * Cancel subscription
   */
  cancel: protectedProcedure.mutation(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    try {
      const sub = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, ctx.user.id))
        .limit(1);

      if (!sub || sub.length === 0) {
        throw new Error('No subscription found');
      }

      const subscription = sub[0];

      if (subscription.stripeSubscriptionId) {
        await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);
      }

      // Update local record
      await db
        .update(subscriptions)
        .set({
          status: 'canceled',
          canceledAt: new Date(),
        })
        .where(eq(subscriptions.id, subscription.id));

      return { success: true };
    } catch (error) {
      console.error('Error canceling subscription:', error);
      throw new Error('Failed to cancel subscription');
    }
  }),

  /**
   * Update subscription tier
   */
  upgrade: protectedProcedure
    .input(z.object({ newTier: z.enum(['basic', 'pro', 'enterprise']) }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        const sub = await db
          .select()
          .from(subscriptions)
          .where(eq(subscriptions.userId, ctx.user.id))
          .limit(1);

        if (!sub || sub.length === 0) {
          throw new Error('No subscription found');
        }

        const subscription = sub[0];

        if (subscription.stripeSubscriptionId) {
          // Get the new price from Stripe
          const product = getProductByTier(input.newTier as SubscriptionTier);
          const priceInCents = product.priceUSD; // Default to USD

          // For now, we'll just update the tier in the database
          // Actual Stripe subscription update would require more complex logic
          // with price creation and item updates
        }

        // Update local record
        await db
          .update(subscriptions)
          .set({ tier: input.newTier as any })
          .where(eq(subscriptions.id, subscription.id));

        return { success: true };
      } catch (error) {
        console.error('Error upgrading subscription:', error);
        throw new Error('Failed to upgrade subscription');
      }
    }),
});
