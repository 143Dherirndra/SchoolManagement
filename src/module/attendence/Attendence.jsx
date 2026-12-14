
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import API from "../../service/api";

// // const [first, setfirst] = useState([]);
// function Attendance() {

//     const {register,handleSubmit,} = useForm();
//    const [first, setfirst] = useState([])

//     // const [form, setform] = useState(setfirst)

//     const getd= async()=>{
//       const res= await API.get("/users");
//       console.log(res.data)
//    const resdta= res.data;
//   const RR= resdta.filter((d)=>{
//     return(
//       d.role==="student"
//     )
//    })
//  setfirst(RR)
//     }
   
  
// useEffect(()=>{
//   getd();
// },[])
//   const Onclick=async (data)=>{
//     console.log(data);
//     try {
//       await axios.post("http://localhost:5000/attendance",{
//       present: data.present,
//       absent: data.absent,
//       day: data.day
//     });
      
//     } catch (error){
//       console.log(error)
//     }
      
    

//     // console.log(res);
//     // setfirst(res);
//   }

//   // const save=async(e)=>{
//   //   console.log("st")
//   //   e.preventdefault()
//   //   try {
      
      
//   //   } catch (error) {
//   //     console.log(error)
//   //   }
  

//   // }
 


//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       {/* Page Heading */}
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-gray-800">
//           Student Attendance
//         </h1>

//         <p className="mt-2 text-gray-500">
//           Manage students and mark their attendance
//         </p>
//       </div>

//       {/* Add Student Form */}
      
//       <div className="mb-8 rounded-xl bg-white p-6 shadow-md">

//         <h2 className="mb-5 text-xl font-semibold">
//           Add New Student
//         </h2>

//         <form   onSubmit={handleSubmit(Onclick)} className="grid grid-cols-1 gap-5 md:grid-cols-2">

       

//           <input
//             type="number"
//             placeholder="Enter total of present"
//             {...register("present")}
//             className="rounded-lg border p-3 outline-none focus:border-blue-600"
//           /> 
//             <input
//             type="number"
//             placeholder="Enter totla of absent"
//             {...register("absent")}
//             className="rounded-lg border p-3 outline-none focus:border-blue-600"
//           /> 
//            {/* <input
//             type="text"
//             placeholder="day"
//             {...register("day",{required:"Present is requird"})}
//             className="rounded-lg border p-3 outline-none focus:border-blue-600"
//           />  */}
//           <select name="day" id=""  {...register("day",{required:"day is requird"})}>

//             <option value="monday">monday</option>
//              <option value="tuesday">tuesday</option>
//               <option value="wednesday">wednesday</option>
//                <option value="thurseday">thursday</option>
//                 <option value="ohtge"></option>
//           </select>

//           <button
            
//             type="submit"
//             className="rounded-lg bg-blue-950 p-3 text-white transition hover:bg-blue-800 md:col-span-2"
//           >
//             Add Student
//           </button>

//           {/* <button Onclick={save}>submit</button> */}

//         </form>
//       </div>
      

//       {/* Attendance Summary Cards */}
     
//        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

//         {/* Total Students */}
//         <div className="rounded-xl bg-white p-5 shadow">
//           <h3 className="text-sm text-gray-500">
//             Total Students
//           </h3>

//           <p className="mt-2 text-3xl font-bold text-blue-950">
//             50
//           </p>
//         </div>

//         {/* Present */}
//         <div className="rounded-xl bg-white p-5 shadow">
//           <h3 className="text-sm text-gray-500">
//             Present
//           </h3>

//           <p className="mt-2 text-3xl font-bold text-green-600">
//            <input type="text" placeholder="P"  className="w-[50px]"    />
//           </p>
//         </div>

//         {/* Absent */}
//         <div className="rounded-xl bg-white p-5 shadow">
//           <h3 className="text-sm text-gray-500">
//             Absent
//           </h3>

//           <p className="mt-2 text-3xl font-bold text-red-600">
//            <input type="text" placeholder="A" className="w-[50px]" />
//           </p>
//         </div>

//         {/* Percentage */}
//         <div className="rounded-xl bg-white p-5 shadow">
//           <h3 className="text-sm text-gray-500">
//             Attendance Percentage
//           </h3>

//           <p className="mt-2 text-3xl font-bold text-purple-600">
//             84%
//           </p>
//         </div>

//       </div>
    

//       {/* Student Attendance Table */}
//       <div className="overflow-x-auto rounded-xl bg-white shadow-md">

//         {/* Table Header */}
//         <div className="flex flex-col justify-between gap-4 border-b p-6 md:flex-row md:items-center">

//           <h2 className="text-xl font-semibold text-gray-800">
//             Students Attendance List
//           </h2>

//           <input
//             type="date"
//             className="rounded-lg border p-2 outline-none focus:border-blue-600"
//           />

//         </div>

//         {/* Table */}
  
//           <table className="w-full text-left">

//           <thead className="bg-blue-950 text-white">
//             <tr>
//               <th className="p-4">Roll No.</th>
//               <th className="p-4">Name</th>
//               <th className="p-4">Email</th>
//               <th className="p-4">Class</th>
//               <th className="p-4">Present</th>
//               <th className="p-4">Absent</th>
//                <th className="p-4">day</th>
//             </tr>
//           </thead>

//           <tbody>

//             {/* Student 1 */}
//            {first.map((c)=>{
//             return(
//                <tr className="border-b hover:bg-gray-50">
//               <td className="p-4">{c.id}</td>

             

//               <td className="p-4 font-medium">
//                {c.name}
//               </td>

//               <td className="p-4">
//                 {c.email}
//               </td>

//               <td className="p-4">
//                 {c.role}
//               </td>

