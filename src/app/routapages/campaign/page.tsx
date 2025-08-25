"use client";
import { AddCampaign, getCampaign, UpdateCampaign, deleteCampaign } from "@/api/api";
import { useEffect, useState } from "react";

export interface campaign {
  id?: number;
  name: string;
  category: string;
  status: string;
  startdata: string;
  endDate: string;
  budget: number;
  impressions: number;
  clicks: number;
}

export default function Campaign() {
  const formFields: [keyof campaign, string][] = [
    ["name", "Name"],
    ["category", "Category"],
    ["status", "Status"],
    ["startdata", "Start Date"],
    ["endDate", "End Date"],
    ["budget", "Budget"],
    ["impressions", "Impressions"],
    ["clicks", "Clicks"],
  ];

  const [camp, setCamp] = useState<campaign>({
    name: "",
    category: "",
    status: "",
    startdata: "",
    endDate: "",
    budget: 0,
    impressions: 0,
    clicks: 0,
  });
  const [campaigns, setCampaigns] = useState<campaign[]>([]);
  const [isEdit, setIsEdit] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setCamp((prev) => ({ ...prev, [id]: value }));
  };

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (isEdit && camp.id) {
        await UpdateCampaign(camp.id, camp);
        alert("✅ Campaign updated successfully!");
      } else {
        await AddCampaign(camp);
        alert("✅ Campaign added successfully!");
      }
      setCamp({
        name: "",
        category: "",
        status: "",
        startdata: "",
        endDate: "",
        budget: 0,
        impressions: 0,
        clicks: 0,
      });
      setIsEdit(false);
      fetchCampaigns();
    } catch (error) {
      console.error("Error saving campaign:", error);
    }
  };

  const fetchCampaigns = async () => {
    try {
      const res = await getCampaign();
      setCampaigns(res);
    } catch (error) {
      console.error("Failed to fetch campaigns:", error);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleEdit = (campaign: campaign) => {
    setCamp(campaign);
    setIsEdit(true);
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (confirm("Are you sure you want to delete this campaign?")) {
      try {
        await deleteCampaign(id);
        fetchCampaigns();
      } catch (error) {
        console.error("Error deleting campaign:", error);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Form Section */}
      <form
        onSubmit={submitForm}
        className="bg-gradient-to-r from-indigo-50 to-indigo-100 shadow-lg rounded-2xl p-6 mb-10 border"
      >
        <h1 className="text-2xl font-bold text-center mb-6 text-indigo-700">
          {isEdit ? "✏️ Edit Campaign" : "➕ Add Campaign"}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {formFields.map(([name, label]) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>
              <input
                type="text"
                id={name}
                placeholder={`Enter ${label}`}
                className="w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                value={camp[name] || ""}
                onChange={handleChange}
                required
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3 justify-center">
          <button
            type="submit"
            className={`px-6 py-2 rounded-xl text-white font-semibold shadow-md transition ${
              isEdit ? "bg-yellow-500 hover:bg-yellow-600" : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {isEdit ? "Update" : "Submit"}
          </button>
          {isEdit && (
            <button
              type="button"
              onClick={() => {
                setCamp({
                  name: "",
                  category: "",
                  status: "",
                  startdata: "",
                  endDate: "",
                  budget: 0,
                  impressions: 0,
                  clicks: 0,
                });
                setIsEdit(false);
              }}
              className="px-6 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Campaigns Grid */}
      {campaigns.length > 0 ? (
        <div>
          <h2 className="text-xl font-bold text-center mb-6 text-indigo-700">📋 Campaigns</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((c) => (
              <div
                key={c.id}
                className="bg-white border shadow-lg rounded-2xl p-5 hover:shadow-xl transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">{c.name}</h3>
                <p className="text-sm text-gray-500 mb-2">
                  {c.category} • {c.status}
                </p>
                <p className="text-xs text-gray-400">
                  {c.startdata} → {c.endDate}
                </p>
                <div className="mt-4 text-sm text-gray-600 space-y-1">
                  <p>💰 Budget: {c.budget}</p>
                  <p>👀 Impressions: {c.impressions}</p>
                  <p>🖱️ Clicks: {c.clicks}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(c)}
                    className="flex-1 px-3 py-1 rounded-lg text-sm bg-yellow-400 hover:bg-yellow-500 text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="flex-1 px-3 py-1 rounded-lg text-sm bg-red-500 hover:bg-red-600 text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-6">No campaigns found.</p>
      )}
    </div>
  );
}
