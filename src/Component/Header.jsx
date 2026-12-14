
import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Header({ role = "admin", title }) {

  const userTitle = role === "admin" ? "Administrator" : "Student";

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

      {/* Page Title */}
      <div>
        <h1 className="text-xl font-semibold text-gray-800">
          {title || "School Dashboard"}
        </h1>

        <p className="text-sm text-gray-500">
          Welcome to Smart School
        </p>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-5">

        <button className="text-gray-500 text-xl">
          <FaBell />
        </button>

        <div className="flex items-center gap-3">

          <FaUserCircle className="text-3xl text-blue-800" />

          <div>
            <p className="font-semibold text-gray-800">
              {role === "admin" ? "Admin" : "Student"}
            </p>

            <p className="text-xs text-gray-500">
              {userTitle}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;
