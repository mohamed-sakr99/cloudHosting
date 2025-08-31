"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { DOMAIN } from "@/utils/constants";
import { useRouter } from "next/navigation";
import ButtonSpinner from "@/components/home/ButtonSpinner";

const RegisterForm = () => {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const FormSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === "") {
      toast.error("Username is required");
      return;
    }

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
      await axios.post(`${DOMAIN}/api/users/register`, {
        username,
        email,
        password,
      });
      router.replace("/");
      setLoading(false);
      router.refresh();
      toast.success("Registered successfully");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
        console.log("error from register", error.response?.data);
      } else if (error instanceof Error) {
        toast.error(error.message);
        console.log("error from register", error.message);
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
          type="text"
          placeholder="Enter your username"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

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
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg transition"
        >
          {loading ? <ButtonSpinner /> : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
