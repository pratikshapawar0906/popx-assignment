import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if this is the first login (no flag set)
    const alreadyRedirected = sessionStorage.getItem("redirectedToAccount");

    if (!alreadyRedirected) {
      const timer = setTimeout(() => {
        navigate("/account");
        sessionStorage.setItem("redirectedToAccount", "true");
      }, 2000);

      // Cleanup timer on unmount
      return () => clearTimeout(timer);
    }
  }, [navigate]);

  return (
    <div className="w-full max-w-sm bg-white rounded-xl p-6 text-center">
      <h2 className="text-2xl font-bold text-purple-600">Welcome 🎉</h2>
      <p className="text-gray-500 mt-2">You are logged in successfully.</p>

      <div className="mt-6">
        <Link
          to="/account"
          className="text-purple-600 font-medium hover:underline"
        >
          Go to Account
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
