"use client";

import { useState } from "react";
import UserForm from "../../components/UserForm";
import UserList from "../../components/UserList";

export default function UsersPage() {

  const [users, setUsers] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  const addUser = (name: string) => {

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = name;
      setUsers(updated);
      setEditIndex(null);
      setEditValue("");
    } else {
      setUsers([...users, name]);
    }

  };

  const deleteUser = (index: number) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  const editUser = (index: number) => {
    setEditIndex(index);
    setEditValue(users[index]);
  };

  return (
  <div className="min-h-screen bg-gray-100 flex justify-center items-center border border-gray-300 rounded-xl shadow-md">

    <div className="bg-black w-full max-w-md p-6 rounded-xl shadow-md">

      <h1 className="text-2xl font-semibold text-black-800 mb-4 text-center ">
        User Data
      </h1>
<br></br>
<br></br>
      <UserForm
        addUser={addUser}
        editIndex={editIndex}
        editValue={editValue}
      />
<br></br>
      <UserList
        users={users}
        deleteUser={deleteUser}
        editUser={editUser}
      />

    </div>

  </div>
);
}