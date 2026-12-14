
import React from "react";
import Sidebar from "../Component/Sidebar";
import { Outlet } from "react-router-dom";

function TeacherLayOut() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 min-w-0">
           
        <main className="p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default TeacherLayOut;
