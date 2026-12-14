// // import React from 'react'
// // import {  ResponsiveContainer, LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   Legend,
// //   Pie,
// //    PieChart,
// //    Cell
// //   } from 'recharts'

// // function WeeklyAttendence() {
// //       // ===============================
// //   // Weekly Attendance Data
// //   // ===============================
// //   const attendanceData = [
// //     { day: "Mon", present: 42, absent: 8, percentage: 84 },
// //     { day: "Tue", present: 45, absent: 5, percentage: 90 },
// //     { day: "Wed", present: 40, absent: 10, percentage: 80 },
// //     { day: "Thu", present: 46, absent: 4, percentage: 92 },
// //     { day: "Fri", present: 44, absent: 6, percentage: 88 },
// //     { day: "Sat", present: 48, absent: 2, percentage: 96 },
// //   ];
// //     const attendanceSummary = [
// //     { name: "Present", value: 48 },
// //     { name: "Absent", value: 2 },
// //   ];
  
// //   const attendanceColors = ["#16A34A", "#EF4444"];
// //   return (
// //        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
  
// //           {/* Weekly Attendance Line Chart */}
// //           <div className="rounded-2xl border bg-white p-5 shadow-sm xl:col-span-2">
  
// //             <div className="mb-6">
// //               <h2 className="text-lg font-bold text-gray-800">
// //                 Weekly Student Attendance
// //               </h2>
  
// //               <p className="mt-1 text-sm text-gray-500">
// //                 Daily attendance percentage
// //               </p>
// //             </div>
  
// //             <div className="h-72 w-full">
  
// //               <ResponsiveContainer width="100%" height="100%">
  
// //                 <LineChart
// //                   data={attendanceData}
// //                   margin={{
// //                     top: 10,
// //                     right: 15,
// //                     left: 0,
// //                     bottom: 5,
// //                   }}
// //                 >
  
// //                   <CartesianGrid
// //                     strokeDasharray="3 3"
// //                     vertical={false}
// //                   />
  
// //                   <XAxis
// //                     dataKey="day"
// //                     axisLine={false}
// //                     tickLine={false}
// //                   />
  
// //                   <YAxis
// //                     domain={[0, 100]}
// //                     tickFormatter={(value) => `${value}%`}
// //                     axisLine={false}
// //                     tickLine={false}
// //                   />
  
// //                   <Tooltip
// //                     formatter={(value) => [
// //                       `${value}%`,
// //                       "Attendance",
// //                     ]}
// //                   />
  
// //                   <Legend />
  
// //                   <Line
// //                     type="monotone"
// //                     dataKey="percentage"
// //                     name="Attendance"
// //                     stroke="#2563EB"
// //                     strokeWidth={3}
// //                     dot={{ r: 5 }}
// //                     activeDot={{ r: 8 }}
// //                   />
  
// //                 </LineChart>
  
// //               </ResponsiveContainer>
  
// //             </div>
// //           </div>
  
// //           {/* Attendance Pie Chart */}
// //           <div className="rounded-2xl border bg-white p-5 shadow-sm">
  
// //             <h2 className="text-lg font-bold text-gray-800">
// //               Attendance Summary
// //             </h2>
  
// //             <p className="mt-1 text-sm text-gray-500">
// //               Today's student status
// //             </p>
  
// //             <div className="mt-4 h-60 w-full">
  
// //               <ResponsiveContainer width="100%" height="100%">
  
// //                 <PieChart>
  
// //                   <Pie
// //                     data={attendanceSummary}
// //                     dataKey="value"
// //                     nameKey="name"
// //                     innerRadius={60}
// //                     outerRadius={90}
// //                     paddingAngle={4}
// //                   >
  
// //                     {attendanceSummary.map((entry, index) => (
// //                       <Cell
// //                         key={entry.name}
// //                         fill={attendanceColors[index]}
// //                       />
// //                     ))}
  
// //                   </Pie>
  
// //                   <Tooltip />
  
// //                 </PieChart>
  
// //               </ResponsiveContainer>
  
// //             </div>
  
