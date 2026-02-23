export default function UserList({ users, deleteUser, editUser }: any) {

  if (users.length === 0) {
    return (
      <p className="text-center text-gray-400">
        Please add some users to see them here.
      </p>
    );
  }
return (
  <div className="space-y-2">

    {users.map((user: string, index: number) => (

      <div
        key={index}
        className="flex justify-between items-center border px-3 py-2 rounded-md bg-gray-50"
      >

        <span className="text-gray-800">
          {user}
        </span>

        <div className="flex gap-4">

  <button
    onClick={() => editUser(index)}
    className="px-3 py-1 bg-blue-500 text-white rounded"
  >
    Edit
  </button>

  <button
    onClick={() => deleteUser(index)}
    className="px-3 py-1 bg-red-500 text-white rounded"
  >
    Delete
  </button>

</div>


      </div>

    ))}

  </div>
);
}