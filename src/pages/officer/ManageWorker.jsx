import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import WorkerCard from "../../components/WorkerCard";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

export default function ManageWorker() {
  const { getAllWorkers, removeWorker, setSalary, updateWorkerProfile } = useAppContext();

  const [workers, setWorkers] = useState([]);
  const [filteredWorkers, setFilteredWorkers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [salaryForm, setSalaryForm] = useState({ monthSalary: 0, bonus: 0 });
  const [loading, setLoading] = useState(true);

  /* ---------- Fetch workers ---------- */
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        setLoading(true);
        const list = await getAllWorkers();
        setWorkers(list);
        setFilteredWorkers(list);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch workers");
      } finally {
        setLoading(false);
      }
    };
    fetchWorkers();
  }, [getAllWorkers]);

  /* ---------- Search ---------- */
  useEffect(() => {
    if (!search) return setFilteredWorkers(workers);
    setFilteredWorkers(
      workers.filter((w) =>
        w.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, workers]);

  /* ---------- Remove Worker ---------- */
  const handleRemoveWorker = async (workerId) => {
    const ok = await removeWorker({ workerId, reason: "Removed by officer" });
    if (ok) {
      toast.success("Worker removed");
      setWorkers((prev) => prev.filter((w) => w._id !== workerId));
      setFilteredWorkers((prev) => prev.filter((w) => w._id !== workerId));
      setSelectedWorker(null);
    }
  };

  /* ---------- Update Worker ---------- */
  const handleUpdateWorker = async () => {
    const payload = {
      ...selectedWorker,
      salary: salaryForm,
    };
    const res = await updateWorkerProfile(payload);
    if (res) {
      toast.success("Worker updated successfully");
      setSelectedWorker(null);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading workers...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <Title
        title="Manage Workers"
        subTitle="View, edit, and verify all workers"
      />

      {/* Search */}
      <div className="my-4 max-w-md">
        <input
          type="text"
          placeholder="Search worker by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      {/* Worker Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkers.map((worker) => (
          <div
            key={worker._id}
            onClick={() => setSelectedWorker(worker)}
            className={`cursor-pointer ${
              !worker.isVerified ? "border-2 border-red-400 rounded-lg" : ""
            }`}
          >
            <WorkerCard worker={worker} />
          </div>
        ))}
      </div>

      {/* Selected Worker Details Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-3xl p-6 rounded-xl shadow-lg overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-4">{selectedWorker.name}</h2>

            {/* Worker Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p>
                  <strong>Age:</strong> {selectedWorker.age || "-"}
                </p>
                <p>
                  <strong>DOB:</strong>{" "}
                  {new Date(selectedWorker.dob).toLocaleDateString()}
                </p>
                <p>
                  <strong>Location:</strong> {selectedWorker.location}
                </p>
                <p>
                  <strong>Email:</strong> {selectedWorker.contact?.email}
                </p>
                <p>
                  <strong>Mobile:</strong> {selectedWorker.contact?.mobileNumber}
                </p>
                <p>
                  <strong>Department:</strong>{" "}
                  <input
                    type="text"
                    value={selectedWorker.department || ""}
                    onChange={(e) =>
                      setSelectedWorker((prev) => ({
                        ...prev,
                        department: e.target.value,
                      }))
                    }
                    className="border p-1 rounded w-full"
                  />
                </p>
                <p>
                  <strong>Role(s):</strong>{" "}
                  <input
                    type="text"
                    value={selectedWorker.preferredRoles?.join(", ") || ""}
                    onChange={(e) =>
                      setSelectedWorker((prev) => ({
                        ...prev,
                        preferredRoles: e.target.value
                          .split(",")
                          .map((r) => r.trim()),
                      }))
                    }
                    className="border p-1 rounded w-full"
                  />
                </p>
              </div>
              <div>
                <p>
                  <strong>Experience:</strong> {selectedWorker.experience || "-"} years
                </p>
                <p>
                  <strong>Skills:</strong>{" "}
                  {selectedWorker.skillSet?.length
                    ? selectedWorker.skillSet.join(", ")
                    : "-"}
                </p>
                <p>
                  <strong>Salary:</strong>
                  <div className="flex gap-2 mt-1">
                    <input
                      type="number"
                      placeholder="Monthly"
                      value={salaryForm.monthSalary}
                      onChange={(e) =>
                        setSalaryForm((prev) => ({
                          ...prev,
                          monthSalary: Number(e.target.value),
                        }))
                      }
                      className="border p-1 rounded w-1/2"
                    />
                    <input
                      type="number"
                      placeholder="Bonus"
                      value={salaryForm.bonus}
                      onChange={(e) =>
                        setSalaryForm((prev) => ({
                          ...prev,
                          bonus: Number(e.target.value),
                        }))
                      }
                      className="border p-1 rounded w-1/2"
                    />
                  </div>
                </p>
                <p className="mt-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedWorker.isVerified}
                      onChange={(e) =>
                        setSelectedWorker((prev) => ({
                          ...prev,
                          isVerified: e.target.checked,
                        }))
                      }
                    />
                    Verified
                  </label>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedWorker(null)}
                className="px-4 py-2 rounded bg-gray-300"
              >
                Close
              </button>
              <button
                onClick={() => handleRemoveWorker(selectedWorker._id)}
                className="px-4 py-2 rounded bg-red-600 text-white"
              >
                Remove Worker
              </button>
              <button
                onClick={handleUpdateWorker}
                className="px-4 py-2 rounded bg-green-600 text-white"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
