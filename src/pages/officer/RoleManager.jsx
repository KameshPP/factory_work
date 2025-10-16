import React, { useEffect, useMemo, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

export default function RoleManager() {
  const { fetchRoles, createRole, updateRole, deleteRole } = useAppContext();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [addOpen, setAddOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState({ open: false, roleId: null });
  const [searchQuery, setSearchQuery] = useState("");
  const [newRole, setNewRole] = useState({ name: "", description: "", basePay: 0, vacancies: 0 });

  const currentRole = useMemo(
    () => roles.find((r) => String(r._id) === String(manageOpen.roleId)),
    [roles, manageOpen.roleId]
  );

  // Load roles on mount
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchRoles();
        setRoles(Array.isArray(data) ? data : []);
      } catch {
        toast.error("Failed to load roles");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [fetchRoles]);

  // Add role handler
  const handleAddRole = async () => {
    if (!newRole.name || !newRole.description || newRole.basePay <= 0 || newRole.vacancies < 0) {
      toast.error("Please fill all fields correctly");
      return;
    }
    const created = await createRole({
      name: newRole.name.trim(),
      description: newRole.description.trim(),
      basePay: Number(newRole.basePay),
      vacancies: Number(newRole.vacancies),
    });
    if (created) {
      setRoles((prev) => [created, ...prev]);
      setAddOpen(false);
      setNewRole({ name: "", description: "", basePay: 0, vacancies: 0 });
      toast.success("Role added successfully");
    } else {
      toast.error("Could not add role");
    }
  };

  // Save role handler
  const handleSaveRole = async () => {
    if (!currentRole) return;
    const payload = {
      name: currentRole.name?.trim(),
      description: currentRole.description?.trim(),
      basePay: Math.max(0, Number(currentRole.basePay || 0)),
      vacancies: Math.max(0, Number(currentRole.vacancies || 0)),
      hired: Math.max(0, Number(currentRole.hired || 0)),
    };
    const updated = await updateRole(currentRole._id, payload);
    if (updated) {
      setRoles((prev) => prev.map((r) => (String(r._id) === String(updated._id) ? updated : r)));
      setManageOpen({ open: false, roleId: null });
      toast.success("Role updated successfully");
    } else {
      toast.error("Could not update role");
    }
  };

  // Delete role handler
  const handleDeleteRole = async (id) => {
    const ok = await deleteRole(id);
    if (ok) {
      setRoles((prev) => prev.filter((r) => String(r._id) !== String(id)));
      toast.success("Role deleted");
    } else {
      toast.error("Could not delete role");
    }
  };

  // Filtered roles based on search
  const filteredRoles = roles.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading roles...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Role Management</h2>

      {/* Top controls */}
      <div className="flex justify-between mb-6 items-center gap-4 flex-wrap">
        <button
          onClick={() => setAddOpen(true)}
          className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition transform hover:scale-105"
        >
          + Add Role
        </button>
        <input
          type="text"
          placeholder="Search roles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded-lg p-2 w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
      </div>

      {/* Roles list */}
      <div className="space-y-4">
        {filteredRoles.length === 0 && <p className="text-gray-500">No roles found.</p>}
        {filteredRoles.map((role) => (
          <div
            key={role._id}
            className="flex justify-between items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition"
          >
            <div>
              <h4 className="font-semibold text-lg">{role.name}</h4>
              <p className="text-gray-500">{role.description}</p>
            </div>
            <div className="flex gap-6 items-center">
              <div className="text-center">
                <p className="font-bold">{role.hired || 0}</p>
                <p className="text-xs text-gray-500">Hired</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-green-600">{role.vacancies || 0}</p>
                <p className="text-xs text-gray-500">Vacancies</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">₹{Number(role.basePay || 0).toLocaleString()}</p>
                <p className="text-xs text-gray-500">Base Pay</p>
              </div>
              <button
                onClick={() => setManageOpen({ open: true, roleId: role._id })}
                className="px-3 py-1 border rounded hover:bg-gray-100 transition"
              >
                Manage
              </button>
              <button
                onClick={() => handleDeleteRole(role._id)}
                className="px-3 py-1 border rounded text-red-600 hover:bg-red-50 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Role Modal */}
      {addOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative transform transition-transform duration-300 scale-100">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Create New Role</h2>
                <p className="text-gray-500 text-sm">Fill in the details to add a new role</p>
              </div>
              <button
                onClick={() => setAddOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                aria-label="Close"
              >
                &#10005;
              </button>
            </div>

            {/* Form */}
    {/* Form */}
<div className="space-y-6">
  {/* Role Information Section */}
  <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
    <h3 className="text-gray-700 font-semibold mb-3">Role Information</h3>

    <div className="space-y-4">
      <div>
        <label className="block text-gray-700 mb-1 font-medium">
          Role Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Software Engineer"
          value={newRole.name}
          onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-1 font-medium">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          placeholder="Brief description of the role"
          value={newRole.description}
          onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
          rows={4}
        />
      </div>
    </div>
  </div>

  {/* Compensation & Openings Section */}
  <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
    <h3 className="text-gray-700 font-semibold mb-3">Compensation & Openings</h3>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-gray-700 mb-1 font-medium">
          Base Pay (₹) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          placeholder="50000"
          value={newRole.basePay}
          onChange={(e) => setNewRole({ ...newRole, basePay: Number(e.target.value) })}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>
      <div>
        <label className="block text-gray-700 mb-1 font-medium">
          Vacancies <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          placeholder="5"
          value={newRole.vacancies}
          onChange={(e) => setNewRole({ ...newRole, vacancies: Number(e.target.value) })}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>
    </div>
  </div>
</div>


            {/* Modal Footer */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setAddOpen(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddRole}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition transform hover:scale-105"
              >
                Add Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Role Modal */}
      {manageOpen.open && currentRole && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="font-bold text-xl mb-4">Manage Role</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={currentRole.name || ""}
                onChange={(e) =>
                  setRoles(
                    roles.map((r) =>
                      String(r._id) === String(currentRole._id) ? { ...r, name: e.target.value } : r
                    )
                  )
                }
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                value={currentRole.description || ""}
                onChange={(e) =>
                  setRoles(
                    roles.map((r) =>
                      String(r._id) === String(currentRole._id) ? { ...r, description: e.target.value } : r
                    )
                  )
                }
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                value={currentRole.basePay || 0}
                onChange={(e) =>
                  setRoles(
                    roles.map((r) =>
                      String(r._id) === String(currentRole._id) ? { ...r, basePay: Number(e.target.value) } : r
                    )
                  )
                }
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                value={currentRole.vacancies || 0}
                onChange={(e) =>
                  setRoles(
                    roles.map((r) =>
                      String(r._id) === String(currentRole._id) ? { ...r, vacancies: Number(e.target.value) } : r
                    )
                  )
                }
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                value={currentRole.hired || 0}
                onChange={(e) =>
                  setRoles(
                    roles.map((r) =>
                      String(r._id) === String(currentRole._id) ? { ...r, hired: Number(e.target.value) } : r
                    )
                  )
                }
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setManageOpen({ open: false, roleId: null })}
                className="px-4 py-2 border rounded hover:bg-gray-100 transition"
              >
                Close
              </button>
              <button
                onClick={handleSaveRole}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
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
