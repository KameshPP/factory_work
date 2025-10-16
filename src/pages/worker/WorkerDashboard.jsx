import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const WorkerDashboard = () => {
  const { user, token, getAllWorks } = useAppContext();
  const [location, setLocation] = useState("Fetching location...");
  const [coords, setCoords] = useState(null);
  const [localWorks, setLocalWorks] = useState([]);
  const [supervisors, setSupervisors] = useState([]);
  const navigate = useNavigate();

  /* ---------- Get worker location ---------- */
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ latitude, longitude });

        try {
          // 🔹 Reverse geocode
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();

          const place =
            data.address.village ||
            data.address.town ||
            data.address.city ||
            data.address.state ||
            "Unknown location";

          setLocation(place);

          // 🔹 Fetch works and filter by place (if location present)
          const works = await getAllWorks();
          const filteredWorks = (works || []).filter(
            (w) =>
              w.location &&
              w.location.toLowerCase().includes(place.toLowerCase())
          );
          setLocalWorks(filteredWorks || []);

          // 🔹 Supervisors endpoint not available; skip for now
          setSupervisors([]);
        } catch (err) {
          console.error(err);
          toast.error("Unable to fetch location or work data");
        }
      },
      (err) => {
        console.error(err);
        setLocation("Permission denied or unavailable");
      }
    );
  }, [getAllWorks, token]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-12 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">
        Welcome, {user?.name || "Worker"} 👷‍♂️
      </h1>
      <p className="text-blue-700 mb-6">
        View factory work assigned in your location and coordinate with supervisors.
      </p>

      {/* 📍 Location */}
      <div className="bg-white border border-blue-200 rounded-lg p-4 mb-10 shadow">
        <h2 className="text-lg font-semibold text-blue-900 mb-1">
          📍 Current Location
        </h2>
        <p className="text-blue-700">
          {location}
          {coords && (
            <span className="block text-sm text-gray-500">
              Lat: {coords.latitude.toFixed(4)}, Lon: {coords.longitude.toFixed(4)}
            </span>
          )}
        </p>
      </div>

      {/* 🏭 Local Works */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-blue-200">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          Work Assigned in {location}
        </h2>
        {localWorks.length === 0 ? (
          <p className="text-gray-500">No work assigned in your area yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localWorks.map((w) => (
              <div
                key={w._id}
                onClick={() => navigate(`/worker/work/${w._id}`)}
                className="bg-blue-50 rounded-xl p-5 shadow hover:shadow-lg transition cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-blue-900 mb-1">{w.title}</h3>
                <p className="text-sm text-gray-700 mb-2">{w.description}</p>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-semibold">Location:</span> {w.location}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Category:</span> {w.category || "General"}
                </p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    w.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : w.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {w.status || "Pending"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 👷 Supervisors */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-blue-200 mt-12">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          Supervisor(s) for {location}
        </h2>
        {supervisors.length === 0 ? (
          <p className="text-gray-500">No supervisors assigned for this area.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supervisors.map((s) => (
              <div
                key={s._id}
                className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold text-blue-900 mb-1">{s.name}</h3>
                <p className="text-sm text-gray-700">{s.department || "General"}</p>
                <p className="text-sm text-gray-700 mt-2">📧 {s.email}</p>
                {s.phone && <p className="text-sm text-gray-700">📞 {s.phone}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerDashboard;
