
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLibrary } from "@/contexts/LibraryContext";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DatePicker } from "@/components/DatePicker";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Book, Calendar } from "lucide-react";
import { addDays } from "date-fns";

const BookDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { books, borrowBook } = useLibrary();
  const { currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [borrowDate, setBorrowDate] = useState<Date | undefined>(
    addDays(new Date(), 14)
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Find the book
  const book = books.find(b => b.id === id);
  
  if (!book) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Book Not Found</h1>
        <p className="mb-6">The book you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/browse")}>Browse Books</Button>
      </div>
    );
  }
  
  const handleBorrow = () => {
    if (!borrowDate) return;
    
    borrowBook(book.id, borrowDate);
    setDialogOpen(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Book Cover */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <Card className="overflow-hidden">
            <div className="aspect-[2/3] relative">
              <img 
                src={book.coverImage} 
                alt={`Cover of ${book.title}`} 
                className="w-full h-full object-cover"
              />
              {!book.available && (
                <div className="absolute top-0 right-0 mt-4 mr-4">
                  <Badge variant="destructive" className="text-sm">Borrowed</Badge>
                </div>
              )}
            </div>
          </Card>
        </div>
        
        {/* Book Details */}
        <div className="w-full md:w-2/3 lg:w-3/4">
          <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
          <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-medium">{book.category}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ISBN</p>
              <p className="font-medium">{book.isbn}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="font-medium">
                {book.available ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                    Available
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">
                    Borrowed
                  </Badge>
                )}
              </p>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{book.description}</p>
          </div>
          
          {book.available ? (
            isAuthenticated && currentUser?.role === "student" ? (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full md:w-auto">
                    <Book className="mr-2 h-4 w-4" /> Borrow This Book
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Borrow Book</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-sm mb-6">
                      You're borrowing: <strong>{book.title}</strong>
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Return By
                        </label>
                        <DatePicker 
                          date={borrowDate} 
                          setDate={setBorrowDate} 
                          minDate={addDays(new Date(), 1)}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          <Calendar className="inline h-3 w-3 mr-1" />
                          Standard loan period is 14 days
                        </p>
                      </div>
                      <Button 
                        onClick={handleBorrow} 
                        className="w-full"
                        disabled={!borrowDate}
                      >
                        Confirm Borrow
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ) : !isAuthenticated ? (
              <Button variant="outline" onClick={() => navigate("/login")}>
                Sign in to borrow
              </Button>
            ) : null
          ) : (
            <Button variant="outline" disabled>
              Currently Unavailable
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
