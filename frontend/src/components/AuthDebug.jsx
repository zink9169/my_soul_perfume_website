import React, { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { userAPI } from "../services/api";

const AuthDebug = () => {
  const { user, isAuthenticated, getAccessTokenClaims, getAccessTokenSilently } = useAuth0();
  const [tokenClaims, setTokenClaims] = useState(null);
  const [backendProfile, setBackendProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rawToken, setRawToken] = useState(null);

  useEffect(() => {
    const getClaims = async () => {
      if (isAuthenticated) {
        try {
          const claims = await getAccessTokenClaims();
          setTokenClaims(claims);
          
          // Also get the raw token for debugging
          const token = await getAccessTokenSilently();
          setRawToken(token);
          
          console.log('🔍 Token Claims:', claims);
          console.log('🔍 Raw Token:', token);
        } catch (error) {
          console.error("Error getting token claims:", error);
        }
      }
    };

    getClaims();
  }, [isAuthenticated, getAccessTokenClaims, getAccessTokenSilently]);

  const fetchBackendProfile = async () => {
    setLoading(true);
    try {
      const response = await userAPI.getProfile();
      setBackendProfile(response.data);
    } catch (error) {
      console.error("Error fetching backend profile:", error);
      setBackendProfile({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const checkRBACSettings = () => {
    alert(`
🔧 RBAC Settings Check:

1. Go to Auth0 Dashboard → Applications → APIs
2. Click on your API (e.g., "PERN Stack API")
3. Scroll down to "RBAC Settings"
4. Make sure BOTH are checked:
   ✅ Enable Add Permissions in the Access Token
   ✅ Enable Add Roles in the Access Token
5. Click "Save Changes"

After enabling RBAC, log out and log back in to get a new token with roles.
    `);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Auth Debug</h2>
        <p className="text-gray-600">Please log in to see debug information.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Auth Debug Information</h2>
      
      {/* Quick Actions */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold mb-2">Quick Actions:</h3>
        <div className="space-x-2">
          <button onClick={checkRBACSettings} className="btn btn-sm btn-info">
            Check RBAC Settings
          </button>
          <button onClick={() => window.location.reload()} className="btn btn-sm btn-secondary">
            Refresh Page
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Frontend Auth Data */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Frontend Auth Data</h3>
          
          <div className="bg-gray-50 p-4 rounded">
            <h4 className="font-medium mb-2">User Info:</h4>
            <pre className="text-sm overflow-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>

          <div className="bg-gray-50 p-4 rounded">
            <h4 className="font-medium mb-2">Token Claims:</h4>
            <pre className="text-sm overflow-auto">
              {JSON.stringify(tokenClaims, null, 2)}
            </pre>
          </div>

          <div className="bg-blue-50 p-4 rounded">
            <h4 className="font-medium mb-2">Role Detection:</h4>
            <p><strong>Roles found:</strong> {tokenClaims?.["https://mysoul.com/roles"]?.join(", ") || "None"}</p>
            <p><strong>Is Admin:</strong> {tokenClaims?.["https://mysoul.com/roles"]?.includes("admin") ? "Yes" : "No"}</p>
            <p><strong>Namespace check:</strong> {tokenClaims?.["https://mysoul.com/roles"] ? "✅ Found" : "❌ Not found"}</p>
          </div>

          {rawToken && (
            <div className="bg-yellow-50 p-4 rounded">
              <h4 className="font-medium mb-2">Raw Token (first 50 chars):</h4>
              <p className="text-sm font-mono">{rawToken.substring(0, 50)}...</p>
            </div>
          )}
        </div>

        {/* Backend Auth Data */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Backend Auth Data</h3>
          
          <button
            onClick={fetchBackendProfile}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? "Loading..." : "Fetch Backend Profile"}
          </button>

          {backendProfile && (
            <div className="bg-gray-50 p-4 rounded">
              <h4 className="font-medium mb-2">Backend Response:</h4>
              <pre className="text-sm overflow-auto">
                {JSON.stringify(backendProfile, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Troubleshooting Guide */}
      <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
        <h3 className="font-semibold mb-2">🔧 Troubleshooting Steps:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li><strong>Check RBAC Settings:</strong> Make sure roles are enabled in your API settings</li>
          <li><strong>Log out and back in:</strong> Get a new token with roles included</li>
          <li><strong>Check namespace:</strong> Verify it's "https://mysoul.com/roles"</li>
          <li><strong>Check backend logs:</strong> Look for role detection messages</li>
          <li><strong>Verify role assignment:</strong> Make sure role is actually assigned in Auth0</li>
        </ol>
      </div>

      {/* Common Issues */}
      <div className="mt-4 p-4 bg-red-50 rounded-lg">
        <h3 className="font-semibold mb-2">🚨 Common Issues:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li><strong>RBAC not enabled:</strong> Most common issue - roles won't appear in tokens</li>
          <li><strong>Old token:</strong> Need to log out/in to get new token with roles</li>
          <li><strong>Wrong namespace:</strong> Check if namespace matches between frontend/backend</li>
          <li><strong>Role not assigned:</strong> Verify role is actually assigned to your user</li>
        </ul>
      </div>
    </div>
  );
};

export default AuthDebug; 