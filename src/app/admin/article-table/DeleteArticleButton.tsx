"use client";
import { DOMAIN } from "@/utils/constants";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface DeleteArticleButtonProps {
  articleId: number;
}
const DeleteArticleButton = ({ articleId }: DeleteArticleButtonProps) => {
  const router = useRouter();

  const handleDelete = async () => {
    try {
      if (confirm("Are you sure you want to delete this article?")) {
        await axios.delete(`${DOMAIN}/api/articles/${articleId}`);
        router.refresh();
        toast.success("Article deleted successfully");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
        console.log("error from login", error.response?.data);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };
  return (
    <button
      onClick={handleDelete}
      className="text-white bg-red-500 mx-2 hover:bg-red-800 underline py-1 px-2 inline-block text-center cursor-pointer transition-all"
    >
      Delete
    </button>
  );
};

export default DeleteArticleButton;
