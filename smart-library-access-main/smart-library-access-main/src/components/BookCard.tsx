
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { DollarSign } from "lucide-react";

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="aspect-[2/3] relative overflow-hidden">
        <img 
          src={book.coverImage} 
          alt={`Cover of ${book.title}`} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
        {!book.available && (
          <div className="absolute top-0 right-0 mt-2 mr-2">
            <Badge variant="destructive">Borrowed</Badge>
          </div>
        )}
        <div className="absolute bottom-0 right-0 mb-2 mr-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            {book.price.toFixed(2)}
          </Badge>
        </div>
      </div>
      <CardContent className="pt-4">
        <h3 className="font-semibold text-lg line-clamp-1">{book.title}</h3>
        <p className="text-muted-foreground text-sm">{book.author}</p>
        <p className="text-xs text-gray-500 mt-1">{book.category}</p>
      </CardContent>
      <CardFooter className="pt-0">
        <Link to={`/book/${book.id}`} className="w-full">
          <Button variant="outline" className="w-full">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default BookCard;
