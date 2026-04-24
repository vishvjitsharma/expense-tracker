import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");

  // 🔥 Fetch user
  const fetchUser = async () => {
    try {
      if (!token) return;

      const res = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUser();

    // 🔥 Listen for profile updates
    const handleStorageChange = () => {
      fetchUser();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [token]);

  // 🔥 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow">
      
      {/* LOGO */}
      <h1 className="text-lg font-bold">Expense Tracker 💸</h1>

      {/* NAV LINKS */}
      <div className="flex items-center space-x-4">

        {token ? (
          <>
            {/* 👤 USER NAME */}
            {user && (
              <span className="text-gray-300">
                Hi, <span className="font-semibold">{user.name}</span>
              </span>
            )}

            <Link to="/" className="hover:text-gray-300">
              Home
            </Link>

            <Link to="/expenses" className="hover:text-gray-300">
              Expenses
            </Link>

            <Link to="/profile" className="hover:text-gray-300">
              Profile
            </Link>

            {/* 🔴 LOGOUT */}
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-gray-300">
              Login
            </Link>

            <Link to="/signup" className="hover:text-gray-300">
              Signup
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;