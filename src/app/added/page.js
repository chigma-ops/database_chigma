"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const router = useRouter();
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
  <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-black to-gray-800 p-10">
    <button onClick={() => router.back("/")} className="bg-white h-[50px] w-[50px] rounded-xl text-black">Back</button>
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Add User
        </h1>
        <div className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First Name"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            placeholder="Last Name"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="email"
            value={gmail}
            onChange={(e) => setGmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
              submitting
                ? "bg-green-300 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-400 hover:scale-105"
            }`}
          >
            {submitting ? "Submitting..." : "Create User"}
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Users List
        </h2>

        {loading ? (
          <p className="text-center text-gray-300">Loading...</p>
        ) : users.length === 0 ? (
          <p className="text-center text-gray-300">No users found.</p>
        ) : (
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 flex justify-between items-center shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {user.first_name} {user.last_name}
                  </h3>
                  <p className="text-gray-300">{user.age} years old</p>
                  <p className="text-gray-400 text-sm">{user.email}</p>
                </div>

                <button
                  onClick={() => handleDelete(user.id)}
                  disabled={deleting}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    deleting
                      ? "bg-red-300 cursor-not-allowed"
                      : "bg-red-500 hover:bg-red-400 hover:scale-110"
                  }`}
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);
}
