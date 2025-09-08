// src/components/Navbar.jsx
import { useContext, useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../../authContext/AuthContext";

export default function Navbar() {
  const { user, logOut } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logOut();
  };

  const NavLinks = () => (
    <>
      <Link to="/" className="text-gray-700 hover:text-green-700">
        Home
      </Link>
      <Link to="/quotes" className="text-gray-700 hover:text-green-700">
        Quotes
      </Link>
      <Link to="/add-quote" className="text-gray-700 hover:text-green-700">
        Add Quote
      </Link>
      {user?.role === "admin" && (
        <Link to="/pending" className="text-gray-700 hover:text-green-700">
          Pending Quotes
        </Link>
      )}

      {user ? (
        <button
          onClick={handleLogout}
          className="text-red-600 font-semibold hover:underline cursor-pointer"
        >
          Logout
        </button>
      ) : (
        <>
          <Link to="/login" className="text-gray-700 hover:text-green-700">
            Login
          </Link>
          <Link to="/register" className="text-gray-700 hover:text-green-700">
            Register
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-green-700">
              Islamic Quotes
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <NavLinks />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col space-y-2 px-4 py-4">
            <NavLinks />
          </div>
        </div>
      )}
    </nav>
  );
}
