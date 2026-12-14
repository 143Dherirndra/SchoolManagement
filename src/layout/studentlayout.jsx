
import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

function StudentLayout() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar role="student" />

      <div className="flex-1 min-w-0">

        <Header
          role="student"
          title="Student Dashboard"
        />

        <main className="p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default StudentLayout;
