import Link from "next/link";
import style from "./Header.module.css";
import { Navbar } from "./Navbar";
import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { LogoutButton } from "./LogoutButton";
const Header = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  const payload = token ? verifyTokenForPage(token as string) : null;
  return (
    <header className={style.header}>
      <Navbar isAdmin={payload?.isAdmin || false} />
      <div className={style.right}>
        {payload ? (
          <>
           welcome <strong className="text-blue-600 md:text-2xl capitalize"> {payload?.username}</strong>
           <LogoutButton />
          </>
        ) : (
          <>
            <Link className={style.btn} href="/login">
              Login
            </Link>
            <Link className={style.btn} href="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
