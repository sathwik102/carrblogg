import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Electric Cars",
    description: "Discover the latest innovations in EV technology.",
    image: "https://source.unsplash.com/600x400/?electric-car",
  },
  {
    id: 2,
    name: "Supercars",
    description: "Explore the fastest and most luxurious cars.",
    image: "https://source.unsplash.com/600x400/?supercar",
  },
  {
    id: 3,
    name: "SUVs",
    description: "Family-friendly cars with comfort and power.",
    image: "https://source.unsplash.com/600x400/?suv",
  },
  {
    id: 4,
    name: "Classic Cars",
    description: "Timeless beauties from the golden era of cars.",
    image: "https://source.unsplash.com/600x400/?classic-car",
  },
  {
    id: 5,
    name: "Sports Cars",
    description: "High-performance vehicles built for thrill-seekers.",
    image: "https://source.unsplash.com/600x400/?sports-car",
  },
  {
    id: 6,
    name: "Luxury Cars",
    description: "Premium comfort and advanced automotive engineering.",
    image: "https://source.unsplash.com/600x400/?luxury-car",
  },
];

export default function CategoriesPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-10 text-center">
        Car <span className="text-red-500">Categories</span>
      </h1>

      {/* Categories Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-3">{cat.name}</h2>
              <p className="text-gray-600 mb-4">{cat.description}</p>
              <Link
                href={`/categories/${cat.id}`}
                className="text-red-500 font-semibold hover:underline"
              >
                Explore →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
