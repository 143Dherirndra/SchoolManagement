import React from "react";
import Sidebar from "../../Component/Sidebar";
import Header from "../../Component/Header";
import { Outlet } from "react-router-dom";
import Teachers from "./TeacherDetail";

function MainAdminpage() {
  return (
    <div className="container-fluid">
      <div className="flex">
        <Sidebar />
        <div className="w-screen">
          <Header />
       
           <Outlet></Outlet>
        </div>
        
      </div>
     
    </div>
  );
}

export default MainAdminpage;
