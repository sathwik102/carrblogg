export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          About <span className="text-red-500">CarBlog</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Learn more about who we are, what we do, and why we love cars as much as you do.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div>
          <img
            src="https://source.unsplash.com/600x400/?cars,showroom"
            alt="About CarBlog"
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            CarBlog is a community-driven platform dedicated to bringing the latest updates, reviews, 
            and insights from the world of automobiles. Our passion for cars drives us to deliver 
            authentic and engaging content for car enthusiasts worldwide.
          </p>
          <p className="text-gray-600">
            Whether it's electric vehicles, luxury supercars, or practical daily rides, 
            we cover it all to help you stay informed and inspired.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-100 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our mission is simple: to fuel your passion for cars by delivering high-quality news, 
          in-depth reviews, and exciting stories. We aim to be your go-to source for everything 
          automotive, from the latest innovations to timeless classics.
        </p>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-10">Meet the Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://source.unsplash.com/150x150/?man,portrait"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold">John Doe</h3>
            <p className="text-gray-600">Founder & Editor-in-Chief</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://source.unsplash.com/150x150/?woman,portrait"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold">Jane Smith</h3>
            <p className="text-gray-600">Senior Writer</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://source.unsplash.com/150x150/?car,portrait"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold">Michael Lee</h3>
            <p className="text-gray-600">Photographer</p>
          </div>
        </div>
      </section>
    </main>
  );
}
