
import BackgroundLayout from "./switch";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <BackgroundLayout>
      <div className="w-full max-w-md bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-gray-800">
        <h1 className="text-3xl font-bold text-green-100 mb-6 text-center">
          Create Account ✨
        </h1>

        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-sm mb-1 text-gray-300">Full Name</label>
            <input
              type="text"
              placeholder="e.g. John Smith"
              className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Email</label>
            <input
              type="email"
              placeholder="e.g. example@gmail.com"
              className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-white text-black font-semibold py-3 rounded-full hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-green-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </BackgroundLayout>
  );
};

export default Signup;
