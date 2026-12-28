import { useState } from "react";

function StudentForm({ onAddStudent, submitting }) {
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [branch, setBranch] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const success = await onAddStudent({
      rollNo: rollNo.trim(),
      name: name.trim(),
      age: Number(age),
      branch: branch.trim()
    });
    if (success) {
      setRollNo("");
      setName("");
      setAge("");
      setBranch("");
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Roll No (e.g. CSE301)"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Age"
        min="1"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Branch (e.g. CSE)"
        value={branch}
        onChange={(e) => setBranch(e.target.value)}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;
