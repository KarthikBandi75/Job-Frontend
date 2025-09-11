import React, { useEffect, useState } from "react";
import { fetchJobs } from "../api/jobApi.js";
import Navbar from "../components/Navbar.jsx";
import JobModal from "../components/JobModal.jsx";
import JobList from "../components/JobList.jsx";

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getJobs = async (filters = {}) => {
    setLoading(true);
    try {
      const { data } = await fetchJobs(filters);
      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { getJobs(); }, []);

  return (
    <div className="pt-[150px] lg:pt-[220px] px-4"> 
      {/* pt-[150px] = combined height of navbar + filter bar (adjust if needed) */}
      
      <Navbar onCreateJob={() => setIsModalOpen(true)} onFilter={getJobs} />

      <JobList jobs={jobs} loading={loading} />

      <JobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        getJobs={getJobs}
      />
    </div>
  );
}
