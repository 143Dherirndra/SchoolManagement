
import React from "react";

import {
  FaBullhorn,
  FaSearch,
  FaPlus,
  FaCalendarAlt,
  FaEye,
  FaEdit,
  FaTrash,
  FaBell,
  FaFileAlt
} from "react-icons/fa";

function Notice() {

  // Dummy Notice Data - Only Design
  const notices = [
    {
      id: 1,
      title: "Annual Sports Day",
      description:
        "All students are informed that our school will organize Annual Sports Day next week. Students are requested to participate in different sports activities.",
      category: "Events",
      date: "28 Nov 2026",
      priority: "High",
      status: "Published"
    },
    {
      id: 2,
      title: "Winter Vacation Notice",
      description:
        "The school will remain closed for winter vacation from 20 December to 5 January. Classes will resume according to the regular schedule.",
      category: "Holiday",
      date: "25 Nov 2026",
      priority: "Medium",
      status: "Published"
    },
    {
      id: 3,
      title: "Parent Teacher Meeting",
      description:
        "A parent teacher meeting will be conducted to discuss student performance, academic progress and upcoming examinations.",
      category: "Meeting",
      date: "24 Nov 2026",
      priority: "High",
      status: "Published"
    },
    {
      id: 4,
      title: "Science Exhibition",
      description:
        "Students from classes 9th and 10th are invited to participate in the upcoming science exhibition. Submit your project ideas to your class teacher.",
      category: "Academic",
      date: "22 Nov 2026",
      priority: "Low",
      status: "Draft"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row
                      justify-between items-start
                      md:items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Notice Management
          </h1>

          <p className="text-gray-500 mt-2">
            Create and manage school announcements.
          </p>
        </div>

        <button
          className="flex items-center gap-2
                     bg-blue-600 text-white
                     px-5 py-3 rounded-lg
                     hover:bg-blue-700 transition"
        >
          <FaPlus />
          Create Notice
        </button>

      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2
                      xl:grid-cols-4 gap-5 mb-8">

        {/* Total Notices */}
        <div className="bg-white p-5 rounded-xl
                        border border-gray-200 shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Notices
              </p>

              <h2 className="text-3xl font-bold
                             text-gray-800 mt-2">
                24
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                All announcements
              </p>
            </div>

            <div className="bg-blue-100 text-blue-600
                            p-4 rounded-xl">
              <FaBullhorn size={24} />
            </div>

          </div>
        </div>

        {/* Published */}
        <div className="bg-white p-5 rounded-xl
                        border border-gray-200 shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Published
              </p>

              <h2 className="text-3xl font-bold
                             text-green-600 mt-2">
                18
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Live notices
              </p>
            </div>

            <div className="bg-green-100 text-green-600
                            p-4 rounded-xl">
              <FaBell size={24} />
            </div>

          </div>
        </div>

        {/* Drafts */}
        <div className="bg-white p-5 rounded-xl
                        border border-gray-200 shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Drafts
              </p>

              <h2 className="text-3xl font-bold
                             text-orange-500 mt-2">
                4
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Not published
              </p>
            </div>

            <div className="bg-orange-100
                            text-orange-600 p-4 rounded-xl">
              <FaFileAlt size={24} />
            </div>

          </div>
        </div>

        {/* Archived */}
        <div className="bg-white p-5 rounded-xl
                        border border-gray-200 shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Archived
              </p>

              <h2 className="text-3xl font-bold
                             text-purple-600 mt-2">
                2
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Old notices
              </p>
            </div>

            <div className="bg-purple-100
                            text-purple-600 p-4 rounded-xl">
              <FaCalendarAlt size={24} />
            </div>

          </div>
        </div>

      </div>

      {/* Notice List Section */}
      <div className="bg-white rounded-xl
                      border border-gray-200 shadow-sm">

        {/* Search and Filters */}
        <div className="p-5 md:p-6 border-b
                        border-gray-200">

          <div className="flex flex-col lg:flex-row
                          justify-between gap-4">

            <div>
              <h2 className="text-xl font-semibold
                             text-gray-800">
                All Notices
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Manage your school announcements.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              {/* Search */}
              <div className="relative">

                <FaSearch
                  className="absolute left-4 top-4
                             text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search notices..."
                  className="w-full sm:w-64
                             pl-11 pr-4 py-3
                             border border-gray-300
                             rounded-lg outline-none
                             focus:ring-2
                             focus:ring-blue-500"
                />

              </div>

              {/* Category Filter */}
              <select
                className="border border-gray-300
                           rounded-lg px-4 py-3
                           text-gray-600 outline-none
                           focus:ring-2
                           focus:ring-blue-500"
              >
                <option>All Categories</option>
                <option>Academic</option>
                <option>Events</option>
                <option>Holiday</option>
                <option>Meeting</option>
              </select>

              {/* Status Filter */}
              <select
                className="border border-gray-300
                           rounded-lg px-4 py-3
                           text-gray-600 outline-none
                           focus:ring-2
                           focus:ring-blue-500"
              >
                <option>All Status</option>
                <option>Published</option>
                <option>Draft</option>
              </select>

            </div>

          </div>

        </div>

        {/* Notice Cards */}
        <div className="p-5 md:p-6">

          <div className="grid grid-cols-1
                          xl:grid-cols-2 gap-5">

            {notices.map((notice) => (

              <div
                key={notice.id}
                className="border border-gray-200
                           rounded-xl p-5
                           hover:shadow-md
                           transition duration-300"
              >

                {/* Card Header */}
                <div className="flex justify-between
                                items-start gap-3">

                  <div className="flex items-center gap-3">

                    <div className="bg-blue-100
                                    text-blue-600
                                    p-3 rounded-lg">
                      <FaBullhorn size={20} />
                    </div>

                    <div>
                      <span className="text-xs
                                       text-blue-600
                                       font-semibold">
                        {notice.category}
                      </span>

                      <h3 className="text-lg font-bold
                                     text-gray-800 mt-1">
                        {notice.title}
                      </h3>
                    </div>

                  </div>

                  {/* Status Badge */}
                  <span
                    className={`text-xs font-semibold
                      px-3 py-1 rounded-full
                      ${
                        notice.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                  >
                    {notice.status}
                  </span>

                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm
                              leading-6 mt-4">
                  {notice.description}
                </p>

                {/* Notice Details */}
                <div className="flex flex-wrap
                                items-center gap-4
                                mt-5 pt-4
                                border-t border-gray-100">

                  <div className="flex items-center
                                  gap-2 text-sm
                                  text-gray-500">
                    <FaCalendarAlt />
                    {notice.date}
                  </div>

                  <span
                    className={`text-xs font-semibold
                      px-3 py-1 rounded-full
                      ${
                        notice.priority === "High"
                          ? "bg-red-100 text-red-700"
                          : notice.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                  >
                    {notice.priority} Priority
                  </span>

                </div>

                {/* Action Buttons */}
                <div className="flex justify-between
                                items-center mt-5">

                  <button
                    className="flex items-center gap-2
                                   text-blue-600
                                   text-sm font-semibold
                                   hover:text-blue-800"
                  >
                    <FaEye />
                    View Details
                  </button>

                  <div className="flex items-center gap-3">

                    <button
                      title="Edit Notice"
                      className="text-gray-500
                                     hover:text-blue-600"
                    >
                      <FaEdit size={18} />
                    </button>

                    <button
                      title="Delete Notice"
                      className="text-gray-500
                                     hover:text-red-600"
                    >
                      <FaTrash size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-200
                        text-sm text-gray-500">
          Showing 4 sample notices
        </div>

      </div>

    </div>
  );
}

export default Notice;
