import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const token = localStorage.getItem("token");

  // 🔥 Fetch user
  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setUser(data);

      setFormData({
        name: data.name || "",
        email: data.email || "",
        password: "",
      });

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // 🔥 Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      alert(data.msg || "Profile updated!");

      // 🔥 Notify Navbar to refresh
      localStorage.setItem("profileUpdated", Date.now());

      setIsEditing(false);
      fetchUser();

    } catch (error) {
      console.error(error);
    }
  };

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md">

        <h1 className="text-2xl font-bold mb-4">Profile</h1>

        {!isEditing ? (
          <>
            {/* 👁 VIEW MODE */}
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            {/* ✏️ EDIT MODE */}
            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                type="password"
                name="password"
                placeholder="New Password (optional)"
                value={formData.password}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="w-full bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>

            </form>
          </>
        )}

      </div>
    </div>
  );
}

export default Profile;