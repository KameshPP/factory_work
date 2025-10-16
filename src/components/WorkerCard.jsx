import React from "react";

const WorkerCard = ({ worker }) => {
  if (!worker) return null;
  return (
    <div className="bg-white rounded-xl shadow p-4 border border-gray-200">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{worker.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs ${worker.isVerified ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {worker.isVerified ? "Verified" : "Unverified"}
        </span>
      </div>
      <p className="text-sm text-gray-600 mt-1">{worker.department || "General"}</p>
      <p className="text-sm text-gray-600">{worker.location || "-"}</p>
      <div className="text-xs text-gray-500 mt-2">
        <p>Email: {worker.contact?.email}</p>
        <p>Mobile: {worker.contact?.mobileNumber}</p>
      </div>
    </div>
  );
};

export default WorkerCard;




