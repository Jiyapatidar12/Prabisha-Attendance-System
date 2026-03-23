import prabishaLogo from "../../public/image.png";

function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-white py-16 px-6 text-center shadow-sm">
        <div className="max-w-3xl mx-auto">
          <img src={prabishaLogo} alt="Prabisha" className="h-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-3">About Us</h1>
          <p className="text-gray-500 text-lg">
            Prabisha Consulting — empowering organizations with smart attendance
            and workforce management solutions.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-14 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Who We Are</h2>
        <p className="text-gray-500 leading-relaxed">
          Prabisha Consulting is a technology-driven company focused on building
          efficient, reliable, and modern HR and attendance management systems.
          Our Prabisha Attendance System helps organizations track employee
          attendance in real-time using QR code technology — eliminating
          paperwork and manual errors.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-3">Our Mission</h2>
            <p className="text-gray-500 leading-relaxed">
              To simplify workforce management by providing accurate, automated,
              and easy-to-use attendance tracking tools that save time and
              improve productivity.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-3">Our Vision</h2>
            <p className="text-gray-500 leading-relaxed">
              To become the leading provider of smart HR solutions across
              organizations of all sizes — making attendance management
              seamless, transparent, and data-driven.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-14 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "QR-Based Attendance", desc: "Fast and contactless attendance marking using unique QR codes for every employee." },
            { title: "Real-Time Analytics", desc: "Live dashboards with charts showing present, late, and absent records." },
            { title: "Automated Reports", desc: "Daily, monthly reports and warning alerts generated automatically." },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <h3 className="font-semibold text-gray-700 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white py-14 px-6 text-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-3">Get In Touch</h2>
        <p className="text-gray-500 mb-2">Have questions? We'd love to hear from you.</p>
        <a
          href="mailto:info@prabisha.com"
          className="text-blue-600 font-medium hover:underline"
        >
          info@prabisha.com
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-6 text-sm">
        <p>© {new Date().getFullYear()} Prabisha Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default About;
