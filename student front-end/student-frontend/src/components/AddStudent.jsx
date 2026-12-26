import { useState } from "react";

function AddStudent({ onStudentAdded }) {

  const [student, setStudent] = useState({
    name: "",
    course: "",
    email: "",
    phone: "",
    department: "",
    address: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (event) => {
    setStudent({
      ...student,
      [event.target.name]: event.target.value
    });
  };

  const handleImageChange = (event) => {
    setImage(event.target.files[0]);
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", student.name);
      formData.append("course", student.course);
      formData.append("email", student.email);
      formData.append("phone", student.phone);
      formData.append("department", student.department);
      formData.append("address", student.address);

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(
        "http://localhost:8080/student",
        {
          method: "POST",
          body: formData
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      const data = await response.json();

      console.log("Student saved:", data);

      onStudentAdded(data);

      alert("Student added successfully!");

      setStudent({
        name: "",
        course: "",
        email: "",
        phone: "",
        department: "",
        address: ""
      });

      setImage(null);

      // File input ko clear karne ke liye page refresh nahi karna.
      document.getElementById("studentImage").value = "";

    } catch (error) {

      console.error("Error:", error);

      alert("Something went wrong!");

    }
  };

  return (
    <div className="add-student">

      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter student name"
          required
        />

        <label>Course</label>
        <input
          type="text"
          name="course"
          value={student.course}
          onChange={handleChange}
          placeholder="Enter course"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />

        <label>Department</label>
        <input
          type="text"
          name="department"
          value={student.department}
          onChange={handleChange}
          placeholder="Enter department"
          required
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          value={student.address}
          onChange={handleChange}
          placeholder="Enter address"
          required
        />

        <label>Student Image</label>

        <input
          id="studentImage"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudent;