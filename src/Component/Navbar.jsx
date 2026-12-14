
import React from "react";
import { Link } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-8 py-4 shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <Link to="/" className="flex items-center gap-2">
          <FaGraduationCap className="text-3xl" />
          <h1 className="text-2xl font-bold">
            Smart School
          </h1>
        </Link>

        <div className="flex gap-8 items-center">

          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>

          <Link to="/about" className="hover:text-yellow-300">
            About
          </Link>

          <Link to="/contact" className="hover:text-yellow-300">
            Contact
          </Link>
<Link
  to="/adminLogin"
  className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
>
   Login
</Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
