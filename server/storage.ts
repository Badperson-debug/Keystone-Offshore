import { type InsertContact, type Contact, contactInquiries } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createContact(data: InsertContact): Promise<Contact>;
}

export class DatabaseStorage implements IStorage {
  async createContact(data: InsertContact): Promise<Contact> {
    const [contact] = await db.insert(contactInquiries).values(data).returning();
    return contact;
  }
}

export const storage = new DatabaseStorage();
