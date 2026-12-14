
import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function TeacherChart({ teachers }) {

  // Subject-wise teacher data
  const subjectData = Object.values(
    teachers.reduce((acc, teacher) => {

      acc[teacher.subject] =
        acc[teacher.subject] || {
          subject: teacher.subject,
          total: 0
        };

      acc[teacher.subject].total++;

      return acc;

    }, {})
  );

  // Active and inactive data
  const statusData = [
    {
      name: "Active",
      value: teachers.filter(
        (teacher) => teacher.status === "Active"
      ).length
    },
    {
      name: "Inactive",
      value: teachers.filter(
        (teacher) => teacher.status === "Inactive"
      ).length
    }
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

      {/* Subject-wise Teachers */}
      <div className="bg-white p-5 rounded-xl shadow-sm border">

        <h2 className="text-xl font-semibold text-gray-800 mb-5">
          Teachers by Subject
        </h2>

        <div className="h-72 w-full">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={subjectData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="subject" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="total"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Teacher Status */}
      <div className="bg-white p-5 rounded-xl shadow-sm border">

        <h2 className="text-xl font-semibold text-gray-800 mb-5">
          Teacher Status
        </h2>

        <div className="h-72 w-full">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >

                {statusData.map((entry, index) => (

                  <Cell
                    key={entry.name}
                    fill={COLORS[index]}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default TeacherChart;
