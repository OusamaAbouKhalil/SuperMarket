# Database Setup Guide

This guide will help you set up the SuperMart database with sample products and test users.

## Prerequisites

- Supabase project set up
- Environment variables configured (`.env` file)

## Step 1: Run Database Migrations

### Option A: Using Supabase Dashboard (Recommended for beginners)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase/migrations/20251102150117_create_supermart_schema.sql`
4. Click **Run** to create the database schema
5. Copy and paste the contents of `supabase/migrations/20251102160000_seed_data.sql`
6. Click **Run** to add 20 sample products

### Option B: Using Supabase CLI

```bash
# Install Supabase CLI if you haven't
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push
```

## Step 2: Add Sample Products ✅

After running the seed data migration (`20251102160000_seed_data.sql`), you will have **20 products** including:

- **Electronics**: Headphones, Smart TV, Gaming Mouse, Keyboard, Smartphone
- **Home & Kitchen**: Coffee Maker, Air Fryer, Cookware Set, Robot Vacuum, Blender
- **Fashion & Accessories**: Wallet, Sunglasses, Smartwatch, Backpack
- **Sports & Fitness**: Yoga Mat, Dumbbells, Resistance Bands
- **Media**: Wireless Earbuds, Bluetooth Speaker, E-Reader

## Step 3: Create Test Users

### Method 1: Using the Automated Script (Requires Service Role Key)

1. **Get your Service Role Key** from Supabase Dashboard:
   - Go to **Settings** → **API**
   - Copy the `service_role` secret key (⚠️ Keep this secret!)

2. **Add to your `.env` file**:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Run the seed script**:
   ```bash
   npm run seed:users
   ```

### Method 2: Manual Creation via Supabase Dashboard

1. Go to **Authentication** → **Users** in Supabase Dashboard
2. Click **Add User** and create the following users:

#### Admin User
- Email: `admin@supermart.com`
- Password: `admin123456`
- Auto Confirm Email: ✓

After creation:
- Go to **SQL Editor**
- Run this query:
  ```sql
  UPDATE profiles 
  SET role = 'admin', full_name = 'Admin User'
  WHERE email = 'admin@supermart.com';
  ```

#### VIP User
- Email: `vip@supermart.com`
- Password: `vip123456`
- Auto Confirm Email: ✓

After creation:
- Go to **SQL Editor**
- Run this query:
  ```sql
  UPDATE profiles 
  SET role = 'vip', full_name = 'VIP Customer'
  WHERE email = 'vip@supermart.com';
  ```

#### Non-VIP User
- Email: `customer@supermart.com`
- Password: `customer123456`
- Auto Confirm Email: ✓

After creation:
- Go to **SQL Editor**
- Run this query:
  ```sql
  UPDATE profiles 
  SET full_name = 'Regular Customer'
  WHERE email = 'customer@supermart.com';
  ```
  (Role is already 'non_vip' by default)

### Method 3: Sign Up Through the App

You can also create users by signing up through the application:
1. Run the app: `npm run dev`
2. Click "Sign Up" on the login page
3. Fill in the registration form
4. For admin/VIP access, manually update the role in Supabase:
   - Go to **SQL Editor** in Supabase Dashboard
   - Run: `UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';`

## Test Credentials

After setup, you can use these credentials to test:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@supermart.com | admin123456 |
| **VIP** | vip@supermart.com | vip123456 |
| **Non-VIP** | customer@supermart.com | customer123456 |

## User Roles Explained

### Admin User
- Can access the admin dashboard
- Can manage products (add, edit, delete)
- Can manage users and roles
- Can view and manage all orders

### VIP User
- Can browse all products
- Can add products to cart
- Can place orders
- Can view their order history

### Non-VIP User
- Can browse products (guest mode)
- **Cannot** add to cart until they log in
- After login, they are prompted to request VIP access or admin can upgrade them

## Verifying the Setup

1. **Check Products**:
   ```sql
   SELECT COUNT(*) FROM products;
   -- Should return 20
   ```

2. **Check Users**:
   ```sql
   SELECT email, full_name, role FROM profiles ORDER BY role;
   ```

3. **Test Login**:
   - Open the app: `npm run dev`
   - Try logging in with each test user
   - Verify that admin sees the dashboard
   - Verify that VIP users can add to cart
   - Verify that non-VIP users can browse but are prompted to login when adding to cart

## Troubleshooting

### Products not showing up
- Make sure the migration ran successfully
- Check that `is_active = true` for products
- Verify RLS policies allow reading products

### Can't login
- Verify email is confirmed in Supabase Auth
- Check that a profile was created in the profiles table
- Make sure environment variables are correct

### Role not working
- Check the `role` field in the profiles table
- Run the UPDATE query manually if needed
- Refresh the app after updating roles

## Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Check Supabase logs in the dashboard
3. Verify all environment variables are set correctly
4. Ensure migrations ran without errors

