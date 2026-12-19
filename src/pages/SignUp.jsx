import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";

export default function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (formData.password !== formData.rePassword) {
      setErrorMsg("Password and confirm password do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/signup", formData);
      let token = res.data?.data?.token;
      if (!token) {
        const signInRes = await axiosInstance.post("/auth/signin", {
          email: formData.email,
          password: formData.password,
        });
        token = signInRes.data?.data?.token;
      }

      if (token) {
        localStorage.setItem("token", token);
      }

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Failed to create account. Check inputs."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 shadow-sm">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white text-center">
          Sign Up
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center">
          Create a new account to continue.
        </p>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Khaled Ahmed"
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Abcd1234"
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="rePassword"
              required
              value={formData.rePassword}
              onChange={handleChange}
              placeholder="Abcd1234"
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg font-semibold bg-black dark:bg-white text-white dark:text-black hover:opacity-85 transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to="/signin"
            state={{ from: redirectTo }}
            className="font-semibold underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}