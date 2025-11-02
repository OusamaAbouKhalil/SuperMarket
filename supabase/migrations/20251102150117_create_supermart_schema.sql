/*
  # SuperMart Database Schema

  ## Overview
  This migration creates the complete database schema for SuperMart, a role-based e-commerce platform
  with VIP access control, product management, shopping cart, and order processing.

  ## New Tables
  
  ### 1. `profiles`
  Extended user profile information linked to auth.users
  - `id` (uuid, primary key) - Links to auth.users.id
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `role` (text) - User role: 'admin', 'vip', or 'non_vip'
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `products`
  Product catalog management
  - `id` (uuid, primary key) - Unique product identifier
  - `name` (text) - Product name
  - `description` (text) - Product description
  - `price` (decimal) - Product price
  - `image_url` (text) - Product image URL
  - `stock` (integer) - Available stock quantity
  - `is_active` (boolean) - Product visibility status
  - `created_at` (timestamptz) - Product creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. `cart_items`
  Shopping cart items for VIP users
  - `id` (uuid, primary key) - Unique cart item identifier
  - `user_id` (uuid) - Links to auth.users.id
  - `product_id` (uuid) - Links to products.id
  - `quantity` (integer) - Item quantity
  - `created_at` (timestamptz) - Item added timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `orders`
  Order management and tracking
  - `id` (uuid, primary key) - Unique order identifier
  - `user_id` (uuid) - Links to auth.users.id
  - `total_amount` (decimal) - Total order amount
  - `status` (text) - Order status: 'pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled'
  - `payment_intent_id` (text) - Stripe payment intent ID
  - `payment_link` (text) - Generated payment link
  - `created_at` (timestamptz) - Order creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 5. `order_items`
  Individual items within orders
  - `id` (uuid, primary key) - Unique order item identifier
  - `order_id` (uuid) - Links to orders.id
  - `product_id` (uuid) - Links to products.id
  - `product_name` (text) - Product name snapshot
  - `product_price` (decimal) - Product price snapshot
  - `quantity` (integer) - Item quantity
  - `subtotal` (decimal) - Line item total
  - `created_at` (timestamptz) - Item creation timestamp

  ## Security
  
  Row Level Security (RLS) is enabled on all tables with policies that:
  - Allow admins full access to all tables
  - Allow VIP users to manage their own cart and view their orders
  - Restrict non-VIP users from accessing shopping features
  - Enable public read access to active products for VIP users
  - Protect user profiles with strict ownership checks

  ## Important Notes
  
  1. The default role for new users is 'non_vip'
  2. Only admins can change user roles via the profiles table
  3. Products must have stock > 0 to be purchasable
  4. Cart items are user-specific and isolated
  5. Orders preserve product information at time of purchase
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'non_vip' CHECK (role IN ('admin', 'vip', 'non_vip')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile name"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND role = (SELECT role FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin')
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price decimal(10, 2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL DEFAULT '',
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "VIP users can view active products"
  ON products FOR SELECT
  TO authenticated
  USING (
    is_active = true 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) IN ('vip', 'admin')
  );

CREATE POLICY "Admins can manage products"
  ON products FOR ALL
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin')
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "VIP users can view own cart"
  ON cart_items FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

CREATE POLICY "VIP users can add to own cart"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

CREATE POLICY "VIP users can update own cart"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  )
  WITH CHECK (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

CREATE POLICY "VIP users can delete from own cart"
  ON cart_items FOR DELETE
  TO authenticated
  USING (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  total_amount decimal(10, 2) NOT NULL CHECK (total_amount >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled')),
  payment_intent_id text,
  payment_link text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "VIP users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id 
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE POLICY "Admins can update all orders"
  ON orders FOR UPDATE
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin')
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id),
  product_name text NOT NULL,
  product_price decimal(10, 2) NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  subtotal decimal(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "VIP users can create order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
    AND (SELECT role FROM profiles WHERE id = auth.uid()) = 'vip'
  );

CREATE POLICY "Admins can view all order items"
  ON order_items FOR SELECT
  TO authenticated
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- Create trigger for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cart_items_updated_at
  BEFORE UPDATE ON cart_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), 'non_vip');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
