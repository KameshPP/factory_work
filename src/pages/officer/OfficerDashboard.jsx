import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const OfficerDashboard = () => {
  const { getAllWorks } = useAppContext();
  const [coords, setCoords] = useState(null);
  const [place, setPlace] = useState("Fetching location…");
  const [works, setWorks] = useState([]);
  const [filteredWorks, setFilteredWorks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* ---------------- Get user coordinates ---------------- */
  useEffect(() => {
    if (!navigator.geolocation) {
      setPlace("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setPlace("Unable to get location")
    );
  }, []);

  /* ---------------- Reverse geocode via Nominatim ---------------- */
  useEffect(() => {
    if (!coords) return;
    const fetchLocation = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lng}`
        );
        const data = await res.json();
        const loc =
          data.address?.village ||
          data.address?.town ||
          data.address?.city ||
          data.display_name;
        setPlace(loc || "Unknown");
      } catch {
        setPlace("Unknown");
      }
    };
    fetchLocation();
  }, [coords]);

  /* ---------------- Load works from backend ---------------- */
  useEffect(() => {
    if (!place || place.startsWith("Fetching")) return;

    const fetchWorks = async () => {
      try {
        setLoading(true);
        const data = await getAllWorks();
        const localWorks = data.filter((w) => w.location === place);
        setWorks(localWorks);
        setFilteredWorks(localWorks);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load works");
      } finally {
        setLoading(false);
      }
    };

    fetchWorks();
  }, [place, getAllWorks]);

  /* ---------------- Apply search & filters ---------------- */
  useEffect(() => {
    let results = works;

    if (search.trim() !== "") {
      results = results.filter(
        (w) =>
          w.title.toLowerCase().includes(search.toLowerCase()) ||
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

  /* ---------------- Stats for this location ---------------- */
  const total = works.length;
  const pending = works.filter((w) => w.status === "pending").length;
  const inProgress = works.filter((w) => w.status === "in-progress").length;
  const completed = works.filter((w) => w.status === "completed").length;

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading works...</p>;
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-12 bg-gray-50 min-h-screen">
      {/* Location + Stats */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-green-800">Officer Dashboard</h1>
        <p className="text-gray-700">
          Location: <span className="font-medium">{place}</span>
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { label: "Total", value: total, color: "bg-green-100 text-green-700" },
          { label: "Pending", value: pending, color: "bg-red-100 text-red-700" },
          { label: "In-Progress", value: inProgress, color: "bg-yellow-100 text-yellow-700" },
          { label: "Completed", value: completed, color: "bg-green-200 text-green-900" },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className={`rounded-xl shadow-md p-6 text-center font-semibold ${color}`}
          >
            <p className="text-2xl">{value}</p>
            <p className="text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-green-200 rounded-lg p-4 mb-8 shadow flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="text"
          placeholder="🔍 Search by title, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-400 focus:outline-none"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-400 focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="road">Road</option>
          <option value="water">Water</option>
          <option value="electricity">Electricity</option>
          <option value="sanitation">Sanitation</option>
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-400 focus:outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Work Cards */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-green-200">
        {filteredWorks.length === 0 ? (
          <p className="text-gray-500">No works found for this location.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((w) => (
              <div
                key={w._id}
                onClick={() => navigate(`/officer/works/${w._id}`)}
                className="bg-green-50 rounded-xl p-5 shadow hover:shadow-lg transition cursor-pointer"
              >
                <img
                  src={w.image || "/placeholder.jpg"}
                  alt={w.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-green-900 mb-1">
                  {w.title}
                </h3>
                <p className="text-sm text-gray-700 mb-2">{w.description}</p>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-semibold">Location:</span> {w.location}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Category:</span> {w.category || "General"}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Assigned Worker:</span> {w.assignedWorker?.name || "Not Assigned"}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      w.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : w.status === "in-progress"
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

export default OfficerDashboard;
