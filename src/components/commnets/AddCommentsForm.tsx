"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/navigation";

import { DOMAIN } from "@/utils/constants";
import ButtonSpinner from "../home/ButtonSpinner";

interface AddCommentsFormProps {
  articleId: number;
}

const AddCommentsForm = ({ articleId }: AddCommentsFormProps) => {
  const router = useRouter();
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);

  const FormSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() === "") {
      toast.error("Comment text is required");
      return;
    }
    try {
      setLoading(true);
      await axios.post(`${DOMAIN}/api/comments`, {
        text: commentText,
        articleId: articleId,
      });
      toast.success("Comment added successfully");
      setCommentText("");
      router.refresh();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
        console.log("error from comment add", error.response?.data);
      } else if (error instanceof Error) {
        toast.error(error.message);
        console.log("error from comment add", error.message);
      } else {
        toast.error("Something went wrong");
        console.log("Unknown error", error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-1 m-1">
      <form
        className="flex items-center justify-between gap-4"
        onSubmit={FormSubmitHandler}
      >
        <input
          type="text"
          placeholder="Enter your comment"
          className="bg-white w-full rounded-lg text-lg p-3 text-gray-700"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-900 text-white mt-2 p-3 mb-2 w-min rounded-lg text-lg transition"
        >
          {loading ? <ButtonSpinner /> : "Comment"}
        </button>
      </form>
    </div>
  );
};

export default AddCommentsForm;
