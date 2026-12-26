import { useEffect, useState } from "react";
import StudentCard from "./components/StudentCard";
import AddStudent from "./components/AddStudent";

function App() {

  const [students, setStudents] = useState([]);

  useEffect(() => {

    fetch("http://localhost:8080/student")
      .then((response) => response.json())
      .then((data) => {
        setStudents(data);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
      });

  }, []);

  // New student ko existing list mein add karega
  const handleStudentAdded = (newStudent) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent
    ]);
  };
  const handleStudentDeleted = (id) => {
  setStudents((previousStudents) =>
    previousStudents.filter((student) => student.id !== id)
  );
};
const handleStudentUpdated = (updatedStudent) => {

  setStudents((previousStudents) =>
    previousStudents.map((student) =>
      student.id === updatedStudent.id
        ? updatedStudent
        : student
    )
  );

};

  return (
    <div>

      <h1>Student Management System</h1>

      <AddStudent onStudentAdded={handleStudentAdded} />

      <div className="student-container">

        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
             onStudentDeleted={handleStudentDeleted}
              onStudentUpdated={handleStudentUpdated}
          />
        ))}

      </div>

    </div>
  );
}

export default App;