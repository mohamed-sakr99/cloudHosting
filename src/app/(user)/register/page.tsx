import React from 'react'
import RegisterForm from './RegisterFrom'
// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";
const RegisterPage = async () => {
     /// im using midlle ware insated of this code 
//   const cookieStore = await cookies();
//   const token = cookieStore.get("jwtToken")?.value || "";
//   if (token) {
//     redirect("/");
//   }

  return (
        <section className="fix-height container mx-auto flex items-center justify-center px-7">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          create new account
        </h1>
        <RegisterForm />
      </div>
    </section>
  )
}

export default RegisterPage