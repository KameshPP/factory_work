import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext"; // context provides methods
import toast from "react-hot-toast";

const MyTasks = () => {
  const { getWorkerWorks } = useAppContext();
  const [myTasks, setMyTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyTasks = async () => {
      try {
        const works = await getWorkerWorks();
        setMyTasks(works || []);
      } catch (err) {
        console.error("Error fetching worker tasks:", err);
        toast.error("Error loading tasks");
      }
    };

    fetchMyTasks();
  }, [getWorkerWorks]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-12 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">🧰 My Assigned Works</h1>

      {myTasks.length === 0 ? (
        <p className="text-gray-500">No complaints assigned to you yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {myTasks.map((c) => (
            <div
              key={c._id}
              onClick={() => navigate(`/worker/work/${c._id}`)}
              className="cursor-pointer bg-white rounded-xl p-5 shadow hover:shadow-lg transition border border-blue-100"
            >
              <img
                src={c.image?.[0] || "/placeholder.jpg"}
                alt={c.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-blue-900 mb-1">
                {c.title}
              </h3>
              <p className="text-sm text-gray-700 mb-2">{c.description}</p>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-semibold">Location:</span> {c.location}
              </p>
              <p className="text-sm text-gray-600 mb-3">
                <span className="font-semibold">Priority:</span>{" "}
                {c.priority || "Normal"}
              </p>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  c.status === "resolved"
                    ? "bg-green-100 text-green-700"
                    : c.status === "in-progress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {c.status || "pending"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTasks;
