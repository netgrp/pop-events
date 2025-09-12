import { pgTable, serial, integer, text, timestamp } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	age: integer('age'),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id').notNull().references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const event = pgTable('event', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	startTime: timestamp('start_time').notNull(),
	endTime: timestamp('end_time').notNull(),
	location: text('location').notNull(),
	description: text('description'),
	image: integer('image').unique().references(() => eventImage.id)
});

export const eventImage = pgTable('eventImage', {
	id: serial('id').primaryKey(),
	filename: text('filename').notNull().unique()
});


export type Session = typeof session.$inferSelect;

export type User = typeof user.$inferSelect;
