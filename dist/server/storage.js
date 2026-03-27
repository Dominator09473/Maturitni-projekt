import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq, desc } from "drizzle-orm";
import { users, quizSubmissions, newsArticles, } from "../shared/schema";
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
export const db = drizzle(pool);
export class DatabaseStorage {
    async getUser(id) {
        const [user] = await db.select().from(users).where(eq(users.id, id));
        return user;
    }
    async getUserByEmail(email) {
        const [user] = await db
            .select()
            .from(users)
            .where(eq(users.email, email));
        return user;
    }
    async createUser(insertUser) {
        const [user] = await db
            .insert(users)
            .values({
            email: insertUser.email,
            passwordHash: insertUser.passwordHash,
            role: insertUser.role ?? "admin",
        })
            .returning();
        return user;
    }
    async createQuizSubmission(submission) {
        const [result] = await db.insert(quizSubmissions).values(submission).returning();
        return result;
    }
    async getQuizSubmission(id) {
        const [result] = await db
            .select()
            .from(quizSubmissions)
            .where(eq(quizSubmissions.id, id));
        return result;
    }
    async getQuizSubmissions() {
        return db
            .select()
            .from(quizSubmissions)
            .orderBy(desc(quizSubmissions.submittedAt));
    }
    async getNewsArticles() {
        return db
            .select()
            .from(newsArticles)
            .orderBy(desc(newsArticles.publishedAt));
    }
    async getNewsArticleByUrl(url) {
        const [article] = await db
            .select()
            .from(newsArticles)
            .where(eq(newsArticles.sourceUrl, url));
        return article;
    }
    async createNewsArticle(article) {
        const [result] = await db.insert(newsArticles).values(article).returning();
        return result;
    }
    async getNewsArticleCount() {
        const result = await db.select().from(newsArticles);
        return result.length;
    }
}
export const storage = new DatabaseStorage();
