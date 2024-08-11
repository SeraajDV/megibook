import { AddBookDrawer } from "./AddBookDrawer";
import { Logo } from "./Logo";

export default function Header() {
  return (
    <div className=" w-screen flex justify-center items-center gap-4 py-3 mb-5 bg-gray-900 sticky top-0">
      <Logo />
      <h1 className="text-3xl font-bold text-purple-600">megibook</h1>
      <AddBookDrawer />
    </div>
  )
}