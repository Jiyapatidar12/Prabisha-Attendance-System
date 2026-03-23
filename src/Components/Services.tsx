import { LuQrCode } from "react-icons/lu";
import { IoAnalyticsOutline } from "react-icons/io5";
import { MdOutlineAssignmentTurnedIn, MdOutlineEmail } from "react-icons/md";
import { HiOutlineUsers } from "react-icons/hi";
import { BsCalendarCheck } from "react-icons/bs";
import { RiAlarmWarningLine } from "react-icons/ri";

const services = [
  {
    icon: <LuQrCode size={36} className="text-blue-500" />,
    title: "QR Code Attendance",
    desc: "Each employee gets a unique QR code. Admin scans it to instantly mark attendance — no manual entry needed.",
  },
  {
    icon: <IoAnalyticsOutline size={36} className="text-green-500" />,
    title: "Real-Time Analytics",
    desc: "Live pie charts and graphs showing today's, yesterday's, and monthly attendance data at a glance.",
  },
  {
    icon: <MdOutlineAssignmentTurnedIn size={36} className="text-yellow-500" />,
    title: "Auto Late Detection",
    desc: "Check-ins after 9:00 AM are automatically marked as LATE — no manual intervention required.",
  },
  {
    icon: <HiOutlineUsers size={36} className="text-purple-500" />,
    title: "Employee Management",
    desc: "Register, view, and manage all employees from a centralized admin panel with search and filter options.",
  },
  {
    icon: <RiAlarmWarningLine size={36} className="text-red-500" />,
    title: "Warning System",
    desc: "Employees with 3+ late or 5+ absent records are automatically flagged in the warning list.",
  },
  {
    icon: <BsCalendarCheck size={36} className="text-teal-500" />,
    title: "Monthly Reports",
    desc: "Detailed monthly attendance reports with calendar view for each employee — accessible by both admin and employee.",
  },
  {
    icon: <MdOutlineEmail size={36} className="text-orange-500" />,
    title: "Email Notifications",
    desc: "Newly registered employees automatically receive their login credentials via email.",
  },
];

function Services() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-white py-16 px-6 text-center shadow-sm">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Our Services</h1>
          <p className="text-gray-500 text-lg">
            Everything you need to manage employee attendance efficiently —
            automated, accurate, and real-time.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition hover:-translate-y-1"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-14 px-6 text-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-3">
          Ready to get started?
        </h2>
        <p className="text-gray-500 mb-6">
          Login as admin to manage your team or as an employee to track your attendance.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/login" className="btn btn-primary px-8">Employee Login</a>
          <a href="/loginadmin" className="btn btn-outline px-8">Admin Login</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-6 text-sm">
        <p>© {new Date().getFullYear()} Prabisha Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Services;
