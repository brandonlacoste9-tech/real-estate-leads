import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const subscriptions = mysqlTable("subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tier: mysqlEnum("tier", ["basic", "pro", "enterprise"]).default("basic"),
  status: mysqlEnum("status", ["active", "canceled", "expired", "past_due"]).default("active"),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }).unique(),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 255 }).unique(),
  currentPeriodStart: timestamp("currentPeriodStart"),
  currentPeriodEnd: timestamp("currentPeriodEnd"),
  canceledAt: timestamp("canceledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const searchCriteria = mysqlTable("searchCriteria", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  province: mysqlEnum("province", ["ON", "QC"]).notNull(),
  cities: text("cities"), // JSON stringified array
  propertyTypes: text("propertyTypes"), // JSON stringified array
  minPrice: int("minPrice"),
  maxPrice: int("maxPrice"),
  minBedrooms: int("minBedrooms"),
  maxBedrooms: int("maxBedrooms"),
  minBathrooms: varchar("minBathrooms", { length: 10 }),
  maxBathrooms: varchar("maxBathrooms", { length: 10 }),
  minSqft: int("minSqft"),
  maxSqft: int("maxSqft"),
  timeline: mysqlEnum("timeline", ["urgent", "1-3months", "3-6months", "flexible"]).default("flexible"),
  notifyByEmail: boolean("notifyByEmail").default(true),
  notifyByApp: boolean("notifyByApp").default(true),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const properties = mysqlTable("properties", {
  id: int("id").autoincrement().primaryKey(),
  mlsNumber: varchar("mlsNumber", { length: 50 }).notNull(),
  source: mysqlEnum("source", ["realtor_ca", "centris_ca", "brokerage_website"]).notNull(),
  address: varchar("address", { length: 500 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  province: mysqlEnum("province", ["ON", "QC"]).notNull(),
  postalCode: varchar("postalCode", { length: 10 }),
  latitude: varchar("latitude", { length: 20 }),
  longitude: varchar("longitude", { length: 20 }),
  propertyType: mysqlEnum("propertyType", ["house", "condo", "townhouse", "multi_unit", "commercial"]).notNull(),
  bedrooms: int("bedrooms"),
  bathrooms: varchar("bathrooms", { length: 10 }),
  sqft: int("sqft"),
  lotSize: int("lotSize"),
  yearBuilt: int("yearBuilt"),
  price: int("price"),
  pricePerSqft: varchar("pricePerSqft", { length: 20 }),
  daysOnMarket: int("daysOnMarket"),
  description: text("description"),
  photoUrl: varchar("photoUrl", { length: 500 }),
  agentName: varchar("agentName", { length: 255 }),
  agentPhone: varchar("agentPhone", { length: 20 }),
  agentEmail: varchar("agentEmail", { length: 255 }),
  brokerageName: varchar("brokerageName", { length: 255 }),
  brokeragePhone: varchar("brokeragePhone", { length: 20 }),
  listingUrl: varchar("listingUrl", { length: 500 }),
  scrapedAt: timestamp("scrapedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  propertyId: int("propertyId").notNull(),
  searchCriteriaId: int("searchCriteriaId"),
  status: mysqlEnum("status", ["new", "viewed", "contacted", "converted", "archived"]).default("new"),
  matchScore: int("matchScore"),
  notes: text("notes"),
  contactedAt: timestamp("contactedAt"),
  convertedAt: timestamp("convertedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const enrichmentData = mysqlTable("enrichmentData", {
  id: int("id").autoincrement().primaryKey(),
  propertyId: int("propertyId").notNull().unique(),
  assessedValue: int("assessedValue"),
  propertyTax: int("propertyTax"),
  taxYear: int("taxYear"),
  priceHistory: text("priceHistory"), // JSON stringified
  comparablesSold: text("comparablesSold"), // JSON stringified
  comparablesActive: text("comparablesActive"), // JSON stringified
  neighborhoodScore: int("neighborhoodScore"),
  schoolRating: varchar("schoolRating", { length: 10 }),
  crimeRate: varchar("crimeRate", { length: 10 }),
  populationDensity: int("populationDensity"),
  medianIncome: int("medianIncome"),
  averageDaysOnMarket: int("averageDaysOnMarket"),
  enrichedAt: timestamp("enrichedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const leadHistory = mysqlTable("leadHistory", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").notNull(),
  userId: int("userId").notNull(),
  action: mysqlEnum("action", ["created", "viewed", "contacted", "converted", "archived", "note_added"]).notNull(),
  details: text("details"), // JSON stringified
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["new_lead", "subscription_expiring", "weekly_digest", "lead_converted"]).notNull(),
  channel: mysqlEnum("channel", ["email", "in_app"]).notNull(),
  status: mysqlEnum("status", ["pending", "sent", "failed"]).default("pending"),
  sentAt: timestamp("sentAt"),
  failureReason: text("failureReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;
export type SearchCriteria = typeof searchCriteria.$inferSelect;
export type InsertSearchCriteria = typeof searchCriteria.$inferInsert;
export type Property = typeof properties.$inferSelect;
export type InsertProperty = typeof properties.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;
export type EnrichmentData = typeof enrichmentData.$inferSelect;
export type InsertEnrichmentData = typeof enrichmentData.$inferInsert;
export type LeadHistory = typeof leadHistory.$inferSelect;
export type InsertLeadHistory = typeof leadHistory.$inferInsert;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;