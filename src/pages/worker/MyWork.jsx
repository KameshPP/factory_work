import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const MyWork = () => {
  const { getWorkerWorks } = useAppContext();
  const [works, setWorks] = useState([]);
  const [filteredWorks, setFilteredWorks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const navigate = useNavigate();

  /* ---------- Fetch works assigned to worker ---------- */
  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const worksList = await getWorkerWorks();
        setWorks(worksList || []);
        setFilteredWorks(worksList || []);
      } catch (err) {
        console.error("Error fetching worker works:", err);
        toast.error("Error loading works");
      }
    };

    fetchWorks();
  }, [getWorkerWorks]);

  /* ---------- Search & Filter logic ---------- */
  useEffect(() => {
    let results = works;

    if (search.trim() !== "") {
      results = results.filter(
        (w) =>
          w.title?.toLowerCase().includes(search.toLowerCase()) ||
          w.description?.toLowerCase().includes(search.toLowerCase()) ||
          w.location?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterCategory !== "all") {
      results = results.filter(
        (w) => w.category?.toLowerCase() === filterCategory.toLowerCase()
      );
    }

    if (filterPriority !== "all") {
      results = results.filter(
        (w) => w.priority?.toLowerCase() === filterPriority.toLowerCase()
      );
    }

    setFilteredWorks(results);
  }, [search, filterCategory, filterPriority, works]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-12 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">
        🏭 My Assigned Work
      </h1>
      <p className="text-blue-700 mb-6">
        View and manage factory tasks assigned to you. Use filters to refine your list.
      </p>

      {/* 🔍 Search & Filters */}
      <div className="bg-white border border-blue-200 rounded-lg p-4 mb-10 shadow flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="text"
          placeholder="🔍 Search by keyword, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="assembly">Assembly</option>
          <option value="quality">Quality Check</option>
          <option value="maintenance">Maintenance</option>
          <option value="packaging">Packaging</option>
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* 🏭 Work List */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-blue-200">
        {filteredWorks.length === 0 ? (
          <p className="text-gray-500">No work assigned to you.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((w) => (
              <div
                key={w._id}
                onClick={() => navigate(`/worker/work/${w._id}`)}
                className="bg-blue-50 rounded-xl p-5 shadow hover:shadow-lg transition cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-blue-900 mb-1">{w.title}</h3>
                <p className="text-sm text-gray-700 mb-2">{w.description}</p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Location:</span> {w.location}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Category:</span> {w.category || "General"}
                </p>

                {/* Status + Priority */}
                <div className="flex items-center gap-2 mt-2 mb-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      w.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : w.status === "in_progress"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {w.status}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      w.priority?.toLowerCase() === "high"
                        ? "bg-red-100 text-red-700"
                        : w.priority?.toLowerCase() === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {w.priority || "Normal"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyWork;
