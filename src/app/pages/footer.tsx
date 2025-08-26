import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 mt-150">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Car<span className="text-red-500">Blog</span>
          </h2>
          <p className="mt-3 text-sm">
            Stay updated with the latest car news, reviews, and insights from the automotive world.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-red-400">Home</Link></li>
            <li><Link href="/blog" className="hover:text-red-400">Blog</Link></li>
            <li><Link href="/about" className="hover:text-red-400">About</Link></li>
            <li><Link href="/contact" className="hover:text-red-400">Contact</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Subscribe</h3>
          <p className="text-sm mb-3">Get the latest updates directly to your inbox.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter  your  email"
              className="w-full px-3 py-2 rounded-l-md focus:outline-none text-black"
            />
            <button
              type="submit"
              className="bg-red-500 px-4 py-2 rounded-r-md hover:bg-red-600 text-white"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CarBlog. All rights reserved.
      </div>
    </footer>
  );
}
