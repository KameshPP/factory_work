// src/components/WorkerCardsByAttribute.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const WorkerCardsByAttribute = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const res = await axios.get("/api/workers"); // your backend API
        setWorkers(res.data);
      } catch (err) {
        console.error("Error fetching workers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkers();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading workers...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-600">
        Worker Cards by Attribute
      </h1>

      {/* Available Workers */}
      <h2 className="text-xl font-semibold mb-4 text-blue-700">Available</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {workers
          .filter((w) => w.availability)
          .map((worker) => (
            <div
              key={worker._id}
              className={`p-6 rounded-xl shadow-lg border ${
                worker.isVerified
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 bg-white"
              }`}
            >
              <h3 className="text-lg font-bold mb-1">{worker.name}</h3>
              <p className="text-gray-600 mb-1">
                <strong>Department:</strong> {worker.department || "-"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Skills:</strong>{" "}
                {worker.skillSet?.length ? worker.skillSet.join(", ") : "-"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Verified:</strong>{" "}
                {worker.isVerified ? "✅ Yes" : "❌ No"}
              </p>
            </div>
          ))}
      </div>

      {/* Unavailable Workers */}
      <h2 className="text-xl font-semibold mb-4 text-red-700">Unavailable</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workers
          .filter((w) => !w.availability)
          .map((worker) => (
            <div
              key={worker._id}
              className={`p-6 rounded-xl shadow-lg border ${
                worker.isVerified
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 bg-white"
              }`}
            >
              <h3 className="text-lg font-bold mb-1">{worker.name}</h3>
              <p className="text-gray-600 mb-1">
                <strong>Department:</strong> {worker.department || "-"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Skills:</strong>{" "}
                {worker.skillSet?.length ? worker.skillSet.join(", ") : "-"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Verified:</strong>{" "}
                {worker.isVerified ? "✅ Yes" : "❌ No"}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default WorkerCardsByAttribute;
