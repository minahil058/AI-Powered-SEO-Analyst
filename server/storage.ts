import {
  users,
  type User,
  type UpsertUser,
  seoAudits,
  type SeoAudit,
  type InsertSeoAudit,
  auditPages,
  type AuditPage,
  type InsertAuditPage,
  creditTransactions,
  type CreditTransaction,
  type InsertCreditTransaction,
  userProfiles,
  type UserProfile,
  type InsertUserProfile,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getProfile(userId: string): Promise<UserProfile | undefined>;
  ensureProfile(userId: string): Promise<UserProfile>;
  updateProfileCredits(userId: string, credits: number): Promise<void>;
  updateProfileRole(userId: string, role: string): Promise<void>;
  updateProfileStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void>;
  updateProfileSubscription(userId: string, plan: string, subscriptionPlan: string): Promise<void>;
  incrementTotalAudits(userId: string): Promise<void>;
  createAudit(audit: InsertSeoAudit): Promise<SeoAudit>;
  getAudit(id: number): Promise<SeoAudit | undefined>;
  getAuditsByUser(userId: string): Promise<SeoAudit[]>;
  updateAudit(id: number, data: Partial<SeoAudit>): Promise<SeoAudit | undefined>;
  createAuditPage(page: InsertAuditPage): Promise<AuditPage>;
  createAuditPages(pages: InsertAuditPage[]): Promise<AuditPage[]>;
  getAuditPages(auditId: number): Promise<AuditPage[]>;
  createCreditTransaction(tx: InsertCreditTransaction): Promise<CreditTransaction>;
  getCreditHistory(userId: string): Promise<CreditTransaction[]>;
  getAllUsers(): Promise<User[]>;
  getAllProfiles(): Promise<UserProfile[]>;
  getAllAudits(): Promise<SeoAudit[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    if (!db) throw new Error("Database not initialized");
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    if (!db) throw new Error("Database not initialized");
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: { ...userData, updatedAt: new Date() },
      })
      .returning();
    return user;
  }

  async getProfile(userId: string): Promise<UserProfile | undefined> {
    if (!db) throw new Error("Database not initialized");
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile;
  }

  async ensureProfile(userId: string): Promise<UserProfile> {
    if (!db) throw new Error("Database not initialized");
    const existing = await this.getProfile(userId);
    if (existing) return existing;
    const [profile] = await db
      .insert(userProfiles)
      .values({ userId, credits: 10, role: "user", plan: "free", subscriptionPlan: "free", totalAudits: 0 })
      .onConflictDoUpdate({
        target: userProfiles.userId,
        set: { userId },
      })
      .returning();
    return profile;
  }

  async updateProfileCredits(userId: string, credits: number): Promise<void> {
    if (!db) throw new Error("Database not initialized");
    await db.update(userProfiles).set({ credits }).where(eq(userProfiles.userId, userId));
  }

  async updateProfileRole(userId: string, role: string): Promise<void> {
    if (!db) throw new Error("Database not initialized");
    await db.update(userProfiles).set({ role }).where(eq(userProfiles.userId, userId));
  }

  async updateProfileStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void> {
    if (!db) throw new Error("Database not initialized");
    await db.update(userProfiles).set({ stripeCustomerId }).where(eq(userProfiles.userId, userId));
  }

  async updateProfileSubscription(userId: string, plan: string, subscriptionPlan: string): Promise<void> {
    if (!db) throw new Error("Database not initialized");
    await db.update(userProfiles).set({ plan, subscriptionPlan }).where(eq(userProfiles.userId, userId));
  }

  async incrementTotalAudits(userId: string): Promise<void> {
    if (!db) throw new Error("Database not initialized");
    const profile = await this.getProfile(userId);
    if (profile) {
      await db
        .update(userProfiles)
        .set({ totalAudits: profile.totalAudits + 1 })
        .where(eq(userProfiles.userId, userId));
    }
  }

  async createAudit(audit: InsertSeoAudit): Promise<SeoAudit> {
    if (!db) throw new Error("Database not initialized");
    const [created] = await db.insert(seoAudits).values(audit).returning();
    return created;
  }

  async getAudit(id: number): Promise<SeoAudit | undefined> {
    if (!db) throw new Error("Database not initialized");
    const [audit] = await db.select().from(seoAudits).where(eq(seoAudits.id, id));
    return audit;
  }

  async getAuditsByUser(userId: string): Promise<SeoAudit[]> {
    if (!db) throw new Error("Database not initialized");
    return db.select().from(seoAudits).where(eq(seoAudits.userId, userId)).orderBy(desc(seoAudits.createdAt));
  }

  async updateAudit(id: number, data: Partial<SeoAudit>): Promise<SeoAudit | undefined> {
    if (!db) throw new Error("Database not initialized");
    const [updated] = await db.update(seoAudits).set(data).where(eq(seoAudits.id, id)).returning();
    return updated;
  }

  async createAuditPage(page: InsertAuditPage): Promise<AuditPage> {
    if (!db) throw new Error("Database not initialized");
    const [created] = await db.insert(auditPages).values(page).returning();
    return created;
  }

  async createAuditPages(pages: InsertAuditPage[]): Promise<AuditPage[]> {
    if (!db) throw new Error("Database not initialized");
    if (pages.length === 0) return [];
    const created = await db.insert(auditPages).values(pages).returning();
    return created;
  }

  async getAuditPages(auditId: number): Promise<AuditPage[]> {
    if (!db) throw new Error("Database not initialized");
    return db.select().from(auditPages).where(eq(auditPages.auditId, auditId));
  }

  async createCreditTransaction(tx: InsertCreditTransaction): Promise<CreditTransaction> {
    if (!db) throw new Error("Database not initialized");
    const [created] = await db.insert(creditTransactions).values(tx).returning();
    return created;
  }

  async getCreditHistory(userId: string): Promise<CreditTransaction[]> {
    if (!db) throw new Error("Database not initialized");
    return db
      .select()
      .from(creditTransactions)
      .where(eq(creditTransactions.userId, userId))
      .orderBy(desc(creditTransactions.createdAt));
  }

  async getAllUsers(): Promise<User[]> {
    if (!db) throw new Error("Database not initialized");
    return db.select().from(users).orderBy(desc(users.createdAt));
  }

  async getAllProfiles(): Promise<UserProfile[]> {
    if (!db) throw new Error("Database not initialized");
    return db.select().from(userProfiles);
  }

  async getAllAudits(): Promise<SeoAudit[]> {
    if (!db) throw new Error("Database not initialized");
    return db.select().from(seoAudits).orderBy(desc(seoAudits.createdAt));
  }
}

