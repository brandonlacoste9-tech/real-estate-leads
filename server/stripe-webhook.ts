import { Request, Response } from 'express';
import Stripe from 'stripe';
import { getDb } from './db';
import { subscriptions, users } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

/**
 * Handle Stripe webhook events
 */
export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers['stripe-signature'] as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith('evt_test_')) {
    console.log('[Webhook] Test event detected, returning verification response');
    return res.json({ verified: true });
  }

  const db = await getDb();
  if (!db) {
    console.error('Database not available');
    return res.status(500).json({ error: 'Database not available' });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session, db);
        break;

      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription, db);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription, db);
        break;

      case 'invoice.paid':
        await handleInvoicePaid(event.data.object as Stripe.Invoice, db);
        break;

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice, db);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Error handling webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Handle checkout.session.completed event
 */
async function handleCheckoutSessionCompleted(
  session: Stripe.Checkout.Session,
  db: any
) {
  console.log('[Webhook] Checkout session completed:', session.id);

  const userId = parseInt(session.client_reference_id || '0');
  const tier = session.metadata?.tier || 'basic';
  const stripeCustomerId = session.customer as string;
  const stripeSubscriptionId = session.subscription as string;

  if (!userId) {
    console.error('No user ID in session metadata');
    return;
  }

  try {
    // Check if subscription already exists
    const existing = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    if (existing && existing.length > 0) {
      // Update existing subscription
      await db
        .update(subscriptions)
        .set({
          tier: tier as any,
          status: 'active',
          stripeCustomerId,
          stripeSubscriptionId,
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.userId, userId));
    } else {
      // Create new subscription
      await db.insert(subscriptions).values({
        userId,
        tier: tier as any,
        status: 'active',
        stripeCustomerId,
        stripeSubscriptionId,
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      });
    }

    console.log(`[Webhook] Subscription created/updated for user ${userId}`);
  } catch (error) {
    console.error('Error handling checkout session:', error);
    throw error;
  }
}

/**
 * Handle customer.subscription.updated event
 */
async function handleSubscriptionUpdated(
  subscription: Stripe.Subscription,
  db: any
) {
  console.log('[Webhook] Subscription updated:', subscription.id);

  try {
    const sub = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.stripeSubscriptionId, subscription.id))
      .limit(1);

    if (sub && sub.length > 0) {
      const currentSub = sub[0];

      // Update subscription status
      const periodStart = (subscription as any).current_period_start || (subscription as any).currentPeriodStart;
      const periodEnd = (subscription as any).current_period_end || (subscription as any).currentPeriodEnd;

      await db
        .update(subscriptions)
        .set({
          status: subscription.status as any,
          currentPeriodStart: periodStart ? new Date(periodStart * 1000) : new Date(),
          currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.id, currentSub.id));

      console.log(`[Webhook] Subscription ${subscription.id} updated to status: ${subscription.status}`);
    }
  } catch (error) {
    console.error('Error handling subscription update:', error);
    throw error;
  }
}

/**
 * Handle customer.subscription.deleted event
 */
async function handleSubscriptionDeleted(
  subscription: Stripe.Subscription,
  db: any
) {
  console.log('[Webhook] Subscription deleted:', subscription.id);

  try {
    const sub = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.stripeSubscriptionId, subscription.id))
      .limit(1);

    if (sub && sub.length > 0) {
      const currentSub = sub[0];

      // Update subscription status
      await db
        .update(subscriptions)
        .set({
          status: 'canceled',
          canceledAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.id, currentSub.id));

      console.log(`[Webhook] Subscription ${subscription.id} marked as canceled`);
    }
  } catch (error) {
    console.error('Error handling subscription deletion:', error);
    throw error;
  }
}

/**
 * Handle invoice.paid event
 */
async function handleInvoicePaid(invoice: Stripe.Invoice, db: any) {
  console.log('[Webhook] Invoice paid:', invoice.id);
  // Could implement additional logic here (e.g., send receipt email)
  // This event confirms payment was successful
}

/**
 * Handle invoice.payment_failed event
 */
async function handleInvoicePaymentFailed(invoice: Stripe.Invoice, db: any) {
  console.log('[Webhook] Invoice payment failed:', invoice.id);
  // Could implement additional logic here (e.g., send payment failure email)
}
