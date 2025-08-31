"use client";
import { GrTechnology } from "react-icons/gr";
import style from "./Header.module.css";
import Link from "next/link";
import { useState } from "react";
import { MdMenu } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";

interface navbarProps {
  isAdmin?: boolean;
}

export const Navbar = ({ isAdmin }: navbarProps) => {
  const [toggle, setToggle] = useState(false);
  return (
    <nav className={style.navbar}>
      <div>
        <Link href="/" className={style.logo}>
          Cloud <GrTechnology /> Hosting
        </Link>
        <div className={style.menu}>
          {toggle ? (
            <IoCloseSharp onClick={() => setToggle(!toggle)} />
          ) : (
            <MdMenu onClick={() => setToggle(!toggle)} />
          )}
        </div>
      </div>
      <div
        className={style.navlinksWrapper}
        style={{
          clipPath: (toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)") || "",
        }}
      >
        <ul className={style.navLinks}>
          <Link
            onClick={() => setToggle(false)}
            className={style.navLink}
            href="/"
          >
            Home
          </Link>

          <Link
            onClick={() => setToggle(false)}
            className={style.navLink}
            href="/articles?pageNumber=1"
          >
            Articles
          </Link>

          <Link
            onClick={() => setToggle(false)}
            className={style.navLink}
            href="/about"
          >
            about
          </Link>

          {isAdmin && (
            <Link
              onClick={() => setToggle(false)}
              className={style.navLink}
              href="/admin"
            >
              admin
            </Link>
          )}
        </ul>
      </div>
    </nav>
  );
};