export class MemStorage implements IStorage {
  private users = new Map<string, User>();
  private profiles = new Map<string, UserProfile>();
  private audits = new Map<number, SeoAudit>();
  private auditPages = new Map<number, AuditPage[]>();
  private creditTransactions = new Map<number, CreditTransaction>();
  private auditIdCounter = 1;
  private pageIdCounter = 1;
  private creditTxIdCounter = 1;

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existing = this.users.get(userData.id);
    const user: User = {
      ...userData,
      profileImageUrl: userData.profileImageUrl || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      createdAt: existing?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getProfile(userId: string): Promise<UserProfile | undefined> {
    return this.profiles.get(userId);
  }

  async ensureProfile(userId: string): Promise<UserProfile> {
    const existing = await this.getProfile(userId);
    if (existing) return existing;
    const profile: UserProfile = {
      id: Math.floor(Math.random() * 1000000),
      userId,
      credits: 10,
      role: "user",
      plan: "free",
      subscriptionPlan: "free",
      stripeCustomerId: null,
      totalAudits: 0,
      createdAt: new Date(),
    };
    this.profiles.set(userId, profile);
    return profile;
  }

  async updateProfileCredits(userId: string, credits: number): Promise<void> {
    const profile = await this.getProfile(userId);
    if (profile) {
      this.profiles.set(userId, { ...profile, credits });
    }
  }

  async updateProfileRole(userId: string, role: string): Promise<void> {
    const profile = await this.getProfile(userId);
    if (profile) {
      this.profiles.set(userId, { ...profile, role });
    }
  }

  async updateProfileStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void> {
    const profile = await this.getProfile(userId);
    if (profile) {
      this.profiles.set(userId, { ...profile, stripeCustomerId });
    }
  }

  async updateProfileSubscription(userId: string, plan: string, subscriptionPlan: string): Promise<void> {
    const profile = await this.getProfile(userId);
    if (profile) {
      this.profiles.set(userId, { ...profile, plan, subscriptionPlan });
    }
  }

  async incrementTotalAudits(userId: string): Promise<void> {
    const profile = await this.getProfile(userId);
    if (profile) {
      this.profiles.set(userId, { ...profile, totalAudits: (profile.totalAudits || 0) + 1 });
    }
  }

  async createAudit(audit: InsertSeoAudit): Promise<SeoAudit> {
    const id = this.auditIdCounter++;
    const newAudit: SeoAudit = {
      ...audit,
      id,
      domain: audit.domain || null,
      status: "pending",
      overallScore: null,
      metaScore: null,
      contentScore: null,
      performanceScore: null,
      technicalScore: null,
      pagesCrawled: 0,
      issuesFound: 0,
      fixesGenerated: 0,
      results: null,
      summary: null,
      createdAt: new Date(),
      completedAt: null,
    };
    this.audits.set(id, newAudit);
    return newAudit;
  }

  async getAudit(id: number): Promise<SeoAudit | undefined> {
    return this.audits.get(id);
  }

  async getAuditsByUser(userId: string): Promise<SeoAudit[]> {
    return Array.from(this.audits.values())
      .filter((a) => a.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateAudit(id: number, data: Partial<SeoAudit>): Promise<SeoAudit | undefined> {
    const audit = this.audits.get(id);
    if (!audit) return undefined;
    const updated = { ...audit, ...data };
    this.audits.set(id, updated);
    return updated;
  }

  async createAuditPage(page: InsertAuditPage): Promise<AuditPage> {
    const id = this.pageIdCounter++;
    const newPage: AuditPage = {
      ...page,
      id,
      title: page.title || null,
      metaDescription: page.metaDescription || null,
      headings: page.headings || null,
      wordCount: page.wordCount || 0,
      internalLinks: page.internalLinks || 0,
      externalLinks: page.externalLinks || 0,
      images: page.images || 0,
      schemaDetected: page.schemaDetected || null,
      issues: page.issues || null,
      createdAt: new Date(),
    };
    const pages = this.auditPages.get(page.auditId) || [];
    pages.push(newPage);
    this.auditPages.set(page.auditId, pages);
    return newPage;
  }

  async createAuditPages(pages: InsertAuditPage[]): Promise<AuditPage[]> {
    return Promise.all(pages.map(p => this.createAuditPage(p)));
  }

  async getAuditPages(auditId: number): Promise<AuditPage[]> {
    return this.auditPages.get(auditId) || [];
  }

  async createCreditTransaction(tx: InsertCreditTransaction): Promise<CreditTransaction> {
    const id = this.creditTxIdCounter++;
    const newTx: CreditTransaction = {
      ...tx,
      id,
      description: tx.description || null,
      auditId: tx.auditId || null,
      createdAt: new Date(),
    };
    this.creditTransactions.set(id, newTx);
    return newTx;
  }

  async getCreditHistory(userId: string): Promise<CreditTransaction[]> {
    return Array.from(this.creditTransactions.values())
      .filter((t) => t.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllProfiles(): Promise<UserProfile[]> {
    return Array.from(this.profiles.values());
  }

  async getAllAudits(): Promise<SeoAudit[]> {
    return Array.from(this.audits.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
