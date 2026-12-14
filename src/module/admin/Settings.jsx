
import React from "react";

import {
  FaSchool,
  FaUserShield,
  FaBell,
  FaLock,
  FaGlobe,
  FaSave,
  FaCamera,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUser,
  FaKey,
  FaShieldAlt
} from "react-icons/fa";

function Settings() {

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row
                      justify-between items-start
                      sm:items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your school system preferences.
          </p>
        </div>

        <button
          className="flex items-center gap-2
                     bg-blue-600 text-white
                     px-5 py-3 rounded-lg
                     hover:bg-blue-700 transition"
        >
          <FaSave />
          Save Changes
        </button>

      </div>

      {/* Settings Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* Left Navigation */}
        <div className="bg-white rounded-xl
                        border border-gray-200
                        shadow-sm p-4 h-fit">

          <h3 className="text-sm font-semibold
                         text-gray-400 uppercase
                         px-3 mb-3">
            Settings Menu
          </h3>

          <div className="space-y-2">

            <button
              className="w-full flex items-center gap-3
                         px-4 py-3 rounded-lg
                         bg-blue-50 text-blue-700
                         font-medium text-left"
            >
              <FaSchool />
              School Profile
            </button>

            <button
              className="w-full flex items-center gap-3
                         px-4 py-3 rounded-lg
                         text-gray-600
                         hover:bg-gray-100
                         transition text-left"
            >
              <FaUserShield />
              Admin Account
            </button>

            <button
              className="w-full flex items-center gap-3
                         px-4 py-3 rounded-lg
                         text-gray-600
                         hover:bg-gray-100
                         transition text-left"
            >
              <FaBell />
              Notifications
            </button>

            <button
              className="w-full flex items-center gap-3
                         px-4 py-3 rounded-lg
                         text-gray-600
                         hover:bg-gray-100
                         transition text-left"
            >
              <FaLock />
              Security
            </button>

            <button
              className="w-full flex items-center gap-3
                         px-4 py-3 rounded-lg
                         text-gray-600
                         hover:bg-gray-100
                         transition text-left"
            >
              <FaGlobe />
              System Preferences
            </button>

          </div>

        </div>

        {/* Right Settings Content */}
        <div className="xl:col-span-3 space-y-6">

          {/* School Profile */}
          <div className="bg-white rounded-xl
                          border border-gray-200
                          shadow-sm">

            <div className="p-6 border-b
                            border-gray-200">

              <div className="flex items-center gap-3">

                <div className="bg-blue-100
                                text-blue-600
                                p-3 rounded-lg">
                  <FaSchool size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold
                                 text-gray-800">
                    School Profile
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Update your school information.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6">

              {/* School Logo */}
              <div className="flex flex-col sm:flex-row
                              items-center gap-5 mb-8">

                <div className="w-24 h-24 rounded-xl
                                bg-blue-100
                                text-blue-700
                                flex items-center
                                justify-center">
                  <FaSchool size={40} />
                </div>

                <div className="text-center sm:text-left">

                  <h3 className="font-semibold text-gray-800">
                    School Logo
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Upload your school logo.
                  </p>

                  <button
                    className="mt-3 flex items-center
                                   gap-2 bg-gray-100
                                   text-gray-700 px-4 py-2
                                   rounded-lg
                                   hover:bg-gray-200"
                  >
                    <FaCamera />
                    Upload Logo
                  </button>

                </div>

              </div>

              {/* School Form */}
              <div className="grid grid-cols-1
                              md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    School Name
                  </label>

                  <input
                    type="text"
                    defaultValue="Smart School"
                    className="w-full border
                                   border-gray-300
                                   rounded-lg px-4 py-3
                                   outline-none
                                   focus:ring-2
                                   focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    School Email
                  </label>

                  <div className="relative">
                    <FaEnvelope
                      className="absolute left-4
                                         top-4 text-gray-400"
                    />

                    <input
                      type="email"
                      defaultValue="info@smartschool.com"
                      className="w-full border
                                         border-gray-300
                                         rounded-lg pl-11
                                         pr-4 py-3 outline-none
                                         focus:ring-2
                                         focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <div className="relative">
                    <FaPhone
                      className="absolute left-4
                                         top-4 text-gray-400"
                    />

                    <input
                      type="text"
                      defaultValue="+91 9876543210"
                      className="w-full border
                                         border-gray-300
                                         rounded-lg pl-11
                                         pr-4 py-3 outline-none
                                         focus:ring-2
                                         focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Address
                  </label>

                  <div className="relative">
                    <FaMapMarkerAlt
                      className="absolute left-4
                                         top-4 text-gray-400"
                    />

                    <input
                      type="text"
                      defaultValue="New Delhi, India"
                      className="w-full border
                                         border-gray-300
                                         rounded-lg pl-11
                                         pr-4 py-3 outline-none
                                         focus:ring-2
                                         focus:ring-blue-500"
                    />
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Admin Account */}
          <div className="bg-white rounded-xl
                          border border-gray-200
                          shadow-sm">

            <div className="p-6 border-b
                            border-gray-200">

              <div className="flex items-center gap-3">

                <div className="bg-purple-100
                                text-purple-600
                                p-3 rounded-lg">
                  <FaUserShield size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold
                                 text-gray-800">
                    Admin Account
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Manage administrator details.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6">

              <div className="grid grid-cols-1
                              md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Admin Name
                  </label>

                  <div className="relative">
                    <FaUser
                      className="absolute left-4
                                         top-4 text-gray-400"
                    />

                    <input
                      type="text"
                      defaultValue="Admin User"
                      className="w-full border
                                         border-gray-300
                                         rounded-lg pl-11
                                         pr-4 py-3 outline-none
                                         focus:ring-2
                                         focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Admin Email
                  </label>

                  <input
                    type="email"
                    defaultValue="admin@smartschool.com"
                    className="w-full border
                                   border-gray-300
                                   rounded-lg px-4 py-3
                                   outline-none
                                   focus:ring-2
                                   focus:ring-blue-500"
                  />
                </div>

              </div>

            </div>

          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-xl
                          border border-gray-200
                          shadow-sm">

            <div className="p-6 border-b
                            border-gray-200">

              <div className="flex items-center gap-3">

                <div className="bg-orange-100
                                text-orange-600
                                p-3 rounded-lg">
                  <FaBell size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold
                                 text-gray-800">
                    Notifications
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Choose notification preferences.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6 space-y-5">

              {/* Email Notification */}
              <div className="flex justify-between
                              items-center gap-4">

                <div>
                  <h3 className="font-medium text-gray-800">
                    Email Notifications
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Receive school updates through email.
                  </p>
                </div>

                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-blue-600"
                />

              </div>

              <hr className="border-gray-200" />

              {/* Attendance Notification */}
              <div className="flex justify-between
                              items-center gap-4">

                <div>
                  <h3 className="font-medium text-gray-800">
                    Attendance Alerts
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Get alerts for student attendance.
                  </p>
                </div>

                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-blue-600"
                />

              </div>

              <hr className="border-gray-200" />

              {/* Notice Notification */}
              <div className="flex justify-between
                              items-center gap-4">

                <div>
                  <h3 className="font-medium text-gray-800">
                    Notice Notifications
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Receive updates about new notices.
                  </p>
                </div>

                <input
                  type="checkbox"
                  className="w-5 h-5 accent-blue-600"
                />

              </div>

            </div>

          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl
                          border border-gray-200
                          shadow-sm">

            <div className="p-6 border-b
                            border-gray-200">

              <div className="flex items-center gap-3">

                <div className="bg-red-100
                                text-red-600
                                p-3 rounded-lg">
                  <FaShieldAlt size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold
                                 text-gray-800">
                    Security Settings
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Protect your administrator account.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6">

              <div className="flex flex-col sm:flex-row
                              justify-between
                              items-start sm:items-center
                              gap-4">

                <div>
                  <h3 className="font-medium text-gray-800">
                    Change Password
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Update your account password regularly.
                  </p>
                </div>

                <button
                  className="flex items-center gap-2
                                   border border-gray-300
                                   text-gray-700 px-4 py-2
                                   rounded-lg
                                   hover:bg-gray-100"
                >
                  <FaKey />
                  Change Password
                </button>

              </div>

            </div>

          </div>

          {/* System Preferences */}
          <div className="bg-white rounded-xl
                          border border-gray-200
                          shadow-sm">

            <div className="p-6 border-b
                            border-gray-200">

              <div className="flex items-center gap-3">

                <div className="bg-green-100
                                text-green-600
                                p-3 rounded-lg">
                  <FaGlobe size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold
                                 text-gray-800">
                    System Preferences
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Customize your school system.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6">

              <div className="grid grid-cols-1
                              md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Language
                  </label>

                  <select
                    className="w-full border
                                   border-gray-300
                                   rounded-lg px-4 py-3
                                   outline-none
                                   focus:ring-2
                                   focus:ring-blue-500"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm
                                     font-medium
                                     text-gray-700 mb-2">
                    Time Zone
                  </label>

                  <select
                    className="w-full border
                                   border-gray-300
                                   rounded-lg px-4 py-3
                                   outline-none
                                   focus:ring-2
                                   focus:ring-blue-500"
                  >
                    <option>Asia/Kolkata (IST)</option>
                    <option>UTC</option>
                  </select>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;
