
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import API from "../../service/api";
// import API from "../../services/api";

function AdminRegister() {

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const {register,handleSubmit,watch, formState: { errors }} = useForm();

  const onSubmit = async (data) => {
    console.log(data)
    console.log("hh")

    try {

      const response = await API.post("/users", {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role
      });

      alert("Admin Registered Successfully!");
      console.log(response);


      navigate("/adminLogin");

    } catch (error) {

      alert("Registration Failed!");

      console.log(error);

    }

  };

  const password = watch("password");

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
          Admin Register
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Create your school admin account
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border p-3 rounded-lg mb-2"
            {...register("name", {
              required: "Name is required"
            })}
          />

          {errors.name && (
            <p className="text-red-500 text-sm mb-3">
              {errors.name.message}
            </p>
          )}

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
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters required"
                }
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

          {/* Confirm Password */}
          <label className="block mb-2 font-medium">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm password"
            className="w-full border p-3 rounded-lg mb-2"
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: value =>
                value === password || "Passwords do not match"
            })}
          />

          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mb-3">
              {errors.confirmPassword.message}
            </p>
          )}

       
          <label className="block mb-2 font-medium">
          inter Your role:
          </label>

          <select   name="role" id=""   className="w-full border p-3 rounded-lg mb-2"
                {...register("role",{
            required:"Role is requre"
          })}>

            <option value="teacher">Teacher</option>
             <option value="student">Student</option>
           
          </select>


          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-lg mt-4 hover:bg-blue-800"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-5 text-gray-600">

          Already have an account?

          <Link
            to="/adminLogin"
            className="text-blue-700 font-semibold ml-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default AdminRegister;
