/*
  # Initial Schema for Stock Control SaaS

  ## Overview
  This migration creates the foundational database structure for a modern stock control SaaS platform.
  It implements a secure, scalable architecture with comprehensive Row Level Security (RLS).

  ## New Tables

  ### 1. profiles
  Stores user profile information linked to Supabase Auth users
  - `id` (uuid, primary key) - References auth.users
  - `email` (text) - User email address
  - `full_name` (text) - User's full name
  - `company_name` (text) - Company/business name
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last profile update

  ### 2. suppliers
  Manages supplier/vendor information
  - `id` (uuid, primary key) - Unique supplier identifier
  - `user_id` (uuid) - Owner of this supplier record
  - `name` (text) - Supplier name
  - `cnpj` (text) - Brazilian tax ID (optional)
  - `email` (text) - Contact email
  - `phone` (text) - Contact phone
  - `address` (text) - Physical address
  - `notes` (text) - Additional notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. products
  Core product catalog with inventory tracking
  - `id` (uuid, primary key) - Unique product identifier
  - `user_id` (uuid) - Owner of this product
  - `sku` (text) - Stock Keeping Unit code
  - `name` (text) - Product name
  - `description` (text) - Detailed description
  - `category` (text) - Product category
  - `cost_price` (numeric) - Purchase/cost price
  - `sale_price` (numeric) - Selling price
  - `current_stock` (integer) - Current inventory quantity
  - `minimum_stock` (integer) - Alert threshold for low stock
  - `supplier_id` (uuid) - Reference to suppliers table
  - `barcode` (text) - Product barcode (optional)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. stock_movements
  Complete audit trail of all inventory movements
  - `id` (uuid, primary key) - Unique movement identifier
  - `user_id` (uuid) - User who executed the movement
  - `product_id` (uuid) - Product affected
  - `movement_type` (text) - Type: 'entrada' (in), 'saida' (out), 'ajuste' (adjustment)
  - `quantity` (integer) - Quantity moved (positive or negative)
  - `unit_price` (numeric) - Price per unit at time of movement
  - `total_value` (numeric) - Total value of movement
  - `notes` (text) - Additional information
  - `created_at` (timestamptz) - Movement timestamp

  ## Security

  All tables have Row Level Security (RLS) enabled with the following policies:

  ### profiles
  - Users can view and update only their own profile
  - New profiles are automatically created via trigger on auth.users insert

  ### suppliers, products, stock_movements
  - Users can only view and manage their own data (filtered by user_id)
  - Full CRUD operations restricted to authenticated users
  - All queries automatically filtered by auth.uid()

  ## Indexes

  Performance indexes added for:
  - Product SKU lookups
  - Stock movement queries by product
  - Foreign key relationships

  ## Important Notes

  1. **Data Safety**: All operations use IF NOT EXISTS to prevent errors
  2. **Audit Trail**: All tables include created_at and updated_at timestamps
  3. **Referential Integrity**: Foreign keys with CASCADE deletes where appropriate
  4. **Security First**: RLS enabled on all tables before any policies are added
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- PROFILES TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text DEFAULT '',
  company_name text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, COALESCE(new.raw_user_meta_data->>'full_name', ''));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- SUPPLIERS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS suppliers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  cnpj text DEFAULT '',
  email text DEFAULT '',
  phone text DEFAULT '',
  address text DEFAULT '',
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;

-- Policies for suppliers
CREATE POLICY "Users can view own suppliers"
  ON suppliers FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own suppliers"
  ON suppliers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own suppliers"
  ON suppliers FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own suppliers"
  ON suppliers FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Index for performance
CREATE INDEX IF NOT EXISTS suppliers_user_id_idx ON suppliers(user_id);

-- =====================================================
-- PRODUCTS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sku text NOT NULL,
  name text NOT NULL,
  description text DEFAULT '',
  category text DEFAULT '',
  cost_price numeric(10, 2) DEFAULT 0,
  sale_price numeric(10, 2) DEFAULT 0,
  current_stock integer DEFAULT 0,
  minimum_stock integer DEFAULT 0,
  supplier_id uuid REFERENCES suppliers(id) ON DELETE SET NULL,
  barcode text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, sku)
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policies for products
CREATE POLICY "Users can view own products"
  ON products FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own products"
  ON products FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own products"
  ON products FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS products_user_id_idx ON products(user_id);
CREATE INDEX IF NOT EXISTS products_sku_idx ON products(user_id, sku);
CREATE INDEX IF NOT EXISTS products_category_idx ON products(user_id, category);

-- =====================================================
-- STOCK MOVEMENTS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS stock_movements (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  movement_type text NOT NULL CHECK (movement_type IN ('entrada', 'saida', 'ajuste')),
  quantity integer NOT NULL,
  unit_price numeric(10, 2) DEFAULT 0,
  total_value numeric(10, 2) DEFAULT 0,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE stock_movements ENABLE ROW LEVEL SECURITY;

-- Policies for stock_movements
CREATE POLICY "Users can view own movements"
  ON stock_movements FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own movements"
  ON stock_movements FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS stock_movements_user_id_idx ON stock_movements(user_id);
CREATE INDEX IF NOT EXISTS stock_movements_product_id_idx ON stock_movements(product_id);
CREATE INDEX IF NOT EXISTS stock_movements_created_at_idx ON stock_movements(created_at DESC);

-- =====================================================
-- FUNCTIONS AND TRIGGERS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_suppliers_updated_at ON suppliers;
CREATE TRIGGER update_suppliers_updated_at
  BEFORE UPDATE ON suppliers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_products_updated_at ON products;
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically update product stock on movement
CREATE OR REPLACE FUNCTION update_product_stock()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.movement_type = 'entrada' OR NEW.movement_type = 'ajuste' THEN
    UPDATE products
    SET current_stock = current_stock + NEW.quantity
    WHERE id = NEW.product_id;
  ELSIF NEW.movement_type = 'saida' THEN
    UPDATE products
    SET current_stock = current_stock - NEW.quantity
    WHERE id = NEW.product_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_stock_movement_created ON stock_movements;
CREATE TRIGGER on_stock_movement_created
  AFTER INSERT ON stock_movements
  FOR EACH ROW
  EXECUTE FUNCTION update_product_stock();