// //             <div className="space-y-3">
  
// //               <div className="flex items-center justify-between">
// //                 <span className="flex items-center gap-2 text-sm text-gray-600">
// //                   <span className="h-3 w-3 rounded-full bg-green-500" />
// //                   Present
// //                 </span>
  
// //                 <span className="font-semibold text-gray-800">
// //                   48 Students
// //                 </span>
// //               </div>
  
// //               <div className="flex items-center justify-between">
// //                 <span className="flex items-center gap-2 text-sm text-gray-600">
// //                   <span className="h-3 w-3 rounded-full bg-red-500" />
// //                   Absent
// //                 </span>
  
// //                 <span className="font-semibold text-gray-800">
// //                   2 Students
// //                 </span>
// //               </div>
  
// //             </div>
  
// //           </div>
  
// //         </div>
// //   )
// // }

// // export default WeeklyAttendence


// import React, { useEffect, useState } from "react";
// import API from "../../service/api";

// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Pie,
//   PieChart,
//   Cell,
// } from "recharts";

// function WeeklyAttendence() {
//   const [attendance, setAttendance] = useState([]);



//   // JSON Server se attendance fetch
//   const fetchAttendance = async () => {
//     try {
//       const response = await API.get("/attendance");
//       setAttendance(response.data);
//       console.log(response.data)
//     } catch (error) {
//       console.log("Attendance fetch error:", error);
//     }
//   };

//   useEffect(() => {
//     fetchAttendance();

//     // Attendance submit hone par graph refresh
//     const handleAttendanceUpdate = () => {
//       fetchAttendance();
//     };

//     window.addEventListener(
//       "attendance-updated",
//       handleAttendanceUpdate
//     );

//     return () => {
//       window.removeEventListener(
//         "attendance-updated",
//         handleAttendanceUpdate
//       );
//     };
//   }, []);

//   // Local date ko YYYY-MM-DD format mein banana
//   const getLocalDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
//   };

//   // Current week Monday se start
//   const today = new Date();
//   const todayDate = getLocalDate(today);

//   const monday = new Date(today);
//   const dayNumber = today.getDay();

//   monday.setDate(
//     today.getDate() - (dayNumber === 0 ? 6 : dayNumber - 1)
//   );

//   // Weekly graph data
//   const attendanceData = Array.from(
//     { length: 7 },
//     (_, index) => {
//       const currentDate = new Date(monday);

//       currentDate.setDate(monday.getDate() + index);

//       const formattedDate = getLocalDate(currentDate);

//       const dayRecords = attendance.filter(
//         (item) => item.date === formattedDate
//       );

//       const presentCount = dayRecords.filter(
//         (item) =>
//           item.status?.toLowerCase() === "present"
//       ).length;

//       const absentCount = dayRecords.filter(
//         (item) =>
//           item.status?.toLowerCase() === "absent"
//       ).length;

//       const total = presentCount + absentCount;

//       const percentage =
//         total > 0
//           ? Math.round((presentCount / total) * 100)
//           : 0;

//       return {
//         day: currentDate.toLocaleDateString("en-US", {
//           weekday: "short",
//         }),
//         present: presentCount,
//         absent: absentCount,
//         percentage,
//       };
//     }
//   );

//   // Aaj ki attendance
//   const todayRecords = attendance.filter(
//     (item) => item.date === todayDate
//   );

//   const todayPresent = todayRecords.filter(
//     (item) =>
//       item.status?.toLowerCase() === "present"
//   ).length;

//   const todayAbsent = todayRecords.filter(
//     (item) =>
//       item.status?.toLowerCase() === "absent"
//   ).length;

//   const attendanceSummary = [
//     { name: "Present", value: todayPresent },
//     { name: "Absent", value: todayAbsent },
//   ];

//   const attendanceColors = ["#16A34A", "#EF4444"];

//   return (
//     <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

//       {/* Weekly Attendance Line Chart */}
//       <div className="rounded-2xl border bg-white p-5 shadow-sm xl:col-span-2">

