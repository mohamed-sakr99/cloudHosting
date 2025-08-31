"use client"
import { CommentWithUser } from "@/utils/types";
import {FaEdit, FaTrash} from "react-icons/fa";
import UpdateCommentModal from "./UpdateCommentModal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";
import { DOMAIN } from "@/utils/constants";
interface CommentItemProps {
    comment: CommentWithUser;
    userId: number| undefined
}
const CommentItem = ({ comment ,userId}: CommentItemProps) => {
    const router = useRouter();
    const handleDeleteComment = async()=>{
        try {
            if(confirm("Are you sure you want to delete this comment?")) {
                await axios.delete(`${DOMAIN}/api/comments/${comment.id}`);
                toast.success("Comment deleted successfully");
                router.refresh();
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error?.response?.data?.message ||
                    "An error occurred while deleting the comment"
                );
            } else {
                toast.error("An unexpected error occurred");
            }
        }
    }
    const [open ,setOpen] =useState(false)
  return (
    <div className="mb-5 rounded-lg p-3 bg-gray-200 border-2 border-gray-300">
        <div className="flex items-center justify-between mb-2">
            <strong className="text-gray-800 uppercase">
                {comment.user.username}
            </strong>
            <span className="bg-yellow-700 px-1 rounded-lg text-white text-sm">
                {new Date(comment.createdAt).toDateString()}
            </span>
        </div>
            <p className="text-gray-800 mb-2">
                {comment.text}
            </p>

            {
              userId &&  userId === comment.userId && (
                <div className="flex justify-end items-center">
                  <FaEdit onClick={() => setOpen(true)} className="text-blue-500 cursor-pointer mr-2" />
                  <FaTrash onClick={handleDeleteComment} className="text-red-500 cursor-pointer" />
                </div>
              )
            }
            {open && <UpdateCommentModal setOpen={setOpen} text={comment.text} commentId={comment.id} />}
    </div>
  )
}

export default CommentItem