import React from "react";
import JobCard from "./JobCard.jsx";
import Loader from "./Loader.jsx";

export default function JobList({ jobs, loading }) {
  if (loading) return <Loader />;

  return (
    <div className="bg-[#FBFBFF] min-h-screen flex justify-center px-4">
      <div
        className="
          grid 
          gap-4 
          w-full 
          max-w-[1312px]
          grid-cols-[repeat(auto-fit,minmax(280px,1fr))] 
          lg:grid-cols-4
        "
      >
        {jobs.map((job) => (
          <div key={job._id} className="w-full">
            <JobCard job={job} />
          </div>
        ))}
      </div>
    </div>
  );
}
