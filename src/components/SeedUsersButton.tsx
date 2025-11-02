import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { UserPlus, CheckCircle, XCircle, Loader2 } from 'lucide-react';

const SEED_USERS = [
  {
    email: 'admin@supermart.com',
    password: 'admin123456',
    fullName: 'Admin User',
    role: 'admin'
  },
  {
    email: 'vip@supermart.com',
    password: 'vip123456',
    fullName: 'VIP Customer',
    role: 'vip'
  },
  {
    email: 'customer@supermart.com',
    password: 'customer123456',
    fullName: 'Regular Customer',
    role: 'non_vip'
  }
];

interface SeedResult {
  email: string;
  success: boolean;
  message: string;
}

export default function SeedUsersButton() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SeedResult[]>([]);
  const [showResults, setShowResults] = useState(false);

  const seedUsers = async () => {
    setLoading(true);
    setResults([]);
    setShowResults(true);
    const newResults: SeedResult[] = [];

    for (const user of SEED_USERS) {
      try {
        // Try to sign up the user
        const { data, error } = await supabase.auth.signUp({
          email: user.email,
          password: user.password,
          options: {
            data: {
              full_name: user.fullName,
            },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) {
          newResults.push({
            email: user.email,
            success: false,
            message: error.message,
          });
          setResults([...newResults]);
          // Wait 2 seconds before next attempt even on error
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }

        if (data.user && user.role !== 'non_vip') {
          // Update role in profiles table
          const { error: profileError } = await supabase
            .from('profiles')
            .update({ role: user.role, full_name: user.fullName })
            .eq('id', data.user.id);

          if (profileError) {
            newResults.push({
              email: user.email,
              success: true,
              message: `User created but role update failed: ${profileError.message}`,
            });
          } else {
            newResults.push({
              email: user.email,
              success: true,
              message: `✓ Created as ${user.role}`,
            });
          }
        } else {
          newResults.push({
            email: user.email,
            success: true,
            message: `✓ Created as non_vip`,
          });
        }

        setResults([...newResults]);
        
        // Wait 2 seconds between each user creation to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (err) {
        newResults.push({
          email: user.email,
          success: false,
          message: err instanceof Error ? err.message : 'Unknown error',
        });
        setResults([...newResults]);
        // Wait 2 seconds before next attempt
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    setLoading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl">
      <div className="flex items-center mb-4">
        <UserPlus className="w-6 h-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">Seed Test Users</h2>
      </div>

      <div className="mb-6">
        <p className="text-gray-600 mb-4">
          This will create 3 test users for your application:
        </p>
        <ul className="space-y-2 text-sm mb-4">
          {SEED_USERS.map((user) => (
            <li key={user.email} className="flex items-center text-gray-700">
              <span className="w-20 font-semibold">{user.role}:</span>
              <span className="text-gray-600">{user.email}</span>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-500">{user.password}</span>
            </li>
          ))}
        </ul>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-xs text-yellow-800">
            ⏱️ <strong>Note:</strong> This will take ~6 seconds (2 seconds per user) to avoid rate limiting.
          </p>
        </div>
      </div>

      <button
        onClick={seedUsers}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Creating Users...</span>
          </>
        ) : (
          <>
            <UserPlus className="w-5 h-5" />
            <span>Create Test Users</span>
          </>
        )}
      </button>

      {showResults && results.length > 0 && (
        <div className="mt-6 space-y-2">
          <h3 className="font-semibold text-gray-900 mb-3">Results:</h3>
          {results.map((result, index) => (
            <div
              key={index}
              className={`flex items-start space-x-2 p-3 rounded-lg ${
                result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}
            >
              {result.success ? (
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="font-medium text-gray-900">{result.email}</p>
                <p className={`text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
                  {result.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {showResults && !loading && results.length === SEED_USERS.length && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900 font-medium mb-2">✨ Next Steps:</p>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Refresh the page</li>
            <li>Try logging in with any of the test accounts above</li>
            <li>Admin users will see the dashboard</li>
            <li>VIP users can shop and add to cart</li>
          </ol>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-200">
        <details className="text-sm">
          <summary className="cursor-pointer text-gray-600 hover:text-gray-900 font-medium">
            Alternative: Create Users Manually in Supabase Dashboard
          </summary>
          <div className="mt-3 space-y-2 text-xs text-gray-600 bg-gray-50 p-3 rounded">
            <p className="font-medium">If rate limiting persists, create users in Supabase Dashboard:</p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Go to Authentication → Users</li>
              <li>Click "Add User" for each test user</li>
              <li>Then run this SQL to set roles:</li>
            </ol>
            <pre className="bg-gray-800 text-gray-100 p-2 rounded mt-2 overflow-x-auto text-xs">
{`UPDATE profiles SET role = 'admin', full_name = 'Admin User' 
WHERE email = 'admin@supermart.com';

UPDATE profiles SET role = 'vip', full_name = 'VIP Customer' 
WHERE email = 'vip@supermart.com';`}
            </pre>
          </div>
        </details>
      </div>
    </div>
  );
}

