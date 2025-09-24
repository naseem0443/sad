-- SHAAD-n-SHIFA E-Commerce Platform Database Dump
-- Generated on 2025-09-22

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Create users table
CREATE TABLE users (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
);

-- Create categories table
CREATE TABLE categories (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    slug TEXT NOT NULL UNIQUE
);

-- Create products table
CREATE TABLE products (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    category_id VARCHAR NOT NULL,
    fabric TEXT NOT NULL,
    image TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    stock INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT,
    customer_phone TEXT,
    whatsapp_message TEXT,
    product_id VARCHAR NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    total_amount DECIMAL(10,2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Insert admin user data
INSERT INTO users (id, username, password) VALUES 
('d7a6ee72-416e-4295-a495-b41d4494b57a', 'admin', '$2b$10$lBXCzIY42sH0v9f8XLfUEuWacog.yZ.MUoK71fsOGztgIbMVnk37C');

-- Insert categories data
INSERT INTO categories (id, name, description, slug) VALUES 
('bdb5e3dc-759a-453f-8985-75556509898c', 'Cotton', 'Cotton kurta pajamas', 'cotton'),
('11f597ce-63fc-424a-8201-7f43158eb326', 'Silk', 'Silk kurta pajamas', 'silk'),
('d706f81a-1328-448c-8220-839483f05a96', 'Linen', 'Linen kurta pajamas', 'linen');

-- Add foreign key constraints
ALTER TABLE products ADD CONSTRAINT fk_products_category 
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT;

ALTER TABLE orders ADD CONSTRAINT fk_orders_product 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT;

-- IMPORTANT: Default admin credentials (DEVELOPMENT ONLY - CHANGE IMMEDIATELY)
-- Username: admin
-- Password: admin123
-- This password MUST be changed before deploying to production!