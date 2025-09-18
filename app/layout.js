import "./globals.css";

export const metadata = {
  title: "My Blog",
  description: "Blog sederhana dengan Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">My Blog Utari</h1>
          <div className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/blog" className="hover:underline">Blog</a>
          </div>
        </nav>
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
