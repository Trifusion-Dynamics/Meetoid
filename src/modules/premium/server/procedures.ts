import { eq, count } from "drizzle-orm";

import { db } from "@/db";
import { polarClient } from "@/lib/polar";
import { agents, meetings } from "@/db/schema";
import {
  createTRPCRouter,
  protectedProcedure,
} from "@/trpc/init";

export const premiumRouter = createTRPCRouter({
  getCurrentSubscription: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.auth.user.isPremium) {
      return {
        name: "Pro",
        description: "Local Premium Simulation",
        isArchived: false,
        id: "mock-pro-plan",
      } as any;
    }

    if (!process.env.POLAR_ACCESS_TOKEN) {
      return null;
    }

    try {
      const customer = await polarClient.customers.getStateExternal({
        externalId: ctx.auth.user.id,
      });

      const subscription = customer.activeSubscriptions[0];

      if (!subscription) {
        return null;
      }

      const product = await polarClient.products.get({
        id: subscription.productId,
      });

      return product;
    } catch (error) {
      console.error("Error fetching subscription:", error);
      return null;
    }
  }),
  getProducts: protectedProcedure.query(async () => {
    if (!process.env.POLAR_ACCESS_TOKEN) {
      return [];
    }

    try {
      const products = await polarClient.products.list({
        isArchived: false,
        isRecurring: true,
        sorting: ["price_amount"],
      });

      return products.result.items;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  }),
  getFreeUsage: protectedProcedure.query(async ({ ctx }) => {
    let isPremium = ctx.auth.user.isPremium;

    if (!isPremium && process.env.POLAR_ACCESS_TOKEN) {
      try {
        const customer = await polarClient.customers.getStateExternal({
          externalId: ctx.auth.user.id,
        });
        const subscription = customer.activeSubscriptions[0];
        if (subscription) {
          isPremium = true;
        }
      } catch (error) {
        console.error("Error fetching free usage state:", error);
      }
    }

    if (isPremium) {
      return null;
    }

    const [userMeetings] = await db
      .select({
        count: count(meetings.id),
      })
      .from(meetings)
      .where(eq(meetings.userId, ctx.auth.user.id));

    const [userAgents] = await db
      .select({
        count: count(agents.id),
      })
      .from(agents)
      .where(eq(agents.userId, ctx.auth.user.id));

    return {
      meetingCount: userMeetings.count,
      agentCount: userAgents.count,
    };
  })
});