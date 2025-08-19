"use client";
import Loading from "@/app/loading";
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const DashboardHome = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/enquiry");
        const data = await res.json();
        setEnquiries(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching enquiries:", error);
        setLoading(false);
      }
    };

    fetchEnquiry();
  }, []);

  // ✅ Transform data for Daily Enquiry Chart
  const enquiryData = enquiries.reduce((acc, enquiry) => {
    const date = new Date(enquiry.createdAt).toISOString().split("T")[0]; // YYYY-MM-DD
    const existing = acc.find((item) => item.date === date);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ date, count: 1 });
    }
    return acc;
  }, []);

  return (
    <div>
      <div className="space-y-6">
        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500">Total Enquiry</h3>
            <div className="text-2xl font-bold">
              {loading ? <Loading /> : enquiries.length}
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500">Sales</h3>
            <p className="text-2xl font-bold">1,234</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500">Visits</h3>
            <p className="text-2xl font-bold">5,678</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500">Likes</h3>
            <p className="text-2xl font-bold">987</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Enquiry Line Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Daily Enquiry</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={enquiryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Enquiry Bar Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Daily Enquiry (Bar)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={enquiryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
