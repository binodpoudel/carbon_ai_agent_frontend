import React, { useState } from "react";

// A modern, responsive Navbar with a Register Company modal.
export default function Navbar({ onRegisterCompany }) {
  const [showModal, setShowModal] = useState(false);
  const [company, setCompany] = useState("");
  const [region, setRegion] = useState("US");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handles company registration via API
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000"}/company/create`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ company, region, country }),
        }
      );
      if (!res.ok) throw new Error("Failed to register company");
      const data = await res.json();
      setSuccess("Company registered successfully!");
      setLoading(false);
      onRegisterCompany && onRegisterCompany(data);
      setTimeout(() => setShowModal(false), 1200);
    } catch (err) {
      setError("Failed to register company. Try again.");
      setLoading(false);
    }
  };

  return (
    <>
      {/* Navbar fixed at the top, only one instance */}
      <nav className="flex items-center justify-between px-6 py-4 bg-green-700 shadow w-full z-30">
        {/* Brand: leaf icon and text */}
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-label="leaf" role="img">🌿</span>
          <span className="text-2xl font-bold text-white tracking-wide">
            Omdena Carbon Agents AI
          </span>
        </div>
        <div>
          <button
            className="bg-white text-green-700 font-semibold px-4 py-1.5 rounded shadow hover:bg-green-50 border border-green-200 transition"
            onClick={() => setShowModal(true)}
          >
            Register Company
          </button>
        </div>
      </nav>
      {/* Register Company Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4 text-green-800">
              Register Company
            </h2>
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <div>
                <label className="block font-medium mb-1 text-green-900">
                  Company Name
                </label>
                <input
                  required
                  className="border border-green-300 rounded px-2 py-1 w-full"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <label className="block font-medium mb-1 text-green-900">
                  Region
                </label>
                <select
                  className="border border-green-300 rounded px-2 py-1 w-full"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  <option value="US">US</option>
                  <option value="EU">EU</option>
                  <option value="APAC">APAC</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1 text-green-900">
                  Country (optional)
                </label>
                <input
                  className="border border-green-300 rounded px-2 py-1 w-full"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Country"
                />
              </div>
              <button
                className="bg-green-700 text-white py-2 rounded font-bold hover:bg-green-800 transition mt-2"
                type="submit"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register"}
              </button>
              {success && <div className="text-green-600">{success}</div>}
              {error && <div className="text-red-500">{error}</div>}
            </form>
          </div>
        </div>
      )}
    </>
  );
}