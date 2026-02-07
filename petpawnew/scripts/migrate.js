// Vercel Postgres Migration Script
// Run this once to create tables
// Usage: node scripts/migrate.js

import { sql } from '@vercel/postgres';

async function migrate() {
  try {
    // Create bookings table
    await sql`
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        customer_name VARCHAR(100),
        phone VARCHAR(50),
        pet_name VARCHAR(100),
        service_type VARCHAR(20),
        service_name VARCHAR(100),
        date DATE,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create orders table
    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        customer_name VARCHAR(100),
        phone VARCHAR(50),
        address TEXT,
        items_json TEXT,
        total INTEGER,
        status VARCHAR(20) DEFAULT 'pending',
        delivery_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    console.log('✅ Migration successful!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrate();