//         <div className="mb-6">
//           <h2 className="text-lg font-bold text-gray-800">
//             Weekly Student Attendance
//           </h2>

//           <p className="mt-1 text-sm text-gray-500">
//             Daily attendance percentage
//           </p>
//         </div>

//         <div className="h-72 w-full">
//           <ResponsiveContainer width="100%" height="100%">

//             <LineChart
//               data={attendanceData}
//               margin={{
//                 top: 10,
//                 right: 15,
//                 left: 0,
//                 bottom: 5,
//               }}
//             >

//               <CartesianGrid
//                 strokeDasharray="3 3"
//                 vertical={false}
//               />

//               <XAxis
//                 dataKey="day"
//                 axisLine={false}
//                 tickLine={false}
//               />

//               <YAxis
//                 domain={[0, 100]}
//                 tickFormatter={(value) => `${value}%`}
//                 axisLine={false}
//                 tickLine={false}
//               />

//               <Tooltip
//                 formatter={(value) => [
//                   `${value}%`,
//                   "Attendance",
//                 ]}
//               />

//               <Legend />

//               <Line
//                 type="monotone"
//                 dataKey="percentage"
//                 name="Attendance"
//                 stroke="#2563EB"
//                 strokeWidth={3}
//                 dot={{ r: 5 }}
//                 activeDot={{ r: 8 }}
//               />

//             </LineChart>

//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* Attendance Pie Chart */}
//       <div className="rounded-2xl border bg-white p-5 shadow-sm">

//         <h2 className="text-lg font-bold text-gray-800">
//           Attendance Summary
//         </h2>

//         <p className="mt-1 text-sm text-gray-500">
//           Today's student status
//         </p>

//         <div className="mt-4 h-60 w-full">
//           <ResponsiveContainer width="100%" height="100%">

//             <PieChart>

//               <Pie
//                 data={attendanceSummary}
//                 dataKey="value"
//                 nameKey="name"
//                 innerRadius={60}
//                 outerRadius={90}
//                 paddingAngle={4}
//               >

//                 {attendanceSummary.map((entry, index) => (
//                   <Cell
//                     key={entry.name}
//                     fill={attendanceColors[index]}
//                   />
//                 ))}

//               </Pie>

//               <Tooltip />

//             </PieChart>

//           </ResponsiveContainer>
//         </div>

//         <div className="space-y-3">

//           <div className="flex items-center justify-between">
//             <span className="flex items-center gap-2 text-sm text-gray-600">
//               <span className="h-3 w-3 rounded-full bg-green-500" />
//               Present
//             </span>

//             <span className="font-semibold text-gray-800">
//               {todayPresent} Students
//             </span>
//           </div>

//           <div className="flex items-center justify-between">
//             <span className="flex items-center gap-2 text-sm text-gray-600">
//               <span className="h-3 w-3 rounded-full bg-red-500" />
//               Absent
//             </span>

//             <span className="font-semibold text-gray-800">
//               {todayAbsent} Students
//             </span>
//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default WeeklyAttendence;




import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import API from "../../service/api";
import { useEffect, useState } from "react";

const attendanceData = [
  { day: "Mon", present: 26, absent: 4 },
  { day: "Tue", present: 28, absent: 2 },
  { day: "Wed", present: 24, absent: 6 },
  { day: "Thu", present: 27, absent: 3 },
  { day: "Fri", present: 25, absent: 5 },
  { day: "Sat", present: 22, absent: 8 },

   
{name: 'Dhirendra Pal', roll: '12', present: 'monday', absent: '', id: 'AOINye1fp5s'}];

export default function WeeklyAttendence() {
  const [first, setfirst] = useState([])

  const data=async()=>{
   const response = await API.get("/attendance");
   let d=response.data
  //  console.log(data)
   setfirst(d)
  }
  // d


  useEffect(()=>{
    data()
  },[])
  return (
    <section className="min-w-0 rounded-xl bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Weekly Student Attendance
      </h2>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={first}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="present" name="Present" fill="#16a34a" />
            <Bar dataKey="absent" name="Absent" fill="#dc2626" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}