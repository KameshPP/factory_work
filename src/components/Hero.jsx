import React, { useState } from "react";
import { cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Hero = () => {
  const { axios, user, setComplaints } = useAppContext(); // use context
  const [location, setLocation] = useState("");
  const [priority, setPriority] = useState("");
  const [sortByDate, setSortByDate] = useState("newest"); // newest or oldest
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to search complaints.");
      return;
    }

    setLoading(true);

    try {
      let url = "/complaints";

      // Citizen sees only their complaints
      if (user.role === "citizen") url = `/complaints/citizen/${user._id}`;

      // Volunteer sees only their assigned tasks
      if (user.role === "volunteer") url = `/complaints/volunteer/${user._id}`;

      // Officer sees all complaints (can be filtered by department if needed)
      if (user.role === "officer") url = "/complaints";

      // Add query params
      const params = {};
      if (location) params.location = location;
      if (priority) params.priority = priority;
      if (sortByDate) params.sort = sortByDate;

      const res = await axios.get(url, { params });
      setComplaints(res.data.complaints || res.data); // update context
    } catch (err) {
      console.error("Failed to fetch complaints:", err);
      alert("Failed to fetch complaints. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-8 bg-light text-center px-4">
      <h1 className="text-4xl md:text-5xl font-semibold">
        Track and Report Civic Issues
      </h1>

      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-start md:items-center gap-4 p-6 rounded-lg bg-white shadow-lg max-w-3xl w-full"
      >
        {/* Location */}
        <div className="flex flex-col gap-2 flex-1">
          <select
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] p-2 rounded"
          >
            <option value="">Select Location</option>
            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <p className="text-sm text-gray-500">{location || "Select a city"}</p>
        </div>

        {/* Priority */}
        <div className="flex flex-col gap-2 flex-1">
          <select
            required
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] p-2 rounded"
          >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <p className="text-sm text-gray-500">{priority || "Select priority level"}</p>
        </div>

        {/* Sort by Date */}
        <div className="flex flex-col gap-2 flex-1">
          <select
            value={sortByDate}
            onChange={(e) => setSortByDate(e.target.value)}
            className="border border-gray-300 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] p-2 rounded"
          >
            <option value="newest">Sort by Newest</option>
            <option value="oldest">Sort by Oldest</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          disabled={loading}
          className={`bg-[var(--color-primary)] text-white px-6 py-2 rounded mt-2 md:mt-0 hover:bg-green-700 transition ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <p className="text-gray-600 max-w-xl">
        Filter issues by location, priority, and sort by date to quickly find reported civic problems in your area.
      </p>
    </div>
  );
};

export default Hero;
