export default function ContactPage() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Contact <span className="text-red-500">Us</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Have questions, feedback, or collaboration ideas? We’d love to hear from you!
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <p className="text-gray-600">
            We’re here to answer your questions and discuss exciting opportunities. 
            Reach out to us through any of the following:
          </p>
          <div className="space-y-4">
            <p>
              <span className="font-semibold">📍 Address:</span> 123 Car Street, Auto City, India
            </p>
            <p>
              <span className="font-semibold">📞 Phone:</span> +91 98765 43210
            </p>
            <p>
              <span className="font-semibold">📧 Email:</span> support@carblog.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
