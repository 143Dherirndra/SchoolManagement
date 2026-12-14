
// import React, { useState } from "react";

// import {
//   FaCalendarCheck,
//   FaUsers,
//   FaUserCheck,
//   FaUserTimes,
//   FaClock,
//   FaSearch,
//   FaDownload
// } from "react-icons/fa";

// function Attendance() {

//   // Today's date
//   const today = new Date().toISOString().split("T")[0];

//   // Attendance data
//   const [attendance, setAttendance] = useState([
//     {
//       id: 1,
//       name: "Rahul Sharma",
//       rollNo: "101",
//       className: "10th",
//       status: "Present"
//     },
//     {
//       id: 2,
//       name: "Priya Verma",
//       rollNo: "102",
//       className: "10th",
//       status: "Absent"
//     },
//     {
//       id: 3,
//       name: "Aman Singh",
//       rollNo: "103",
//       className: "10th",
//       status: "Late"
//     },
//     {
//       id: 4,
//       name: "Neha Gupta",
//       rollNo: "104",
//       className: "10th",
//       status: "Present"
//     },
//     {
//       id: 5,
//       name: "Rohit Kumar",
//       rollNo: "105",
//       className: "9th",
//       status: "Present"
//     },
//     {
//       id: 6,
//       name: "Anjali Verma",
//       rollNo: "106",
//       className: "9th",
//       status: "Absent"
//     }
//   ]);

//   // States
//   const [selectedDate, setSelectedDate] = useState(today);
//   const [selectedClass, setSelectedClass] = useState("All");
//   const [search, setSearch] = useState("");
//   const [saved, setSaved] = useState(false);

//   // Filter attendance
//   const filteredAttendance = attendance.filter((student) => {

//     const matchesClass =
//       selectedClass === "All" ||
//       student.className === selectedClass;

//     const matchesSearch =
//       student.name.toLowerCase().includes(search.toLowerCase()) ||
//       student.rollNo.includes(search);

//     return matchesClass && matchesSearch;
//   });

//   // Attendance statistics
//   const totalStudents = filteredAttendance.length;

//   const presentCount = filteredAttendance.filter(
//     (student) => student.status === "Present"
//   ).length;

//   const absentCount = filteredAttendance.filter(
//     (student) => student.status === "Absent"
//   ).length;

//   const lateCount = filteredAttendance.filter(
//     (student) => student.status === "Late"
//   ).length;

//   // Change attendance status
//   const handleStatusChange = (id, newStatus) => {

//     setAttendance(
//       attendance.map((student) =>
//         student.id === id
//           ? { ...student, status: newStatus }
//           : student
//       )
//     );

//     setSaved(false);
//   };

//   // Save attendance
//   const handleSaveAttendance = () => {
//     setSaved(true);
//     alert("Attendance marked successfully!");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-6">

//       {/* Page Header */}
//       <div className="flex flex-col md:flex-row
//                       justify-between items-start
//                       md:items-center gap-4 mb-8">

//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">
//             Attendance Management
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Track and manage student attendance.
//           </p>
//         </div>

//         <button
//           onClick={handleSaveAttendance}
//           className="flex items-center gap-2
//                      bg-blue-600 text-white
//                      px-5 py-3 rounded-lg
//                      hover:bg-blue-700 transition"
//         >
//           <FaCalendarCheck />
//           Mark Attendance
//         </button>

//       </div>

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2
//                       xl:grid-cols-4 gap-5 mb-8">

//         {/* Total Students */}
//         <div className="bg-white rounded-xl p-5
//                         shadow-sm border border-gray-200">

//           <div className="flex justify-between items-center">

//             <div>
//               <p className="text-gray-500 text-sm">
//                 Total Students
//               </p>

//               <h2 className="text-3xl font-bold
//                              text-gray-800 mt-2">
//                 {totalStudents}
//               </h2>
//             </div>

//             <div className="bg-blue-100 text-blue-600
//                             p-4 rounded-xl">
//               <FaUsers size={24} />
//             </div>

//           </div>
//         </div>

//         {/* Present */}
//         <div className="bg-white rounded-xl p-5
//                         shadow-sm border border-gray-200">

//           <div className="flex justify-between items-center">

//             <div>
//               <p className="text-gray-500 text-sm">
//                 Present
//               </p>

//               <h2 className="text-3xl font-bold
//                              text-green-600 mt-2">
//                 {presentCount}
//               </h2>
//             </div>

//             <div className="bg-green-100 text-green-600
//                             p-4 rounded-xl">
//               <FaUserCheck size={24} />
//             </div>

//           </div>
//         </div>

//         {/* Absent */}
//         <div className="bg-white rounded-xl p-5
//                         shadow-sm border border-gray-200">

//           <div className="flex justify-between items-center">

//             <div>
//               <p className="text-gray-500 text-sm">
//                 Absent
//               </p>

//               <h2 className="text-3xl font-bold
//                              text-red-600 mt-2">
//                 {absentCount}
//               </h2>
//             </div>

//             <div className="bg-red-100 text-red-600
//                             p-4 rounded-xl">
//               <FaUserTimes size={24} />
//             </div>

//           </div>
//         </div>

//         {/* Late */}
//         <div className="bg-white rounded-xl p-5
//                         shadow-sm border border-gray-200">

//           <div className="flex justify-between items-center">

//             <div>
//               <p className="text-gray-500 text-sm">
//                 Late
//               </p>

//               <h2 className="text-3xl font-bold
//                              text-orange-500 mt-2">
//                 {lateCount}
//               </h2>
//             </div>

