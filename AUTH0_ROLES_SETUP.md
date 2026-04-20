# Auth0 Roles Setup Guide

This guide will help you configure Auth0 to include roles in your access tokens so that role-based access control works properly.

## 🔧 Step 1: Create Roles in Auth0

### 1. Go to Auth0 Dashboard
1. Log in to your Auth0 dashboard
2. Navigate to **User Management** → **Roles**

### 2. Create Admin Role
1. Click **Create Role**
2. **Name**: `admin`
3. **Description**: `Administrator with full access`
4. Click **Create**

### 3. Create User Role (Optional)
1. Click **Create Role** again
2. **Name**: `user`
3. **Description**: `Regular user with basic access`
4. Click **Create**

## 🔧 Step 2: Assign Roles to Users

### 1. Go to Users
1. Navigate to **User Management** → **Users**
2. Click on your user account

### 2. Assign Admin Role
1. Click the **Roles** tab
2. Click **Assign Role**
3. Select the `admin` role
4. Click **Assign**

## 🔧 Step 3: Configure API to Include Roles

### 1. Go to API Settings
1. Navigate to **Applications** → **APIs**
2. Click on your API (e.g., "PERN Stack API")

### 2. Enable RBAC Settings
1. Scroll down to **RBAC Settings**
2. ✅ **Enable Add Permissions in the Access Token**
3. ✅ **Enable Add Roles in the Access Token**
4. Click **Save Changes**

## 🔧 Step 4: Create Auth0 Action (Optional but Recommended)

### 1. Go to Actions
1. Navigate to **Actions** → **Flows**
2. Click on **Login**

### 2. Create New Action
1. Click **Build Custom**
2. **Name**: `Add Roles to Token`
3. Click **Create**

### 3. Add Code
Replace the default code with:

```javascript
exports.onExecutePostLogin = async (event, api) => {
  const namespace = 'https://mysoul.com/';
  
  // Get user's roles
  const assignedRoles = (event.authorization || {}).roles || [];
  
  // Add roles to ID token
  api.idToken.setCustomClaim(`${namespace}roles`, assignedRoles);
  
  // Add roles to access token
  api.accessToken.setCustomClaim(`${namespace}roles`, assignedRoles);
  
  console.log('Roles added to token:', assignedRoles);
};
```

### 4. Deploy Action
1. Click **Deploy**
2. Go back to **Login** flow
3. Drag your action to the flow
4. Click **Apply**

## 🔧 Step 5: Test Your Setup

### 1. Start Your Application
```bash
# Backend
npm run dev

# Frontend
cd frontend
npm run dev
```

### 2. Test Role Detection
1. Go to `http://localhost:5173/debug`
2. Log in with your user account
3. Check the "Token Claims" section
4. You should see roles in the token

### 3. Test Backend Role Check
1. In the debug page, click "Fetch Backend Profile"
2. Check the backend response for roles

## 🔧 Step 6: Verify Role-Based Access

### Test Admin-Only Endpoints
Try accessing these endpoints with and without admin role:

- `GET /api/products/:id` (requires admin)
- `POST /api/products` (requires admin)
- `PUT /api/products/:id` (requires admin)
- `DELETE /api/products/:id` (requires admin)

### Expected Behavior
- **With admin role**: ✅ Success (200 OK)
- **Without admin role**: ❌ Forbidden (403)

## 🐛 Troubleshooting

### Problem: No roles in token
**Solution**: 
1. Check RBAC settings are enabled in your API
2. Verify roles are assigned to your user
3. Check the Auth0 Action is deployed and active

### Problem: Backend can't read roles
**Solution**:
1. Check the namespace matches: `https://mysoul.com/`
2. Verify the token is being sent correctly
3. Check backend logs for role detection

### Problem: Frontend shows no roles
**Solution**:
1. Check browser console for token claims
2. Verify the namespace in frontend code
3. Make sure you're using `getAccessTokenClaims()`

## 🔍 Debug Commands

### Check Token in Browser Console
```javascript
// In browser console after login
const { getAccessTokenClaims } = useAuth0();
const claims = await getAccessTokenClaims();
console.log('Roles:', claims['https://mysoul.com/roles']);
```

### Check Backend Token
```bash
# Use curl to test protected endpoint
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:3000/api/users/debug
```

## 📋 Checklist

- [ ] Roles created in Auth0
- [ ] Roles assigned to users
- [ ] RBAC enabled in API settings
- [ ] Auth0 Action deployed (optional)
- [ ] Frontend shows roles in navbar
- [ ] Backend accepts admin-only requests
- [ ] Backend rejects non-admin requests

## 🎯 Expected Result

After completing this setup:

1. **Frontend**: User dropdown shows role badges
2. **Backend**: Admin-only endpoints work for admin users
3. **Debug Page**: Shows roles in both frontend and backend data
4. **API Calls**: Include proper authorization headers

Your role-based access control should now work perfectly! 🎉 