import { expressjwt } from "express-jwt";
import jwksRsa from "jwks-rsa";
import dotenv from "dotenv";

dotenv.config({ path: '../../.env' });

const namespace = "https://mysoul.com/";

export const checkJwt = expressjwt({
  secret: jwksRsa.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
  }),
  audience: process.env.AUTH0_AUDIENCE,
  issuer: `https://${process.env.AUTH0_DOMAIN}/`,
  algorithms: ["RS256"],
});

export const checkRole = (role) => {
  return (req, res, next) => {
    try {
      // Debug: Log the entire auth object
      console.log('Auth object:', JSON.stringify(req.auth, null, 2));
      
      // Check multiple possible namespace formats
      const roles = 
        req.auth?.[namespace + "roles"] || 
        req.auth?.["https://mysoul.com/roles"] ||
        req.auth?.roles ||
        [];
      
      console.log('User roles:', roles);
      console.log('Required role:', role);
      
      if (roles.includes(role)) {
        console.log('✅ Role check passed');
        next();
      } else {
        console.log('❌ Role check failed');
        res.status(403).json({ 
          error: "Forbidden: You don't have the required role",
          requiredRole: role,
          userRoles: roles,
          message: "Contact your administrator to get the required permissions"
        });
      }
    } catch (error) {
      console.error('Error in role check:', error);
      res.status(500).json({ error: "Internal server error during role check" });
    }
  };
};

// Helper function to get user roles
export const getUserRoles = (req) => {
  return req.auth?.[namespace + "roles"] || 
         req.auth?.["https://mysoul.com/roles"] ||
         req.auth?.roles ||
         [];
};
