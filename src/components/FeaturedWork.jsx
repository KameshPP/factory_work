// src/components/FeaturedWork.jsx
import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  completed: "bg-green-100 text-green-700",
  "in-progress": "bg-blue-100 text-blue-700",
};

const FeaturedWork = () => {
  const { fetchWorks,getAllWorks } = useAppContext();
  const [works, setWorks] = useState([]);

  useEffect(() => {
    const loadWorks = async () => {
      try {
        const data = await getAllWorks();
        setWorks(data);
      } catch (err) {
        console.error("Failed to fetch works:", err);
      }
    };

    loadWorks();
  }, [getAllWorks]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-8 lg:px-12 py-10">
      {works.map((work) => (
        <div
          key={work._id}
          className="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden border border-blue-200 flex flex-col"
        >
          {/* Work Title */}
          <div className="flex-1 p-5 flex flex-col">
            <h2 className="text-xl font-semibold text-blue-700 mb-3 text-center">
              {work.title}
            </h2>

            <p className="text-gray-700 text-sm mb-2">
              <span className="font-medium text-gray-900">Description:</span>{" "}
              {work.description}
            </p>

            <p className="text-gray-700 text-sm mb-2">
              <span className="font-medium text-gray-900">Category:</span>{" "}
              {work.category}
            </p>

            <p className="text-gray-700 text-sm mb-2">
              <span className="font-medium text-gray-900">Location:</span>{" "}
              {work.location}
            </p>

            <span
              className={`mt-auto inline-block px-3 py-1 rounded-full text-xs font-semibold self-start ${
                statusColors[work.status] || "bg-gray-100 text-gray-600"
              }`}
            >
              {work.status?.toUpperCase()}
            </span>

            {/* Supervisors */}
            <div className="mt-4 text-gray-700 text-sm">
              <span className="font-medium">Supervisors:</span>{" "}
              {work.supervisors?.length
                ? work.supervisors.map((s) => s.userId.name).join(", ")
                : "None"}
            </div>

            {/* Workers */}
            <div className="mt-1 text-gray-700 text-sm">
              <span className="font-medium">Workers:</span>{" "}
              {work.workers?.length
                ? work.workers.map((w) => w.userId.name).join(", ")
                : "None"}
            </div>

            <div className="mt-2 text-gray-400 text-xs text-right">
              {new Date(work.createdAt).toLocaleString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedWork;
