# 🎯 Setup Instructions - Do This Now!

## What I've Prepared For You

✅ **20 Sample Products** - Ready to add to database  
✅ **3 Migration Files** - Database setup scripts  
✅ **User Seed Script** - Automated user creation (optional)  
✅ **Manual SQL Scripts** - For easy user creation  

---

## 🚀 DO THESE 3 THINGS NOW

### 1️⃣ Run Database Migrations (Add Products & Fix Policies)

Open **Supabase Dashboard** → **SQL Editor** and run these files **in order**:

**File 1:** `supabase/migrations/20251102160000_seed_data.sql`
- This adds 20 products
- Run the entire file
- ✅ Should show: "Success"

**File 2:** `supabase/migrations/20251102170000_allow_guest_product_viewing.sql`  
- This allows guests to browse products
- Run the entire file  
- ✅ Should show: "Success"

### 2️⃣ Create Test Users

**Option A: Manual (Recommended - 2 minutes)**

In **Supabase Dashboard** → **Authentication** → **Users**:

1. Click **Add User** three times to create:
   - `admin@supermart.com` / `admin123456` ✓ Auto Confirm
   - `vip@supermart.com` / `vip123456` ✓ Auto Confirm
   - `customer@supermart.com` / `customer123456` ✓ Auto Confirm

2. Go to **SQL Editor** and run:
   ```sql
   UPDATE profiles SET role = 'admin', full_name = 'Admin User' 
   WHERE email = 'admin@supermart.com';
   
   UPDATE profiles SET role = 'vip', full_name = 'VIP Customer' 
   WHERE email = 'vip@supermart.com';
   
   UPDATE profiles SET full_name = 'Regular Customer' 
   WHERE email = 'customer@supermart.com';
   ```

**Option B: Automated Script**

If you have the service role key:
```bash
# Add to .env file:
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

npm run seed:users
```

### 3️⃣ Test It!

```bash
npm run dev
```

Then test:
- **Guest browsing** → Open browser, should see products
- **Login as VIP** → `vip@supermart.com` / `vip123456`
- **Login as Admin** → `admin@supermart.com` / `admin123456`

---

## 📋 Verification Checklist

Run this in **SQL Editor** to verify:

```sql
-- Should return 20
SELECT COUNT(*) as products FROM products;

-- Should show 3 users with correct roles
SELECT email, full_name, role FROM profiles 
ORDER BY role;
```

Expected:
```
products: 20

email                    full_name         role
-------------------------------------------------
admin@supermart.com      Admin User        admin
customer@supermart.com   Regular Customer  non_vip
vip@supermart.com        VIP Customer      vip
```

---

## ✅ You're Done When...

- [ ] 20 products visible in products table
- [ ] Guest users can browse products (without login)
- [ ] Admin login shows dashboard
- [ ] VIP login shows shop with cart
- [ ] Guest "Add to Cart" triggers login modal

---

## 📁 Files Summary

| File | Purpose |
|------|---------|
| `supabase/migrations/20251102160000_seed_data.sql` | Adds 20 products |
| `supabase/migrations/20251102170000_allow_guest_product_viewing.sql` | Enables guest browsing |
| `supabase/seed-users-manual.sql` | SQL for updating user roles |
| `src/scripts/seed-users.ts` | Automated user creation script |
| `QUICKSTART.md` | Detailed step-by-step guide |
| `DATABASE_SETUP.md` | Complete documentation |

---

## 🆘 Need Help?

See [QUICKSTART.md](./QUICKSTART.md) for detailed instructions with screenshots and troubleshooting.

