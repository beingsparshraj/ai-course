// ./configs/schema.jsx
import { pgTable, serial, text, varchar, json, timestamp } from 'drizzle-orm/pg-core';

export const CourseList = pgTable('course_list', {
  id: serial('id').primaryKey(),
  courseId: varchar('course_id', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  category: varchar('category', { length: 255 }).notNull(),
  level: varchar('level', { length: 255 }).notNull(),
  courseOutput: json('course_output').notNull(),
  createdBy: varchar('created_by', { length: 255 }).notNull(),
  userName: varchar('user_name', { length: 255 }).notNull(),
  userProfileImage: varchar('user_profile_image', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(), // optional timestamp
});
