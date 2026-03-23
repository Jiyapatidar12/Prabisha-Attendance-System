import { useState } from "react";
import { MdOutlineEmail, MdOutlineLocationOn, MdOutlinePhone } from "react-icons/md";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-white py-16 px-6 text-center shadow-sm">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Contact Us</h1>
          <p className="text-gray-500 text-lg">
            Have a question or need support? We're here to help.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Info */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold text-gray-700">Get In Touch</h2>
          <div className="flex items-start gap-4">
            <MdOutlineEmail size={28} className="text-blue-500 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Email</p>
              <a href="mailto:info@prabisha.com" className="text-gray-500 hover:text-blue-500">
                info@prabisha.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MdOutlinePhone size={28} className="text-green-500 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Phone</p>
              <p className="text-gray-500">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MdOutlineLocationOn size={28} className="text-red-500 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Address</p>
              <p className="text-gray-500">Prabisha Consulting, New Delhi, India</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          {submitted ? (
            <div className="text-center py-10">
              <p className="text-2xl font-semibold text-green-600 mb-2">Message Sent!</p>
              <p className="text-gray-500">We'll get back to you shortly.</p>
              <button
                className="btn btn-outline mt-6"
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="textarea textarea-bordered w-full"
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-6 text-sm">
        <p>© {new Date().getFullYear()} Prabisha Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Contact;
