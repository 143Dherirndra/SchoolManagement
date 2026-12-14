import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// import {API }from "../../service/api";
import {
  ResponsiveContainer,
  LineChart,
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
  Bar,
} from "recharts";
import API from "../../service/api";

function WeeklyTimeTable() {
  // Weekly Timetable / Classes
  // ===============================
  const [first, setfirst] = useState([]);

  const [show, setshow] = useState(false);

  const { register, handleSubmit } = useForm();

  const [weeklyClasses, setweeklyClasses] = useState([]);

  // console.log(register)
  //
  const getdata = async () => {
    const resp1 = await API.get("/TimeTable");
    console.log(resp1.data);

    setweeklyClasses(resp1.data);
  };

  useEffect(() => {
    getdata();
  }, []);

  const TimeTable = async (data) => {
    const newClass = {
      day: data.day,
      class: Number(data.classes),
    };

    try {
      const respO = await API.post("/TimeTable", newClass);

      setweeklyClasses((k) => [...k, respO.data]);
    } catch (error) {
      console.log(error);
    }

    function chabtn() {}
    //  let weeklyClasses = [

    //   { day: "Thu", classes: 7 },
    //   { day: "Fri", classes: 5 },
    //   { day: "Sat", classes: 3 },

    // ];
    // weeklyClasses.push(data)
    //    console.log(weeklyClasses);

    // setfirst(...setfirst(data));
    // console.log(first);
    //  const respo= await API.post({
    //   day:data.day,
    //   class: data.classes
    //  });
  };



  return (

    
    <div className="rounded-2xl border bg-white p-5 shadow-sm ">
      <div className="mb-6 flex  justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Weekly Timetable Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Number of scheduled classes each day
          </p>
        </div>
      
      </div>

      
  <div>
  {show ? (
    <form onSubmit={handleSubmit(TimeTable)}>
      <div className="flex gap-5">
        <input
          {...register("classes", { required: "Classes is required" })}
          type="number"
          placeholder="Enter classes"
          className="border-2"
        />
        <input
          {...register("day", { required: "Day is required" })}
          type="text"
          placeholder="Enter day, e.g. Mon"
          className="border-2"
        />
      </div>

      <button type="submit" className="mt-4 rounded-2xl bg-blue-500 px-4 py-2 text-white">
        Submit
      </button>
       <button
      type="button"
      onClick={() => setshow(false)}
      className="rounded-2xl bg-amber-400 px-4 py-2"
    >
      Add Class & Day
    </button>
    </form>
  ) : (
    <button
      type="button"
      onClick={() => setshow(true)}
      className="rounded-2xl bg-amber-400 px-4 py-2"
    >
      Add Class & Day
    </button>
  )}
</div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyClasses}
            margin={{
              top: 10,
              right: 15,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="day" axisLine={false} tickLine={false} />

            <YAxis allowDecimals={false} axisLine={false} tickLine={false} />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="class"
              name="Scheduled Classes"
              fill="#6366F1"
              radius={[6, 6, 0, 0]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
export default WeeklyTimeTable;
