import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

// Set your backend API base URL here or via NEXT_PUBLIC_API_BASE in .env
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function DocumentDetail() {
  const router = useRouter();
  const { id } = router.query;

  // State variables for activities, loading, modal, edit values, and saving status
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingActivity, setEditingActivity] = useState(null);
  const [editValues, setEditValues] = useState({ amount: "", unit: "" });
  const [saving, setSaving] = useState(false);

  // Fetch activities for the document when the page loads or "id" changes
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`${API_BASE}/documents/${id}/activities`, { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        setActivities(data.activities || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // Open the edit modal and fill with current values
  function openEditModal(activity) {
    setEditingActivity(activity);
    setEditValues({ amount: activity.amount, unit: activity.unit });
  }

  // Close the modal and clear form
  function closeEditModal() {
    setEditingActivity(null);
    setEditValues({ amount: "", unit: "" });
  }

  // Handle input changes in the edit modal
  function handleEditChange(e) {
    setEditValues(v => ({ ...v, [e.target.name]: e.target.value }));
  }

  // Save the edit: update and recalculate, then refetch activities
  async function handleEditSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const activityId = editingActivity.id;

    // Step 1: Update the activity
    const updateRes = await fetch(`${API_BASE}/activities/${activityId}/update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(editValues),
    });

    // Step 2: Recalculate if update was successful
    if (updateRes.ok) {
      await fetch(`${API_BASE}/activities/${activityId}/recalculate`, {
        method: "POST",
        credentials: "include",
      });

      // Step 3: Refetch the activities list after a short delay (2s)
      setTimeout(() => {
        fetch(`${API_BASE}/documents/${id}/activities`, { credentials: "include" })
          .then(res => res.json())
          .then(data => {
            setActivities(data.activities || []);
            setSaving(false);
            closeEditModal();
          });
      }, 2000);
    } else {
      alert("Update failed.");
      setSaving(false);
    }
  }

  // Responsive table row background
  function rowBg(index) {
    return index % 2 === 0 ? "bg-green-50" : "bg-white";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-50 flex flex-col">
      {/* Header */}
      <header className="w-full py-6 bg-green-800 shadow-md">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Document Activities</h1>
          <button
            onClick={() => router.push("/documents")}
            className="bg-white text-green-800 px-4 py-2 rounded shadow font-semibold hover:bg-green-50 transition"
          >
            ← Back to Documents
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-2 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-10">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-green-800 text-center">
            Activities Extracted from Document
          </h2>

          {loading ? (
            <div className="flex justify-center items-center py-12 text-green-800 font-semibold">
              Loading activities...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-separate border-spacing-y-2">
                <thead>
                  <tr className="bg-green-100">
                    <th className="py-3 px-4 font-semibold rounded-l-lg">Activity</th>
                    <th className="py-3 px-4 font-semibold">Amount</th>
                    <th className="py-3 px-4 font-semibold">Unit</th>
                    <th className="py-3 px-4 font-semibold rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-6 text-gray-400">
                        No activities extracted.
                      </td>
                    </tr>
                  ) : (
                    activities.map((a, i) => (
                      <tr key={a.id} className={rowBg(i)}>
                        <td className="py-3 px-4">{a.activity_type || a.name}</td>
                        <td className="py-3 px-4">{a.amount}</td>
                        <td className="py-3 px-4">{a.unit}</td>
                        <td className="py-3 px-4">
                          <button
                            className="bg-green-700 text-white font-semibold px-4 py-2 rounded hover:bg-green-800 transition"
                            onClick={() => openEditModal(a)}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Edit Modal */}
      {editingActivity && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
          onClick={closeEditModal}
        >
          <div
            className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md relative animate-fadeIn"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={closeEditModal}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-xl font-bold mb-6 text-green-800 text-center">
              Edit Activity
            </h3>
            <form onSubmit={handleEditSubmit}>
              <div className="mb-4">
                <label className="block font-medium mb-1 text-green-900">Amount</label>
                <input
                  type="number"
                  name="amount"
                  value={editValues.amount}
                  onChange={handleEditChange}
                  className="border border-green-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                  step="any"
                  min="0"
                />
              </div>
              <div className="mb-6">
                <label className="block font-medium mb-1 text-green-900">Unit</label>
                <input
                  type="text"
                  name="unit"
                  value={editValues.unit}
                  onChange={handleEditChange}
                  className="border border-green-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded font-bold transition"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full py-4 text-center text-green-900 text-sm mt-8">
        &copy; {new Date().getFullYear()} Carbon Agent | All rights reserved.
      </footer>
    </div>
  );
}

/// comments//
/* Backend endpoints needed:

GET /documents/:id/activities (returns { activities: [...] })
POST /activities/:id/update (accepts {amount, unit})
POST /activities/:id/recalculate  */