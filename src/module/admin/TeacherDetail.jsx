
import React, { useState } from "react";
import {
  FaChalkboardTeacher,
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEnvelope,
  FaPhone,
  FaBook
} from "react-icons/fa";
import Sidebar from "../../Component/Sidebar";
import TeacherChart from "./TeacherCart";

function Teachers() {

  // Dummy Teacher Data
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@school.com",
      phone: "9876543210",
      subject: "Mathematics",
      experience: "5 Years",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@school.com",
      phone: "9876543211",
      subject: "English",
      experience: "3 Years",
      status: "Active"
    },
    {
      id: 3,
      name: "Amit Singh",
      email: "amit@school.com",
      phone: "9876543212",
      subject: "Science",
      experience: "7 Years",
      status: "Inactive"
    }
  ]);

  // Search State
  const [search, setSearch] = useState("");

  // Search Filter
  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(search.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(search.toLowerCase())
  );

  // Delete Teacher
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (confirmDelete) {
      setTeachers(
        teachers.filter((teacher) => teacher.id !== id)
      );
    }
  };

  return (
    
    <div className="min-h-screen bg-gray-100 p-6">
   

      {/* Page Header */}
      <div className="flex flex-col md:flex-row
                      justify-between items-start
                      md:items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Teachers Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your school teachers and their details.
          </p>
        </div>

        <button
          className="mt-4 md:mt-0 flex items-center gap-2
                     bg-blue-600 text-white px-5 py-3
                     rounded-lg hover:bg-blue-700
                     transition"
        >
          <FaPlus />
          Add Teacher
        </button>

      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2
                      lg:grid-cols-3 gap-6 mb-8">

        {/* Total Teachers */}
        <div className="bg-white p-6 rounded-xl shadow-sm
                        border border-gray-200">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Teachers
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {teachers.length}
              </h2>
            </div>

            <div className="bg-blue-100 text-blue-600
                            p-4 rounded-xl">
              <FaChalkboardTeacher size={25} />
            </div>

          </div>
        </div>

        {/* Active Teachers */}
        <div className="bg-white p-6 rounded-xl shadow-sm
                        border border-gray-200">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Active Teachers
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {
                  teachers.filter(
                    (teacher) => teacher.status === "Active"
                  ).length
                }
              </h2>
            </div>

            <div className="bg-green-100 text-green-600
                            p-4 rounded-xl">
              <FaChalkboardTeacher size={25} />
            </div>

          </div>
        </div>

        {/* Inactive Teachers */}
        <div className="bg-white p-6 rounded-xl shadow-sm
                        border border-gray-200">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Inactive Teachers
              </p>

              <h2 className="text-3xl font-bold text-red-600 mt-2">
                {
                  teachers.filter(
                    (teacher) => teacher.status === "Inactive"
                  ).length
                }
              </h2>
            </div>

            <div className="bg-red-100 text-red-600
                            p-4 rounded-xl">
              <FaChalkboardTeacher size={25} />
            </div>

          </div>
        </div>

      </div>
      <TeacherChart teachers={teachers}/>

      {/* Teachers Table Section */}
      <div className="bg-white rounded-xl shadow-sm
                      border border-gray-200">

        {/* Search Header */}
        <div className="p-6 border-b border-gray-200">

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            All Teachers
          </h2>

          <div className="relative max-w-md">

            <FaSearch
              className="absolute left-4 top-4 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by name or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3
                         border border-gray-300
                         rounded-lg outline-none
                         focus:ring-2 focus:ring-blue-500"
            />

          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50 text-gray-600
                              text-sm uppercase">

              <tr>
                <th className="px-6 py-4">Teacher</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Experience</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-200">

              {filteredTeachers.map((teacher) => (

                <tr
                  key={teacher.id}
                  className="hover:bg-gray-50 transition"
                >

                  {/* Teacher Name */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-full
                                      bg-blue-100 text-blue-700
                                      flex items-center justify-center
                                      font-bold text-lg">
                        {teacher.name.charAt(0)}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {teacher.name}
                        </p>

                        <p className="text-sm text-gray-500">
                          ID: TCH-{teacher.id}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4">

                    <p className="flex items-center gap-2
                                  text-sm text-gray-700">
                      <FaEnvelope className="text-gray-400" />
                      {teacher.email}
                    </p>

                    <p className="flex items-center gap-2
                                  text-sm text-gray-500 mt-1">
                      <FaPhone className="text-gray-400" />
                      {teacher.phone}
                    </p>

                  </td>

                  {/* Subject */}
                  <td className="px-6 py-4">

                    <span className="flex items-center gap-2
                                      text-gray-700">
                      <FaBook className="text-blue-500" />
                      {teacher.subject}
                    </span>

                  </td>

                  {/* Experience */}
                  <td className="px-6 py-4 text-gray-700">
                    {teacher.experience}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">

                    <span
                      className={`px-3 py-1 rounded-full
                        text-xs font-semibold
                        ${
                          teacher.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {teacher.status}
                    </span>

                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <button
                        title="Edit Teacher"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaEdit size={18} />
                      </button>

                      <button
                        title="Delete Teacher"
                        onClick={() => handleDelete(teacher.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FaTrash size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredTeachers.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-8 text-gray-500"
                  >
                    No teachers found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="p-4 text-sm text-gray-500
                        border-t border-gray-200">
          Showing {filteredTeachers.length} of {teachers.length} teachers
        </div>

      </div>

    </div>
  );
}

export default Teachers;
