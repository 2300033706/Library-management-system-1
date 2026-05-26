import React, { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLibrary } from "@/contexts/LibraryContext";
import { Book, BookCheck, BookPlus, CalendarPlus, CreditCard, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import BorrowedBookCard from "@/components/BorrowedBookCard";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Book as BookType, NewBook } from "@/lib/types";

const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  isbn: z.string().min(1, "ISBN is required"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  coverImage: z.string().min(1, "Cover image URL is required"),
  price: z.preprocess(
    (val) => (val === "" ? 0 : Number(val)),
    z.number().min(0, "Price must be a positive number")
  ),
});

const AdminDashboardPage = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const { books, borrowedBooks, getAllBorrowedBooks, getAllPayments, addBook } = useLibrary();
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Initialize all hooks before any conditional returns
  const form = useForm<z.infer<typeof bookSchema>>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: "",
      author: "",
      isbn: "",
      category: "",
      description: "",
      coverImage: "",
      price: 4.99,
    },
  });
  
  // Prepare data that might be needed before early returns
  const borrowedBooksList = getAllBorrowedBooks();
  const currentBorrowedBooks = borrowedBooksList.filter(book => !book.returned);
  const returnedBooks = borrowedBooksList.filter(book => book.returned);
  const recentPayments = getAllPayments().slice(0, 3); // Get most recent 3 payments
  const totalRevenue = getAllPayments().reduce((sum, payment) => sum + payment.amount, 0);
  
  // Calculate if any books are overdue
  const now = new Date();
  const overdueBooks = currentBorrowedBooks.filter(
    book => book.dueDate < now
  );
  
  function onSubmit(values: z.infer<typeof bookSchema>) {
    // Ensure all required properties are provided for NewBook type
    const newBook: NewBook = {
      title: values.title,
      author: values.author,
      isbn: values.isbn,
      category: values.category,
      description: values.description,
      coverImage: values.coverImage,
      price: values.price,
      available: true,
    };
    
    addBook(newBook);
    form.reset();
    setDialogOpen(false);
  }

  // Redirect if not authenticated or not an admin - moved after all hooks and data preparation
  if (!isAuthenticated || currentUser?.role !== "admin") {
    return <Navigate to="/login" />;
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage library resources</p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="mt-4 md:mt-0">
              <BookPlus className="mr-2 h-4 w-4" /> Add New Book
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Book</DialogTitle>
              <DialogDescription>
                Enter the details of the book you want to add to the library.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Book title" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="author"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Author</FormLabel>
                        <FormControl>
                          <Input placeholder="Author name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="isbn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ISBN</FormLabel>
                        <FormControl>
                          <Input placeholder="ISBN number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Fiction">Fiction</SelectItem>
                            <SelectItem value="Science Fiction">Science Fiction</SelectItem>
                            <SelectItem value="Fantasy">Fantasy</SelectItem>
                            <SelectItem value="Mystery">Mystery</SelectItem>
                            <SelectItem value="Thriller">Thriller</SelectItem>
                            <SelectItem value="Romance">Romance</SelectItem>
                            <SelectItem value="Non-fiction">Non-fiction</SelectItem>
                            <SelectItem value="Biography">Biography</SelectItem>
                            <SelectItem value="History">History</SelectItem>
                            <SelectItem value="Science">Science</SelectItem>
                            <SelectItem value="Self-help">Self-help</SelectItem>
                            <SelectItem value="Classic">Classic</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Description field */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Brief description of the book"
                          className="resize-none"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="coverImage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cover Image URL</FormLabel>
                        <FormControl>
                          <Input placeholder="URL of the book cover image" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Borrowing Price ($)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            step="0.01" 
                            min="0" 
                            placeholder="4.99" 
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <DialogFooter>
                  <Button type="submit">Add Book</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-5 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{books.length}</div>
              <BookCheck className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">In library</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{books.filter(b => b.available).length}</div>
              <BookCheck className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Ready for borrowing</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Currently Borrowed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{currentBorrowedBooks.length}</div>
              <BookCheck className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active loans</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{overdueBooks.length}</div>
              <CalendarPlus className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {overdueBooks.length > 0 ? "Require attention" : "No overdue books"}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">From book borrowing</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Payments */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Latest transactions in the library system</CardDescription>
        </CardHeader>
        <CardContent>
          {recentPayments.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Book</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPayments.map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell>{payment.userName}</TableCell>
                    <TableCell>{payment.bookTitle}</TableCell>
                    <TableCell>${payment.amount.toFixed(2)}</TableCell>
                    <TableCell>{payment.paymentDate.toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-6">
              <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium">No payment history</h3>
              <p className="text-muted-foreground mt-2">
                No payments have been made yet
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Link to="/payments" className="w-full">
            <Button variant="outline" className="w-full">
              View All Payment History
            </Button>
          </Link>
        </CardFooter>
      </Card>
      
      {/* Borrowed Books tabs */}
      <h2 className="text-xl font-semibold mb-4">Borrowed Books Management</h2>
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="current">
            Currently Borrowed{" "}
            {currentBorrowedBooks.length > 0 && (
              <Badge variant="secondary" className="ml-2">{currentBorrowedBooks.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="history">
            Return History{" "}
            {returnedBooks.length > 0 && (
              <Badge variant="secondary" className="ml-2">{returnedBooks.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="current">
          {currentBorrowedBooks.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {currentBorrowedBooks.map(borrowedBook => (
                <BorrowedBookCard key={borrowedBook.id} borrowedBook={borrowedBook} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium">No books currently borrowed</h3>
              <p className="text-muted-foreground mt-2">
                All books are available in the library.
              </p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="history">
          {returnedBooks.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {returnedBooks.map(borrowedBook => (
                <BorrowedBookCard key={borrowedBook.id} borrowedBook={borrowedBook} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium">No return history</h3>
              <p className="text-muted-foreground mt-2">
                Return history will appear here.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboardPage;
