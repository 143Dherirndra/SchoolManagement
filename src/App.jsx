import React from "react";
import { Routes, Route } from "react-router-dom";
import { PiStudentBold } from "react-icons/pi";

import About from "./pages/About";
import Home from "./pages/Home";
import Contact from "./pages/Contact";

import AdminRegister from "./module/admin/AdminRegister";

import AdminDashboard from "./module/admin/AdminDashboard";

import StudentDashboard from "./module/student/Studentdashboard";

import MainAdminpage from "./module/admin/MainAdminpage";
import Teachers from "./module/admin/TeacherDetail";
import Settings from "./module/admin/Settings";
import Notice from "./module/admin/Notice";

import TeacherLayOut from "./layout/TeacherLayOut";
import TeacherDashboard from "./pages/teacher/TeacherDashboar";
import Login from "./module/admin/Login";
import Sidebar from "./Component/Sidebar";
import Attendence from "./module/attendence/Attendence";
// import TeacherDashboard from "./pages/teacher/Teacherlist";

function App() {
  return (
    <>
      {/* <Navbar /> */}

      <Routes>
        /* Public Pages */
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/side" element={<Sidebar />} />
        <Route path="/adminDashboard" element={<MainAdminpage />}>
          <Route path="dashboard" element={<AdminDashboard />}></Route>
          <Route path="studashboard" element={<StudentDashboard />}></Route>
          <Route path="teacherDetail" element={<Teachers />}></Route>
          <Route path="settings" element={<Settings />}></Route>
          <Route path="Notice" element={<Notice />}></Route>
        </Route>
        <Route path="/teacherlayout" element={<TeacherLayOut />}>

          <Route path="teacherdashboard" element={<TeacherDashboard />}></Route>
          <Route path="attendece" element={<Attendence />} />
        </Route>
        <Route path="/adminRegister" element={<AdminRegister />} />
        <Route path="/adminLogin" element={<Login />} />
        <Route path="/studentDashboard" element={<StudentDashboard />} />
      </Routes>

      {/* <Footer /> */}
    </>
  );
}

export default App;
