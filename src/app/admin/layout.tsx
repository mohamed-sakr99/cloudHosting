import AdminSidebar from "./AdminSidebar";
import type { Metadata } from "next";

interface AdminLayoutProps {
  children: React.ReactNode;    
}
export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "this is the admin dashboard layout",
};
const AdminDashboardLayout = ({ children }: AdminLayoutProps) => {
  return (
    <div className="overflow-height flex items-start justify-between overflow-hidden">
      <div className="overflow-height w-15 lg:w-1/5 bg-purple-600 text-white p-1 lg:p-5">
        <AdminSidebar />
      </div>
      <div className="overflow-height flex-1 overflow-y-scroll p-5">
        {children}
      </div>
    </div>
  )
}

export default AdminDashboardLayout