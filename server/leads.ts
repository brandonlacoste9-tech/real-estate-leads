import { z } from 'zod';
import { protectedProcedure, router } from './_core/trpc';
import { getDb } from './db';
import { leads, properties, searchCriteria } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

export const leadsRouter = router({
  create: protectedProcedure
    .input(
      z.object({
        userType: z.enum(['buy', 'rent', 'sell']),
        province: z.enum(['ON', 'QC']),
        cities: z.array(z.string()),
        propertyTypes: z.array(z.string()),
        minPrice: z.number(),
        maxPrice: z.number(),
        timeline: z.string(),
        name: z.string(),
        email: z.string().email(),
        phone: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        // Create search criteria
        await db.insert(searchCriteria).values({
          userId: ctx.user.id,
          name: `${input.userType} - ${input.cities.join(', ')}`,
          province: input.province,
          cities: JSON.stringify(input.cities),
          propertyTypes: JSON.stringify(input.propertyTypes),
          minPrice: input.minPrice,
          maxPrice: input.maxPrice,
          timeline: input.timeline as any,
          notifyByEmail: true,
          notifyByApp: true,
          isActive: true,
        });

        return {
          success: true,
          message: 'Lead criteria saved successfully',
        };
      } catch (error) {
        console.error('Error creating lead:', error);
        throw new Error('Failed to create lead');
      }
    }),

  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(['new', 'viewed', 'contacted', 'converted', 'archived']).optional(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      })
    )
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        const result = await db
          .select({
            id: leads.id,
            status: leads.status,
            matchScore: leads.matchScore,
            createdAt: leads.createdAt,
            property: {
              address: properties.address,
              city: properties.city,
              province: properties.province,
              price: properties.price,
              bedrooms: properties.bedrooms,
              bathrooms: properties.bathrooms,
              propertyType: properties.propertyType,
              photoUrl: properties.photoUrl,
            },
          })
          .from(leads)
          .innerJoin(properties, eq(leads.propertyId, properties.id))
          .limit(input.limit)
          .offset(input.offset);

        return result;
      } catch (error) {
        console.error('Error listing leads:', error);
        throw new Error('Failed to list leads');
      }
    }),

  updateStatus: protectedProcedure
    .input(
      z.object({
        leadId: z.number(),
        status: z.enum(['new', 'viewed', 'contacted', 'converted', 'archived']),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        await db
          .update(leads)
          .set({ status: input.status })
          .where(eq(leads.id, input.leadId));

        return { success: true };
      } catch (error) {
        console.error('Error updating lead status:', error);
        throw new Error('Failed to update lead');
      }
    }),

  delete: protectedProcedure
    .input(z.object({ leadId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      try {
        await db.delete(leads).where(eq(leads.id, input.leadId));
        return { success: true };
      } catch (error) {
        console.error('Error deleting lead:', error);
        throw new Error('Failed to delete lead');
      }
    }),
});
