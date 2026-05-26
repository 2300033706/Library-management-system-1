
import { Book, BorrowedBook, User, UserRole } from "./types";

// Sample users
export const users: User[] = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@library.com",
    role: "admin",
  },
  {
    id: "student-1",
    name: "John Student",
    email: "john@student.com",
    role: "student",
  },
];

// Sample books
export const books: Book[] = [
  {
    id: "book-1",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "9780446310789",
    category: "Fiction",
    description: "A powerful story of race, justice, and innocence lost in a small Southern town.",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=687&auto=format&fit=crop",
    available: true,
    price: 4.99,
  },
  {
    id: "book-2",
    title: "1984",
    author: "George Orwell",
    isbn: "9780451524935",
    category: "Science Fiction",
    description: "A dystopian novel that explores themes of totalitarianism and mass surveillance.",
    coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=688&auto=format&fit=crop",
    available: false,
    price: 5.99,
  },
  {
    id: "book-3",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    category: "Fiction",
    description: "A tale of wealth, ambition, and the American Dream in the Roaring Twenties.",
    coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=687&auto=format&fit=crop",
    available: true,
    price: 3.99,
  },
  {
    id: "book-4",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "9780141439518",
    category: "Classic",
    description: "A romantic novel of manners that explores themes of class, marriage, and personal growth.",
    coverImage: "https://images.unsplash.com/photo-1531386450450-969f935bd522?q=80&w=1470&auto=format&fit=crop",
    available: true,
    price: 4.49,
  },
  {
    id: "book-5",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isbn: "9780547928227",
    category: "Fantasy",
    description: "A fantasy adventure novel about a reluctant hobbit who embarks on an epic quest.",
    coverImage: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?q=80&w=735&auto=format&fit=crop",
    available: true,
    price: 6.99,
  },
  {
    id: "book-6",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "9780316769488",
    category: "Fiction",
    description: "A novel about teenage alienation and the loss of innocence.",
    coverImage: "https://images.unsplash.com/photo-1617074172290-682f2daf15d1?q=80&w=697&auto=format&fit=crop",
    available: false,
    price: 4.99,
  },
];

// Sample borrowed books
export const borrowedBooks: BorrowedBook[] = [
  {
    id: "borrow-1",
    bookId: "book-2",
    userId: "student-1",
    borrowDate: new Date("2025-04-15"),
    dueDate: new Date("2025-04-29"),
    returned: false,
    bookDetails: books.find(book => book.id === "book-2"),
  },
  {
    id: "borrow-2",
    bookId: "book-6",
    userId: "student-1",
    borrowDate: new Date("2025-04-20"),
    dueDate: new Date("2025-05-04"),
    returned: false,
    bookDetails: books.find(book => book.id === "book-6"),
  },
];
