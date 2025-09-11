import React from "react";
import JobCard from "./JobCard.jsx";
import Loader from "./Loader.jsx";

export default function JobList({ jobs, loading }) {
  if (loading) return <Loader />;

  return (
    <div className="bg-[#FBFBFF]  min-h-screen flex justify-center">
      <div
        className="grid grid-cols-4 gap-4"
        style={{
          width: "1312px",   
          gap: "16px",       
        }}
      >
        {jobs.map((job) => (
          <div
            key={job._id}
            style={{
              height: "360px", 
            }}
          >
            <JobCard job={job} />
          </div>
        ))}
      </div>
    </div>
  );
}
