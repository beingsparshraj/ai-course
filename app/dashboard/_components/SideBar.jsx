"use client";
import Image from "next/image";
import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import {
  HiOutlineSquare3Stack3D,
  HiOutlineShieldCheck,
  HiOutlinePower,
} from "react-icons/hi2";
import Link from "next/link";
import { usePathname } from "next/navigation";

import LinearProgress from "@mui/material/LinearProgress";

export default function SideBar() {
  const Menu = [
    {
      id: 1,
      name: "Home",
      icon: <IoHomeOutline size={20} />,
      path: "/dashboard",
    },
    {
      id: 2,
      name: "Explore",
      icon: <HiOutlineSquare3Stack3D size={20} />,
      path: "/dashboard/explore",
    },
    {
      id: 3,
      name: "Upgrade",
      icon: <HiOutlineShieldCheck size={20} />,
      path: "/dashboard/upgrade",
    },
    {
      id: 4,
      name: "Logout",
      icon: <HiOutlinePower size={20} />,
      path: "/dashboard/logout",
    },
  ];

  const path = usePathname();

  return (
    <div className="fixed h-full md:w-64 p-5 shadow-md bg-white ">
      {/* Logo */}
      <div className="flex items-center justify-center mb-8">
        <Image src="/next.svg" width={160} height={100} alt="logo" />
      </div>
      {/* Menu List */}
      <ul className="space-y-4">
        {Menu.map((item) => (
          <li key={item.id}>
            <Link
              href={item.path}
              className={` mb-2 flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-all ${item.path === path && 'bg-gray-100 text-black'
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className=" absolute bottom-10 w-[80%] mt-6 px-2">
        <LinearProgress variant="determinate" value={33} />
        <h2 className='text-sm my-2'>3 Out of 5 Course created</h2>
        <h2 className='text-xs text-gray-500'>Upgrade to Pro for more features</h2>
      </div>
      


    </div>
  );
}
