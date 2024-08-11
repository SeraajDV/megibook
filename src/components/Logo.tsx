import { useLottie } from "lottie-react";
import megibookLogo from "../assets/megibook-logo.json";

const style = {
  height: 30,
}

export function Logo() {
  const options = {
    animationData: megibookLogo,
    loop: true,
    autoplay: true,
  }

  const {View} = useLottie(options, style);

  return View;
}