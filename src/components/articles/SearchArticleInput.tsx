"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
const SearchArticleInput = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const FormSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchText.trim() === "") {
      // toast.error("Search text is required");
      // return;
    }
    router.push(`/articles/search?searchText=${searchText}`)
  };
  return (
    <div className="p-5 m-5">
      <form className="flex flex-col gap-4" onSubmit={FormSubmitHandler}>
        <input
          type="search"
          placeholder="Enter your search text"
          className="bg-white w-full rounded p-3 text-3xl text-gray-900 border-none"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </form>
    </div>
  );
};

export default SearchArticleInput;
