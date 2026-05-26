
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLibrary } from "@/contexts/LibraryContext";
import { Navigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Book } from "lucide-react";

const PaymentsPage = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const { getUserPayments, getAllPayments } = useLibrary();

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Get payments based on user role
  const payments = currentUser?.role === "admin" ? getAllPayments() : getUserPayments();
  const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{currentUser?.role === "admin" ? "All Payment History" : "My Payment History"}</h1>
        <p className="text-muted-foreground">
          {currentUser?.role === "admin" 
            ? "View all payments made in the library system" 
            : "View your payment history for borrowed books"}
        </p>
      </div>
      
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-2xl font-bold">Total {currentUser?.role === "admin" ? "Revenue" : "Spent"}</CardTitle>
          <div className="bg-primary/10 p-2 rounded-full">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">${totalAmount.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            {currentUser?.role === "admin"
              ? `From ${payments.length} total transactions`
              : `From ${payments.length} book ${payments.length === 1 ? "borrowing" : "borrowings"}`}
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>
            {currentUser?.role === "admin" 
              ? "All transaction records" 
              : "Your transaction records"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Book</TableHead>
                  {currentUser?.role === "admin" && <TableHead>User</TableHead>}
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>{payment.paymentDate.toLocaleDateString()}</TableCell>
                    <TableCell>{payment.bookTitle}</TableCell>
                    {currentUser?.role === "admin" && <TableCell>{payment.userName}</TableCell>}
                    <TableCell>${payment.amount.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <Book className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium">No payment history</h3>
              <p className="text-muted-foreground mt-2">
                {currentUser?.role === "admin"
                  ? "No payments have been made in the library system yet"
                  : "You haven't made any payments yet"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentsPage;
