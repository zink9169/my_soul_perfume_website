# Auth0 Role Assignment Guide - Step by Step

This guide will walk you through exactly how to assign roles to your Auth0 user account.

## 📋 Prerequisites
- Auth0 account with admin access
- Your user account already exists in Auth0

## 🔧 Step 1: Access Auth0 Dashboard

1. Go to [manage.auth0.com](https://manage.auth0.com)
2. Log in with your Auth0 credentials
3. Make sure you're in the correct tenant (check the domain in the URL)

## 🔧 Step 2: Create Roles (if needed)

### Navigate to Roles
1. In the left sidebar, click **User Management**
2. Click **Roles**

### Create Admin Role
1. Click **Create Role** button
2. Fill in the form:
   - **Name**: `admin`
   - **Description**: `Administrator with full access`
3. Click **Create**

### Create User Role (Optional)
1. Click **Create Role** again
2. Fill in the form:
   - **Name**: `user`
   - **Description**: `Regular user with basic access`
3. Click **Create**

## 🔧 Step 3: Find Your User Account

### Navigate to Users
1. In the left sidebar, click **User Management**
2. Click **Users**

### Find Your Account
1. Look for your email address in the user list
2. Click on your email address to open user details

## 🔧 Step 4: Assign Role to Your User

### Access User Roles
1. In your user details page, click the **Roles** tab
2. You should see a list of currently assigned roles (probably empty)

### Assign Admin Role
1. Click **Assign Role** button
2. A modal will open with available roles
3. Select the `admin` role from the list
4. Click **Assign**

### Verify Assignment
1. The `admin` role should now appear in your assigned roles list
2. You should see a success message

## 🔧 Step 5: Configure API for Role Inclusion

### Navigate to API Settings
1. In the left sidebar, click **Applications**
2. Click **APIs**
3. Click on your API (e.g., "PERN Stack API")

### Enable RBAC
1. Scroll down to **RBAC Settings**
2. ✅ Check **Enable Add Permissions in the Access Token**
3. ✅ Check **Enable Add Roles in the Access Token**
4. Click **Save Changes**

## 🔧 Step 6: Test Role Assignment

### Test in Your Application
1. Go to your app: `http://localhost:5173`
2. Log out and log back in (to get a new token with roles)
3. Check the navbar - you should see role badges
4. Visit `/debug` page to see detailed role information

### Test Backend Role Check
1. In the debug page, click "Fetch Backend Profile"
2. Check if roles appear in the backend response

## 🐛 Troubleshooting Common Issues

### Issue 1: "Roles tab not visible"
**Solution**: 
- Make sure you're in the user details page, not the user list
- Check if you have admin permissions in Auth0

### Issue 2: "No roles available to assign"
**Solution**:
- Go to **User Management** → **Roles** and create roles first
- Make sure roles are created before trying to assign them

### Issue 3: "Role assigned but not showing in app"
**Solution**:
- Log out and log back in to get a new token
- Check if RBAC is enabled in your API settings
- Verify the namespace matches: `https://mysoul.com/`

### Issue 4: "Backend can't read roles"
**Solution**:
- Check backend logs for role detection
- Verify the token is being sent correctly
- Make sure the namespace matches between frontend and backend

## 🔍 Debug Commands

### Check User Roles in Auth0
1. Go to **User Management** → **Users**
2. Click on your user
3. Click **Roles** tab
4. Verify roles are listed

### Check API RBAC Settings
1. Go to **Applications** → **APIs**
2. Click your API
3. Scroll to **RBAC Settings**
4. Verify both options are enabled

### Check Token Claims
1. In your app, go to `/debug`
2. Check "Token Claims" section
3. Look for `https://mysoul.com/roles` field

## 📋 Checklist

- [ ] Roles created in Auth0 dashboard
- [ ] Roles assigned to your user account
- [ ] RBAC enabled in API settings
- [ ] Logged out and back in to get new token
- [ ] Frontend shows role badges
- [ ] Backend can read roles from token
- [ ] Admin-only endpoints work

## 🎯 Expected Result

After completing these steps:

1. **Auth0 Dashboard**: Your user shows assigned roles
2. **Frontend**: Navbar displays role badges
3. **Debug Page**: Shows roles in token claims
4. **Backend**: Can read and validate roles
5. **API Access**: Admin-only endpoints work for admin users

## 🆘 Still Having Issues?

If you're still having trouble:

1. **Check Auth0 logs**: Go to **Logs** in Auth0 dashboard
2. **Verify permissions**: Make sure you have admin access to Auth0
3. **Contact support**: Use Auth0 support if needed

Your role-based access control should work perfectly after following these steps! 🎉 