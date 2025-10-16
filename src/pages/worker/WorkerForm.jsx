// src/components/WorkerForm.jsx
import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const WorkerForm = () => {
  const { getWorkerProfile, updateWorkerProfile, uploadWorkerResume } = useAppContext();
  const [resumeFile, setResumeFile] = useState(null);
  const [aadharFile, setAadharFile] = useState(null);
  const [prefill, setPrefill] = useState({ name: "", email: "", dob: "", mobileNumber: "", department: "" });
  const [formData, setFormData] = useState({
    age: "",
    location: "",
    contact: { email: "", mobileNumber: "" },
    governmentProof: { aadharNumber: "", drivingLicense: "" },
    education: {
      institutionName: "",
      institutionLocation: "",
      highestEducation: "",
      grades: {
        tenthPercent: "",
        twelfthPercent: "",
        tenthProof: "",
        twelfthProof: "",
      },
    },
    preferredRoles: [""],
    availability: true,
    shift: "",
    experience: "",
    skillSet: [""],
    salary: "",
    isVerified: false, // Officer controlled
  });

  // Prefill from backend and hide fields already collected during registration
  React.useEffect(() => {
    const load = async () => {
      const worker = await getWorkerProfile();
      if (worker) {
        setPrefill({
          name: worker.name || "",
          email: worker.contact?.email || "",
          dob: worker.dob ? new Date(worker.dob).toISOString().slice(0, 10) : "",
          mobileNumber: worker.contact?.mobileNumber || "",
          department: worker.department || "",
        });
        setFormData((prev) => ({
          ...prev,
          age: worker.age || "",
          location: worker.location || "",
          governmentProof: worker.governmentProof || prev.governmentProof,
          education: worker.education || prev.education,
          preferredRoles: worker.preferredRoles?.length ? worker.preferredRoles : prev.preferredRoles,
          availability: worker.availability ?? prev.availability,
          shift: worker.shift || "",
          experience: worker.experience || "",
          skillSet: worker.skillSet?.length ? worker.skillSet : prev.skillSet,
          salary: worker.salary || "",
          isVerified: worker.isVerified || false,
        }));
      }
    };
    load();
  }, [getWorkerProfile]);

  // 🔧 Handle Input Change (supports nested fields)
  const handleChange = (e, path) => {
    const value = e.target.value;
    setFormData((prev) => {
      const keys = path.split(".");
      let updated = { ...prev };
      let current = updated;
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Build payload with only non-empty fields to avoid overwriting with blanks
      const payloadRaw = {
        ...formData,
        age: formData.age ? Number(formData.age) : undefined,
        experience: formData.experience ? Number(formData.experience) : undefined,
        salary: formData.salary ? Number(formData.salary) : undefined,
      };
      // Remove registration-collected fields completely
      delete payloadRaw.contact; // avoid replacing existing contact

      const prune = (obj) => {
        if (!obj || typeof obj !== 'object') return obj;
        const out = Array.isArray(obj) ? [] : {};
        Object.entries(obj).forEach(([k, v]) => {
          if (v === undefined || v === null) return;
          if (typeof v === 'string' && v.trim() === '') return;
          const vv = typeof v === 'object' ? prune(v) : v;
          if (typeof vv === 'object') {
            if (Array.isArray(vv)) {
              if (vv.length > 0) out[k] = vv;
            } else if (Object.keys(vv).length > 0) {
              out[k] = vv;
            }
          } else {
            out[k] = vv;
          }
        });
        return out;
      };

      const payload = prune(payloadRaw);
      const res = await updateWorkerProfile(payload);
      if (!res) throw new Error("Profile save failed");

      if (resumeFile) {
        try {
          const uploadRes = await uploadWorkerResume(resumeFile);
          if (!uploadRes?.success) throw new Error("Resume upload failed");
        } catch (e) {
          // Fallback: save filename to profile so officer can request reupload
          await updateWorkerProfile({ resume: resumeFile.name });
          toast.error("Resume upload failed. Saved filename for review.");
        }
      }

      if (aadharFile) {
        const aForm = new FormData();
        aForm.append('aadhar', aadharFile);
        await fetch(`${import.meta.env.VITE_BASE_URL}/api/workers/upload-aadhar`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          body: aForm,
        });
      }

      toast.success("Worker profile saved!");
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || "Error adding worker";
      toast.error(msg);
      console.error("Worker form submit error:", msg);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">Add Worker Details</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {/* Read-only Registration Info */}
        <div className="col-span-2 grid grid-cols-2 gap-4 bg-blue-50 p-3 rounded">
          <input type="text" value={prefill.name} readOnly className="border p-2 rounded bg-gray-100" />
          <input type="email" value={prefill.email} readOnly className="border p-2 rounded bg-gray-100" />
          <input type="date" value={prefill.dob} readOnly className="border p-2 rounded bg-gray-100" />
          <input type="text" value={prefill.mobileNumber} readOnly className="border p-2 rounded bg-gray-100" />
          <input type="text" value={prefill.department} readOnly className="border p-2 rounded bg-gray-100" />
        </div>

        {/* Additional Info */}
        <input
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={(e) => handleChange(e, "age")}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Location"
          value={formData.location}
          onChange={(e) => handleChange(e, "location")}
          className="border p-2 rounded"
        />

        {/* Contact additions (email/mobile already collected) */}

        {/* Resume Upload (for verification) */}
        <div className="col-span-2 flex flex-col">
          <label className="text-sm font-medium mb-1">Resume (PDF/Doc/Image)</label>
          {resumeFile && (
            <span className="text-xs text-gray-600 mb-1">Selected: {resumeFile.name}</span>
          )}
          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.png"
            onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
            className="border p-2 rounded"
          />
        </div>

        {/* Government Proof */}
        <div className="col-span-2 grid grid-cols-2 gap-3">
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Aadhar Number</label>
            <input
              type="text"
              placeholder="Aadhar Number"
              value={formData.governmentProof.aadharNumber}
              onChange={(e) => handleChange(e, "governmentProof.aadharNumber")}
              className="border p-2 rounded"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Aadhar File (PDF/Image)</label>
            {aadharFile && (
              <span className="text-xs text-gray-600 mb-1">Selected: {aadharFile.name}</span>
            )}
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setAadharFile(e.target.files?.[0] || null)}
              className="border p-2 rounded"
            />
          </div>
        </div>
        <input
          type="text"
          placeholder="Driving License"
          value={formData.governmentProof.drivingLicense}
          onChange={(e) => handleChange(e, "governmentProof.drivingLicense")}
          className="border p-2 rounded"
        />

        {/* Education */}
        <input
          type="text"
          placeholder="Institution Name"
          value={formData.education.institutionName}
          onChange={(e) => handleChange(e, "education.institutionName")}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Institution Location"
          value={formData.education.institutionLocation}
          onChange={(e) => handleChange(e, "education.institutionLocation")}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Highest Education"
          value={formData.education.highestEducation}
          onChange={(e) => handleChange(e, "education.highestEducation")}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="10th %"
          value={formData.education.grades.tenthPercent}
          onChange={(e) => handleChange(e, "education.grades.tenthPercent")}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="12th %"
          value={formData.education.grades.twelfthPercent}
          onChange={(e) => handleChange(e, "education.grades.twelfthPercent")}
          className="border p-2 rounded"
        />

        {/* Department already collected in registration */}
        <input
          type="text"
          placeholder="Shift"
          value={formData.shift}
          onChange={(e) => handleChange(e, "shift")}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Experience (years)"
          value={formData.experience}
          onChange={(e) => handleChange(e, "experience")}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Salary"
          value={formData.salary}
          onChange={(e) => handleChange(e, "salary")}
          className="border p-2 rounded"
        />

        {/* Roles, Skills */}
        <input
          type="text"
          placeholder="Preferred Roles (comma separated)"
          value={formData.preferredRoles.join(",")}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              preferredRoles: e.target.value.split(","),
            }))
          }
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Skill Set (comma separated)"
          value={formData.skillSet.join(",")}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              skillSet: e.target.value.split(","),
            }))
          }
          className="border p-2 rounded"
        />

        {/* Availability and Verification */}
        <div className="flex items-center gap-2">
          <label>Available:</label>
          <input
            type="checkbox"
            checked={formData.availability}
            onChange={(e) =>
              setFormData({ ...formData, availability: e.target.checked })
            }
          />
        </div>
        {/* Verified checkbox removed */}

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Submit Worker
        </button>
      </form>
    </div>
  );
};

export default WorkerForm;
