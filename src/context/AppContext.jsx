// src/context/AppContext.jsx
import React, { createContext, useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(false);

  const api = axios.create({
    baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    withCredentials: true,
  });

  // Keep Authorization header in sync with token
  React.useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common["Authorization"];
    }
  }, [token]);

  // -------------------- Auth --------------------
  const saveAuth = (userData, jwt) => {
    setUser(userData);
    setToken(jwt);
    localStorage.setItem("token", jwt);
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("token");
    toast.success("Logged out successfully!");
    // Navigate to home immediately
    window.location.href = "/";
  };

  const registerUser = async (data) => {
    try {
      const res = await api.post("/users/register", data);
      if (res.data.token) saveAuth(res.data.user, res.data.token);
      return res.data;
    } catch (err) {
      console.error("Registration failed:", err.response?.data || err.message);
      const message = err.response?.data?.message || "Registration failed";
      toast.error(message);
      return null;
    }
  };

  const loginUser = async (data) => {
  try {
    const res = await api.post("/users/login", data);
    if (res.data.token && res.data.user) saveAuth(res.data.user, res.data.token);
    return res.data; // { user, token, success, message }
  } catch (err) {
   const errorMessage =
      err.response?.data?.message || "Login failed. Please try again.";

    console.error("Login failed:", errorMessage);

    toast.error(errorMessage); // show backend message
    return null;
  }
};


  const getUserData = async () => {
    try {
      const res = await api.get("/users/profile");
      setUser(res.data.user);
      return res.data;
    } catch (err) {
      console.error("Get user data failed:", err.response?.data || err.message);
      return null;
    }
  };

  // -------------------- Worker --------------------
  const registerWorker = async (data) => {
    try {
      const res = await api.post("/workers/register", data);
      if (res.data?.token) saveAuth({ role: "worker", isVerified: false }, res.data.token);
      return res.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Worker registration failed";
      console.error("Worker registration failed:", message);
      toast.error(message);
      return null;
    }
  };

  const loginWorker = async (data) => {
    try {
      const res = await api.post("/workers/login", data);
      if (res.data.token) saveAuth({ role: "worker", isVerified: res.data?.worker?.isVerified ?? false }, res.data.token);
      return res.data;
    } catch (err) {
      console.error("Worker login failed:", err.response?.data || err.message);
      return null;
    }
  };

  const getWorkerProfile = async () => {
    try {
      const res = await api.get("/workers/profile");
      return res.data.worker;
    } catch (err) {
      console.error("Get worker profile failed:", err.response?.data || err.message);
      return null;
    }
  };

  const updateWorkerProfile = async (data) => {
    try {
      const res = await api.put("/workers/update-profile", data);
      return res.data.worker;
    } catch (err) {
      console.error("Update worker profile failed:", err.response?.data || err.message);
      return null;
    }
  };

  const uploadWorkerResume = async (file) => {
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const res = await api.post("/workers/upload-resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      console.error("Upload resume failed:", err.response?.data || err.message);
      return null;
    }
  };

  const getWorkerWorks = async () => {
    try {
      const res = await api.get("/workers/works");
      return res.data.works;
    } catch (err) {
      console.error("Get worker works failed:", err.response?.data || err.message);
      return [];
    }
  };

  const updateWorkStatusWorker = async (data) => {
    try {
      const res = await api.post("/workers/update-status", data);
      return res.data.work;
    } catch (err) {
      console.error("Update worker status failed:", err.response?.data || err.message);
      return null;
    }
  };

  // -------------------- Officer --------------------
  const loginOfficer = async (data) => {
    try {
      const res = await api.post("/officers/login", data);
      if (res.data.token) {
        saveAuth({ role: "officer" }, res.data.token);
      }
      return res.data;
    } catch (err) {
      console.error("Officer login failed:", err.response?.data || err.message);
      return null;
    }
  };
  const registerOfficer = async ({ name, email, password, department, designation }) => {
    try {
      const res = await api.post("/officers/register", {
        name,
        email,
        password,
        department,
        designation,
      });
      if (res.data?.token) {
        saveAuth({ role: "officer" }, res.data.token);
      }
      return res.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Officer registration failed";
      toast.error(`Officer registration failed: ${message}`);
      return null;
    }
  };

  const getOfficerProfile = async () => {
    try {
      const res = await api.get("/officers/profile");
      return res.data.officer;
    } catch (err) {
      console.error("Get officer profile failed:", err.response?.data || err.message);
      return null;
    }
  };

  const assignWorker = async (data) => {
    try {
      const res = await api.post("/officers/assign-worker", data);
      return res.data;
    } catch (err) {
      console.error("Assign worker failed:", err.response?.data || err.message);
      return null;
    }
  };

  const getAssignedWorks = async () => {
    try {
      const res = await api.get("/officers/assigned-works");
      return res.data.works;
    } catch (err) {
      console.error("Get assigned works failed:", err.response?.data || err.message);
      return [];
    }
  };

  const updateWorkStatusOfficer = async (data) => {
    try {
      const res = await api.put("/officers/update-status", data);
      return res.data.work;
    } catch (err) {
      console.error("Update officer work status failed:", err.response?.data || err.message);
      return null;
    }
  };

  // -------------------- Officer Extras --------------------
  const getAllWorkers = async () => {
    try {
      const res = await api.get("/officers/workers");
      return res.data.workers || [];
    } catch (err) {
      console.error("Get all workers failed:", err.response?.data || err.message);
      return [];
    }
  };

  const setSalary = async ({ workerId, monthSalary, bonus }) => {
    try {
      const res = await api.post("/officers/set-salary", { workerId, monthSalary, bonus });
      return res.data.worker;
    } catch (err) {
      console.error("Set salary failed:", err.response?.data || err.message);
      return null;
    }
  };

  const removeWorker = async ({ workerId, reason }) => {
    try {
      const res = await api.post("/officers/remove-worker", { workerId, reason });
      return res.data;
    } catch (err) {
      console.error("Remove worker failed:", err.response?.data || err.message);
      return null;
    }
  };

  const viewFactoryStatus = async () => {
    try {
      const res = await api.get("/officers/factory-status");
      return res.data.sectorStatus || [];
    } catch (err) {
      console.error("Factory status failed:", err.response?.data || err.message);
      return [];
    }
  };

  const viewPricingInsights = async () => {
    try {
      const res = await api.get("/officers/pricing-insights");
      return res.data.insights || [];
    } catch (err) {
      console.error("Pricing insights failed:", err.response?.data || err.message);
      return [];
    }
  };

  const viewReports = async () => {
    try {
      const res = await api.get("/officers/reports");
      return res.data.report || [];
    } catch (err) {
      console.error("View reports failed:", err.response?.data || err.message);
      return [];
    }
  };

  // -------------------- Roles --------------------
  const fetchRoles = async () => {
    try {
      const res = await api.get("/roles/list");
      return res.data || [];
    } catch (err) {
      console.error("Fetch roles failed:", err.response?.data || err.message);
      return [];
    }
  };

  const createRole = async (data) => {
    try {
      const res = await api.post("/roles/create", data);
      return res.data;
    } catch (err) {
      console.error("Create role failed:", err.response?.data || err.message);
      return null;
    }
  };

  const updateRole = async (id, updates) => {
    try {
      const res = await api.put(`/roles/${id}/update`, updates);
      return res.data;
    } catch (err) {
      console.error("Update role failed:", err.response?.data || err.message);
      return null;
    }
  };

  const deleteRole = async (id) => {
    try {
      await api.delete(`/roles/${id}/delete`);
      return true;
    } catch (err) {
      console.error("Delete role failed:", err.response?.data || err.message);
      return false;
    }
  };

  const allotNewTask = async ({ title, description, category, subCategory, priority }) => {
    try {
      const res = await api.post("/officers/allot-task", { title, description, category, subCategory, priority });
      return res.data.task;
    } catch (err) {
      console.error("Allot task failed:", err.response?.data || err.message);
      return null;
    }
  };

  const analyzeResume = async (file) => {
    try {
      const form = new FormData();
      form.append("resume", file);
      const res = await api.post("/officers/analyze-resume", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.analysis;
    } catch (err) {
      console.error("Analyze resume failed:", err.response?.data || err.message);
      return null;
    }
  };

  // -------------------- Works --------------------
  const createWork = async (data) => {
    try {
      const res = await api.post("/works/create", data);
      return res.data.work;
    } catch (err) {
      console.error("Create work failed:", err.response?.data || err.message);
      return null;
    }
  };

  const getAllWorks = async () => {
    try {
      const res = await api.get("/works");
      return res.data.works;
    } catch (err) {
      console.error("Get all works failed:", err.response?.data || err.message);
      return [];
    }
  };

  const getWorkById = async (id) => {
    try {
      const res = await api.get(`/works/${id}`);
      return res.data.work;
    } catch (err) {
      console.error("Get work by ID failed:", err.response?.data || err.message);
      return null;
    }
  };

  // -------------------- Complaints --------------------
// In your context/AppContext.jsx

const fetchWorks = async () => {
  try {
    const res = await api.get("/works"); // endpoint from your WorkController
    return res.data.works || []; // backend sends { works: [...] }
  } catch (err) {
    console.error("Fetch works failed:", err.response?.data || err.message);
    return [];
  }
};


  return (
    <AppContext.Provider
      value={{
        user,
        token,
        loading,
        axios: api,
        axiosInstance: api,
        saveAuth,
        logout,
        registerUser,
        loginUser,
        getUserData,
        // Worker
        registerWorker,
        loginWorker,
        getWorkerProfile,
        updateWorkerProfile,
        uploadWorkerResume,
        getWorkerWorks,
        updateWorkStatusWorker,
        // Officer
        registerOfficer,
        loginOfficer,
        getOfficerProfile,
        assignWorker,
        getAssignedWorks,
        updateWorkStatusOfficer,
        // Officer extras
        getAllWorkers,
        setSalary,
        removeWorker,
        viewFactoryStatus,
        viewPricingInsights,
        viewReports,
        allotNewTask,
        analyzeResume,
        // Roles
        fetchRoles,
        createRole,
        updateRole,
        deleteRole,
        // Works
        createWork,
        getAllWorks,
        getWorkById,
        // Complaints
        fetchWorks,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
