
import React, { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BorrowedBook } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DatePicker } from "./DatePicker";
import { useLibrary } from "@/contexts/LibraryContext";
import { useAuth } from "@/contexts/AuthContext";

interface BorrowedBookCardProps {
  borrowedBook: BorrowedBook;
}

const BorrowedBookCard: React.FC<BorrowedBookCardProps> = ({ borrowedBook }) => {
  const { returnBook, extendDueDate } = useLibrary();
  const { currentUser } = useAuth();
  
  // Set default to 1 week later than current due date
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(borrowedBook.dueDate.getTime() + 7 * 24 * 60 * 60 * 1000) // Default to 1 week later
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  
  const isOverdue = borrowedBook.dueDate < new Date() && !borrowedBook.returned;
  const isAdmin = currentUser?.role === "admin";
  
  const handleExtendDate = () => {
    if (selectedDate) {
      extendDueDate(borrowedBook.id, selectedDate);
      setDialogOpen(false);
    }
  };

  const handleReturnBook = () => {
    setPaymentDialogOpen(true);
  };

  const confirmReturn = () => {
    returnBook(borrowedBook.id);
    setPaymentDialogOpen(false);
  };
  
  const bookDetails = borrowedBook.bookDetails;
  const bookPrice = bookDetails?.price || 0;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="flex">
        <div className="w-1/3 aspect-[2/3] relative">
          {bookDetails?.coverImage && (
            <img 
              src={bookDetails.coverImage} 
              alt={`Cover of ${bookDetails.title}`} 
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <CardContent className="w-2/3 p-4">
          <div className="flex justify-between">
            <h3 className="font-semibold text-lg line-clamp-1">
              {bookDetails?.title || "Book Title"}
            </h3>
            {borrowedBook.returned ? (
              <Badge variant="secondary">Returned</Badge>
            ) : isOverdue ? (
              <Badge variant="destructive">Overdue</Badge>
            ) : (
              <Badge variant="default">Borrowed</Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm">
            {bookDetails?.author || "Unknown Author"}
          </p>
          
          <div className="mt-3 space-y-1">
            <div className="flex items-center space-x-2 text-xs">
              <Calendar className="w-3 h-3" />
              <span>Borrowed: {borrowedBook.borrowDate.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <Calendar className="w-3 h-3" />
              <span>Due: {borrowedBook.dueDate.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <DollarSign className="w-3 h-3" />
              <span>Price: ${bookPrice.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </div>
      
      {!borrowedBook.returned && (
        <CardFooter className="p-3 pt-0 flex gap-2">
          <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleReturnBook}
            >
              Return Book
            </Button>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Payment Confirmation</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                <div className="mb-4">
                  <h3 className="font-medium">Book Details</h3>
                  <p className="text-sm">{bookDetails?.title}</p>
                  <p className="text-sm text-muted-foreground">by {bookDetails?.author}</p>
                </div>
                
                <div className="border-t border-b py-3 my-4">
                  <div className="flex justify-between items-center">
                    <span>Borrowing Fee:</span>
                    <span className="font-medium">${bookPrice.toFixed(2)}</span>
                  </div>
                  {isOverdue && (
                    <div className="flex justify-between items-center text-destructive">
                      <span>Late Fee:</span>
                      <span className="font-medium">$0.00</span>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between items-center font-medium text-lg mb-6">
                  <span>Total:</span>
                  <span>${bookPrice.toFixed(2)}</span>
                </div>
                
                <div className="space-y-2">
                  <Button 
                    onClick={confirmReturn} 
                    className="w-full"
                    variant="default"
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Pay and Return Book
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="secondary" className="w-full">
                Extend Date
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Extend Due Date</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Current due date: {borrowedBook.dueDate.toLocaleDateString()}
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      New Due Date
                    </label>
                    <DatePicker 
                      date={selectedDate} 
                      setDate={setSelectedDate} 
                      minDate={new Date()} // Ensure the minimum date is today
                    />
                  </div>
                  <Button 
                    onClick={handleExtendDate} 
                    className="w-full"
                    disabled={!selectedDate}
                  >
                    Confirm Extension
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </CardFooter>
      )}
    </Card>
  );
};

export default BorrowedBookCard;
