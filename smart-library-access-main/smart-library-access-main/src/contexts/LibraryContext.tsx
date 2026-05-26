
import React, { createContext, useContext, useState, ReactNode } from "react";
import { Book, BorrowedBook, Payment } from "@/lib/types";
import { books as initialBooks, borrowedBooks as initialBorrowedBooks } from "@/lib/data";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "./AuthContext";

// Initialize some sample payments
const initialPayments: Payment[] = [
  {
    id: "payment-1",
    userId: "user-2", // student user
    userName: "Jane Student",
    borrowId: "borrow-1",
    bookTitle: "The Great Gatsby",
    amount: 5.99,
    paymentDate: new Date("2025-04-01"),
  },
  {
    id: "payment-2",
    userId: "user-2", // student user
    userName: "Jane Student",
    borrowId: "borrow-2",
    bookTitle: "To Kill a Mockingbird",
    amount: 4.99,
    paymentDate: new Date("2025-04-15"),
  },
];

interface LibraryContextType {
  books: Book[];
  borrowedBooks: BorrowedBook[];
  payments: Payment[];
  addBook: (book: Omit<Book, "id">) => void;
  borrowBook: (bookId: string, dueDate: Date) => void;
  returnBook: (borrowId: string) => void;
  extendDueDate: (borrowId: string, newDueDate: Date) => void;
  getUserBorrowedBooks: () => BorrowedBook[];
  getAllBorrowedBooks: () => BorrowedBook[];
  getUserPayments: () => Payment[];
  getAllPayments: () => Payment[];
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(initialBooks.map(book => ({
    ...book,
    price: book.price || (Math.floor(Math.random() * 10) + 1.99) // Add random price if not present
  })));
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>(initialBorrowedBooks);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const { toast } = useToast();
  const { currentUser } = useAuth();

  const addBook = (bookData: Omit<Book, "id">) => {
    const newBook: Book = {
      ...bookData,
      id: `book-${Date.now()}`,
    };
    
    setBooks(prevBooks => [...prevBooks, newBook]);
    
    toast({
      title: "Book added",
      description: `${newBook.title} has been added to the library`,
    });
  };

  const borrowBook = (bookId: string, dueDate: Date) => {
    if (!currentUser) {
      toast({
        title: "Authentication required",
        description: "Please log in to borrow books",
        variant: "destructive",
      });
      return;
    }

    // Find the book
    const book = books.find(b => b.id === bookId);
    
    if (!book) {
      toast({
        title: "Book not found",
        description: "The requested book could not be found",
        variant: "destructive",
      });
      return;
    }
    
    if (!book.available) {
      toast({
        title: "Book unavailable",
        description: "This book is currently unavailable for borrowing",
        variant: "destructive",
      });
      return;
    }
    
    // Create borrow record
    const newBorrow: BorrowedBook = {
      id: `borrow-${Date.now()}`,
      bookId: bookId,
      userId: currentUser.id,
      borrowDate: new Date(),
      dueDate: dueDate,
      returned: false,
      bookDetails: book,
    };
    
    // Create payment record
    const newPayment: Payment = {
      id: `payment-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      borrowId: newBorrow.id,
      bookTitle: book.title,
      amount: book.price || 4.99,
      paymentDate: new Date(),
    };
    
    // Update borrowed books
    setBorrowedBooks(prev => [...prev, newBorrow]);
    
    // Update payments
    setPayments(prev => [...prev, newPayment]);
    
    // Update book availability
    setBooks(prevBooks => 
      prevBooks.map(b => 
        b.id === bookId ? { ...b, available: false } : b
      )
    );
    
    toast({
      title: "Book borrowed",
      description: `You have borrowed "${book.title}" for $${book.price.toFixed(2)}. Return by ${dueDate.toLocaleDateString()}.`,
    });
  };

  const returnBook = (borrowId: string) => {
    // Find the borrow record
    const borrowRecord = borrowedBooks.find(b => b.id === borrowId);
    
    if (!borrowRecord) {
      toast({
        title: "Record not found",
        description: "The borrow record could not be found",
        variant: "destructive",
      });
      return;
    }
    
    // Find the book
    const book = books.find(b => b.id === borrowRecord.bookId);
    
    if (!book) {
      toast({
        title: "Book not found",
        description: "The book record could not be found",
        variant: "destructive",
      });
      return;
    }
    
    // Create payment record for the return
    const newPayment: Payment = {
      id: `payment-return-${Date.now()}`,
      userId: currentUser?.id || borrowRecord.userId,
      userName: currentUser?.name || "Unknown User",
      borrowId: borrowRecord.id,
      bookTitle: book.title,
      amount: book.price || 4.99,
      paymentDate: new Date(),
    };
    
    // Update payments
    setPayments(prev => [...prev, newPayment]);
    
    // Update borrow record
    setBorrowedBooks(prev => 
      prev.map(b => 
        b.id === borrowId ? { ...b, returned: true } : b
      )
    );
    
    // Make book available again
    setBooks(prevBooks => 
      prevBooks.map(b => 
        b.id === borrowRecord.bookId ? { ...b, available: true } : b
      )
    );
    
    toast({
      title: "Book returned and payment processed",
      description: `Payment of $${book.price.toFixed(2)} processed. Thank you!`,
    });
  };

  const extendDueDate = (borrowId: string, newDueDate: Date) => {
    // Find the borrow record
    const borrowRecord = borrowedBooks.find(b => b.id === borrowId);
    
    if (!borrowRecord) {
      toast({
        title: "Record not found",
        description: "The borrow record could not be found",
        variant: "destructive",
      });
      return;
    }
    
    if (borrowRecord.returned) {
      toast({
        title: "Book already returned",
        description: "This book has already been returned",
        variant: "destructive",
      });
      return;
    }
    
    // Update due date
    setBorrowedBooks(prev => 
      prev.map(b => 
        b.id === borrowId ? { ...b, dueDate: newDueDate } : b
      )
    );
    
    toast({
      title: "Due date extended",
      description: `The due date has been extended to ${newDueDate.toLocaleDateString()}`,
    });
  };

  // Get borrowed books for current user
  const getUserBorrowedBooks = () => {
    if (!currentUser) return [];
    return borrowedBooks.filter(b => b.userId === currentUser.id);
  };

  // Get all borrowed books (for admin)
  const getAllBorrowedBooks = () => {
    return borrowedBooks.map(borrow => {
      // Ensure each borrow has book details
      if (!borrow.bookDetails) {
        const book = books.find(b => b.id === borrow.bookId);
        return { ...borrow, bookDetails: book };
      }
      return borrow;
    });
  };

  // Get payments for current user
  const getUserPayments = () => {
    if (!currentUser) return [];
    return payments.filter(p => p.userId === currentUser.id);
  };

  // Get all payments (for admin)
  const getAllPayments = () => {
    return payments;
  };

  return (
    <LibraryContext.Provider value={{
      books,
      borrowedBooks,
      payments,
      addBook,
      borrowBook,
      returnBook,
      extendDueDate,
      getUserBorrowedBooks,
      getAllBorrowedBooks,
      getUserPayments,
      getAllPayments,
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error("useLibrary must be used within a LibraryProvider");
  }
  return context;
}
