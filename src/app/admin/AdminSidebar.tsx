import Link from "next/link";
import { CgMenuGridR } from "react-icons/cg";
import { MdOutlineArticle } from "react-icons/md";
import { FaRegComment } from "react-icons/fa";
const AdminSidebar = () => {
  return (
    <div>
      <Link href="/admin" className="flex items-center gap-2 p-2 text-white hover:bg-purple-700">
        <CgMenuGridR />
        <span className="hidden lg:block">Dashboard</span>
      </Link>
      <Link href="/admin/article-table?pageNumber=1" className="flex items-center gap-2 p-2 text-white hover:bg-purple-700">
        <MdOutlineArticle />
        <span className="hidden lg:block">Articles</span>
      </Link>
      <Link href="/admin/comments-table" className="flex items-center gap-2 p-2 text-white hover:bg-purple-700">
        <FaRegComment />
        <span className="hidden lg:block">Comments</span>
      </Link>
    </div>
  );
};

export default AdminSidebar;