//             <div className="bg-orange-100 text-orange-600
//                             p-4 rounded-xl">
//               <FaClock size={24} />
//             </div>

//           </div>
//         </div>

//       </div>

//       {/* Attendance Table Card */}
//       <div className="bg-white rounded-xl shadow-sm
//                       border border-gray-200">

//         {/* Filters */}
//         <div className="p-5 md:p-6 border-b
//                         border-gray-200">

//           <div className="flex flex-col lg:flex-row
//                           justify-between gap-4">

//             <div>
//               <h2 className="text-xl font-semibold
//                              text-gray-800">
//                 Student Attendance
//               </h2>

//               <p className="text-sm text-gray-500 mt-1">
//                 Select date and class to manage attendance.
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row gap-3">

//               {/* Date */}
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   setSelectedDate(e.target.value);
//                   setSaved(false);
//                 }}
//                 className="border border-gray-300
//                            rounded-lg px-4 py-2
//                            outline-none
//                            focus:ring-2 focus:ring-blue-500"
//               />

//               {/* Class */}
//               <select
//                 value={selectedClass}
//                 onChange={(e) => setSelectedClass(e.target.value)}
//                 className="border border-gray-300
//                            rounded-lg px-4 py-2
//                            outline-none
//                            focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="All">All Classes</option>
//                 <option value="9th">Class 9th</option>
//                 <option value="10th">Class 10th</option>
//               </select>

//             </div>

//           </div>

//           {/* Search */}
//           <div className="relative max-w-md mt-5">

//             <FaSearch
//               className="absolute left-4 top-4
//                          text-gray-400"
//             />

//             <input
//               type="text"
//               placeholder="Search student name or roll no..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full pl-11 pr-4 py-3
//                          border border-gray-300
//                          rounded-lg outline-none
//                          focus:ring-2 focus:ring-blue-500"
//             />

//           </div>

//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">

//           <table className="w-full text-left">

//             <thead className="bg-gray-50
//                               text-gray-600 text-sm">

//               <tr>
//                 <th className="px-6 py-4">Student</th>
//                 <th className="px-6 py-4">Roll No.</th>
//                 <th className="px-6 py-4">Class</th>
//                 <th className="px-6 py-4">Attendance Status</th>
//               </tr>

//             </thead>

//             <tbody className="divide-y divide-gray-200">

//               {filteredAttendance.map((student) => (

//                 <tr
//                   key={student.id}
//                   className="hover:bg-gray-50 transition"
//                 >

//                   {/* Student */}
//                   <td className="px-6 py-4">

//                     <div className="flex items-center gap-3">

//                       <div className="w-10 h-10
//                                       rounded-full bg-blue-100
//                                       text-blue-700
//                                       flex items-center
//                                       justify-center font-bold">
//                         {student.name.charAt(0)}
//                       </div>

//                       <span className="font-medium
//                                        text-gray-800">
//                         {student.name}
//                       </span>

//                     </div>

//                   </td>

//                   {/* Roll Number */}
//                   <td className="px-6 py-4 text-gray-600">
//                     {student.rollNo}
//                   </td>

//                   {/* Class */}
//                   <td className="px-6 py-4 text-gray-600">
//                     {student.className}
//                   </td>

//                   {/* Status */}
//                   <td className="px-6 py-4">

//                     <select
//                       value={student.status}
//                       onChange={(e) =>
//                         handleStatusChange(
//                           student.id,
//                           e.target.value
//                         )
//                       }
//                       className={`px-3 py-2 rounded-lg
//                         text-sm font-semibold border-0
//                         outline-none cursor-pointer
//                         ${
//                           student.status === "Present"
//                             ? "bg-green-100 text-green-700"
//                             : student.status === "Absent"
//                             ? "bg-red-100 text-red-700"
//                             : "bg-orange-100 text-orange-700"
//                         }`}
//                     >
//                       <option value="Present">Present</option>
//                       <option value="Absent">Absent</option>
//                       <option value="Late">Late</option>
//                     </select>

//                   </td>

//                 </tr>

//               ))}

//               {filteredAttendance.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan="4"
//                     className="text-center py-8 text-gray-500"
//                   >
//                     No students found.
//                   </td>
//                 </tr>
//               )}

//             </tbody>

//           </table>

//         </div>

//         {/* Table Footer */}
//         <div className="flex flex-col sm:flex-row
//                         justify-between items-center
//                         gap-3 p-5 border-t
//                         border-gray-200">

//           <p className="text-sm text-gray-500">
//             Showing {filteredAttendance.length} students
//           </p>

//           <p className="text-sm text-gray-500">
//             Attendance Date: {selectedDate}
//           </p>

//         </div>

//       </div>

//       {/* Save Message */}
//       {saved && (
//         <div className="mt-5 bg-green-100
//                         text-green-700 p-4
//                         rounded-lg">
//           Attendance saved successfully for {selectedDate}.
//         </div>
//       )}

//     </div>
//   );
// }

// export default Attendance;


import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function AttendanceChart() {

  const attendanceData = [
    { month: "Jan", attendance: 85 },
    { month: "Feb", attendance: 89 },
    { month: "Mar", attendance: 92 },
    { month: "Apr", attendance: 87 },
    { month: "May", attendance: 94 },
    { month: "Jun", attendance: 91 }
  ];

  return (
    <div className="bg-white p-5 rounded-xl shadow-md">

      <h2 className="text-xl font-semibold mb-4">
        Monthly Attendance
      </h2>

      <div className="w-full h-72">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={attendanceData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis domain={[0, 100]} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="attendance"
              stroke="#2563eb"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default AttendanceChart;

