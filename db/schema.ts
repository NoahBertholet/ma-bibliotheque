// Tables à définir selon le sujet de l'examen.
// Rappel : import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const books = pgTable('books', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  author: text('author').notNull(),
  summary: text('summary').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
