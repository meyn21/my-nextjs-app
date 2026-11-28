"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const VALID_USERNAME = "Hachiware";
const VALID_PASSWORD = "123123";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please fill in both fields.");
    } else if (username !== VALID_USERNAME) {
      setError("Wrong username.");
    } else if (password !== VALID_PASSWORD) {
      setError("Wrong password.");
    } else {
      setError("");
      router.push("/profile");
    }
  };

  return (
    <div className="flex-1 flex-col justify-center items-center bg-blue-700 flex">
      <div className="bg-gray-100 flex flex-col justify-center items-center py-4 px-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-blue-400/20 transition-all duration-300 w-80">
        <p className="text-xl font-bold text-gray-800">Log In</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mt-4 w-full py-2 px-3 rounded border border-gray-300 bg-white text-gray-800"
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 w-full py-2 px-3 rounded border border-gray-300 bg-white text-gray-800"
        />

        <label className="mt-2 self-start flex items-center gap-2 text-sm text-gray-800">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          Show Password
        </label>

        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        <button
          className="mt-4 w-full bg-blue-700 text-white font-bold py-2 px-4 rounded shadow hover:cursor-pointer"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}
