import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="text-red-500">CarBlog</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Get the latest car news, reviews, and insights from the automotive world.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-block bg-red-500 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-red-600 transition"
        >
          Explore Blogs
        </Link>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          At CarBlog, we bring you the latest updates from the world of automobiles.
          From electric vehicles to supercars, our goal is to provide high-quality
          news, reviews, and insights for car enthusiasts across the globe.
        </p>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Browse by Category</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🚗 EV Cars</h3>
              <p className="text-gray-600">Discover the latest in electric vehicles and green tech.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏎️ Supercars</h3>
              <p className="text-gray-600">Luxury and performance cars that push the limits.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📰 Reviews</h3>
              <p className="text-gray-600">Honest reviews and test drives of the latest models.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
        <p className="text-gray-600 mb-6">Stay updated with the latest car news and reviews.</p>
        <form className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded-l-lg focus:outline-none border border-gray-300"
          />
          <button
            type="submit"
            className="bg-red-500 text-white px-6 rounded-r-lg hover:bg-red-600 transition"
          >
            Subscribe
          </button>
        </form>
      </section>
    </main>
  );
}
