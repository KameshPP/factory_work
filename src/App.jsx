// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";

// -------------------- Worker Pages --------------------
import WorkerDashboard from "./pages/worker/WorkerDashboard";
import WorkList from "./pages/worker/WorkList";
import MyTasks from "./pages/worker/MyTasks";
import MyWork from "./pages/worker/MyWork";
import WorkerForm from "./pages/worker/WorkerForm";


// -------------------- Officer Pages --------------------
import OfficerDashboard from "./pages/officer/OfficerDashboard";
import AllTasks from "./pages/officer/Works";
import ManageWorks from "./pages/officer/ManageWorks";
import WorkDetails from "./pages/officer/WorkDetails";
import ManageWorker from "./pages/officer/ManageWorker";
import RoleManager from "./pages/officer/RoleManager";

// -------------------- Public Pages --------------------
import Home from "./pages/Home";
import Login from "./components/Login";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Toaster />
      <Navbar setShowLogin={setShowLogin} />
      {showLogin && <Login setShowLogin={setShowLogin} initialState="register" />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login initialState="login" />} />

        {/* Worker Routes */}
        <Route
          path="/worker"
          element={
            <ProtectedRoute role="worker">
              <WorkerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/form"
          element={
            <ProtectedRoute role="worker">
              <WorkerForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/all-tasks"
          element={
            <ProtectedRoute role="worker">
              <WorkList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/my-tasks"
          element={
            <ProtectedRoute role="worker">
              <MyTasks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/completed-tasks"
          element={
            <ProtectedRoute role="worker">
              <MyWork />
            </ProtectedRoute>
          }
        />
        

        {/* Officer Routes */}
        <Route
          path="/officer"
          element={
            <ProtectedRoute role="officer">
              <OfficerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/all-tasks"
          element={
            <ProtectedRoute role="officer">
              <AllTasks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/manage-tasks"
          element={
            <ProtectedRoute role="officer">
              <ManageWorks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/role-management"
          element={
            <ProtectedRoute role="officer">
              <RoleManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/manage-workers"
          element={
            <ProtectedRoute role="officer">
              <ManageWorker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer/task/:id"
          element={
            <ProtectedRoute role="officer">
              <WorkDetails />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
