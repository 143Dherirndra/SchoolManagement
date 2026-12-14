
import React from "react";
import {
  FaHome,
  FaUserGraduate,
  FaCalendarCheck,
  FaBook,
  FaClipboardList,
  FaGraduationCap,
  FaCalendarAlt,
  FaBullhorn,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
  FaClock,
  FaArrowUp,
  FaBars,
} from "react-icons/fa";

import Sidebar from "../../Component/Sidebar";
import TeacherGraph from "../../Component/Graph/TeacherGraph";
import API from "../../service/api";

// Static design data
// const attendanceData = [
//   { day: "Mon", attendance: 88 },
//   { day: "Tue", attendance: 94 },
//   { day: "Wed", attendance: 85 },
//   { day: "Thu", attendance: 96 },
//   { day: "Fri", attendance: 91 },
//   { day: "Sat", attendance: 98 },
// ];




const weeklyData = [
  { day: "Mon", classes: 4 },
  { day: "Tue", classes: 6 },
  { day: "Wed", classes: 5 },
  { day: "Thu", classes: 7 },
  { day: "Fri", classes: 4 },
  { day: "Sat", classes: 3 },
];

const attendanceSummary = [
  { name: "Present", value: 92 },
  { name: "Absent", value: 8 },
];

const timetable = [
  {
    time: "09:00 AM",
    className: "Class 8-A",
    subject: "Mathematics",
    room: "Room 101",
    color: "bg-blue-100 text-blue-700",
  },
  {
    time: "10:00 AM",
    className: "Class 9-B",
    subject: "Mathematics",
    room: "Room 202",
    color: "bg-purple-100 text-purple-700",
  },
  {
    time: "11:30 AM",
    className: "Class 10-A",
    subject: "Mathematics",
    room: "Room 301",
    color: "bg-green-100 text-green-700",
  },
  {
    time: "01:00 PM",
    className: "Class 7-C",
    subject: "Mathematics",
    room: "Room 105",
    color: "bg-orange-100 text-orange-700",
  },
];

const notices = [
  {
    title: "Monthly Examination",
    message: "Monthly examination will begin from Monday.",
    date: "Today",
    color: "border-blue-500",
  },
  {
    title: "Staff Meeting",
    message: "Staff meeting is scheduled for Friday.",
    date: "Yesterday",
    color: "border-orange-500",
  },
  {
    title: "Holiday Notice",
    message: "School will remain closed on Saturday.",
    date: "2 days ago",
    color: "border-green-500",
  },
];

function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-slate-100 flex">
{/* <Sidebar/> */}
      {/* Main Area */}
      <div  className=" min-h-screen w-full min-w-0">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

          <div className=" ml-64 flex items-center gap-4">
            <button className="text-xl text-slate-600 lg:hidden">
              <FaBars />
            </button>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Dashboard
              </h2>
              <p className="hidden text-sm text-slate-500 sm:block">
                Welcome back to your teacher portal
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="hidden items-center gap-3 rounded-xl bg-slate-100 px-4 py-3 md:flex">
            <FaSearch className="text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-40 bg-transparent text-sm outline-none"
            />
          </div>

          {/* Profile and Notification */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button className="relative text-xl text-slate-600">
              <FaBell />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                R
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Rahul Sharma
                </p>
                <p className="text-xs text-slate-500">
                  Teacher
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="space-y-6 p-4 sm:p-6 lg:p-8">

          {/* Welcome Banner */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-6 text-white sm:p-8">

            <div className="relative z-10">
              <p className="text-sm text-blue-100">
                Sunday, November 29, 2026
              </p>

              <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
                Good Morning, Rahul! 👋
              </h1>

              <p className="mt-2 max-w-xl text-sm text-blue-100 sm:text-base">
                Here's what's happening in your classroom today.
                Stay organized and make learning amazing.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm">
                <FaCalendarAlt />
                Today's Schedule
              </div>
            </div>

            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-white/10" />
          </section>

          {/* Statistics Cards */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {/* Students */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                  <FaUserGraduate className="text-xl" />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-600">
                  <FaArrowUp />
                  12%
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                Total Students
              </p>
              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                120
              </h2>
              <p className="mt-2 text-xs text-slate-400">
                Across 4 assigned classes
              </p>
            </div>

            {/* Classes */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                  <FaBook className="text-xl" />
                </div>

                <span className="rounded-full bg-purple-50 px-2 py-1 text-xs font-semibold text-purple-600">
                  Assigned
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                My Classes
              </p>
              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                04
              </h2>
              <p className="mt-2 text-xs text-slate-400">
                3 classes today
              </p>
            </div>

            {/* Attendance */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <FaCalendarCheck className="text-xl" />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-600">
                  <FaArrowUp />
                  5%
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                Today's Attendance
              </p>
              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                92%
              </h2>
              <p className="mt-2 text-xs text-slate-400">
                110 students present
              </p>
            </div>

            {/* Homework */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                  <FaClipboardList className="text-xl" />
                </div>

                <span className="rounded-full bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-600">
                  Pending
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                Homework Review
              </p>
              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                15
              </h2>
              <p className="mt-2 text-xs text-slate-400">
                Assignments to check
              </p>
            </div>
          </section>

          {/* Graphs */}
        <TeacherGraph/>

          {/* Weekly Classes + Timetable */}
         

        
            {/* Timetable */}
      

          {/* Notices */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Recent Notices
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Latest school announcements
                </p>
              </div>

              <FaBullhorn className="text-xl text-blue-600" />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {notices.map((notice) => (
                <div
                  key={notice.title}
                  className={`rounded-xl border-l-4 ${notice.color} bg-slate-50 p-4`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-800">
                      {notice.title}
                    </h3>

                    <span className="text-xs text-slate-400">
                      {notice.date}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {notice.message}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="py-4 text-center text-sm text-slate-400">
            © 2026 School Management System. Teacher Portal.
          </footer>

        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;
