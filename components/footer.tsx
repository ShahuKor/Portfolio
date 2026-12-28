import { Shantell_Sans } from "next/font/google";
import { Larp } from "./larp";
import Piano from "./piano";
import StringLine from "./string-line";

const handwriting = Shantell_Sans({ subsets: ["latin"], weight: "400" });

export default function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-5 py-10">
      <StringLine />
      <p
        className={`${handwriting.className} text-sm text-(--color-secondary)`}
      >
        <Larp text="An AI-ready, cloud-native instrument. Every key is an opportunity.">
          I play keyboard. Go on, press something.
        </Larp>
      </p>
      <Piano />
      <p className="mt-4 text-xs text-(--color-secondary)">
        <Larp text="Crafted with intention by Shahu and 40 agents">
          Made by Shahu Kor
        </Larp>
      </p>
    </footer>
  );
}
