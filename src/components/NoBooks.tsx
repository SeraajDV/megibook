import { useLottie } from "lottie-react";
import noBooks from "../assets/no-books.json";

const style = {
  height: 100,
}

export function NoBooks() {
  const options = {
    animationData: noBooks,
    loop: true,
    autoplay: true,
  }

  const {View} = useLottie(options, style);

  return View;
}