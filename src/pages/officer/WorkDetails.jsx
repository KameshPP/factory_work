import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const statusColors = {
  completed: "bg-green-100 text-green-700",
  "in-progress": "bg-yellow-100 text-yellow-700",
  pending: "bg-red-100 text-red-700",
};

const WorkDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getWorkById, updateWorkStatusWorker } = useAppContext();
  const [work, setWork] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch work details
  useEffect(() => {
    const fetchWork = async () => {
      try {
        const data = await getWorkById(id);
        setWork(data);
        setStatus(data.status);
      } catch (err) {
        console.error(err);
        toast.error("Work not found or error fetching data.");
      }
    };
    fetchWork();
  }, [id, getWorkById]);

  if (!work) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-red-600">Work Not Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleStatusChange = async (newStatus) => {
    if (newStatus === status) return;

    setLoading(true);
    try {
      const updated = await updateWorkStatusWorker({ workId: id, status: newStatus });
      setStatus(updated.status);
      toast.success(`Status updated to ${newStatus.toUpperCase()}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-6 md:px-16 lg:px-24 xl:px-32">
      <button onClick={() => navigate(-1)} className="mb-6 text-blue-700 hover:underline">
        ← Back to Works
      </button>

      <h1 className="text-3xl font-bold text-blue-900 mb-8">Work Details</h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
        {/* Image */}
        {work.image && (
          <div className="w-full h-64 mb-6 bg-gray-100 rounded-lg overflow-hidden">
            <img src={work.image} alt={work.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Info */}
        <h2 className="text-xl font-semibold text-blue-800 mb-2">{work.title}</h2>
        <p className="text-gray-600 mb-6">{work.description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <p>
            <span className="font-bold text-blue-800">Assigned Worker:</span>{" "}
            {work.assignedWorker?.name || "Not Assigned"}
          </p>
          <p>
            <span className="font-bold text-blue-800">Priority:</span> {work.priority || "N/A"}
          </p>
          <p>
            <span className="font-bold text-blue-800">Location:</span> {work.location || "N/A"}
          </p>
          <p>
            <span className="font-bold text-blue-800">Date:</span>{" "}
            {work.createdAt ? new Date(work.createdAt).toLocaleDateString() : "N/A"}
          </p>
        </div>

        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-6 ${
            statusColors[status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {status.toUpperCase()}
        </span>

        <div className="mt-8 flex gap-4">
          {["completed", "in-progress", "pending"].map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              disabled={loading || status === s}
              className={`px-4 py-2 rounded-lg text-white ${
                s === "completed"
                  ? status === "completed"
                    ? "bg-green-700"
                    : "bg-green-600 hover:bg-green-700"
                  : s === "in-progress"
                  ? status === "in-progress"
                    ? "bg-yellow-600"
                    : "bg-yellow-500 hover:bg-yellow-600"
                  : status === "pending"
                  ? "bg-red-700"
                  : "bg-red-600 hover:bg-red-700"
              } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {s === "completed" ? "Mark as Completed" : s === "in-progress" ? "In Progress" : "Pending"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkDetails;
