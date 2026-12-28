import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleAddStudent(studentData) {
    setSubmitting(true);
    setError("");
    setMessage("");
    try {
      await addStudent(studentData);
      setMessage("Student added");
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateStudent(id, updates) {
    setError("");
    setMessage("");
    try {
      await updateStudent(id, updates);
      setMessage("Student updated");
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDeleteStudent(id) {
    setError("");
    setMessage("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Student Management System</h1>
      </header>

      <StudentForm onAddStudent={handleAddStudent} submitting={submitting} />

      {message && <p className="status success">{message}</p>}
      {error && <p className="status error">{error}</p>}

      <StudentList
        students={students}
        onDeleteStudent={handleDeleteStudent}
        onUpdateStudent={handleUpdateStudent}
        loading={loading}
      />
    </main>
  );
}

export default App;
