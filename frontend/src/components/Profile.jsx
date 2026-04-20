import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import Logout from "./Logout.jsx";

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Profile</h2>
        <Logout />
      </div>
      
      <div className="space-y-4">
        {user?.picture && (
          <div className="flex justify-center">
            <img
              src={user.picture}
              alt="Profile"
              className="w-20 h-20 rounded-full"
            />
          </div>
        )}
        
        <div className="space-y-2">
          <div>
            <label className="text-sm font-medium text-gray-600">Name:</label>
            <p className="text-lg">{user?.name}</p>
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-600">Email:</label>
            <p className="text-lg">{user?.email}</p>
          </div>
          
          {user?.email_verified && (
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-600">Email Verified:</span>
              <span className="badge badge-success">✓</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile; 