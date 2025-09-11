import { useEffect, useRef, useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { assets } from "../assets/assets";

export default function FilterBar({ onFilter }) {

  const locations = ["Hyderabad", "Bangalore", "Chennai", "Delhi", "Pune"];
  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];

  const [filters, setFilters] = useState({
    title: "",
    location: "",
    job_type: "",
    minSalary: "0",
    maxSalary: "5000000",
  });

  const MIN = 0;
  const MAX = 5000000;
  const STEP = 1000;

  const [sliderValue, setSliderValue] = useState([
    Number(filters.minSalary),
    Number(filters.maxSalary),
  ]);

  const [locationInput, setLocationInput] = useState("");
  const [jobTypeInput, setJobTypeInput] = useState("");
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [showJobTypeSuggestions, setShowJobTypeSuggestions] = useState(false);

  const debounceRef = useRef(null);
  const locationRef = useRef(null);
  const jobTypeRef = useRef(null);
  const formatNumber = (value) => {
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Number(value));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "minSalary" || name === "maxSalary") {
      const raw = value.replace(/,/g, "");
      if (!/^\d*$/.test(raw)) return;
      const clamped = Math.max(MIN, Math.min(MAX, Number(raw || 0)));
      setFilters((prev) => ({ ...prev, [name]: String(clamped) }));
      setSliderValue([
        name === "minSalary" ? clamped : sliderValue[0],
        name === "maxSalary" ? clamped : sliderValue[1],
      ]);
      return;
    }

    setFilters((prev) => ({ ...prev, [name]: value }));
    if (name === "location") setLocationInput(value);
    if (name === "job_type") setJobTypeInput(value);
  };

  const handleSliderInput = (valueArray) => {
    const [a, b] = valueArray.map(Number);
    setSliderValue([a, b]);
    setFilters((prev) => ({ ...prev, minSalary: String(a), maxSalary: String(b) }));
  };

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (onFilter) {
        onFilter({
          ...filters,
          minSalary: Number(filters.minSalary),
          maxSalary: Number(filters.maxSalary),
        });
      }
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [filters]);

   useEffect(() => {
    const handleClickOutside = (event) => {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationSuggestions(false);
      }
      if (jobTypeRef.current && !jobTypeRef.current.contains(event.target)) {
        setShowJobTypeSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full bg-white shadow-md px-10 py-3 flex items-center gap-8 relative rounded-xl">
      {/* Job Title */}
      <div className="flex items-center gap-2 flex-1 border-r border-gray-200 pr-4">
        <img src={assets.search} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search By Job Title, Role"
          name="title"
          value={filters.title}
          onChange={handleChange}
          className="w-full bg-transparent outline-none placeholder-gray-400 text-sm"
        />
      </div>

      {/* Location */}
      <div ref={locationRef} className="flex flex-1 border-r border-gray-200 pr-4 relative">
        <div
          className="flex items-center gap-2 w-full cursor-pointer"
          onClick={() => setShowLocationSuggestions(!showLocationSuggestions)}
        >
          <img src={assets.location} className="text-gray-500" />
          <input
            type="text"
            placeholder="Preferred Location"
            name="location"
            value={locationInput}
            onChange={handleChange}
            className="w-full bg-transparent outline-none text-sm text-gray-600"
          />
        </div>

        {showLocationSuggestions && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-1 z-50 max-h-40 overflow-y-auto">
            {locations
              .filter((loc) => loc.toLowerCase().includes(locationInput.toLowerCase()))
              .map((loc) => (
                <div
                  key={loc}
                  className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer"
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, location: loc }));
                    setLocationInput(loc);
                    setShowLocationSuggestions(false);
                  }}
                >
                  {loc}
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Job Type */}
      <div ref={jobTypeRef} className="flex flex-1 border-r border-gray-200 pr-4 relative">
        <div
          className="flex items-center gap-2 w-full cursor-pointer"
          onClick={() => setShowJobTypeSuggestions(!showJobTypeSuggestions)}
        >
          <img src={assets.person} className="text-gray-500" />
          <input
            type="text"
            placeholder="Job Type"
            name="job_type"
            value={jobTypeInput}
            onChange={handleChange}
            className="w-full bg-transparent outline-none text-sm text-gray-600"
          />
        </div>

        {showJobTypeSuggestions && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-1 z-50 max-h-40 overflow-y-auto">
            {jobTypes
              .filter((type) => type.toLowerCase().includes(jobTypeInput.toLowerCase()))
              .map((type) => (
                <div
                  key={type}
                  className="px-3 py-2 hover:bg-[#f5f5f5] cursor-pointer"
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, job_type: type }));
                    setJobTypeInput(type);
                    setShowJobTypeSuggestions(false);
                  }}
                >
                  {type}
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Salary Range */}
      <div className="flex flex-col flex-1 pr-5">
  {/* Top row: Label left, Range right */}
  <div className="flex justify-between items-center mb-2">
    <span className="text-xs text-gray-900">Salary Per Month</span>
    <div className="text-xs text-gray-900">
      ₹{formatNumber(sliderValue[0])} - ₹{formatNumber(sliderValue[1])}
    </div>
  </div>

  {/* Slider */}
  <RangeSlider
    min={MIN}
    max={MAX}
    step={STEP}
    value={sliderValue}
    onInput={handleSliderInput}
    className="w-full mb-3"
  />
</div>

    </div>
  );
}
