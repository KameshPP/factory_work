// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Login = ({ setShowLogin, initialState = "login" }) => {
  const [state, setState] = useState(initialState); // login or register
  const [role, setRole] = useState("worker");

  // Common fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Worker-specific fields
  const [dob, setDob] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [workerDepartment, setWorkerDepartment] = useState("");

  // Officer-specific fields
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const { loginUser, registerUser, registerWorker, registerOfficer, getUserData } = useAppContext();
  const navigate = useNavigate();

  const closeModal = () => {
    if (typeof setShowLogin === "function") {
      setShowLogin(false);
    } else {
      navigate("/");
    }
  };

  const resetFields = () => {
    setName("");
    setEmail("");
    setPassword("");
    setDob("");
    setMobileNumber("");
    setDepartment("");
    setDesignation("");
    setContactPhone("");
    setRole("worker");
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      let userObj = null;

      if (state === "login") {
        if (!email || !password) {
          toast.error("Email and password are required");
          return;
        }

        userObj = await loginUser({ email, password });
        if (!userObj) return;
        toast.success(`Welcome back, ${userObj.user.name || "User"}!`);
      } else {
        // Registration validation
        if (!name || !email || !password) {
          toast.error("Name, email, and password are required");
          return;
        }

        let payload = { name, email, password, role };

        if (role === "worker") {
          // Only require department; collect other details on the form
          if (!workerDepartment) {
            toast.error("Please provide your department");
            return;
          }

          payload = {
            name,
            email,
            password,
            dob, // optional here
            mobileNumber, // optional here
            department: workerDepartment,
          };
        }

        if (role === "officer") {
          if (!department || !designation) {
            toast.error("Officers must provide department and designation");
            return;
          }

          payload = {
            name,
            email,
            password,
            department,
            designation,
          };
        }

        // Route registration to role-specific endpoints
        if (role === "worker") {
          userObj = await registerWorker(payload);
        } else if (role === "officer") {
          userObj = await registerOfficer(payload);
        } else {
          toast.error("Invalid role selected");
          return;
        }
        if (!userObj) return;
        const displayName = userObj?.worker?.name || userObj?.officer?.userId?.name || name;
        toast.success(`Account created for ${displayName || "User"}!`);
      }

      closeModal();

      // Redirect based on role
      let resolvedRole = userObj?.user?.role || role;
      try {
        const me = await getUserData();
        if (me?.user?.role) resolvedRole = me.user.role;
      } catch (e) {
        // ignore and fall back
      }
      if (resolvedRole === "officer") navigate("/officer");
      else if (resolvedRole === "worker") navigate("/worker/form");

      resetFields();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Something went wrong");
    }
  };

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 overflow-y-auto p-4"
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 p-8 py-12 w-80 sm:w-[360px] rounded-lg shadow-xl bg-white border border-gray-200 max-h-[90vh] overflow-y-auto"
      >
        <p className="text-2xl font-medium text-center">
          <span className="text-[var(--color-primary)]">Factory</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <>
            <div className="w-full">
              <p>Name</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name"
                className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                required
              />
            </div>

            <div className="w-full">
              <p>Role / Team</p>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
              >
                <option value="worker">Worker</option>
                <option value="officer">Supervisor</option>
              </select>
            </div>

            {role === "worker" && (
              <>
                <div className="w-full">
                  <p>Date of Birth</p>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                    required
                  />
                </div>
                <div className="w-full">
                  <p>Mobile Number</p>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Type your mobile number"
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                    required
                  />
                </div>
              </>
            )}

            {role === "officer" && (
              <>
                <div className="w-full">
                  <p>Department</p>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Type department"
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                    required
                  />
                </div>
                <div className="w-full">
                  <p>Designation</p>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="Type designation"
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                    required
                  />
                </div>
                <div className="w-full">
                  <p>Contact Phone (Optional)</p>
                  <input
                    type="text"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="Type phone number"
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                  />
                </div>
              </>
            )}
            {role === "worker" && (
              <>
                <div className="w-full">
                  <p>Department</p>
                  <input
                    type="text"
                    value={workerDepartment}
                    onChange={(e) => setWorkerDepartment(e.target.value)}
                    placeholder="Type department"
                    className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
                    required
                  />
                </div>
              </>
            )}
          </>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Type your email"
            className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type your password"
            className="border border-gray-300 rounded w-full p-2 mt-1 outline-[var(--color-primary)]"
            required
          />
        </div>

        <p className="text-sm">
          {state === "register" ? "Already have an account?" : "Don’t have an account?"}{" "}
          <span
            onClick={() => setState(state === "login" ? "register" : "login")}
            className="text-[var(--color-primary)] cursor-pointer"
          >
            {state === "login" ? "Sign up here" : "Login here"}
          </span>
        </p>

        <button className="bg-[var(--color-primary)] hover:bg-green-700 text-white w-full py-2 rounded-md transition-all">
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
