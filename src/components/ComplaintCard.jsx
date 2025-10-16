import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import ComplaintCard from "./ComplaintCard";

const ComplaintList = () => {
  const { axios, user } = useAppContext();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      if (!user) return;

      setLoading(true);
      try {
        let url = "/complaints"; // default: all complaints

        // Citizen sees only their complaints
        if (user.role === "citizen") {
          url = `/complaints/citizen/${user._id}`;
        }

        // Officer sees all complaints (or maybe filtered by department)
        if (user.role === "officer") {
          url = "/complaints"; // you can modify for department filter
        }

        // Volunteer sees all complaints assigned to them
        if (user.role === "volunteer") {
          url = `/complaints/volunteer/${user._id}`;
        }

        const res = await axios.get(url);
        setComplaints(res.data.complaints || res.data); // adapt to backend response
      } catch (err) {
        console.error("Failed to fetch complaints:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [axios, user]);

  if (loading) return <p className="text-center mt-6">Loading complaints...</p>;

  if (!complaints.length)
    return <p className="text-center mt-6">No complaints found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {complaints.map((complaint) => (
        <ComplaintCard key={complaint._id} complaint={complaint} />
      ))}
    </div>
  );
};

export default ComplaintList;
