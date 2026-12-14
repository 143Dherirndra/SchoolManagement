
import React from "react";
import { Outlet } from "react-router-dom";

// import Sidebar from "../components/admin/Sidebar";
import Header from "../Component/Header";
import Sidebar from "../Component/Sidebar";
// import Header from "../components/admin/Header";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar role="admin" />

      <div className="flex-1 ml-64 min-w-0">

        <Header
          role="admin"
          title="Admin Dashboard"/>

        <main className="p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
