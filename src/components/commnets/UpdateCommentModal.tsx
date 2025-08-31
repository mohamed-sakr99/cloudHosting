"use client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Dispatch, FormEvent, SetStateAction, useState } from "react";
import axios from "axios";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { DOMAIN } from "@/utils/constants";

interface UpdateCommentModalProps {
  setOpen: Dispatch<SetStateAction<boolean>>;
  text: string;
  commentId: number;
}

const UpdateCommentModal = ({
  setOpen,
  text,
  commentId,
}: UpdateCommentModalProps) => {
  const [updatedText, setUpdatedText] = useState(text);
  const router = useRouter();
  const FormSubmitHandler = async (e: FormEvent) => {
    e.preventDefault();
    if (!updatedText) return toast.info("Comment text is required");
    try {
      await axios.put(`${DOMAIN}/api/comments/${commentId}`, { text: updatedText });
      toast.success("Comment updated successfully");
      router.refresh();
      setUpdatedText("");
      setOpen(false);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error?.response?.data?.message ||
            "An error occurred while updating the comment"
        );
      } else {
        toast.error("An unexpected error occurred");
      }
    }
  };
  return (
    <div className="fixed left-0 right-0 top-0 bottom-0 z-10 bg-black opacity-40 flex items-center justify-center">
      <div className="bg-white p-4 rounded-lg shadow-md w-2/4">
        <div className="w-full bg-white rounded-l-lg p-3">
          <div className="flex justify-end items-start">
            <IoMdCloseCircleOutline
              onClick={() => setOpen(false)}
              className="text-red-500 cursor-pointer text-2xl hover:text-gray-700  mt-2 mb-4"
            />
          </div>
          <form onSubmit={FormSubmitHandler}>
            <input
              type="text"
              placeholder="Update your comment"
              className="border p-2 w-full text-xl bg-white"
              value={updatedText}
              onChange={(e) => setUpdatedText(e.target.value)}
            />
            <button className="w-full bg-green-900 text-xl text-white mt-2 p-1 rounded-lg hover:bg-green-700 transition">
              Edit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCommentModal;
