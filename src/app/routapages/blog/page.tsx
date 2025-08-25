import Link from "next/link";

const blogs = [
  {
    id: 1,
    title: "The Future of Electric Cars",
    excerpt: "Electric vehicles are taking over the automotive industry with innovations in battery technology...",
    image: "https://source.unsplash.com/600x400/?electric-car",
  },
  {
    id: 2,
    title: "Top 5 Supercars of 2025",
    excerpt: "Speed, design, and technology — here are the most stunning supercars of this year...",
    image: "https://source.unsplash.com/600x400/?supercar",
  },
  {
    id: 3,
    title: "SUVs vs Sedans: Which is Better?",
    excerpt: "Both SUVs and sedans have their pros and cons. Let’s dive into which one suits you best...",
    image: "https://source.unsplash.com/600x400/?suv,car",
  },
];

export default function BlogPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-10 text-center">
        Latest <span className="text-red-500">Blogs</span>
      </h1>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-3">{blog.title}</h2>
              <p className="text-gray-600 mb-4">{blog.excerpt}</p>
              <Link
                href={`/blog/${blog.id}`}
                className="text-red-500 font-semibold hover:underline"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
