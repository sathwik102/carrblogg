"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // install lucide-react for icons

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Car<span className="text-red-500">Blog</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/routapages/home" className="hover:text-red-400">Home</Link>
          <Link href="/routapages/blog" className="hover:text-red-400">Blog</Link>
          <Link href="/routapages/about" className="hover:text-red-400">About</Link>
          <Link href="/routapages/contact" className="hover:text-red-400">Contact</Link>
          <Link href="/routapages/categories" className="hover:text-red-400">Categories</Link>
          <Link href="/routapages/campaign" className="hover:text-red-400">campaign</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 px-6 pb-4 space-y-3">
          <Link href="routapages/home" className="block hover:text-red-400" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="routapages/blogs" className="block hover:text-red-400" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link href="/about" className="block hover:text-red-400" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/contact" className="block hover:text-red-400" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
}
