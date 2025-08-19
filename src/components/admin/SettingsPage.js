"use client";
import Loading from "@/app/loading";
import React, { useEffect, useState } from "react";

const SettingsPage = () => {
  const [formData, setFormData] = useState(null);

  // Fetch settings
  useEffect(() => {
    const fetchSetting = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/setting`);
        const data = await res.json();
        setFormData(Array.isArray(data) ? data[0] : data);
      } catch (error) {
        console.error("Error fetching settings:", error);
      }
    };
    fetchSetting();
  }, []);

  // Handle deep input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const keys = name.split(".");
    setFormData((prev) => {
      const updated = { ...prev };
      let nested = updated;
      keys.forEach((key, index) => {
        if (index === keys.length - 1) {
          nested[key] = value;
        } else {
          nested[key] = { ...nested[key] };
          nested = nested[key];
        }
      });
      return updated;
    });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { _id, ...updateData } = formData;
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/setting`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });
      const result = await res.json();
      alert("✅ Settings updated successfully!");
      console.log("Updated:", result);
    } catch (error) {
      console.error("Error updating settings:", error);
    }
  };

  if (!formData) return <Loading/>;

  return (
    <div className="container my-0">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2 className="mb-0">⚙️ Edit Settings</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* General */}
            <h4 className="mt-4">General</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="siteName"
                  value={formData.siteName || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Site Name"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="siteLogo"
                  value={formData.siteLogo || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Site Logo"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="siteFavicon"
                  value={formData.siteFavicon || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Site Favicon"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Contact Email"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="contactPhone"
                  value={formData.contactPhone || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Contact Phone"
                />
              </div>
              <div className="col-12">
                <textarea
                  name="address"
                  value={formData.address || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Address"
                />
              </div>
            </div>

            {/* Social Links */}
            <h4 className="mt-4">🌐 Social Links</h4>
            <div className="row g-3">
              {["facebook", "instagram", "twitter", "linkedin", "youtube"].map(
                (platform) => (
                  <div className="col-md-6" key={platform}>
                    <input
                      type="text"
                      name={`socialLinks.${platform}`}
                      value={formData.socialLinks?.[platform] || ""}
                      onChange={handleChange}
                      className="form-control"
                      placeholder={
                        platform.charAt(0).toUpperCase() + platform.slice(1)
                      }
                    />
                  </div>
                )
              )}
            </div>

            {/* SEO */}
            <h4 className="mt-4">🔍 SEO</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="seo.metaTitle"
                  value={formData.seo?.metaTitle || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Meta Title"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="seo.metaDescription"
                  value={formData.seo?.metaDescription || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Meta Description"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="seo.metaKeywords"
                  value={formData.seo?.metaKeywords || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Meta Keywords"
                />
              </div>
            </div>

            {/* Currency */}
            <h4 className="mt-4">💰 Currency</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="currency.code"
                  value={formData.currency?.code || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Currency Code"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="currency.symbol"
                  value={formData.currency?.symbol || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Currency Symbol"
                />
              </div>
            </div>

            {/* System */}
            <h4 className="mt-4">🛠 System</h4>
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="maintenanceMode"
                name="maintenanceMode"
                checked={formData.maintenanceMode || false}
                onChange={handleCheckboxChange}
              />
              <label className="form-check-label" htmlFor="maintenanceMode">
                Enable Maintenance Mode
              </label>
            </div>

            {/* Submit */}
            <div className="d-flex justify-content-end mt-4">
              <button type="submit" className="btn btn-primary">
                Save Settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
