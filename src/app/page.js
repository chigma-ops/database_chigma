"use client";
import { useState, useEffect } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [age, setAge] = useState("");
  const [gmail, setGmail] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      if (data.success) setUsers(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async () => {
    if (!name || !lastname || !age || !gmail) {
      alert("Please fill all fields!");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/adduser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: name,
          last_name: lastname,
          age: Number(age),
          email: gmail,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

  
      setName("");
      setLastname("");
      setAge("");
      setGmail("");

      fetchUsers(); 
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to create user");
    } finally {
      setSubmitting(false);
    }
  };
 const handleDelete = async (id) => {
  if (!confirm("Are you sure you want to delete this user?")) return;

  console.log("Deleting user with id:", id);
  setDeleting(true);

  try {
    const res = await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });

    console.log("Response status:", res.status);

    if (!res.ok) {
      const text = await res.text();
      console.error("Server error:", text);
      throw new Error("Server error occurred");
    }

    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || "Delete failed");
    }

    fetchUsers();

  } catch (err) {
    console.error("Delete error:", err);
    alert(err.message || "Failed to delete user");
  } finally {
    setDeleting(false);
  }
};

  return (
    <div className="h-screen w-full flex flex-col items-center justify-start bg-red-500 p-8 overflow-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md flex flex-col space-y-4">
        <h1 className="text-2xl font-bold text-gray-700 text-center">Add User</h1>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full text-black p-2 rounded-xl border border-gray-300"
        />
        <input
          type="text"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
          placeholder="Last Name"
          className="w-full text-black p-2 rounded-xl border border-gray-300"
        />
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age"
          className="w-full text-black p-2 rounded-xl border border-gray-300"
        />
        <input
          type="email"
          value={gmail}
          onChange={(e) => setGmail(e.target.value)}
          placeholder="Email"
          className="w-full text-black p-2 rounded-xl border border-gray-300"
        />
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className={`w-full p-3 rounded-xl text-white font-bold bg-green-700 hover:bg-green-300 ${
            submitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </div>

      <div className="w-full max-w-xl flex flex-col space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 text-center">Users</h2>
        {loading ? (
          <p className="text-center text-white">Loading...</p>
        ) : users.length === 0 ? (
          <p className="text-center text-white">No users found.</p>
        ) : (
          <ul className="grid gap-4">
            {users.map((user) => (
              <li
                key={user.id}
                className="bg-white rounded-xl shadow-md p-4 flex flex-row gap-5 items-center"
              >
                  <button
          onClick={() => handleDelete(user.id)}
          disabled={deleting}
          className={` p-3 rounded-xl text-white font-bold bg-red-700 hover:bg-red-300 ${
            deleting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
                <h3 className="text-lg font-bold text-gray-700">
                  {user.first_name} {user.last_name}
                </h3>
                <p className="text-gray-600">{user.age} years old</p>
                <p className="text-gray-600">{user.email}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
