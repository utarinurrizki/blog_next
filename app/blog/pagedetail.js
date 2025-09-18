const posts = [
    { id: 1, title: "Belajar Next.js dari Nol", content: "Next.js itu framework React yang memudahkan pembuatan web modern..." },
    { id: 2, title: "Kenapa Harus Tailwind CSS?", content: "Tailwind bikin styling lebih cepat dan konsisten..." },
    { id: 3, title: "Perbedaan React dan Next.js", content: "React adalah library, sedangkan Next.js adalah framework..." },
  ];
  
  export default function BlogDetail({ params }) {
    const post = posts.find((p) => p.id.toString() === params.id);
  
    if (!post) {
      return <h2>Artikel tidak ditemukan</h2>;
    }
  
    return (
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-3xl font-bold mb-2">{post.title}</h2>
        <p className="text-gray-700">{post.content}</p>
        <a href="/blog" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Kembali ke daftar blog
        </a>
      </div>
    );
  }
  