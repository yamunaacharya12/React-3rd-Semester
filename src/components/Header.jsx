import React from "react";
import { MdEmail } from "react-icons/md";
import { FaAngleDown, FaPhoneAlt } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import { LuUserRound } from "react-icons/lu";
import Navbar from "./Navbar";

function Header() {
  return (
    <>


      <div className="bg-[blue] text-white h-10 flex justify-between px-20 pl-10">
        <div className="flex gap-2">
          <div className="flex">
            <div className="flex items-center gap-2">
              <MdEmail className="text-[20px]" />
              <p className="font-semibold">test@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-[20px]" />
            <p className="font-semibold">9849354682</p>
          </div>
        </div>


      <div className="flex gap-2">
      <div className="flex items-center">
        <p>English</p>
        <FaAngleDown/>
      </div>
      <div className="flex items-center">
        <p>USD</p>
        <FaAngleDown/>
      </div>
      <div className="flex items-center">
        <p>Login</p>
        <LuUserRound />
        <FaAngleDown/>
      </div>
      <div className="flex items-center">
        <p>Wishlist</p>
        <FaAngleDown/>
      </div>
      <div className="flex items-center">
        <CiShoppingCart />
        <FaAngleDown/>
      </div>
      </div>
      </div>
      <Navbar/>
    </>
  );
}

export default Header;
