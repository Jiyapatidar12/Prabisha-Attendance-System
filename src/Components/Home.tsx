import { useNavigate } from "react-router-dom";
import logo from "../../public/image.png";
import prabishaLogo from "../../public/image.png";
import { LuQrCode } from "react-icons/lu";
import { IoAnalyticsOutline } from "react-icons/io5";
import { MdOutlineAssignmentTurnedIn } from "react-icons/md";
import { HiOutlineUsers } from "react-icons/hi";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-white py-20 px-6 text-center shadow-sm">
        <div className="max-w-3xl mx-auto">
          <img src={prabishaLogo} alt="Prabisha" className="h-20 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Employee Attendance System
          </h1>
          <p className="text-gray-500 text-lg mb-8">
            Fast, accurate and paperless attendance tracking via QR code.
            Real-time reports and analytics for admins.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate("/login")}
              className="btn btn-primary px-8"
            >
              Employee Login
            </button>
            <button
              onClick={() => navigate("/loginadmin")}
              className="btn btn-outline px-8"
            >
              Admin Login
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold text-center text-gray-700 mb-10">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card bg-white shadow-md p-6 text-center hover:shadow-lg transition">
            <LuQrCode size={40} className="mx-auto text-blue-500 mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">QR Attendance</h3>
            <p className="text-sm text-gray-400">
              Every employee gets a unique QR code. Just scan it and attendance
              is marked instantly.
            </p>
          </div>
          <div className="card bg-white shadow-md p-6 text-center hover:shadow-lg transition">
            <IoAnalyticsOutline size={40} className="mx-auto text-green-500 mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">Analytics</h3>
            <p className="text-sm text-gray-400">
              Monthly and daily reports with charts. Present, Late, and Absent
              all in one place.
            </p>
          </div>
          <div className="card bg-white shadow-md p-6 text-center hover:shadow-lg transition">
            <MdOutlineAssignmentTurnedIn
              size={40}
              className="mx-auto text-yellow-500 mb-3"
            />
            <h3 className="font-semibold text-gray-700 mb-1">Auto Late Detection</h3>
            <p className="text-sm text-gray-400">
              Check-ins after 9 AM are automatically marked as LATE.
            </p>
          </div>
          <div className="card bg-white shadow-md p-6 text-center hover:shadow-lg transition">
            <HiOutlineUsers size={40} className="mx-auto text-purple-500 mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">Warning System</h3>
            <p className="text-sm text-gray-400">
              Employees with 3+ late or 5+ absent records are automatically
              added to the warning list.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-center text-gray-700 mb-10">
            How It Works?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Admin Registers Employee
              </h3>
              <p className="text-sm text-gray-400">
                Enter employee name and email from the admin panel. A QR code
                is automatically generated.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Scan QR Code
              </h3>
              <p className="text-sm text-gray-400">
                Use the camera on the attendance page to scan the employee's QR
                code — attendance is marked instantly.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Track Reports
              </h3>
              <p className="text-sm text-gray-400">
                View real-time charts and analytics on the dashboard. Individual
                employee details are also available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-6 text-sm">
        <p>© {new Date().getFullYear()} Prabisha Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
