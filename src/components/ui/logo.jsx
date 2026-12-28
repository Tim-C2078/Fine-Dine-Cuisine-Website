import Image from "next/image";
import { createElement } from "react";

export default function Logo() {
  return createElement(Image, {
    src: "/fine-dine-cuisine-white-text-transparent.png",
    alt: "logo",
    width: 120,
    height: 120,
    className: "cursor-pointer",
  });
}
