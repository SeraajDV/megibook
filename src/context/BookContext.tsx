import {
  createContext,
  ReactNode,
  useEffect,
  useState,
} from "react";

export type Book = {
  title: string;
  totalPages: number;
  pagesRead: number;
};

export interface IBooksContext {
  books: Book[];
  addBook: (book: Book) => void;
}

const defaultState = {
  books: [],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  addBook: (book: Book) => {},
} as IBooksContext;

export const BooksContext = createContext(defaultState);

type BooksProviderProps = {
  children: ReactNode;
};

const initBooks: Book[] = []

const getInitialState = () => {
  const books = localStorage.getItem("books");
  return books ? JSON.parse(books) : initBooks;
}

export default function BooksProvider({ children }: BooksProviderProps) {
  const [books, setBooks] = useState<Book[]>(getInitialState);

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (book: Book): void => {
    setBooks([...books, book]);
  }

  return (
    <BooksContext.Provider value={{ books, addBook }}>
      {children}
    </BooksContext.Provider>
  );
}
