import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import FilterBar from "./FilterBar";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar({ onCreateJob, onFilter }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ================= Desktop Navbar (existing) ================= */}
      <div className="hidden md:block fixed top-0 left-0 w-full bg-white shadow-[0px_0px_20px_0px_#7F7F7F26] border border-[#FCFCFC] z-[100]">
        <div className="flex justify-center py-4">
          <nav className="w-[890px] h-[80px] rounded-[122px] border border-[#FCFCFC] shadow-[0px_0px_20px_0px_#7F7F7F26] flex items-center justify-between px-6">
            {/* Logo */}
            <div className="w-[44px] h-[44.67px] flex items-center justify-center">
              <Link to="/">
                <img src={assets.Logo} alt="Logo" className="w-[44px] h-auto" />
              </Link>
            </div>

            {/* Links */}
            <div className="w-[613px] h-[48px] flex items-center justify-between text-gray-800 font-medium">
              <Link to="/" className="w-[102px] h-[48px] flex items-center justify-center rounded-md duration-200 hover:text-blue-500">Home</Link>
              <Link to="/" className="w-[130px] h-[48px] flex items-center justify-center rounded-md duration-200 hover:text-blue-500">Find Jobs</Link>
              <Link to="/" className="w-[146px] h-[48px] flex items-center justify-center rounded-md duration-200 hover:text-blue-500">Find Talents</Link>
              <Link to="/" className="w-[123px] h-[48px] flex items-center justify-center rounded-md duration-200 hover:text-blue-500">About Us</Link>
              <Link to="/" className="w-[148px] h-[48px] flex items-center justify-center rounded-md duration-200 hover:text-blue-500">Testimonials</Link>
            </div>

            {/* Create Job Button */}
            <button
              onClick={onCreateJob}
              className="w-[133px] h-[48px] rounded-full flex items-center justify-center bg-gradient-to-b from-[#A128FF] to-[#6100AD] text-white hover:opacity-95 cursor-pointer"
            >
              Create Jobs
            </button>
          </nav>
        </div>
        <div className="w-full mt-5">
          <FilterBar onFilter={onFilter} />
        </div>
      </div>

      {/* ================= Medium Screens Navbar ================= */}
      <div className="hidden sm:flex md:hidden flex-col fixed top-0 left-0 w-full bg-white shadow-md z-[100]">
        <div className="flex justify-between items-center p-4">
          {/* Logo */}
          <Link to="/">
            <img src={assets.Logo} alt="Logo" className="w-10 h-auto" />
          </Link>

          {/* Links */}
          <div className="flex items-center gap-3">
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Home</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Find Jobs</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Find Talents</Link>
          </div>

          {/* Create Job */}
          <button
            onClick={onCreateJob}
            className="px-3 py-2 rounded-full bg-gradient-to-b from-[#A128FF] to-[#6100AD] text-white text-sm hover:opacity-95"
          >
            Create Jobs
          </button>
        </div>
        <div className="p-2">
          <FilterBar onFilter={onFilter} />
        </div>
      </div>

      {/* ================= Small Screens Navbar (Hamburger) ================= */}
      <div className="sm:hidden fixed top-0 left-0 w-full bg-white shadow-md z-[100]">
        <div className="flex justify-between items-center p-4">
          {/* Logo */}
          <Link to="/">
            <img src={assets.Logo} alt="Logo" className="w-10 h-auto" />
          </Link>

          {/* Hamburger Menu */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="cursor-pointer">
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>

        {/* Slide-down Menu */}
        {menuOpen && (
          <div className="flex flex-col px-4 pb-4 gap-3">
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Home</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Find Jobs</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Find Talents</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">About Us</Link>
            <Link to="/" className="text-gray-800 text-sm hover:text-blue-500">Testimonials</Link>

            <button
              onClick={onCreateJob}
              className="w-full py-2 rounded-full bg-gradient-to-b from-[#A128FF] to-[#6100AD] text-white text-sm hover:opacity-95 mt-2"
            >
              Create Jobs
            </button>

            <div className="mt-3">
              <FilterBar onFilter={onFilter} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
