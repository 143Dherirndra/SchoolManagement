
import React, { use, useEffect, useState } from "react";

import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";
import WeeklyAttendence from "./WeeklyAttendence";
import WeeklyTimeTable from "./WeeklyTimeTable";
import SubjectWiseGraph from "./SubjectWiseGraph";
import API from "../../service/api";

function TeacherGraph() {

  
  const [TotlStu, setTotlStu] = useState([])
  const [first, setfirst] = useState()
 const [first1, setfirstT] = useState()
  // ===============================
  // Attendance Summary
  // ===============================



  // ===============================

  // ===============================

  // ===============================
  // Today's Timetable
  // ===============================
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
      subject: "Science",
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
      subject: "English",
      room: "Room 105",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  const data=async()=>{
      const res= await API.get("/attendance");
     let k= res.data;
     setTotlStu(res.data);
     let tot=k[(k.length-1)].present
     let abs=k[(k.length-1)].absent
     console.log(abs)
     setfirst(tot);
     setfirstT(abs);
    
  }
  useEffect(()=>{
    data();
  },[])
 
  console.log(first);
//  console.log(first1)
  return (
    <div className="min-h-screen space-y-6 bg-gray-100 p-4 sm:p-6">

      {/* Dashboard Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Teacher Analytics
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Student attendance, timetable and performance overview
        </p>
      </div>

      {/* ===============================
          Summary Cards
      =============================== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Students */}
        <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">

          <div>
            <p className="text-sm text-gray-500">
              Total Students
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-800">
              {first+first1}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Assigned students
            </p>
          </div>

          <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
            <FaUsers className="text-2xl" />
          </div>

        </div>

        {/* Present Students */}
        <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">

          <div>
            <p className="text-sm text-gray-500">
              Present Today
            </p>

            
           <h1 className="text-2xl font-bold text-green-700">{first}</h1>
           

          

            <p className="mt-1 text-xs text-gray-400">
              96% attendance
            </p>
          </div>

          <div className="rounded-xl bg-green-100 p-4 text-green-600">
            <FaUserCheck className="text-2xl" />
          </div>

        </div>

        {/* Absent Students */}
        <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">

          <div>
            <p className="text-sm text-gray-500">
              Absent Today
            </p>

            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {first1}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              4% absent
            </p>
          </div>

          <div className="rounded-xl bg-red-100 p-4 text-red-500">
            <FaUserTimes className="text-2xl" />
          </div>

        </div>

        {/* Weekly Classes */}
        <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">

          <div>
            <p className="text-sm text-gray-500">
              Weekly Classes
            </p>

            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              30
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Scheduled classes
            </p>
          </div>

          <div className="rounded-xl bg-purple-100 p-4 text-purple-600">
            <FaChalkboardTeacher className="text-2xl" />
          </div>

        </div>

      </div>

      {/* ===============================
          Weekly Attendance + Pie Chart
      =============================== */}
      <WeeklyAttendence/>
 

      {/* ===============================
          Weekly Timetable Graph
      =============================== */}
      <WeeklyTimeTable/>
     
      {/* ===============================
          Subject Performance Graph
      =============================== */}
      <SubjectWiseGraph/>
    

      {/* ===============================
          Today's Timetable Cards
      =============================== */}
      <div className="rounded-2xl border bg-white p-5 shadow-sm">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Today's Timetable
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your scheduled classes
            </p>
          </div>

          <FaCalendarAlt className="text-2xl text-blue-600" />

        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {timetable.map((item) => (

            <div
              key={item.time}
              className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 transition hover:shadow-md sm:flex-row sm:items-center"
            >

              {/* Time and Room */}
              <div className="flex items-center gap-3">

                <div className="rounded-lg bg-gray-100 p-3 text-gray-600">
                  <FaClock className="text-xl" />
                </div>

                <div>
                  <p className="font-semibold text-gray-800">
                    {item.time}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {item.room}
                  </p>
                </div>

              </div>

              {/* Class Details */}
              <div>

                <span
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${item.color}`}
                >
                  {item.className}
                </span>

                <p className="mt-2 font-medium text-gray-700">
                  {item.subject}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default TeacherGraph;
