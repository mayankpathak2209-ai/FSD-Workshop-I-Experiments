import { useState } from "react";

function StudentList({ students, onDeleteStudent, onUpdateStudent, loading }) {
  const [editingId, setEditingId] = useState(null);
  const [editAge, setEditAge] = useState("");
  const [editBranch, setEditBranch] = useState("");

  function startEdit(student) {
    setEditingId(student._id);
    setEditAge(String(student.age));
    setEditBranch(student.branch);
  }

  async function saveEdit(id) {
    const ok = await onUpdateStudent(id, {
      age: Number(editAge),
      branch: editBranch.trim()
    });
    if (ok) {
      setEditingId(null);
    }
  }

  if (loading) {
    return <p className="empty-state">Loading students...</p>;
  }

  if (students.length === 0) {
    return <p className="empty-state">No students found. Add a student above.</p>;
  }

  return (
    <div className="student-list-section">
      <h2>Students ({students.length})</h2>
      <ul className="student-list">
        {students.map((student) => (
          <li key={student._id} className="student-item">
            <div className="student-info">
              <strong>{student.rollNo}</strong> — {student.name} —{" "}
              {editingId === student._id ? (
                <span className="edit-inline">
                  <input
                    type="number"
                    min="1"
                    value={editAge}
                    onChange={(e) => setEditAge(e.target.value)}
                  />
                  <input
                    type="text"
                    value={editBranch}
                    onChange={(e) => setEditBranch(e.target.value)}
                  />
                </span>
              ) : (
                <span>
                  {student.age} — {student.branch}
                </span>
              )}
            </div>
            <div className="student-actions">
              {editingId === student._id ? (
                <>
                  <button type="button" className="save-btn" onClick={() => saveEdit(student._id)}>
                    Save
                  </button>
                  <button type="button" className="cancel-btn" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </>
              ) : (
                <button type="button" className="edit-btn" onClick={() => startEdit(student)}>
                  Edit
                </button>
              )}
              <button
                type="button"
                className="delete-btn"
                onClick={() => onDeleteStudent(student._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
