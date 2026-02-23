
  "use client"

import { useState, useEffect } from "react";

export default function UserForm({ addUser, editIndex, editValue }: any) {

  const [name, setName] = useState("");

  useEffect(() => {
    setName(editValue || "");
  }, [editValue]);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!name.trim()) return;

    addUser(name);

    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">

      <input
        type="text"
        placeholder="Enter user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 border border-gray-300 px-3 py-2 rounded-md outline-none"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        {editIndex !== null ? "Update" : "Add"}
      </button>

    </form>
  );
}
