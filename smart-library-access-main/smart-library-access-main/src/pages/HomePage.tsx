import React from "react";
import { useLibrary } from "@/contexts/LibraryContext";
import BookCard from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Book, Search } from "lucide-react";

const HomePage = () => {
  const { books } = useLibrary();
  
  // Get the first 6 books for display
  const featuredBooks = books.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Welcome to the Online Library Management System
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Discover, borrow, and manage books easily. Access our vast collection of knowledge with just a few clicks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/browse">
                <Button className="bg-white text-primary hover:bg-gray-100 hover:text-primary">
                  <Search className="mr-2 h-4 w-4" /> Browse Books
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="border-white text-white hover:bg-white/90 hover:text-primary transition-colors">
                  <Book className="mr-2 h-4 w-4" /> Sign In to Borrow
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold">Featured Books</h2>
            <Link to="/browse">
              <Button variant="link">View All Books →</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-8 text-center">User Access</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-secondary rounded-lg p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <Book className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Student Access</h3>
              <p className="text-gray-600 mb-4">
                Browse the collection, borrow books, and manage your borrowed items with ease.
              </p>
              <Link to="/register?role=student">
                <Button>Register as Student</Button>
              </Link>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                <Book className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Admin Access</h3>
              <p className="text-gray-600 mb-4">
                Manage the library catalog, add new books, and monitor borrowing activities.
              </p>
              <Link to="/register?role=admin">
                <Button variant="outline">Register as Admin</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Online Library Management System</h3>
              <p className="text-gray-400">Your gateway to knowledge and reading</p>
            </div>
            <div className="mt-4 md:mt-0">
              <h4 className="text-sm font-semibold mb-2">Quick Links</h4>
              <div className="flex flex-col space-y-1">
                <Link to="/" className="text-gray-400 hover:text-white text-sm">Home</Link>
                <Link to="/browse" className="text-gray-400 hover:text-white text-sm">Browse Books</Link>
                <Link to="/login" className="text-gray-400 hover:text-white text-sm">Login</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 pt-6 text-sm text-gray-400">
            <p>© 2025 Library Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
