
import React from "react";

function StudentDashboard() {
  return (
    <div>

      <h2 className="text-2xl font-bold text-gray-800">
        My Dashboard
      </h2>

      <p className="text-gray-500 mt-2">
        Welcome to your student portal.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">My Classes</p>
          <h3 className="text-3xl font-bold mt-2 text-blue-800">
            6
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">Attendance</p>
          <h3 className="text-3xl font-bold mt-2 text-green-600">
            92%
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">Notices</p>
          <h3 className="text-3xl font-bold mt-2 text-orange-600">
            3
          </h3>
        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;
