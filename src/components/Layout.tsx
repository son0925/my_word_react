import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div>
      <Header/>
      <main className="flex-1 p-4">{children}</main>
      <Footer/>
    </div>
  )
}