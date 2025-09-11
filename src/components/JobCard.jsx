import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";
import { assets } from "../assets/assets";

export default function JobCard({ job }) {
  const getTimeAgo = (val) => {
    const createdDate = new Date(val);
    const date = new Date();
    const diff = date - createdDate;
    const daysAgo = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hoursAgo = Math.floor(diff / (1000 * 60 * 60));

    if (daysAgo >= 1) {
      return `${daysAgo}d`;
    } else {
      return `${hoursAgo}hr`;
    }
  };

  const daysAgo = getTimeAgo(job.createdAt);

  // Format salary into Lakhs (1 decimal if needed)
  const formatSalary = (value) => {
    const lpa = value / 100000;
    return lpa % 1 === 0 ? `${lpa} LPA` : `${lpa.toFixed(1)} LPA`;
  };

  // Split description into points
  const points = job.description.split("\n").filter((p) => p.trim() !== "");

  return (
    <motion.div
      className="relative w-[316px] h-[345px] bg-white rounded-[12px] shadow-[0px_0px_14px_0px_#D3D3D326] flex flex-col p-4 mt-0"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Logo */}
      <div className="bg-gradient-to-b from-[#FEFEFD] to-[#F1F1F1] border border-white rounded-xl shadow-[0px_0px_10.25px_0px_#94949440] w-fit p-2">
        <img
          src={assets.amazon}
          width={83.46}
          height={82}
          alt="Company Logo"
          className="w-11 h-11"
        />
      </div>

      {/* Time Ago */}
      <div className="absolute top-[16px] right-[19px] w-[75px] h-[33px] rounded-[10px] bg-[#B0D9FF] flex items-center justify-center font-semibold text-sm">
        {daysAgo} Ago
      </div>

      {/* Title */}
      <h1 className="mt-[30px] w-[190px] h-[27px] text-[20px] font-bold text-black leading-[100%] truncate">
        {job.title}
      </h1>

      {/* Exp / Onsite / Salary */}
      <div className="mt-[13px] flex gap-4 w-[263px] h-[22px] text-[15px] text-[#5A5A5A] font-medium">
        <div className="flex gap-1 items-center">
          <img src={assets.exp} width={20} height={20} alt="exp" className="w-5 h-4" />
          <p>1-3 yr Exp</p>
        </div>
        <div className="flex gap-1 items-center">
          <img src={assets.site} width={20} height={20} alt="work mode" className="w-5 h-4" />
          <p>Onsite</p>
        </div>
        <div className="flex gap-1 items-center">
          <img src={assets.lpa} width={20} height={20} alt="salary" className="w-5 h-4" />
          <p>{formatSalary(job.max_salary)}</p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-[15px] w-[300px] h-[76px] text-[#555555] font-medium text-[14px] leading-[120%]">
        {points.slice(0, 2).map((point, i) => (
          <p key={i} className="mb-1">
            • {point}
          </p>
        ))}
      </div>

      {/* Apply Button */}
      <Link
        to="/"
        className="mt-auto w-[284px] h-[46px] rounded-[10px] bg-[#00AAFF] border border-[#00AAFF] shadow-[0px_0px_14px_0px_#5D5D5D26] flex items-center justify-center text-white font-semibold text-[15px] hover:bg-[#0090db] transition"
      >
        Apply Now
      </Link>
    </motion.div>
  );
}
