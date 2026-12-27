import { Shantell_Sans } from "next/font/google";
import Piano from "./piano";
import StringLine from "./string-line";

const handwriting = Shantell_Sans({ subsets: ["latin"], weight: "400" });

export default function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-5 py-16">
      <StringLine />
      <p
        className={`${handwriting.className} text-sm text-(--color-secondary)`}
      >
        I play keyboard. Go on, press something.
      </p>
      <Piano />
      <p className="mt-4 text-xs text-(--color-secondary)">
        Made by Shahu Kor in Dublin
      </p>
    </footer>
  );
}
