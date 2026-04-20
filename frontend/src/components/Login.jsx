import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const Login = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">You are already logged in!</h2>
        <p>Welcome back!</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>
      <div className="space-y-4">
        <button
          onClick={() => loginWithRedirect()}
          className="btn btn-primary w-full"
        >
          Sign In with Auth0
        </button>
        
        <div className="text-center text-sm text-gray-600">
          <p>Don't have an account?</p>
          <p>Sign up is included with Auth0!</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
