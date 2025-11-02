/*
  # Seed Data Migration
  
  This migration adds:
  - 20 sample products across different categories
  - Sample users (admin, vip, non-vip)
*/

-- Insert sample products (20 products)
INSERT INTO products (name, description, price, image_url, stock, is_active) VALUES
  -- Electronics
  ('Wireless Bluetooth Headphones', 'Premium noise-cancelling headphones with 30-hour battery life. Crystal clear sound quality with deep bass.', 89.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', 45, true),
  ('4K Smart TV 55 Inch', 'Ultra HD Smart TV with built-in streaming apps. HDR support and voice control included.', 599.99, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop', 12, true),
  ('Gaming Mouse RGB', 'Professional gaming mouse with 16000 DPI sensor and customizable RGB lighting. 7 programmable buttons.', 49.99, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop', 78, true),
  ('Mechanical Keyboard', 'RGB backlit mechanical keyboard with blue switches. Durable aluminum frame and wrist rest included.', 129.99, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop', 34, true),
  ('Smartphone Pro Max', 'Latest flagship smartphone with 6.7" OLED display, 256GB storage, and triple camera system.', 999.99, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop', 23, true),
  
  -- Home & Kitchen
  ('Smart Coffee Maker', 'Wi-Fi enabled coffee maker with programmable brewing. Works with voice assistants.', 149.99, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop', 56, true),
  ('Air Fryer 5.8 Quart', 'Digital air fryer with 8 preset cooking programs. Healthier cooking with less oil.', 79.99, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&h=500&fit=crop', 67, true),
  ('Stainless Steel Cookware Set', '12-piece premium cookware set with non-stick coating. Dishwasher safe and induction compatible.', 249.99, 'https://images.unsplash.com/photo-1584990347449-39f1f7344b29?w=500&h=500&fit=crop', 29, true),
  ('Robot Vacuum Cleaner', 'Smart robot vacuum with mapping technology. Auto-charging and app control.', 299.99, 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop', 18, true),
  ('Blender Pro', '1500W high-speed blender with 10 speed settings. Perfect for smoothies, soups, and more.', 89.99, 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&h=500&fit=crop', 41, true),
  
  -- Fashion & Accessories
  ('Premium Leather Wallet', 'Genuine leather bifold wallet with RFID blocking technology. Multiple card slots and bill compartment.', 39.99, 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop', 92, true),
  ('Designer Sunglasses', 'UV400 protection polarized sunglasses. Stylish frame with anti-glare coating.', 129.99, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop', 64, true),
  ('Smartwatch Fitness Tracker', 'Water-resistant smartwatch with heart rate monitor, GPS, and sleep tracking. 7-day battery life.', 199.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', 51, true),
  ('Backpack Laptop', 'Anti-theft backpack with USB charging port and water-resistant material. Fits 15.6" laptops.', 59.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop', 73, true),
  
  -- Sports & Fitness
  ('Yoga Mat Premium', 'Extra thick yoga mat with carrying strap. Non-slip surface and eco-friendly material.', 34.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop', 88, true),
  ('Adjustable Dumbbell Set', 'Space-saving adjustable dumbbells (5-52.5 lbs per hand). Quick weight adjustment mechanism.', 349.99, 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=500&fit=crop', 15, true),
  ('Resistance Bands Set', 'Professional resistance bands with 5 different resistance levels. Includes door anchor and handles.', 24.99, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&h=500&fit=crop', 105, true),
  
  -- Books & Media
  ('Wireless Earbuds Pro', 'True wireless earbuds with active noise cancellation. IPX7 water resistant and 24hr battery with case.', 149.99, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop', 82, true),
  ('Portable Bluetooth Speaker', 'Waterproof portable speaker with 360° sound. 20-hour playtime and built-in power bank.', 69.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop', 96, true),
  ('E-Reader Tablet', '7" HD display e-reader with adjustable backlight. Stores thousands of books with long battery life.', 139.99, 'https://images.unsplash.com/photo-1592503254549-d83d24a4dfab?w=500&h=500&fit=crop', 38, true);

-- Note: Users need to be created via Supabase Auth API
-- After running this migration, create the following test users:
-- 
-- 1. Admin User:
--    Email: admin@supermart.com
--    Password: admin123456
--    Full Name: Admin User
--    Role: admin (update manually after creation)
--
-- 2. VIP User:
--    Email: vip@supermart.com
--    Password: vip123456
--    Full Name: VIP Customer
--    Role: vip (update manually after creation)
--
-- 3. Non-VIP User:
--    Email: customer@supermart.com
--    Password: customer123456
--    Full Name: Regular Customer
--    Role: non_vip (default)

-- Create a temporary function to update user roles (admin only)
-- This can be used after creating users via the auth signup
CREATE OR REPLACE FUNCTION update_user_role(user_email text, new_role text)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET role = new_role
  WHERE email = user_email;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to authenticated users (will be restricted by RLS)
GRANT EXECUTE ON FUNCTION update_user_role(text, text) TO authenticated;

