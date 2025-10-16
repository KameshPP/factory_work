import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const WorkList = () => {
  const { token, getWorkerWorks, updateWorkStatusWorker } = useAppContext();
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch works assigned to this worker
  const fetchWorkerWorks = async () => {
    try {
      setLoading(true);
      const data = await getWorkerWorks();
      setWorks(data || []);
    } catch (error) {
      console.error(error);
      toast.error("Error fetching works");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchWorkerWorks();
  }, [token]);

  // ✅ Handle work status update
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const updated = await updateWorkStatusWorker({ workId: id, status: newStatus });
      if (updated) {
        toast.success("Work status updated successfully");
        // Optimistically update UI without refetch
        setWorks((prev) =>
          prev.map((w) => (w._id === id ? { ...w, status: newStatus } : w))
        );
      } else {
        toast.error("Failed to update work status");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error updating work status");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading assigned works...</p>;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-blue-700">
        Work Assigned to You
      </h2>

      {works.length === 0 ? (
        <p className="text-gray-500">No works assigned yet.</p>
      ) : (
        <div className="grid gap-6">
          {works.map((w) => (
            <div
              key={w._id}
              className="border rounded-xl shadow-sm p-5 bg-white hover:shadow-md transition flex flex-col"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-2">{w.title}</h3>
              <p className="text-gray-700 mb-2">{w.description}</p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                <span>
                  <strong>Category:</strong> {w.category || "General"}
                </span>
                <span>
                  <strong>Location:</strong> {w.location}
                </span>
                <span>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`font-semibold ${
                      w.status === "resolved"
                        ? "text-green-600"
                        : w.status === "in progress"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {w.status}
                  </span>
                </span>
              </div>

              <div className="mt-auto flex gap-3">
                {w.status !== "in_progress" && (
                  <button
                    onClick={() => handleStatusUpdate(w._id, "in_progress")}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition"
                  >
                    Mark In Progress
                  </button>
                )}
                {w.status !== "completed" && (
                  <button
                    onClick={() => handleStatusUpdate(w._id, "completed")}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkList;
