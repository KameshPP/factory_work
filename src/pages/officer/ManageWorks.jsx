import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageWorks = () => {
  const { getAllWorks, updateWorkStatusOfficer, getAllWorkers, setSalary, removeWorker, allotNewTask } = useAppContext();
  const [works, setWorks] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [salaryForm, setSalaryForm] = useState({ workerId: "", monthSalary: 0, bonus: 0 });
  const [taskForm, setTaskForm] = useState({ title: "", description: "", category: "", subCategory: "", priority: "medium" });
  const [loading, setLoading] = useState(true);

  /* ---------- Fetch works ---------- */
  useEffect(() => {
    const fetchWorks = async () => {
      try {
        setLoading(true);
        const data = await getAllWorks();
        setWorks(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch works");
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, [getAllWorks]);

  useEffect(() => {
    const loadWorkers = async () => {
      const list = await getAllWorkers();
      setWorkers(list || []);
    };
    loadWorkers();
  }, [getAllWorkers]);

  /* ---------- Change work status ---------- */
  const changeStatus = async (id, status) => {
    try {
      // Optimistic UI update
      setWorks((prev) =>
        prev.map((w) => (w._id === id ? { ...w, status } : w))
      );

      // Send to backend
      await updateWorkStatusOfficer({ workId: id, status });
      toast.success("Status updated successfully ✅");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
      // Revert state
      setWorks((prev) =>
        prev.map((w) => (w._id === id ? { ...w, status: w.status } : w))
      );
    }
  };

  const submitSalary = async (e) => {
    e.preventDefault();
    const res = await setSalary(salaryForm);
    if (res) toast.success("Salary updated");
  };

  const submitRemove = async (workerId) => {
    const ok = await removeWorker({ workerId, reason: "Performance" });
    if (ok) {
      toast.success("Worker removed");
      setWorkers((prev) => prev.filter((w) => w._id !== workerId));
    }
  };

  const submitTask = async (e) => {
    e.preventDefault();
    const task = await allotNewTask(taskForm);
    if (task) {
      toast.success("Task created");
      setTaskForm({ title: "", description: "", category: "", subCategory: "", priority: "medium" });
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading works...</p>;
  }

  return (
    <div className="px-4 pt-10 md:px-10 w-full bg-blue-50 min-h-screen">
      <Title
        title="Manage Works"
        subTitle="Track all works, update their statuses, and manage assignments."
        align="left"
      />

      <div className="max-w-6xl w-full rounded-xl overflow-hidden border border-blue-200 mt-6 bg-white shadow-lg">
        <table className="w-full border-collapse text-left text-sm text-gray-700">
          <thead className="bg-blue-100 text-blue-700">
            <tr>
              <th className="p-3 font-semibold">Work</th>
              <th className="p-3 font-semibold max-md:hidden">Assigned Worker</th>
              <th className="p-3 font-semibold">Location</th>
              <th className="p-3 font-semibold">Priority</th>
              <th className="p-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {works.map((work) => (
              <tr
                key={work._id}
                className="border-t border-gray-200 hover:bg-blue-50 transition-colors"
              >
                {/* Work + Image */}
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={work.image || "/placeholder.png"}
                    alt=""
                    className="h-10 w-10 rounded-md object-cover"
                  />
                  <p className="font-medium">{work.title}</p>
                </td>

                {/* Assigned Worker */}
                <td className="p-3 max-md:hidden">
                  {work.assignedWorker?.name || "Not Assigned"}
                </td>

                {/* Location */}
                <td className="p-3">{work.location}</td>

                {/* Priority */}
                <td className="p-3">
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold
                      ${
                        work.priority === "High"
                          ? "bg-red-100 text-red-600"
                          : work.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                  >
                    {work.priority || "N/A"}
                  </span>
                </td>

                {/* Status */}
                <td className="p-3">
                  <select
                    onChange={(e) => changeStatus(work._id, e.target.value)}
                    value={work.status}
                    className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold
                      border shadow-sm outline-none cursor-pointer
                      ${
                        work.status === "pending"
                          ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                          : work.status === "in-progress"
                          ? "bg-blue-100 text-blue-700 border-blue-300"
                          : "bg-green-100 text-green-700 border-green-300"
                      }
                      focus:ring-2 focus:ring-blue-400`}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold mb-3">Set Salary</h3>
          <form onSubmit={submitSalary} className="flex flex-col gap-2">
            <select value={salaryForm.workerId} onChange={(e) => setSalaryForm({ ...salaryForm, workerId: e.target.value })} className="border p-2 rounded">
              <option value="">Select worker</option>
              {workers.map((w) => (
                <option key={w._id} value={w._id}>{w.userId?.name}</option>
              ))}
            </select>
            <input type="number" placeholder="Monthly Salary" className="border p-2 rounded" value={salaryForm.monthSalary} onChange={(e) => setSalaryForm({ ...salaryForm, monthSalary: Number(e.target.value) })} />
            <input type="number" placeholder="Bonus (optional)" className="border p-2 rounded" value={salaryForm.bonus} onChange={(e) => setSalaryForm({ ...salaryForm, bonus: Number(e.target.value) })} />
            <button className="px-3 py-2 bg-blue-600 text-white rounded w-fit">Update</button>
          </form>
        </div>
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold mb-3">Allot New Task</h3>
          <form onSubmit={submitTask} className="grid gap-2">
            <input className="border p-2 rounded" placeholder="Title" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} />
            <textarea className="border p-2 rounded" placeholder="Description" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} />
            <input className="border p-2 rounded" placeholder="Category" value={taskForm.category} onChange={(e) => setTaskForm({ ...taskForm, category: e.target.value })} />
            <input className="border p-2 rounded" placeholder="Sub Category (optional)" value={taskForm.subCategory} onChange={(e) => setTaskForm({ ...taskForm, subCategory: e.target.value })} />
            <select className="border p-2 rounded" value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
            <button className="px-3 py-2 bg-green-600 text-white rounded w-fit">Create Task</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ManageWorks;
