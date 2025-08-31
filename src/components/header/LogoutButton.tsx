"use client";
import { DOMAIN } from "@/utils/constants";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import axios from "axios";
export const LogoutButton = () => {
  const router = useRouter();

  const logoutHandler = async () => {
    try {
      await axios.get(`${DOMAIN}/api/users/logout`);
      toast.success("Logged out successfully");
      router.push("/login");
      router.refresh();
    } catch (error) {
      toast.error("Error logging out");
      console.error("Error logging out:", error);
    }
  };

  return (
    <button onClick={logoutHandler} className="bg-gray-700 text-white py-2 px-4 rounded cursor-pointer">
      Logout
    </button>
  )
}
