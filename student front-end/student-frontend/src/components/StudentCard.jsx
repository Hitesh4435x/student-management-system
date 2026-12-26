import { useState } from "react";

function StudentCard({ student, onStudentDeleted, onStudentUpdated }) {

  const [isEditing, setIsEditing] = useState(false);

  const [editedStudent, setEditedStudent] = useState({
    name: student.name,
    course: student.course,
    email: student.email,
    phone: student.phone,
    department: student.department,
    address: student.address
  });

  const handleChange = (event) => {
    setEditedStudent({
      ...editedStudent,
      [event.target.name]: event.target.value
    });
  };

  const handleUpdate = async (event) => {

    event.preventDefault();

    try {

      const response = await fetch(
        `http://localhost:8080/student/${student.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(editedStudent)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update student");
      }

      const updatedStudent = await response.json();

      console.log("Student updated:", updatedStudent);

      onStudentUpdated(updatedStudent);

      setIsEditing(false);

      alert("Student updated successfully!");

    } catch (error) {

      console.error("Update error:", error);

      alert("Something went wrong while updating!");

    }
  };

  const handleDelete = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      const response = await fetch(
        `http://localhost:8080/student/${student.id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      alert("Student deleted successfully!");

      onStudentDeleted(student.id);

    } catch (error) {

      console.error("Delete error:", error);

      alert("Something went wrong while deleting student!");

    }
  };

  if (isEditing) {

    return (
      <div className="student-card">

        <h2>Edit Student</h2>

        <form onSubmit={handleUpdate}>

          <input
            type="text"
            name="name"
            value={editedStudent.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />

          <input
            type="text"
            name="course"
            value={editedStudent.course}
            onChange={handleChange}
            placeholder="Course"
            required
          />

          <input
            type="email"
            name="email"
            value={editedStudent.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />

          <input
            type="tel"
            name="phone"
            value={editedStudent.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
          />

          <input
            type="text"
            name="department"
            value={editedStudent.department}
            onChange={handleChange}
            placeholder="Department"
            required
          />

          <input
            type="text"
            name="address"
            value={editedStudent.address}
            onChange={handleChange}
            placeholder="Address"
            required
          />

          <button type="submit">
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>

        </form>

      </div>
    );
  }

  return (
    <div className="student-card">

      <div className="student-image">
      {student.image ? (
    <img
      src={`http://localhost:8080/uploads/${student.image}`}
      alt={student.name}
    />
  ) : (
    <span>👤</span>
  )}
      </div>

      <h2>{student.name}</h2>

      <p>
        {student.course}
      </p>

      <p>📧 {student.email}</p>

      <p>📱 {student.phone}</p>

      <p>🏢 {student.department}</p>

      <p>📍 {student.address}</p>

      <div className="buttons">

        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>

      </div>

    </div>
  );
}

export default StudentCard;