//               <td className="p-4">
//                 <input
//                   type="radio"
//                   name="student-101"
//                   className="h-5 w-5 accent-green-600"
//                 />
//               </td>

//               <td className="p-4">
//                 <input
//                   type="radio"
//                   name="student-101"
//                   className="h-5 w-5 accent-red-600"
//                 />
//               </td>
//               <td>
//                 <select name="" id="">
//                   <option value="">monday</option>
//                   <option value="">tuesday</option>
//                   <option value="">wednesday</option>
//                   <option value="">thursday</option>
//                   <option value="">friday</option>
//                   <option value="">saturday</option>
//                   <option value="">sunday</option>
//                 </select>
//               </td>
//             </tr>

//             )
//            })}
           

//           </tbody>

//         </table>

//         {/* Submit Button */}
//         {/* <div className="p-6">
//           <button
//           onClick={handleSubmit}
//             type="Submit"
//             className="rounded-lg bg-green-700 px-8 py-3 text-white transition hover:bg-green-800"
//           >
//             Submit Attendance
//           </button>
//         </div> */}
 

//       </div>
    

//     </div>
//   );
// }

// export default Attendance;









import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import API from "../../service/api";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { day: "" },
  });

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const { data } = await API.get("/users");

        const studentRows = data
          .filter((user) => user.role === "student")
          .map((student, index) => ({
            ...student,
            rowKey: `student-row-${index}`,
          }));

        setStudents(studentRows);
        console.log(studentRows)
      } catch (error) {
        console.error("Student list load failed:", error);
        setLoadError("Student list load nahi hui.");
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, []);

  const totalStudents = students.length;

  const presentCount = students.filter(
    (student) => attendance[student.rowKey] === "present"
  ).length;
  

  const absentCount = students.filter(
    (student) => attendance[student.rowKey] === "absent"
  ).length;

  const unmarkedCount = totalStudents - presentCount - absentCount;

  const markAttendance = (rowKey, status) => {
    setSaveMessage("");
    setAttendance((previous) => ({
      ...previous,
      [rowKey]: status,
    }));
  };

  const saveAttendance = async ({ day }) => {
    if (totalStudents === 0 || unmarkedCount > 0) {
      return;
    }

    setSaveMessage("");

    try {
      await API.post("/attendance", {
        present: presentCount,
        absent: absentCount,
        day,
      });

      setSaveMessage("Attendance saved successfully!");
    } catch (error) {
      console.error("Attendance save failed:", error);
      setSaveMessage("Attendance save nahi hui. Dobara try karo.");
    }
  };

  const summary = [
    { label: "Total Students", value: totalStudents },
    { label: "Total Present", value: presentCount },
    { label: "Total Absent", value: absentCount },
    { label: "Unmarked", value: unmarkedCount },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Student Attendance
      </h1>

      <form onSubmit={handleSubmit(saveAttendance)} className="space-y-6">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <label className="flex max-w-xs flex-col gap-2">
            <span className="font-medium">Day</span>
            <select
              {...register("day", { required: "Day select karo." })}
              disabled={isSubmitting}
              className="rounded-lg border border-gray-300 p-3"
            >
              <option value="">Select day</option>
              {days.map((day) => (
                <option key={day} value={day.toLowerCase()}>
                  {day}
                </option>
              ))}
            </select>
          </label>

          {errors.day && (
            <p role="alert" className="mt-2 text-sm text-red-600">
              {errors.day.message}
            </p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {summary.map(({ label, value }) => (
              <label key={label} className="flex flex-col gap-2">
                <span className="text-sm font-medium text-gray-700">
                  {label}
                </span>
                <input
                  type="number"
                  value={value}
                  readOnly
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-xl font-semibold text-blue-950"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <h2 className="p-5 text-xl font-semibold text-gray-800">
            Students List
          </h2>

          {loading && <p className="px-5 pb-5">Loading students...</p>}

          {loadError && (
            <p role="alert" className="px-5 pb-5 text-red-600">
              {loadError}
            </p>
          )}

          {!loading && !loadError && totalStudents === 0 && (
            <p className="px-5 pb-5 text-gray-500">No students found.</p>
          )}

          {totalStudents > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-blue-950 text-white">
                  <tr>
                    <th scope="col" className="p-4">Name</th>
                    <th scope="col" className="p-4">Email</th>
                    <th scope="col" className="p-4">Present</th>
                    <th scope="col" className="p-4">Absent</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(({ rowKey, name, email }) => (
                    <tr key={rowKey} className="border-b hover:bg-gray-50">
                      <th scope="row" className="p-4 font-medium">
                        {name}
                      </th>
                      <td className="p-4">{email}</td>
                      <td className="p-4">
                        <input
                          type="radio"
                          name={rowKey}
                          aria-label={`${name} present`}
                          checked={attendance[rowKey] === "present"}
                          onChange={() => markAttendance(rowKey, "present")}
                          disabled={isSubmitting}
                          className="h-5 w-5 cursor-pointer accent-green-600"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="radio"
                          name={rowKey}
                          aria-label={`${name} absent`}
                          checked={attendance[rowKey] === "absent"}
                          onChange={() => markAttendance(rowKey, "absent")}
                          disabled={isSubmitting}
                          className="h-5 w-5 cursor-pointer accent-red-600"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div>
          {unmarkedCount > 0 && (
            <p className="mb-2 text-sm text-gray-600">
              Save karne se pehle sabhi students ko mark karo.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || totalStudents === 0 || unmarkedCount > 0}
            className="rounded-lg bg-blue-950 px-6 py-3 font-medium text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : "Save Attendance"}
          </button>

          {saveMessage && (
            <p role="status" className="mt-3 text-sm text-gray-700">
              {saveMessage}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default Attendance;