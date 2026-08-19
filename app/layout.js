import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Janis Anup | Portfolio",
  description: "Personal portfolio of Janis Anup, software developer and data analytics student.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body className="flex min-h-screen flex-col"><Navbar /><main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">{children}</main><Footer /></body></html>;
}
