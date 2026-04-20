# Auth0 Setup Guide for PERN Stack

This guide will help you set up Auth0 authentication for your PERN stack application.

## Prerequisites

1. An Auth0 account (sign up at [auth0.com](https://auth0.com))
2. Your PERN stack application running

## Auth0 Application Setup

### 1. Create Auth0 Application

1. Log in to your Auth0 dashboard
2. Go to **Applications** → **Applications**
3. Click **Create Application**
4. Choose **Single Page Application** (for React frontend)
5. Name your application (e.g., "PERN Stack App")

### 2. Configure Application Settings

In your Auth0 application settings:

#### Allowed Callback URLs:
```
http://localhost:5173,http://localhost:3000
```

#### Allowed Logout URLs:
```
http://localhost:5173,http://localhost:3000
```

#### Allowed Web Origins:
```
http://localhost:5173,http://localhost:3000
```

### 3. Create API

1. Go to **Applications** → **APIs**
2. Click **Create API**
3. Name: "PERN Stack API"
4. Identifier: `https://mysoul.com/api` (or your custom identifier)
5. Signing Algorithm: RS256

### 4. Configure API Settings

In your API settings:

#### Permissions (Scopes):
- `read:products`
- `write:products`
- `delete:products`
- `read:profile`

#### RBAC Settings:
- Enable **Add Permissions in the Access Token**
- Enable **Add Roles in the Access Token**

### 5. Create Roles

1. Go to **User Management** → **Roles**
2. Create the following roles:
   - **admin**: Full access to all features
   - **user**: Basic access

### 6. Create Rules (Optional)

Create a rule to add roles to tokens:

```javascript
function (user, context, callback) {
  const namespace = 'https://mysoul.com/';
  const assignedRoles = (context.authorization || {}).roles || [];

  const idToken = context.idToken;
  const accessToken = context.accessToken;

  idToken[namespace + 'roles'] = assignedRoles;
  accessToken[namespace + 'roles'] = assignedRoles;

  callback(null, user, context);
}
```

## Environment Variables

### Frontend (.env file in frontend directory)

```env
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_AUDIENCE=https://mysoul.com/api
VITE_API_URL=http://localhost:3000/api
```

### Backend (.env file in root directory)

```env
AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_AUDIENCE=https://mysoul.com/api
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret
```

## Testing the Setup

### 1. Start the Backend

```bash
npm run dev
```

### 2. Start the Frontend

```bash
cd frontend
npm run dev
```

### 3. Test Authentication

1. Navigate to `http://localhost:5173`
2. Click "Login" in the navbar
3. You should be redirected to Auth0's login page
4. After successful login, you'll be redirected back to your app
5. Check the profile page to see user information

## Features Implemented

### Frontend
- ✅ Auth0 React SDK integration
- ✅ Login/Logout functionality
- ✅ User profile display
- ✅ Protected routes
- ✅ Automatic token management
- ✅ Role-based access control

### Backend
- ✅ JWT token validation
- ✅ Role-based middleware
- ✅ Protected API endpoints
- ✅ User profile API
- ✅ CORS configuration

## API Endpoints

### Public Endpoints
- `GET /api/products` - Get all products

### Protected Endpoints
- `GET /api/products/:id` - Get product by ID (admin only)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `GET /api/users/profile` - Get user profile
- `GET /api/users/roles` - Get user roles

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure your Auth0 application has the correct callback URLs
2. **Token Validation Errors**: Verify your AUTH0_DOMAIN and AUTH0_AUDIENCE match
3. **Role Not Working**: Check that RBAC is enabled and roles are assigned to users

### Debug Tips

1. Check browser console for Auth0 errors
2. Verify environment variables are loaded correctly
3. Test API endpoints with Postman using valid tokens
4. Check Auth0 logs in the dashboard

## Security Best Practices

1. Always use HTTPS in production
2. Keep your Auth0 secrets secure
3. Implement proper error handling
4. Use role-based access control
5. Regularly rotate secrets
6. Monitor Auth0 logs for suspicious activity

## Next Steps

1. Add more user roles and permissions
2. Implement user registration flows
3. Add social login providers
4. Set up Auth0 Actions for custom logic
5. Implement refresh token rotation
6. Add multi-factor authentication 