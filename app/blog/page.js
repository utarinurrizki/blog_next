const posts = [
    { id: 1, title: "Belajar Next.js dari Nol", content: "Next.js itu framework React..." },
    { id: 2, title: "Kenapa Harus Tailwind CSS?", content: "Tailwind bikin styling lebih cepat..." },
    { id: 3, title: "Perbedaan React dan Next.js", content: "React adalah library, sedangkan Next.js..." },
  ];
  
  export default function Blog() {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4">Daftar Artikel</h2>
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.id} className="p-4 bg-white rounded shadow">
              <a href={`/blog/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
                {post.title}
              </a>
              <p className="text-gray-600">{post.content.substring(0, 50)}...</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  