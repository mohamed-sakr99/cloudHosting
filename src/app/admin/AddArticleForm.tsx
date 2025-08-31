"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { DOMAIN } from "@/utils/constants";
import { useRouter } from "next/navigation";
import ButtonSpinner from "@/components/home/ButtonSpinner";

const AddArticleForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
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
      await axios.post(`${DOMAIN}/api/articles`, {
        title,
        description,
      });
      setTitle("");
      setDescription("");
      toast.success("Arti cle added successfully");
      setLoading(false);
      router.refresh()
    //   router.push("/articles");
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
          placeholder="Enter your title"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows={4}
          placeholder="Enter your description"
          className="border border-gray-300 p-3 rounded-lg text-lg focus:outline-none focus:border-blue-500"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg transition"
        >
           {loading ? <ButtonSpinner /> : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddArticleForm;
