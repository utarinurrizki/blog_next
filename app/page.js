export default function Home() {
  const posts = [
    { id: 1, title: "Belajar Next.js dari Nol", excerpt: "Next.js adalah framework front-end open-source berbasis JavaScript untuk membangun aplikasi web yang cepat, skalabel, dan ramah SEO menggunakan React." },
    { id: 2, title: "Kenapa Harus Tailwind CSS?", excerpt: " Karena memungkinkan pengembangan yang lebih cepat dengan pendekatan utility-first, memberikan fleksibilitas desain yang tinggi tanpa batasan komponen siap pakai, serta memastikan konsistensi desain yang terstruktur melalui sistem kelas yang konsisten." },
    { id: 3, title: "Perbedaan React dan Next.js", excerpt: "React adalah library JavaScript untuk membangun antarmuka pengguna (UI), sedangkan Next.js adalah framework yang dibangun di atas React yang menyediakan fitur tambahan seperti server-side rendering (SSR), pembuatan situs statis (static site generation), perutean bawaan, optimasi gambar, dan lainnya untuk aplikasi web yang lebih lengkap dan berkinerja tinggi." },
    { id: 4, title: "Tips Membuat Website Cepat", excerpt: "optimalkan ukuran gambar dan gunakan format yang modern, pilih web hosting yang cepat dan CDN, aktifkan Caching, gunakan tema dan plugin yang ringan, serta kompres file CSS dan JavaScript." },
  ];

  const categories = ["Next.js", "React", "Tailwind CSS", "Frontend", "Tips Coding"];
  const popularPosts = ["Perbedaan React dan Next.js", "Belajar Next.js dari Nol", "Kenapa Harus Tailwind CSS?"];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white py-20 text-center rounded-lg shadow overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        ></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">Selamat Datang di My Blog Utari</h1>
          <p className="text-lg mb-6">
            Tempat berbagi artikel seputar Next.js, React, dan Tailwind CSS
          </p>
          <a
            href="/blog"
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
          >
            Lihat Artikel
          </a>
        </div>
      </section>

      {/* Content Section (Blog + Sidebar) */}
      <section className="mt-12 grid md:grid-cols-3 gap-8">
        {/* Blog List */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-6 text-white">Artikel Terbaru</h2>
          <div className="space-y-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-black">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <a
                  href={`/blog/${post.id}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Baca Selengkapnya →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside>
          {/* Categories */}
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h3 className="text-lg font-bold mb-4 text-black">Kategori</h3>
            <ul className="space-y-2">
              {categories.map((cat, index) => (
                <li key={index}>
                  <a href="#" className="text-black hover:underline">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Posts */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold mb-4 text-black">Artikel Populer</h3>
            <ul className="space-y-2">
              {popularPosts.map((title, index) => (
                <li key={index}>
                  <a href="#" className="text-black hover:underline">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 mt-12 py-6 text-center rounded-lg">
        <p>© {new Date().getFullYear()} My Blog. Semua hak dilindungi.</p>
      </footer>
    </div>
  );
}
