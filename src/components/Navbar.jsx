import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { axiosInstance } from "../utils/axiosInstance";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const links = [
    { title: "HOME", path: "/" },
    { title: "COLLECTION", path: "/collection" },
    { title: "ABOUT", path: "/about" },
    { title: "CONTACT", path: "/contact" },
  ];

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("token");
      navigate("/signin", { replace: true });
    }
  };

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between shadow-md bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <h2 className="text-xl font-bold tracking-wider">FOREVER.</h2>
      <div className="hidden md:flex items-center space-x-8 font-medium">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
          >
            {link.title}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-sm font-semibold transition-all hover:shadow cursor-pointer"
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-sm font-semibold transition-all hover:shadow cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}