import {
  ShoppingBagIcon,
  SprayCanIcon,
  LogInIcon,
  LogOutIcon,
  UserCircle,
} from "lucide-react";
import React from "react";
import { Link, useResolvedPath } from "react-router-dom";
import ThemeSelector from "./ThemeSelector";
import { useThemeStore } from "../store/useThemeStore";
import { useAuth0 } from "@auth0/auth0-react";

export const Navbar = () => {
  const { pathname } = useResolvedPath();
  const isHomePage = pathname === "/";
  const { theme } = useThemeStore();

  const {
    loginWithRedirect,
    logout,
    isAuthenticated,
    user,
    isLoading,
  } = useAuth0();

  return (
    <div className="bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="navbar px-4 min-h-[4rem] justify-between">
          {/* Logo */}
          <div className="flex-1 lg:flex-none">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2">
                <SprayCanIcon className="size-9 text-primary" />
                <span className="font-semibold font-mono tracking-widest text-2xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Your Soul
                </span>
              </div>
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <ThemeSelector />

            {isHomePage && (
              <div className="indicator">
                <div className="p-2 rounded-full hover:bg-base-200 transition-colors">
                  <ShoppingBagIcon className="size-5" />
                  <span className="badge badge-sm badge-primary indicator-item">
                    8
                  </span>
                </div>
              </div>
            )}

            {!isLoading && (
              <>
                {!isAuthenticated ? (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => loginWithRedirect()}
                  >
                    <LogInIcon className="size-4" />
                    Login
                  </button>
                ) : (
                  <div className="dropdown dropdown-end">
                    <label
                      tabIndex={0}
                      className="btn btn-ghost btn-circle avatar"
                    >
                      {user?.picture ? (
                        <img
                          className="rounded-full w-8 h-8"
                          src={user.picture}
                          alt={user.name}
                        />
                      ) : (
                        <UserCircle className="size-6" />
                      )}
                    </label>
                    <ul
                      tabIndex={0}
                      className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
                    >
                      <li className="text-sm px-2">👋 {user.name}</li>
                      <li>
                        <Link to="/profile" className="text-left">
                          <UserCircle className="size-4" /> Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          className="text-left"
                          onClick={() =>
                            logout({ returnTo: window.location.origin })
                          }
                        >
                          <LogOutIcon className="size-4" /> Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
