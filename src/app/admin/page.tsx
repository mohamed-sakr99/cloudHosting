import React from 'react'
import AddArticleForm from './AddArticleForm'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyTokenForPage } from '@/utils/verifyToken';

const AdminPage = async() => {
    
      const cookieStore = await cookies();
      const token = cookieStore.get("jwtToken")?.value || "";
      if (!token) {
        redirect("/");
      }
      const payload = verifyTokenForPage(token);
      if (payload?.isAdmin === false) {
        redirect("/");
      }
    return (
    <div className='fix-height flex items-center justify-center text-2xl font-bold px-5 lg:px-20'>
        <AddArticleForm />
    </div>
  )
}

export default AdminPage
