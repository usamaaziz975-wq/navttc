import React, { useState } from "react";

function Todo({ dataList, setDataList }) {
  const [form, setForm] = useState({
    username: "",
    age: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.age) {
      alert("Please fill all fields");
      return;
    }

    const newData = {
      id: Date.now(),
      username: form.username,
      age: form.age
    };

    setDataList([...dataList, newData]);

    console.log("Added:", newData);

    setForm({ username: "", age: "" });
  };

  return (
    <div className="card shadow p-4 w-75">
      <h3 className="text-center mb-4">User Form</h3>

      <form onSubmit={handleSubmit}>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        {/* AGE */}
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter age"
          />
        </div>

        <button className="btn btn-primary w-100">
          Add
        </button>

      </form>
    </div>
  );
}

export default Todo;