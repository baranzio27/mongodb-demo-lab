import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "MongoDB Demo Lab",
  description: "MongoDB Pre-Sales Demo Environment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">

        <Navbar />

        <div className="flex-1">
          {children}
        </div>

        <Footer />

      </body>
    </html>
  );
}