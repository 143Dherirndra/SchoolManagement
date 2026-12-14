
import React, { useState } from "react";

function Students() {

  // Students data
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      rollNo: "101",
      className: "10th"
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      rollNo: "102",
      className: "9th"
    }
  ]);

  // Search state
  const [search, setSearch] = useState("");

  // Form open/close state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form input state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rollNo: "",
    className: ""
  });

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add student handler

const handleSubmit = (e) => {
  e.preventDefault();

  if (editingId !== null) {

    // Update existing student
    setStudents(
      students.map((student) =>
        student.id === editingId
          ? { ...student, ...formData }
          : student
      )
    );

  } else {

    // Add new student
    const newStudent = {
      id: Date.now(),
      ...formData
    };

    setStudents([...students, newStudent]);
  }

  // Reset form
  setFormData({
    name: "",
    email: "",
    rollNo: "",
    className: ""
  });

  setEditingId(null);
  setShowForm(false);
};

const handleEdit= (student)=>{
  setFormData({
    name:student.name,
    email:student.email,
    roll:student.roll,
    class:student.class
  });
  setEditingId(student.id);
  setShowForm(true)
}
  // Search filter
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid p-4">

      <h2>Students Management</h2>
      <p>Manage all school students here.</p>

      {/* Search and Add Button */}
      <div className="d-flex justify-content-between mb-3">

        <input
          type="text"
          className="form-control w-50"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "Add Student"}
        </button>

      </div>

      {/* Add Student Form */}
      {showForm && (
        <div className="card p-4 mb-4">

          <h4>Add New Student</h4>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Student Name
              </label>

              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter student name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Roll Number
              </label>

              <input
                type="text"
                name="rollNo"
                className="form-control"
                placeholder="Enter roll number"
                value={formData.rollNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Class
              </label>

              <input
                type="text"
                name="className"
                className="form-control"
                placeholder="Enter class"
                value={formData.className}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success"
            >
              Save Student
            </button>

          </form>

        </div>
      )}

      {/* Students Table */}
      <table border='1' className="table table-bordered table-striped">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Roll Number</th>
            <th>Class</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.rollNo}</td>
              <td>{student.className}</td>
            </tr>
          ))}

          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">
                No students found
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>
  );
}

export default Students;
