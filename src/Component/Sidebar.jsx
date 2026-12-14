import React, { useEffect, useState } from "react";
import { AdminSideData } from "../data";
import { TeacherSide } from "../data";
import { StudentSide } from "../data";
import {
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaSchool,
  FaCalendarCheck,
  FaBook,
  FaUser,
  FaBullhorn,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Sidebar() {
  const [first, setfirst] = useState([]);

  function checkuser(){
    let a=localStorage.getItem("userrole");
   console.log(a);
   if(a==="admin"){
    setfirst(AdminSideData)
   }else if(a==="teacher"){
     setfirst(TeacherSide)
   } else{
    setfirst(StudentSide)
   }


  }
  useEffect(()=>{
    checkuser()
  },[])


   

  return (
    <aside className="fixed top-0 left-0 z-30 w-64 h-screen bg-blue-950 text-white overflow-y-auto">
      {/* Logo Section */}
      <div className="p-6 border-b border-blue-800">
        <h2 className="text-2xl font-bold tracking-wide">Smart School</h2>

        <p className="text-sm text-blue-300 mt-2">Admin Panel</p>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {/* Dashboard */}

     {first.map((d) => {
  const Icon = d.icon;

  return (
    <li key={d.route}>
      <Link
        to={d.route}
        className="flex items-center mt-2.5 gap-3 px-4 py-3 rounded-lg bg-blue-700 border hover:border-red-500 text-white cursor-pointer"
      >
        <Icon className="text-2xl" />
        <span>{d.name}</span>
      </Link>
    </li>
  );
})}
          {/* Students */}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="px-4 mt-8">
        <div className="border-t border-blue-800 pt-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-300 hover:bg-red-500/10 cursor-pointer transition">
            <FaSignOutAlt className="text-lg" />

            <span>Logout</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
