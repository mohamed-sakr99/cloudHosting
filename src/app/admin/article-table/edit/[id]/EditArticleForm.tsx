"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { DOMAIN } from "@/utils/constants";
import { useRouter } from "next/navigation";
import ButtonSpinner from "@/components/home/ButtonSpinner";
import { Article } from "@/generated/prisma";

interface EditArticleFormProps {
    article: Article;
}

const EditArticleForm = ({ article }: EditArticleFormProps) => {
  const [title, setTitle] = useState(article.title);
  const [description, setDescription] = useState(article.description);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const FormSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === "") {
      toast.error("Title is required");
      return;
    }
    if (description.trim() === "") {
      toast.error("Description is required");
      return;
    }
    try {
        setLoading(true);
      await axios.put(`${DOMAIN}/api/articles/${article.id}`, {
        title,
        description,
      });
      toast.success("Article updated successfully");
      setLoading(false);
    //   router.refresh()
     router.push("/admin/article-table?pageNumber=1");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error?.response?.data?.message);
      }
      setLoading(false);
    }
  };
  return (
    <div className="bg-white shadow-md rounded-lg p-5 w-full">
      <div className="mx-5 my-10">Add New Article</div>
      <form className="flex flex-col gap-4" onSubmit={FormSubmitHandler}>
        <input
          type="text"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows={4}
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg text-lg transition"
        >
           {loading ? <ButtonSpinner /> : "Update"}
        </button>
      </form>
    </div>
  );
};

export default EditArticleForm;
