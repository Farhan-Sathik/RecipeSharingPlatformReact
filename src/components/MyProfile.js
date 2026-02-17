import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const msg = await response.text();
          throw new Error(msg || "Failed to fetch profile");
        }

        const data = await response.json();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading profile...</p>;
  if (error)
    return (
      <p className="text-center mt-5 text-danger">
        {error}
      </p>
    );

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div
          className="card shadow-lg mx-auto"
          style={{ maxWidth: "500px", minHeight: "350px" }}
        >
          <div className="card-body text-center d-flex flex-column justify-content-center">
            <h3 className="mb-5">My Profile</h3>

            <p className="mb-4">
              <strong>Full Name:</strong> {profile?.fullname || "N/A"}
            </p>
            <p className="mb-5">
              <strong>Email:</strong> {profile?.email || "N/A"}
            </p>

            <div className="mt-4">
              <button onClick={() => window.history.back()} className="btn btn-secondary me-3">
                Back
              </button>
              <a href="/changepassword" className="btn btn-primary">
                Update Password
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MyProfile;
