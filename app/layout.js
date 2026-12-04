import "./globals.css";

export const metadata = {
  title: "The Monograph",
  description: "Blog website — Bootcamp 5D React daalgavar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
