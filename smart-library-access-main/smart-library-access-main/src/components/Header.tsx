
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Book, CreditCard } from "lucide-react";

const Header = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Book className="h-6 w-6 text-primary" />
          <span className="text-xl font-semibold text-primary">LibrarySystem</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/browse" className="text-gray-700 hover:text-primary transition-colors">
            Browse Books
          </Link>
          {isAuthenticated && currentUser?.role === "admin" && (
            <>
              <Link to="/admin" className="text-gray-700 hover:text-primary transition-colors">
                Admin Dashboard
              </Link>
              <Link to="/payments" className="text-gray-700 hover:text-primary transition-colors">
                Payment History
              </Link>
            </>
          )}
          {isAuthenticated && currentUser?.role === "student" && (
            <>
              <Link to="/student" className="text-gray-700 hover:text-primary transition-colors">
                My Dashboard
              </Link>
              <Link to="/payments" className="text-gray-700 hover:text-primary transition-colors">
                My Payments
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center space-x-2">
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="hidden md:inline text-sm text-gray-600">
                Welcome, {currentUser?.name} ({currentUser?.role})
              </span>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/register">
                <Button variant="default">Register</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
