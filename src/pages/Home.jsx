
import React from "react";
import { Link } from "react-router-dom";
import { FaGraduationCap, FaBookOpen, FaUsers } from "react-icons/fa";
import Navbar from "../Component/Navbar";

function Home() {
  return (
    <div>
      <Navbar/>

      {/* Hero Section */}
      <section className="bg-blue-50 py-24 px-8">

        <div className="max-w-7xl mx-auto text-center">

          <h1 className="text-5xl font-bold text-blue-900 mb-6">
            Welcome to Smart School
          </h1>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            A modern school management system to manage
            students, teachers, attendance and education.
          </p>

          <Link
            to="/about"
            className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
          >
            Explore More
          </Link>

        </div>

      </section>

      {/* Features Section */}
      <section className="py-16 px-8">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-12">
            Our Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

           <Link to={"/adminLogin"}>
            <div className="p-8 shadow-lg rounded-xl text-center">
              <FaGraduationCap className="text-5xl text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">
              As a Student Login.
              </h3>
              <p className="text-gray-600">
                   As a Student Login.
            
              </p>
         
            </div>
 </Link>

           
          <Link to={"/adminRegister"}>

           <div className="p-8 shadow-lg rounded-xl text-center">
              <FaUsers className="text-5xl text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">
               As a Teacher Register
              </h3>
              <p className="text-gray-600">
                Manage teacher details and information.
              </p>
            </div>

           </Link>

            <div className="p-8 shadow-lg rounded-xl text-center">
              <FaBookOpen className="text-5xl text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">
                Attendance
              </h3>
              <p className="text-gray-600">
                Track student attendance records.
              </p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
