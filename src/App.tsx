import { Header, BookList } from "./components";

export default function App() {
  return (
    <div className="h-screen bg-gray-900 flex flex-col items-center p-1">
      <Header />
      <BookList/>
    </div>
  );
}
