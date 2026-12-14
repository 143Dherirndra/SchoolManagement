
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import API from "../../service/api";
import TeacherDashboard from "../../pages/teacher/TeacherDashboar";
import AdminDashboard from "./AdminDashboard";
import StudentDashboard from "../student/Studentdashboard";
// import API from "../../service/api.js";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const response = await API.get("/users");

      const admin = response.data.find((user) =>
        user.email === data.email &&
        user.password === data.password
      );
      // const Teacher = response.data.find((user) =>
      //   user.email === data.email &&
      //   user.password === data.password
      // );

      if (admin) {

        alert("Login Successfully!");
         console.log(admin)
        localStorage.setItem("userrole",admin.role);

        // navigate("/side");

        admin.role==="teacher" ? navigate("/teacherlayout/teacherdashboard") :admin.role=="admin"? navigate("/adminDashboard/dashboard"): navigate("/side");

        // if(admin.role==="teacher"){
        //    navigate("/side");
        // }else if(admin.role==="teacher"){
        //   navigate("/side");
        // }else{
        //   navigate("/side");
        // }
      }else{
        console.log("invalid enter email")
      }
 
    } catch (error) {

      alert("Something went wrong!");

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
         Login Page
        </h1>



        <p className="text-center text-gray-500 mb-6">
          Login to your school dashboard
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <label className="block mb-2 font-medium">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg mb-2"
            {...register("email", {
              required: "Email is required"
            })}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mb-3">
              {errors.email.message}
            </p>
          )}

          {/* Password */}
          <label className="block mb-2 font-medium">
            Password
          </label>

          <div className="flex border rounded-lg mb-2">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="w-full p-3 outline-none"
              {...register("password", {
                required: "Password is required"
              })}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-3 text-blue-700"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mb-3">
              {errors.password.message}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-lg mt-4 hover:bg-blue-800"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-5 text-gray-600">

          Don't have an account?

          <Link
            to="/adminRegister"
            className="text-blue-700 font-semibold ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;
