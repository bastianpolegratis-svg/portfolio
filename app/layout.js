import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata = {
  title: "Sebastian's Portfolio",
  description: "Sebastian Polegratis personal portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="max-w-3xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}