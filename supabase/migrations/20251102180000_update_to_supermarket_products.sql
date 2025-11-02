/*
  # Update to Supermarket Products
  
  Replace tech products with actual supermarket items:
  - Fresh Produce
  - Dairy & Eggs
  - Meat & Seafood
  - Bakery
  - Beverages
  - Snacks & Candy
  - Pantry & Canned Goods
  - Household Essentials
*/

-- Delete old tech products
DELETE FROM products;

-- Insert real supermarket products (20 items)
INSERT INTO products (name, description, price, image_url, stock, is_active) VALUES
  -- Fresh Produce
  ('Fresh Bananas', 'Premium yellow bananas, per pound. Rich in potassium and perfect for snacking.', 0.79, 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&h=500&fit=crop', 150, true),
  ('Organic Apples', 'Crisp organic red apples, per pound. Great for snacking or baking.', 2.99, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&h=500&fit=crop', 120, true),
  ('Fresh Tomatoes', 'Vine-ripened tomatoes, per pound. Perfect for salads and cooking.', 1.99, 'https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=500&h=500&fit=crop', 100, true),
  ('Baby Carrots', '1lb bag of sweet baby carrots. Pre-washed and ready to eat.', 1.49, 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&h=500&fit=crop', 80, true),
  
  -- Dairy & Eggs
  ('Whole Milk', 'Fresh whole milk, 1 gallon. Vitamin D fortified.', 3.49, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=500&fit=crop', 60, true),
  ('Large Eggs', 'Grade A large eggs, dozen. Farm fresh.', 3.99, 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&h=500&fit=crop', 90, true),
  ('Cheddar Cheese', 'Sharp cheddar cheese block, 8oz. Perfect for sandwiches.', 4.49, 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500&h=500&fit=crop', 70, true),
  ('Greek Yogurt', 'Plain Greek yogurt, 32oz. High in protein.', 5.99, 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=500&fit=crop', 55, true),
  
  -- Bakery
  ('Whole Wheat Bread', 'Freshly baked whole wheat bread loaf. Soft and nutritious.', 2.99, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=500&fit=crop', 45, true),
  ('Butter Croissants', 'Pack of 6 buttery croissants. Baked fresh daily.', 4.99, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&h=500&fit=crop', 30, true),
  
  -- Beverages
  ('Orange Juice', '100% pure orange juice, 64oz. No added sugar.', 4.99, 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=500&fit=crop', 75, true),
  ('Bottled Water', 'Purified drinking water, 24-pack bottles. 16.9oz each.', 4.49, 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=500&fit=crop', 100, true),
  ('Coffee Beans', 'Premium Arabica coffee beans, 12oz. Medium roast.', 8.99, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop', 40, true),
  
  -- Snacks & Candy
  ('Potato Chips', 'Classic salted potato chips, family size 10oz bag.', 3.49, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=500&fit=crop', 85, true),
  ('Chocolate Bar', 'Premium milk chocolate bar, 3.5oz. Smooth and creamy.', 1.99, 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=500&h=500&fit=crop', 120, true),
  
  -- Pantry Items
  ('Pasta', 'Italian spaghetti pasta, 1lb box. Perfect for any sauce.', 1.49, 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500&h=500&fit=crop', 95, true),
  ('Tomato Sauce', 'Classic marinara sauce, 24oz jar. Made with real tomatoes.', 2.99, 'https://images.unsplash.com/photo-1603054209644-7faef68e9585?w=500&h=500&fit=crop', 110, true),
  ('Rice', 'Long grain white rice, 2lb bag. Fluffy and delicious.', 3.99, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop', 80, true),
  
  -- Household
  ('Paper Towels', 'Absorbent paper towels, 6-pack. Strong and soft.', 12.99, 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500&h=500&fit=crop', 50, true),
  ('Dish Soap', 'Liquid dish soap, 24oz. Cuts through grease easily.', 2.49, 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop', 65, true);

-- Verify products
SELECT name, price, stock FROM products ORDER BY created_at;

