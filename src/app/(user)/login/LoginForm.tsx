"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import axios from "axios";
import { DOMAIN } from "@/utils/constants";
import ButtonSpinner from "@/components/home/ButtonSpinner";

const LoginForm = () => {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const FormSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === "") {
      toast.error("Email is required");
      return;
    }
    if (password.trim() === "") {
      toast.error("Password is required");
      return;
    }
    try {
        setLoading(true);
      await axios.post(`${DOMAIN}/api/users/login`, { email, password });
      router.replace("/");
        setLoading(false);
      router.refresh();
      toast.success("Logged in successfully");
    }catch (error: unknown) {
  if (axios.isAxiosError(error)) {
    toast.error(error.response?.data?.message || "Something went wrong");
    console.log("error from login", error.response?.data);
  } else if (error instanceof Error) {
    toast.error(error.message);
    console.log("error from login", error.message);
  } else {
    toast.error("Something went wrong");
    console.log("Unknown error", error);
  }
  setLoading(false);
}
  };
  return (
    <div className="">
      <form className="flex flex-col gap-4" onSubmit={FormSubmitHandler}>
        <input
          type="email"
          placeholder="Enter your email"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
        disabled={loading}
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg transition"
        >
          {loading ? <ButtonSpinner/> : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
