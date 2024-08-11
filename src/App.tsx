import { Header, BookList } from "./components";

export default function App() {
  return (
    <div className="h-dvh bg-gray-900 bg-contain flex flex-col items-center relative">
      <Header />
      <BookList/>
    </div>
  );
}
