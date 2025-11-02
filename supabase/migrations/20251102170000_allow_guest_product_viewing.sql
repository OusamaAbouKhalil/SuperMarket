/*
  # Allow Guest Users to View Products
  
  This migration updates the product viewing policy to allow:
  - Authenticated VIP/Admin users (as before)
  - Guest users (unauthenticated)
  
  This enables the "browse first, login to purchase" flow.
*/

-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "VIP users can view active products" ON products;

-- Create new policy that allows both authenticated and public access to active products
CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  USING (is_active = true);

-- Note: This allows public read access to active products
-- Other operations (INSERT, UPDATE, DELETE) are still restricted to admins only

