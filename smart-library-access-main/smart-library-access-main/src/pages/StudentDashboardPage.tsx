
import React from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLibrary } from "@/contexts/LibraryContext";
import BorrowedBookCard from "@/components/BorrowedBookCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, BookCheck, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const StudentDashboardPage = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const { getUserBorrowedBooks, getUserPayments } = useLibrary();
  
  // Prepare data that might be needed before any early returns
  const borrowedBooks = getUserBorrowedBooks();
  const currentBorrowedBooks = borrowedBooks.filter(book => !book.returned);
  const returnedBooks = borrowedBooks.filter(book => book.returned);
  const recentPayments = getUserPayments().slice(0, 3); // Get most recent 3 payments
  const totalSpent = getUserPayments().reduce((sum, payment) => sum + payment.amount, 0);
  
  // Calculate if any books are overdue
  const now = new Date();
  const overdueBooks = currentBorrowedBooks.filter(
    book => book.dueDate < now
  );
  
  // Redirect if not authenticated or not a student - moved after all hooks and data preparation
  if (!isAuthenticated || currentUser?.role !== "student") {
    return <Navigate to="/login" />;
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {currentUser.name}</p>
        </div>
      </div>
      
      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{borrowedBooks.length}</div>
              <BookCheck className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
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
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {overdueBooks.length > 0 ? "Please return soon" : "No overdue books"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">All payments</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Payments */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Your latest borrowing transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {recentPayments.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPayments.map(payment => (
                  <TableRow key={payment.id}>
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
                You haven't made any payments yet
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Link to="/payments" className="w-full">
            <Button variant="outline" className="w-full">
              View Full Payment History
            </Button>
          </Link>
        </CardFooter>
      </Card>
      
      {/* Books tabs */}
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="current">
            Currently Borrowed{" "}
            {currentBorrowedBooks.length > 0 && (
              <Badge variant="secondary" className="ml-2">{currentBorrowedBooks.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="history">
            Borrowing History{" "}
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
                Browse the catalog and borrow books to see them here.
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
              <h3 className="text-lg font-medium">No borrowing history</h3>
              <p className="text-muted-foreground mt-2">
                Your borrowing history will appear here.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentDashboardPage;
