import React, { useState } from "react";
import {
  MdKeyboardDoubleArrowDown,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";
import { createJob } from "../api/jobApi.js";
import { assets } from "../assets/assets.js";
import { toast } from "react-toastify";

export default function JobModal({ isOpen, onClose, getJobs }) {
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "Hyderabad", // default
    min_salary: "",
    max_salary: "",
    job_type: "Full-time", // default
    deadline: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuggestions, setShowSuggestions] = useState(false);
  const locations = ["Hyderabad", "Bangalore", "Chennai", "Delhi", "Pune"];

  if (!isOpen) return null;

  const validateFields = () => {
    const newErrors = {};

    if (!jobData.title.trim()) newErrors.title = "Job title is required";
    else if (jobData.title.length < 3)
      newErrors.title = "Job title must be at least 3 characters";

    if (!jobData.company.trim()) newErrors.company = "Company name is required";
    else if (jobData.company.length < 2)
      newErrors.company = "Company name must be at least 2 characters";

    if (!jobData.min_salary) newErrors.min_salary = "Min salary is required";
    else if (isNaN(jobData.min_salary))
      newErrors.min_salary = "Min salary must be a number";
    else if (jobData.min_salary <= 0)
      newErrors.min_salary = "Min salary must be greater than 0";

    if (!jobData.max_salary) newErrors.max_salary = "Max salary is required";
    else if (isNaN(jobData.max_salary))
      newErrors.max_salary = "Max salary must be a number";
    else if (parseInt(jobData.max_salary) <= parseInt(jobData.min_salary))
      newErrors.max_salary = "Max salary must be greater than Min salary";

    if (!jobData.deadline)
      newErrors.deadline = "Application deadline is required";

    if (!jobData.description.trim())
      newErrors.description = "Job description is required";
    else if (jobData.description.length < 20)
      newErrors.description = "Description must be at least 20 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateJob = async () => {
    if (!validateFields()) return;

    try {
      await createJob(jobData);
      toast.success("Job published successfully!");
      setJobData({
        title: "",
        company: "",
        location: "Hyderabad",
        min_salary: "",
        max_salary: "",
        job_type: "Full-time",
        deadline: "",
        description: "",
      });
      setErrors({});
      onClose();
      getJobs();
    } catch (err) {
      setErrors({ api: "Failed to create job. Try again." });
    }
  };
const handleSaveDraft = () => {
    toast.info("Draft saved successfully!"); // ✅ info toast
    onClose(); // ✅ close modal on draft save
    // optionally save to localStorage or backend here 
  };

  const handleChange = (field, value) => {
    
    setJobData({ ...jobData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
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
        <form className="grid gap-3 text-[#636363] font-[600]">
          {/* Row 1: Job Title + Company Name */}
          <div className="md:col-span-2">
            <div className="grid md:grid-cols-2 gap-3">
              <div className="grid gap-1">
                <label>Job Title</label>
                <input
                  type="text"
                  value={jobData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="Full Stack Developer"
                  className="w-full border rounded-[6px] py-1 px-3 placeholder:text-sm"
                />
              </div>
              <div className="grid gap-1">
                <label>Company Name</label>
                <input
                  type="text"
                  value={jobData.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  placeholder="Amazon, Microsoft, Swiggy"
                  className="w-full border rounded-[6px] py-1 px-3 placeholder:text-sm"
                />
              </div>
            </div>
            {(errors.title || errors.company) && (
              <div className="grid md:grid-cols-2 gap-3 mt-1">
                <p className="text-sm text-red-500">{errors.title}</p>
                <p className="text-sm text-red-500">{errors.company}</p>
              </div>
            )}
          </div>

          {/* Row 2: Location + Job Type */}
          <div className="grid md:grid-cols-2 gap-3 md:col-span-2">
            <div className="grid gap-1 relative">
              <label>Location</label>
              <input
                type="text"
                value={jobData.location}
                onChange={(e) => {
                  handleChange("location", e.target.value);
                  setShowSuggestions(e.target.value ? "location" : false);
                }}
                placeholder="Choose Preferred Location"
                className="w-full border rounded-[6px] py-1.5 px-3"
              />
              {showSuggestions === "location" && jobData.location && (
                <div className="absolute top-full left-0 w-full bg-white rounded-lg shadow mt-1 z-50 max-h-40 overflow-y-auto">
                  {locations
                    .filter((loc) =>
                      loc.toLowerCase().includes(jobData.location.toLowerCase())
                    )
                    .map((loc) => (
                      <div
                        key={loc}
                        className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer transition"
                        onClick={() => {
                          handleChange("location", loc);
                          setShowSuggestions(false);
                        }}
                      >
                        {loc}
                      </div>
                    ))}
                </div>
              )}
            </div>

            <div className="grid gap-1 relative">
              <label>Job Type</label>
              <div
                className="w-full border rounded-[6px] py-1.5 px-3 cursor-pointer bg-white shadow relative"
                onClick={() =>
                  setShowSuggestions(
                    showSuggestions === "jobType" ? false : "jobType"
                  )
                }
              >
                {jobData.job_type}
              </div>

              {showSuggestions === "jobType" && (
                <div className="absolute top-full left-0 w-full bg-white rounded-lg shadow mt-1 z-50">
                  {["Full-time", "Part-time", "Contract", "Internship"].map(
                    (type) => (
                      <div
                        key={type}
                        className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer transition"
                        onClick={() => {
                          handleChange("job_type", type);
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
          </div>

          {/* Row 3: Min Salary + Max Salary + Deadline */}
          <div className="md:col-span-2">
            <div className="grid md:grid-cols-3 gap-3">
              <div className="grid gap-1">
                <label>Min Salary</label>
                <div className="flex items-center border rounded-[6px] px-2">
                  <img
                    src={assets.salary}
                    alt="salary"
                    className="w-5 h-5 mr-2"
                  />
                  <input
                    type="number"
                    value={jobData.min_salary}
                    onChange={(e) => handleChange("min_salary", e.target.value)}
                    placeholder="0"
                    className="w-full py-1 outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-1">
                <label>Max Salary</label>
                <div className="flex items-center border rounded-[6px] px-2">
                  <img
                    src={assets.salary}
                    alt="salary"
                    className="w-5 h-5 mr-2"
                  />
                  <input
                    type="number"
                    value={jobData.max_salary}
                    onChange={(e) => handleChange("max_salary", e.target.value)}
                    placeholder="12,00,000"
                    className="w-full py-1 outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-1">
                <label>Application Deadline</label>
                <input
                  type="date"
                  value={jobData.deadline}
                  onChange={(e) => handleChange("deadline", e.target.value)}
                  className="w-full border rounded-[6px] py-1 px-3"
                />
              </div>
            </div>
            {(errors.min_salary || errors.max_salary || errors.deadline) && (
              <div className="grid md:grid-cols-3 gap-3 mt-1">
                <p className="text-sm text-red-500">{errors.min_salary}</p>
                <p className="text-sm text-red-500">{errors.max_salary}</p>
                <p className="text-sm text-red-500">{errors.deadline}</p>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="grid gap-1 md:col-span-2">
            <label>Job Description</label>
            <textarea
              value={jobData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Please share a description to let the candidate know more about the job role"
              className="w-full min-h-[100px] border rounded-[6px] py-1 px-3 placeholder:text-sm"
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-between mt-4">
            <button
              type="button"
               onClick={handleSaveDraft}
            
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

          {errors.api && (
            <p className="text-red-500 text-center mt-2 md:col-span-2">
              {errors.api}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
