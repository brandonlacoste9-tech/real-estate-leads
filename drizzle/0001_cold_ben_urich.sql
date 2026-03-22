CREATE TABLE `enrichmentData` (
	`id` int AUTO_INCREMENT NOT NULL,
	`propertyId` int NOT NULL,
	`assessedValue` int,
	`propertyTax` int,
	`taxYear` int,
	`priceHistory` text,
	`comparablesSold` text,
	`comparablesActive` text,
	`neighborhoodScore` int,
	`schoolRating` varchar(10),
	`crimeRate` varchar(10),
	`populationDensity` int,
	`medianIncome` int,
	`averageDaysOnMarket` int,
	`enrichedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enrichmentData_id` PRIMARY KEY(`id`),
	CONSTRAINT `enrichmentData_propertyId_unique` UNIQUE(`propertyId`)
);
--> statement-breakpoint
CREATE TABLE `leadHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int NOT NULL,
	`userId` int NOT NULL,
	`action` enum('created','viewed','contacted','converted','archived','note_added') NOT NULL,
	`details` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `leadHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`propertyId` int NOT NULL,
	`searchCriteriaId` int,
	`status` enum('new','viewed','contacted','converted','archived') DEFAULT 'new',
	`matchScore` int,
	`notes` text,
	`contactedAt` timestamp,
	`convertedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('new_lead','subscription_expiring','weekly_digest','lead_converted') NOT NULL,
	`channel` enum('email','in_app') NOT NULL,
	`status` enum('pending','sent','failed') DEFAULT 'pending',
	`sentAt` timestamp,
	`failureReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `properties` (
	`id` int AUTO_INCREMENT NOT NULL,
	`mlsNumber` varchar(50) NOT NULL,
	`source` enum('realtor_ca','centris_ca','brokerage_website') NOT NULL,
	`address` varchar(500) NOT NULL,
	`city` varchar(100) NOT NULL,
	`province` enum('ON','QC') NOT NULL,
	`postalCode` varchar(10),
	`latitude` varchar(20),
	`longitude` varchar(20),
	`propertyType` enum('house','condo','townhouse','multi_unit','commercial') NOT NULL,
	`bedrooms` int,
	`bathrooms` varchar(10),
	`sqft` int,
	`lotSize` int,
	`yearBuilt` int,
	`price` int,
	`pricePerSqft` varchar(20),
	`daysOnMarket` int,
	`description` text,
	`photoUrl` varchar(500),
	`agentName` varchar(255),
	`agentPhone` varchar(20),
	`agentEmail` varchar(255),
	`brokerageName` varchar(255),
	`brokeragePhone` varchar(20),
	`listingUrl` varchar(500),
	`scrapedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `properties_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `searchCriteria` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`province` enum('ON','QC') NOT NULL,
	`cities` text,
	`propertyTypes` text,
	`minPrice` int,
	`maxPrice` int,
	`minBedrooms` int,
	`maxBedrooms` int,
	`minBathrooms` varchar(10),
	`maxBathrooms` varchar(10),
	`minSqft` int,
	`maxSqft` int,
	`timeline` enum('urgent','1-3months','3-6months','flexible') DEFAULT 'flexible',
	`notifyByEmail` boolean DEFAULT true,
	`notifyByApp` boolean DEFAULT true,
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `searchCriteria_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`tier` enum('basic','pro','enterprise') DEFAULT 'basic',
	`status` enum('active','canceled','expired','past_due') DEFAULT 'active',
	`stripeCustomerId` varchar(255),
	`stripeSubscriptionId` varchar(255),
	`currentPeriodStart` timestamp,
	`currentPeriodEnd` timestamp,
	`canceledAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscriptions_id` PRIMARY KEY(`id`),
	CONSTRAINT `subscriptions_stripeCustomerId_unique` UNIQUE(`stripeCustomerId`),
	CONSTRAINT `subscriptions_stripeSubscriptionId_unique` UNIQUE(`stripeSubscriptionId`)
);
