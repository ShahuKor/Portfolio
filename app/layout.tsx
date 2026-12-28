import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LarpProvider } from "@/components/larp";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Shahu Kor | Software Engineer",
  description:
    "Shahu Kor (Shahu Abhay Kor) is a software engineer in Dublin. Work, projects and a blog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <body className={`${inter.className} antialiased dark:bg-black`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LarpProvider>
            <Navbar />
            {children}
          </LarpProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
