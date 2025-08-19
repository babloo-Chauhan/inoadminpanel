"use client";

import DashboardHome from "@/components/admin/DashboardHome";
import Enquiry from "@/components/admin/Enquiry";
import Page from "@/components/admin/Page";
import Product from "@/components/admin/Product";
import SettingsPage from "@/components/admin/SettingsPage";
import UsersPage from "@/components/admin/UsersPage";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import React, { useState } from "react";

const AdminDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardHome />;
      case "users":
        return <UsersPage />;
      case "settings":
        return <SettingsPage />;
      case "enquiry":
        return <Enquiry />;
      case "product":
        return <Product />;
      case "pages":
        return <Page />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="bg-light" style={{ minHeight: "100vh" }}>
      {/* Fixed Navbar (Bootstrap) */}
      <Navbar />

      {/* Main Container */}
      <div className="d-flex" style={{ paddingTop: "64px" }}>
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          setActivePage={setActivePage}
          onToggleCollapse={setCollapsed}
        />

        {/* Main Content Area */}
        <div
          className="flex-grow-1 bg-white transition-all"
          style={{
            marginLeft: collapsed ? "70px" : "280px",
            width: collapsed ? "calc(100% - 70px)" : "calc(100% - 280px)",
            maxWidth: "100%",
          }}
        >
          <div className="p-4">{renderPage()}</div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
