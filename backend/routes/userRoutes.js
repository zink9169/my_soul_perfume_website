import express from "express";
import { checkJwt, getUserRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get user profile (protected route - authentication only)
router.get("/profile", checkJwt, (req, res) => {
  try {
    // Get user roles
    const roles = getUserRoles(req);
    
    // req.auth contains the decoded JWT payload
    const userProfile = {
      sub: req.auth.sub,
      email: req.auth.email,
      name: req.auth.name,
      picture: req.auth.picture,
      email_verified: req.auth.email_verified,
      roles: roles,
      isAdmin: roles.includes("admin"),
      // Include full auth object for debugging
      auth: req.auth
    };

    res.json({
      success: true,
      user: userProfile,
    });
  } catch (error) {
    console.error("Error getting user profile:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get user profile",
    });
  }
});

export default router; 