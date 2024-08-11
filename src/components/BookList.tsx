import { useContext } from "react";
import Book from "./Book";
import { BooksContext } from "@/context/BookContext";
import { NoBooks } from "./NoBooks";

export default function BookList() {
  const { books } = useContext(BooksContext);

  console.log(books);
  return (
    <div className="flex flex-wrap gap-3 justify-center scroll-smooth bg-gray-900">
      {books.length <= 0 ? (
        <div className="flex flex-col justify-center h-[50dvh]">
          <p className="text-center text-purple-500">No books found</p>
          <NoBooks/>
        </div>
      ) : (
        books.map((book, i) => <Book key={i} title={book.title} totalPages={book.totalPages} pagesRead={book.pagesRead} />)
      )}
    </div>
  );
}
