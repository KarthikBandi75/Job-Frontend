import React, { useState } from "react";
import {
  MdKeyboardDoubleArrowDown,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";
import { toast } from "react-toastify";
import { createJob } from "../api/jobApi.js";
import { assets } from "../assets/assets.js";

export default function JobModal({ isOpen, onClose, getJobs }) {
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    min_salary: "",
    max_salary: "",
    job_type: "",
    deadline: "",
    description: "",
  });

  const locations = ["Hyderabad", "Bangalore", "Chennai", "Delhi", "Pune"];
  const [showSuggestions, setShowSuggestions] = useState(false);

  if (!isOpen) return null;

  const validateFields = () => {
    if (!jobData.title.trim()) return "Job title is required";
    if (jobData.title.length < 3)
      return "Job title must be at least 3 characters";

    if (!jobData.company.trim()) return "Company name is required";
    if (jobData.company.length < 2)
      return "Company name must be at least 2 characters";

    if (!jobData.location) return "Location is required";
    if (!jobData.job_type) return "Job type is required";

    if (!jobData.min_salary) return "Min salary is required";
    if (isNaN(jobData.min_salary)) return "Min salary must be a number";
    if (jobData.min_salary <= 0) return "Min salary must be greater than 0";

    if (!jobData.max_salary) return "Max salary is required";
    if (isNaN(jobData.max_salary)) return "Max salary must be a number";
    if (parseInt(jobData.max_salary) <= parseInt(jobData.min_salary))
      return "Max salary must be greater than Min salary";

    if (!jobData.deadline) return "Application deadline is required";

    if (!jobData.description.trim()) return "Job description is required";
    if (jobData.description.length < 20)
      return "Job description must be at least 20 characters";

    return null;
  };

  const handleCreateJob = async () => {
    const error = validateFields();
    if (error) {
      toast.warn(error);
      return;
    }

    try {
      await createJob(jobData);
      toast.success("Job Created Successfully");
      setJobData({
        title: "",
        company: "",
        location: "",
        min_salary: "",
        max_salary: "",
        job_type: "",
        deadline: "",
        description: "",
      });
      onClose();
      getJobs();
    } catch (err) {
      toast.error("Failed to create job. Try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        style={{ backdropFilter: "blur(6px)" }}
        onClick={onClose}
      />
      <div className="relative z-[1001] bg-white rounded-lg shadow-lg max-w-[650px] w-full max-h-[90vh] overflow-y-auto p-6 mx-4">
        <h2 className="text-lg font-bold text-center mb-4">
          Create Job Opening
        </h2>
        <form className="grid md:grid-cols-2 gap-3 text-[#636363] font-[600]">
          {/* Job Title */}
          <div className="grid gap-1">
            <label>Job Title</label>
            <input
              type="text"
              value={jobData.title}
              onChange={(e) =>
                setJobData({ ...jobData, title: e.target.value })
              }
              placeholder="Full Stack Developer"
              className="w-full border rounded-[6px] py-1 px-3 placeholder:text-sm"
            />
          </div>

          {/* Company Name */}
          <div className="grid gap-1">
            <label>Company Name</label>
            <input
              type="text"
              value={jobData.company}
              onChange={(e) =>
                setJobData({ ...jobData, company: e.target.value })
              }
              placeholder="Amazon, Microsoft, Swiggy"
              className="w-full border rounded-[6px] py-1 px-3 placeholder:text-sm"
            />
          </div>

          {/* Location - Custom Dropdown */}
          {/* Location - Hybrid Dropdown */}
          <div className="grid gap-1 relative">
            <label>Location</label>
            <input
              type="text"
              value={jobData.location}
              onChange={(e) => {
                setJobData({ ...jobData, location: e.target.value });
                setShowSuggestions(e.target.value ? "location" : false);
              }}
              placeholder="Choose Preferred Location"
              className="w-full border rounded-[6px] py-1.5 px-3"
            />

            {showSuggestions === "location" && jobData.location && (
              <div className="absolute top-full left-0 w-full bg-white rounded-lg shadow-[0px_0px_24px_0px_#A9A9A940] mt-1 z-50 max-h-40 overflow-y-auto">
                {locations
                  .filter((loc) =>
                    loc.toLowerCase().includes(jobData.location.toLowerCase())
                  )
                  .map((loc) => (
                    <div
                      key={loc}
                      className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer transition"
                      onClick={() => {
                        setJobData({ ...jobData, location: loc });
                        setShowSuggestions(false);
                      }}
                    >
                      {loc}
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Job Type - Custom Dropdown */}
          <div className="grid gap-1 relative">
            <label>Job Type</label>
            <div
              className="w-full border rounded-[6px] py-1.5 px-3 cursor-pointer 
              bg-white shadow-[0px_0px_24px_0px_#A9A9A940] relative"
              onClick={() =>
                setShowSuggestions(
                  showSuggestions === "jobType" ? false : "jobType"
                )
              }
            >
              {jobData.job_type || "Full-time"}
            </div>

            {showSuggestions === "jobType" && (
              <div className="absolute top-full left-0 w-full bg-white rounded-lg shadow-[0px_0px_24px_0px_#A9A9A940] mt-1 z-50">
                {["Full-time", "Part-time", "Contract", "Internship"].map(
                  (type) => (
                    <div
                      key={type}
                      className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer transition"
                      onClick={() => {
                        setJobData({ ...jobData, job_type: type });
                        setShowSuggestions(false);
                      }}
                    >
                      {type}
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          {/* Salary + Deadline */}
          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            <div className="grid gap-1">
              <label>Salary Range</label>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center border rounded-[6px] px-2">
                  <img
                    src={assets.salary}
                    alt="salary"
                    className="w-5 h-5 mr-2"
                  />
                  <input
                    type="number"
                    value={jobData.min_salary}
                    onChange={(e) =>
                      setJobData({ ...jobData, min_salary: e.target.value })
                    }
                    placeholder="0"
                    className="w-full py-1 outline-none"
                  />
                </div>
                <div className="flex items-center border rounded-[6px] px-2">
                  <img
                    src={assets.salary}
                    alt="salary"
                    className="w-5 h-5 mr-2"
                  />
                  <input
                    type="number"
                    value={jobData.max_salary}
                    onChange={(e) =>
                      setJobData({ ...jobData, max_salary: e.target.value })
                    }
                    placeholder="12,00,000"
                    className="w-full py-1 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-1">
              <label>Application Deadline</label>
              <input
                type="date"
                value={jobData.deadline}
                onChange={(e) =>
                  setJobData({ ...jobData, deadline: e.target.value })
                }
                className="w-full border rounded-[6px] py-1 px-3"
              />
            </div>
          </div>

          {/* Description */}
          <div className="grid gap-1 md:col-span-2">
            <label>Job Description</label>
            <textarea
              value={jobData.description}
              onChange={(e) =>
                setJobData({ ...jobData, description: e.target.value })
              }
              placeholder="Please share a description to let the candidate know more about the job role"
              className="w-full min-h-[100px] border rounded-[6px] py-1 px-3 placeholder:text-sm"
            />
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-between mt-4">
            <button
              type="button"
              onClick={() => toast.info("Draft saved locally ")}
              className="flex border items-center px-5 py-1.5 rounded-[6px] border-black gap-2 cursor-pointer"
            >
              <span>Save Draft</span>
              <MdKeyboardDoubleArrowDown />
            </button>
            <button
              type="button"
              onClick={handleCreateJob}
              className="flex items-center px-5 py-1.5 bg-[#00AAFF] text-white rounded-[6px] gap-1 cursor-pointer"
            >
              <span>Publish</span>
              <MdKeyboardDoubleArrowRight />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
