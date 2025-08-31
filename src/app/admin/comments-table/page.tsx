import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { Comments } from "@/generated/prisma/client";
import { getAllComments } from "@/apiCalls/adminApiCalls";
import DeleteCommentButton from "./DeleteCommentButton";
const AdminCommentsTable = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  if (!token) {
    redirect("/");
  }
  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) {
    redirect("/");
  }
  const comments: Comments[] = await getAllComments(token);

  console.log(comments);
  return (
    <section className="p-5">
      <h1 className="mb-7 text-2xl font-semibold text-gray-700">
        Admin Comments Table
      </h1>
      <table className="table w-full text-left">
        <thead>
          <tr className="border-b-2 border-gray-300 border-t-2 ">
            <th className="p-3">Comment</th>
            <th className="hidden lg:inline-block p-3">Created At</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => (
            <tr key={comment.id} className="border-b border-gray-200 border-t">
              <td className="p-3 text-gray-700">{comment.text}</td>
              <td className="p-3 text-gray-700">
                {new Date(comment.createdAt).toDateString()}
              </td>
              <td>
               <DeleteCommentButton commentId={comment.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default AdminCommentsTable;
