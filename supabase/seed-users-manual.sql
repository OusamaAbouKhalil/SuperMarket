/*
  Manual User Creation Script
  
  Since we can't create auth.users directly via SQL in a secure way,
  this script provides queries to update user roles after they're created.
  
  INSTRUCTIONS:
  1. First, create users via Supabase Dashboard → Authentication → Add User
  2. Then run the appropriate UPDATE query below for each user
*/

-- ============================================
-- STEP 1: Create these users in Supabase Dashboard
-- ============================================
-- 
-- Admin User:
--   Email: admin@supermart.com
--   Password: admin123456
--   Auto Confirm Email: YES
--
-- VIP User:
--   Email: vip@supermart.com  
--   Password: vip123456
--   Auto Confirm Email: YES
--
-- Regular User:
--   Email: customer@supermart.com
--   Password: customer123456
--   Auto Confirm Email: YES
--
-- ============================================

-- STEP 2: After creating users, run these queries:

-- Update Admin User
UPDATE profiles 
SET 
  role = 'admin',
  full_name = 'Admin User'
WHERE email = 'admin@supermart.com';

-- Update VIP User  
UPDATE profiles 
SET 
  role = 'vip',
  full_name = 'VIP Customer'
WHERE email = 'vip@supermart.com';

-- Update Regular User (optional, already has correct defaults)
UPDATE profiles 
SET 
  full_name = 'Regular Customer'
WHERE email = 'customer@supermart.com';

-- ============================================
-- Verify users were created correctly
-- ============================================

SELECT 
  email,
  full_name,
  role,
  created_at
FROM profiles
WHERE email IN (
  'admin@supermart.com',
  'vip@supermart.com', 
  'customer@supermart.com'
)
ORDER BY role;

-- ============================================
-- Expected Output:
-- ============================================
-- email                    | full_name       | role     | created_at
-- -------------------------|-----------------|----------|------------------
-- admin@supermart.com      | Admin User      | admin    | [timestamp]
-- customer@supermart.com   | Regular Customer| non_vip  | [timestamp]
-- vip@supermart.com        | VIP Customer    | vip      | [timestamp]

