# 🚀 Quick Start Guide - SuperMart Database Setup

Follow these steps to set up your SuperMart database with 20 products and test users.

## ⚡ Fast Track (5 minutes)

### Step 1: Add Products to Database

1. **Open Supabase Dashboard**
   - Go to your Supabase project
   - Click on **SQL Editor** in the left sidebar

2. **Run Product Seed Migration**
   - Copy the entire contents of `supabase/migrations/20251102160000_seed_data.sql`
   - Paste into the SQL Editor
   - Click **Run** (or press Ctrl/Cmd + Enter)
   - ✅ You should see: "Success. No rows returned"
   - This adds **20 products** to your database!

### Step 2: Create Test Users

1. **In Supabase Dashboard, go to Authentication → Users**

2. **Create Admin User**
   - Click **Add User** → **Create new user**
   - Email: `admin@supermart.com`
   - Password: `admin123456`
   - ✓ Check "Auto Confirm Email"
   - Click **Create User**

3. **Create VIP User**
   - Click **Add User** → **Create new user**
   - Email: `vip@supermart.com`
   - Password: `vip123456`
   - ✓ Check "Auto Confirm Email"
   - Click **Create User**

4. **Create Regular User**
   - Click **Add User** → **Create new user**
   - Email: `customer@supermart.com`
   - Password: `customer123456`
   - ✓ Check "Auto Confirm Email"
   - Click **Create User**

### Step 3: Update User Roles

1. **Go back to SQL Editor**
2. **Copy and paste this SQL:**

```sql
-- Set admin role
UPDATE profiles 
SET role = 'admin', full_name = 'Admin User'
WHERE email = 'admin@supermart.com';

-- Set VIP role
UPDATE profiles 
SET role = 'vip', full_name = 'VIP Customer'
WHERE email = 'vip@supermart.com';

-- Set regular user name
UPDATE profiles 
SET full_name = 'Regular Customer'
WHERE email = 'customer@supermart.com';
```

3. **Click Run**
4. ✅ You should see: "Success. 3 rows affected" (or similar)

### Step 4: Verify Everything Works

Run this query to check:

```sql
-- Check users
SELECT email, full_name, role FROM profiles;

-- Check products  
SELECT COUNT(*) as total_products FROM products;
```

Expected results:
- **3 users** with correct roles
- **20 products** in database

## 🧪 Test the Application

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Test each user type:**

   **Admin User:**
   - Login: `admin@supermart.com` / `admin123456`
   - Should see: Admin Dashboard with product/user/order management

   **VIP User:**
   - Login: `vip@supermart.com` / `vip123456`
   - Should see: Product catalog with "Add to Cart" working
   - VIP badge visible in header

   **Regular User:**
   - Login: `customer@supermart.com` / `customer123456`
   - Should see: Product catalog
   - Clicking "Add to Cart" should work (as they're logged in)
   - No VIP badge

   **Guest (Not logged in):**
   - Don't log in, just browse
   - Should see: Product catalog with "Sign In" button
   - Clicking "Add to Cart" → Login modal appears

## ✅ What You Should Have Now

- ✅ **20 Products** in various categories:
  - Electronics (5): Headphones, TV, Mouse, Keyboard, Smartphone
  - Home & Kitchen (5): Coffee Maker, Air Fryer, Cookware, Vacuum, Blender
  - Fashion (4): Wallet, Sunglasses, Smartwatch, Backpack
  - Sports (3): Yoga Mat, Dumbbells, Resistance Bands
  - Media (3): Earbuds, Speaker, E-Reader

- ✅ **3 Test Users**:
  - Admin: Full system access
  - VIP: Can shop and order
  - Regular: Can browse and shop after login

## 🎯 Product Features by User Type

| Feature | Guest | Regular User | VIP User | Admin |
|---------|-------|--------------|----------|-------|
| Browse Products | ✅ | ✅ | ✅ | ✅ |
| View Product Details | ✅ | ✅ | ✅ | ✅ |
| Add to Cart | ❌ → Login | ✅ | ✅ | ✅ |
| Place Orders | ❌ | ✅ | ✅ | ✅ |
| Manage Products | ❌ | ❌ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ❌ | ✅ |
| View All Orders | ❌ | ❌ | ❌ | ✅ |

## 📦 Sample Products Overview

### Electronics ($49.99 - $999.99)
Perfect for testing different price points and categories.

### Home & Kitchen ($79.99 - $299.99)
Good variety of everyday items.

### Fashion & Accessories ($39.99 - $199.99)
Mix of affordable and premium items.

### Sports & Fitness ($24.99 - $349.99)
Range from budget to premium equipment.

### Media Devices ($69.99 - $149.99)
Popular consumer electronics.

## 🔧 Troubleshooting

**Problem: Products not showing**
- Check SQL Editor for errors when running migration
- Verify: `SELECT COUNT(*) FROM products;` returns 20
- Make sure you're logged in as VIP or admin

**Problem: Can't login**
- Verify email is in auth.users table
- Check "Auto Confirm Email" was selected
- Clear browser cache and try again

**Problem: Role not working correctly**
- Run the verification query: `SELECT * FROM profiles;`
- Check that role column has correct values
- Re-run the UPDATE queries if needed

**Problem: Login modal doesn't appear for guests**
- Clear browser cache
- Check browser console for errors
- Verify AuthContext is working

## 🎉 Next Steps

You're all set! Now you can:
- Browse products as a guest
- Test the login flow
- Add items to cart
- Place test orders
- Access the admin dashboard
- Manage products and users

---

**Need the detailed version?** See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for more information.

