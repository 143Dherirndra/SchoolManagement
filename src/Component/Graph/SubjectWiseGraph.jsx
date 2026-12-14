import React from 'react'

import {  ResponsiveContainer, LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Pie,
    BarChart,
   PieChart,
   Cell,
   Bar
  } from 'recharts'
function SubjectWiseGraph() {

      // Subject-wise Performance
  // ===============================
  const subjectPerformance = [
    { subject: "Maths", marks: 82 },
    { subject: "Science", marks: 76 },
    { subject: "English", marks: 88 },
    { subject: "Hindi", marks: 91 },
    { subject: "Computer", marks: 95 },
  ];

  return (
      <div className="rounded-2xl border bg-white p-5 shadow-sm">
    
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-800">
                Subject-wise Student Performance
              </h2>
    
              <p className="mt-1 text-sm text-gray-500">
                Average marks by subject
              </p>
            </div>
    
            <div className="h-72 w-full">
    
              <ResponsiveContainer width="100%" height="100%">
    
                <BarChart
                  data={subjectPerformance}
                  margin={{
                    top: 10,
                    right: 15,
                    left: 0,
                    bottom: 5,
                  }}
                >
    
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
    
                  <XAxis
                    dataKey="subject"
                    axisLine={false}
                    tickLine={false}
                  />
    
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    axisLine={false}
                    tickLine={false}
                  />
    
                  <Tooltip
                    formatter={(value) => [
                      `${value}%`,
                      "Average Marks",
                    ]}
                  />
    
                  <Bar
                    dataKey="marks"
                    name="Average Marks"
                    fill="#0EA5E9"
                    radius={[6, 6, 0, 0]}
                    barSize={40}
                  />
    
                </BarChart>
    
              </ResponsiveContainer>
    
            </div>
    
          </div>
  )
}

export default SubjectWiseGraph