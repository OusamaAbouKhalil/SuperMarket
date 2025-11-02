/**
 * Seed Users Script
 * 
 * This script creates test users with different roles:
 * - Admin user
 * - VIP user
 * - Non-VIP user
 * 
 * Run this script with: npx tsx src/scripts/seed-users.ts
 */

import { createClient } from '@supabase/supabase-js';

// You'll need to use the service role key for this
const supabaseUrl = "https://xhezlrphgtweptslgybk.supabase.co";
const supabaseServiceKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhoZXpscnBoZ3R3ZXB0c2xneWJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwOTMxOTQsImV4cCI6MjA3NzY2OTE5NH0.FBpxJBX9fNWxTtehye1eFtwIEdlL0IMisLxOuXE0IH8';

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables!');
  console.error('Please set VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const users = [
  {
    email: 'ousamaaboukhalil@gmail.com',
    password: 'admin123456',
    fullName: 'Admin User',
    role: 'admin'
  },
  {
    email: 'ousamaaboukhalil@gmail.com',
    password: 'vip123456',
    fullName: 'VIP Customer',
    role: 'vip'
  },
  {
    email: 'ousamaaboukhalil@gmail.com',
    password: 'customer123456',
    fullName: 'Regular Customer',
    role: 'non_vip'
  }
];

async function seedUsers() {
  console.log('🌱 Starting user seed process...\n');

  for (const user of users) {
    try {
      console.log(`Creating user: ${user.email}`);
      
      // Create user in auth.users
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
        user_metadata: {
          full_name: user.fullName
        }
      });

      if (authError) {
        console.error(`❌ Error creating auth user ${user.email}:`, authError.message);
        continue;
      }

      console.log(`✓ Auth user created for ${user.email}`);

      // Update role in profiles table
      if (authData.user && user.role !== 'non_vip') {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ role: user.role })
          .eq('id', authData.user.id);

        if (profileError) {
          console.error(`❌ Error updating profile role for ${user.email}:`, profileError.message);
        } else {
          console.log(`✓ Role updated to '${user.role}' for ${user.email}`);
        }
      }

      console.log(`✅ Successfully created ${user.role} user: ${user.email}\n`);
    } catch (error) {
      console.error(`❌ Unexpected error for ${user.email}:`, error);
    }
  }

  console.log('\n✨ User seeding complete!');
  console.log('\n📝 Test Credentials:');
  console.log('━'.repeat(50));
  users.forEach(user => {
    console.log(`\n${user.role.toUpperCase()} User:`);
    console.log(`  Email:    ${user.email}`);
    console.log(`  Password: ${user.password}`);
  });
  console.log('\n' + '━'.repeat(50));
}

seedUsers().catch(console.error);

