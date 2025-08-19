"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Logo from "../../../assets/images/logo-white.svg"; // your logo


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // TODO: replace with API call
    if (email === "user@thememakker.com" && password === "password") {
      router.push("/admin/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="w-full md:w-1/3  bg-[#0f1126] flex flex-col justify-center items-center p-10">
        <div className="mb-8">
          <Image src={Logo} alt="Lucid" width={120} height={40} />
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-md w-full max-w-sm p-8 absulate"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Login to your account
          </h2>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Login
          </button>

          {/* Links */}
          <div className="text-center mt-4 text-sm">
            <a href="/forgotpassword" className="text-cyan-600 hover:underline">
              Forgot password?
            </a>
          </div>
          <div className="text-center mt-2 text-sm">
            Don’t have an account?{" "}
            <a href="/register" className="text-cyan-600 hover:underline">
              Register
            </a>
          </div>
        </form>
      </div>

      {/* Right Panel (Background / Image) */}
      <div className="hidden md:flex md:w-2/3 items-center justify-center">
        <div className="relative w-full h-screen">
          <Image
            src="/loginbg.jpg"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
