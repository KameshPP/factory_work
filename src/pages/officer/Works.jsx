import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const statusColors = {
  completed: "text-green-700 bg-green-100",
  "in-progress": "text-yellow-700 bg-yellow-100",
  pending: "text-red-700 bg-red-100",
};

const Works = () => {
  const navigate = useNavigate();
  const { getAllWorks, getAllWorkers, allotNewTask, assignWorker } = useAppContext();
  const [works, setWorks] = useState([]);
  const [filteredWorks, setFilteredWorks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // New Task State
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    workerId: "",
  });
  const [workers, setWorkers] = useState([]);

  /* ---------- Fetch works ---------- */
  useEffect(() => {
    const fetchWorks = async () => {
      try {
        setLoading(true);
        const data = await getAllWorks();
        setWorks(data);
        setFilteredWorks(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load works.");
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, [getAllWorks]);

  /* ---------- Fetch workers ---------- */
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const data = await getAllWorkers();
        setWorkers(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWorkers();
  }, [getAllWorkers]);

  /* ---------- Search & Filter ---------- */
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

    if (filterPriority !== "all") {
      results = results.filter(
        (w) => w.priority?.toLowerCase() === filterPriority.toLowerCase()
      );
    }

    setFilteredWorks(results);
  }, [search, filterPriority, works]);

  /* ---------- Allocate New Task ---------- */
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.description) {
      return toast.error("Please fill in all fields");
    }

    try {
      const created = await allotNewTask(newTask);
      toast.success("New Task Created!");

      // Assign worker if selected
      if (newTask.workerId) {
        await assignWorker({
          workId: created._id,
          workerId: newTask.workerId,
        });
        toast.success("Worker assigned successfully!");
      }

      // Refresh works
      const data = await getAllWorks();
      setWorks(data);
      setFilteredWorks(data);
      setShowModal(false);
      setNewTask({ title: "", description: "", priority: "medium", workerId: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to create task");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-6 md:px-16 lg:px-24 xl:px-32 relative">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 text-center md:text-left">
          All Works
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          + Allocate New Task
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-blue-200 rounded-lg p-4 mb-10 shadow flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="text"
          placeholder="🔍 Search by title, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />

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

      {/* Works Grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading works...</p>
      ) : filteredWorks.length === 0 ? (
        <p className="text-center text-gray-500">No works found.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work) => (
            <button
              key={work._id}
              onClick={() => navigate(`/officer/works/${work._id}`)}
              className="text-left bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-blue-100 overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {/* Image */}
              {work.image ? (
                <div className="relative w-full h-48 bg-blue-100">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Details */}
              <div className="flex-1 p-5 flex flex-col">
                <h2 className="text-lg font-semibold text-blue-800 mb-2 line-clamp-1">
                  {work.title}
                </h2>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {work.description}
                </p>

                <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                  <p className="text-gray-700">
                    <span className="font-semibold text-blue-800">
                      Assigned Worker:
                    </span>{" "}
                    {work.assignedWorker?.name || "Not Assigned"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-blue-800">Priority:</span>{" "}
                    {work.priority || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-blue-800">Location:</span>{" "}
                    {work.location || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-blue-800">Date:</span>{" "}
                    {work.createdAt
                      ? new Date(work.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                    statusColors[work.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {work.status.toUpperCase()}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal for Creating New Task */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg relative">
            <h2 className="text-xl font-bold text-blue-800 mb-4">
              Allocate New Task
            </h2>

            <form onSubmit={handleCreateTask} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Title"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                className="border px-3 py-2 rounded-md"
              />

              <textarea
                placeholder="Description"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                className="border px-3 py-2 rounded-md"
              />

              <select
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({ ...newTask, priority: e.target.value })
                }
                className="border px-3 py-2 rounded-md"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                value={newTask.workerId}
                onChange={(e) =>
                  setNewTask({ ...newTask, workerId: e.target.value })
                }
                className="border px-3 py-2 rounded-md"
              >
                <option value="">Assign Worker (optional)</option>
                {workers.map((w) => (
                  <option key={w._id} value={w._id}>
                    {w.userId?.name} - {w.userId?.email}
                  </option>
                ))}
              </select>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Works;
