import React, { useState } from "react";
import axios from "axios";

const PersonalInfo = () => {
  const [form, setForm] = useState({
    gender: "Male",
    location: "Meerut, Uttar Pradesh, IN",
    birthday: "2000-12-01",
    email: "you@example.com",
    phone: "9999999999",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
        console.log("Form data to be saved:", form);
      await axios.post("http://localhost:8080/api/profile", form);
      setIsEditing(false);
      alert("Saved to database!");
    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-3xl p-6 sm:p-8">
        {/* header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-slate-900">
            Basic details
          </h2>
          {isEditing ? (
            <button
              onClick={handleSave}
              className="text-sm px-3 py-1 rounded-full bg-blue-600 text-white hover:bg-blue-700"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm px-3 py-1 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              Edit
            </button>
          )}
        </div>

        {/* content */}
        <div className="space-y-4 text-sm text-slate-700">
          {/* Gender */}
          <div className="flex items-center gap-3">
            <span className="text-xl">⚤</span>
            {isEditing ? (
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            ) : (
              <span>{form.gender}</span>
            )}
          </div>

          {/* Location */}
          <div className="flex items-center gap-3">
            <span className="text-lg">📍</span>
            {isEditing ? (
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            ) : (
              <span>{form.location}</span>
            )}
          </div>

          {/* Birthday */}
          <div className="flex items-center gap-3">
            <span className="text-lg">🎂</span>
            {isEditing ? (
              <input
                type="date"
                name="birthday"
                value={form.birthday}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            ) : (
              <span>
                {new Date(form.birthday).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                })}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <span className="text-lg">✉️</span>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            ) : (
              <span>{form.email}</span>
            )}
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <span className="text-lg">📞</span>
            {isEditing ? (
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            ) : (
              <span>{form.phone}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;