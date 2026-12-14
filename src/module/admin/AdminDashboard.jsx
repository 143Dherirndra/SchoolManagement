





import React from "react";
import { useNavigate } from "react-router-dom";

import { FaCartPlus, FaEye } from "react-icons/fa";
import { CiBadgeDollar } from "react-icons/ci";
import { BsGraphUpArrow } from "react-icons/bs";
import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";
import AttendanceChart from "./Attendence";


function AdminDashboard() {

  const navigate = useNavigate();

 
  return (
    <div className="min-h-screen ml-64 bg-gray-100 p-4 md:p-6 ">

      {/* Dashboard Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back! Here is your school overview.
        </p>
      </div>

      {/* First Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

        {/* Welcome Card */}
        <div className="xl:col-span-1 bg-blue-600 text-white rounded-2xl p-6 shadow-md">

          <h2 className="text-xl font-semibold">
            Congratulations!
          </h2>

          <p className="mt-3 text-sm">
            Welcome to your Admin Dashboard.
          </p>

          <h2 className="text-3xl font-bold mt-5">
            School Admin
          </h2>

          <button
            onClick={() => navigate("/admin/student")}
            className="mt-5 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
          >
            View Students
          </button>

        </div>

        {/* Students */}
        <div className="bg-white rounded-2xl p-5 shadow-md">

          <div className="flex justify-between">
            <FaUserGraduate className="text-blue-500 text-2xl" />
            <span className="text-green-500">+12%</span>
          </div>

          <h2 className="text-3xl font-bold mt-6 text-gray-800">
            1,250
          </h2>

          <p className="text-gray-500 mt-2">
            Total Students
          </p>

        </div>

        {/* Teachers */}
        <div className="bg-white rounded-2xl p-5 shadow-md">

          <div className="flex justify-between">
            <FaChalkboardTeacher className="text-purple-500 text-2xl" />
            <span className="text-green-500">+5%</span>
          </div>

          <h2 className="text-3xl font-bold mt-6 text-gray-800">
            65
          </h2>

          <p className="text-gray-500 mt-2">
            Total Teachers
          </p>

        </div>

        {/* Attendance */}
        <div className="bg-white rounded-2xl p-5 shadow-md">

          <div className="flex justify-between">
            <FaEye className="text-orange-500 text-2xl" />
            <span className="text-green-500">+8%</span>
          </div>

          <h2 className="text-3xl font-bold mt-6 text-gray-800">
            92%
          </h2>

          <p className="text-gray-500 mt-2">
            Attendance
          </p>

        </div>

        {/* Fees */}
        <div className="bg-white rounded-2xl p-5 shadow-md">

          <div className="flex justify-between">
            <CiBadgeDollar className="text-green-500 text-3xl" />
            <span className="text-green-500">+21%</span>
          </div>

          <h2 className="text-3xl font-bold mt-6 text-gray-800">
            ₹4.5L
          </h2>

          <p className="text-gray-500 mt-2">
            Fees Collection
          </p>

        </div>

      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-8">

        {/* Attendance Graph */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-md p-5">

          <AttendanceChart />

        </div>

        {/* School Overview */}
        <div className="bg-white rounded-2xl shadow-md p-5">

          <h2 className="text-xl font-semibold text-gray-800">
            School Overview
          </h2>

          <div className="mt-6 space-y-5">

            <div>
              <p className="text-gray-500">
                Total Classes
              </p>

              <h2 className="text-2xl font-bold text-gray-800">
                24
              </h2>
            </div>

            <div>
              <p className="text-gray-500">
                Total Orders
              </p>

              <h2 className="text-2xl font-bold text-gray-800">
                124K
              </h2>
            </div>

            <div>
              <p className="text-gray-500">
                Pending Fees
              </p>

              <h2 className="text-2xl font-bold text-red-500">
                ₹75,000
              </h2>
            </div>

            <button
              onClick={() => navigate("/admin/attendance")}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              View Attendance
            </button>

          </div>

        </div>

      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-8">

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-md p-5">

          <h2 className="text-xl font-semibold text-gray-800">
            Recent Activities
          </h2>

          <div className="mt-5 space-y-4">

            <p className="text-gray-600">
              🎓 New student registered
            </p>

            <p className="text-gray-600">
              👨‍🏫 New teacher added
            </p>

            <p className="text-gray-600">
              📢 New school notice published
            </p>

          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-md p-5">

          <h2 className="text-xl font-semibold text-gray-800">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4 mt-5">

            <button
              onClick={() => navigate("/admin/student")}
              className="bg-blue-100 text-blue-700 p-4 rounded-xl hover:bg-blue-200"
            >
              Add Student
            </button>

            <button
              onClick={() => navigate("/admin/teacher")}
              className="bg-purple-100 text-purple-700 p-4 rounded-xl hover:bg-purple-200"
            >
              Add Teacher
            </button>

            <button
              onClick={() => navigate("/admin/attendance")}
              className="bg-green-100 text-green-700 p-4 rounded-xl hover:bg-green-200"
            >
              Attendance
            </button>

            <button
              onClick={() => navigate("/admin/notice")}
              className="bg-orange-100 text-orange-700 p-4 rounded-xl hover:bg-orange-200"
            >
              Add Notice
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
