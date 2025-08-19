"use client";

import DashboardHome from "@/components/admin/DashboardHome";
import Enquiry from "@/components/admin/Enquiry";
import OrdersPage from "@/components/admin/OrdersPage";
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
      case "orders":
        return <OrdersPage />;
      case "users":
        return <UsersPage />;
      case "settings":
        return <SettingsPage />;
      case "enquiry":
        return <Enquiry />;
      case "product":
        return <Product />;
      case "pages":
        return <Page/>;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Fixed Navbar */}
      <Navbar className="fixed top-0 left-0 w-full z-50" />

      {/* Main Container with Sidebar and Content */}
      <div className="flex pt-16">
        {" "}
        {/* Add top padding for fixed navbar */}
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          setActivePage={setActivePage}
          onToggleCollapse={setCollapsed}
        />
        {/* Main Content Area */}
        <div
          className="flex-1 transition-all duration-300"
          style={{
            marginLeft: collapsed ? "70px" : "280px",
            width: collapsed ? "calc(100vw - 70px)" : "calc(100vw - 280px)",
            maxWidth: "100%",
          }}
        >
          <div className="p-6">
            {/* Dynamic Content */}
            {/* {renderPage()} */}
             <Enquiry />
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
