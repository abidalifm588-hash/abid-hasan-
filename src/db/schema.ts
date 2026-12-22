import { index, integer, pgTable, real, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** Every question asked to the tutor (used for "trending topics" and improving the knowledge base). */
export const questionLogs = pgTable(
  "question_logs",
  {
    id: serial("id").primaryKey(),
    question: text("question").notNull(),
    lang: varchar("lang", { length: 2 }).notNull(),
    kind: varchar("kind", { length: 16 }).notNull(),
    entryId: varchar("entry_id", { length: 64 }),
    score: real("score").notNull().default(0),
    answerLength: integer("answer_length").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("question_logs_entry_idx").on(t.entryId), index("question_logs_created_idx").on(t.createdAt)]
);
