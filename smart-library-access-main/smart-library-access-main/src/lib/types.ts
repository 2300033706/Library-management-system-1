
export type UserRole = "admin" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  description: string;
  coverImage: string;
  available: boolean;
  price: number; // Added price for borrowing
}

export interface BorrowedBook {
  id: string;
  bookId: string;
  userId: string;
  borrowDate: Date;
  dueDate: Date;
  returned: boolean;
  bookDetails?: Book;
}

export interface NewBook {
  title: string;
  author: string;
  isbn: string;
  category: string;
  description: string;
  coverImage: string;
  available: boolean;
  price: number; // Added price for borrowing
}

export interface Payment {
  id: string;
  userId: string;
  userName: string;
  borrowId: string;
  bookTitle: string;
  amount: number;
  paymentDate: Date;
}
