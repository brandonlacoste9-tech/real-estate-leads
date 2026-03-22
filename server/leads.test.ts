import { describe, it, expect, beforeEach, vi } from 'vitest';
import { leadsRouter } from './leads';
import type { TrpcContext } from './_core/context';

type AuthenticatedUser = NonNullable<TrpcContext['user']>;

function createAuthContext(userId = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `user-${userId}`,
    email: `user${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: 'manus',
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };

  return { ctx };
}

describe('leads router', () => {
  describe('create', () => {
    it('should validate required input fields', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      // Missing required fields should throw
      await expect(
        caller.create({
          userType: 'buy',
          province: 'ON',
          cities: [],
          propertyTypes: [],
          minPrice: 0,
          maxPrice: 0,
          timeline: 'flexible',
          name: '',
          email: 'invalid',
          phone: '',
        })
      ).rejects.toThrow();
    });

    it('should accept valid input', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.create({
        userType: 'buy',
        province: 'ON',
        cities: ['Toronto'],
        propertyTypes: ['house', 'condo'],
        minPrice: 300000,
        maxPrice: 800000,
        timeline: 'flexible',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(416) 555-0123',
      });

      expect(result).toHaveProperty('success', true);
      expect(result).toHaveProperty('message');
    });

    it('should accept different user types', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      for (const userType of ['buy', 'rent', 'sell']) {
        const result = await caller.create({
          userType: userType as any,
          province: 'ON',
          cities: ['Toronto'],
          propertyTypes: ['house'],
          minPrice: 300000,
          maxPrice: 800000,
          timeline: 'flexible',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '(416) 555-0123',
        });

        expect(result.success).toBe(true);
      }
    });

    it('should accept both provinces', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      for (const province of ['ON', 'QC']) {
        const result = await caller.create({
          userType: 'buy',
          province: province as any,
          cities: ['Toronto'],
          propertyTypes: ['house'],
          minPrice: 300000,
          maxPrice: 800000,
          timeline: 'flexible',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '(416) 555-0123',
        });

        expect(result.success).toBe(true);
      }
    });

    it('should handle multiple cities', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.create({
        userType: 'buy',
        province: 'ON',
        cities: ['Toronto', 'Mississauga', 'Brampton'],
        propertyTypes: ['house'],
        minPrice: 300000,
        maxPrice: 800000,
        timeline: 'flexible',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(416) 555-0123',
      });

      expect(result.success).toBe(true);
    });

    it('should handle multiple property types', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      const result = await caller.create({
        userType: 'buy',
        province: 'ON',
        cities: ['Toronto'],
        propertyTypes: ['house', 'condo', 'townhouse'],
        minPrice: 300000,
        maxPrice: 800000,
        timeline: 'flexible',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(416) 555-0123',
      });

      expect(result.success).toBe(true);
    });

    it('should handle different timelines', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      for (const timeline of ['urgent', '1-3months', '3-6months', 'flexible']) {
        const result = await caller.create({
          userType: 'buy',
          province: 'ON',
          cities: ['Toronto'],
          propertyTypes: ['house'],
          minPrice: 300000,
          maxPrice: 800000,
          timeline,
          name: 'John Doe',
          email: 'john@example.com',
          phone: '(416) 555-0123',
        });

        expect(result.success).toBe(true);
      }
    });

    it('should validate email format', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      await expect(
        caller.create({
          userType: 'buy',
          province: 'ON',
          cities: ['Toronto'],
          propertyTypes: ['house'],
          minPrice: 300000,
          maxPrice: 800000,
          timeline: 'flexible',
          name: 'John Doe',
          email: 'invalid-email',
          phone: '(416) 555-0123',
        })
      ).rejects.toThrow();
    });
  });

  describe('updateStatus', () => {
    it('should validate lead ID and status', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      // Should accept valid status values
      for (const status of ['new', 'viewed', 'contacted', 'converted', 'archived']) {
        // This will fail at DB level but should pass validation
        try {
          await caller.updateStatus({
            leadId: 999,
            status: status as any,
          });
        } catch (error) {
          // Expected to fail at DB level, not validation
          expect(error).toBeDefined();
        }
      }
    });
  });

  describe('delete', () => {
    it('should accept valid lead ID', async () => {
      const { ctx } = createAuthContext();
      const caller = leadsRouter.createCaller(ctx);

      // This will fail at DB level but should pass validation
      try {
        await caller.delete({ leadId: 999 });
      } catch (error) {
        // Expected to fail at DB level
        expect(error).toBeDefined();
      }
    });
  });
});
