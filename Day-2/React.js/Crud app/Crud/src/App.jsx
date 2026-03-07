import { useState } from "react";

function App() {

  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // CREATE
  const handleAdd = () => {
    if (name === "") return;

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = name;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, name]);
    }

    setName("");
  };

  // DELETE
  const handleDelete = (index) => {
    const newUsers = users.filter((_, i) => i !== index);
    setUsers(newUsers);
  };

  // EDIT
  const handleEdit = (index) => {
    setName(users[index]);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-6 rounded-xl shadow-lg w-96">

        <h1 className="text-2xl font-bold mb-4 text-center">
          React CRUD 
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter Name"
            className="border p-2 flex-1 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          

          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 rounded"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* List */}
        <ul>
          {users.map((user, index) => (
            <li
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <span>{user}</span>

              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="bg-yellow-400 px-2 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;