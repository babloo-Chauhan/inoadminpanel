"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import Logo from "../assets/images/logo.svg";
import LogoWhite from "../assets/images/logo-white.svg";
import UserImage from "../assets/images/user.png";

import { Toast, ToastContainer } from "react-bootstrap";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  MessageSquare,
  Package,
  Users,
  Settings,
  FileText,
} from "lucide-react";

const Sidebar = ({ collapsed, onToggleCollapse }) => {
  const [themeColor, setThemeColor] = useState("theme-cyan");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    collapsed || false
  );
  const [showToast, setShowToast] = useState(true);

  const pathname = usePathname();

  // Update sidebar collapsed state when prop changes
  useEffect(() => {
    setIsSidebarCollapsed(collapsed);
  }, [collapsed]);

  // theme handling
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.classList.add(themeColor);
      return () => {
        document.body.classList.remove(themeColor);
      };
    }
  }, [themeColor]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      if (isDarkMode) {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }
    }
  }, [isDarkMode]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
    if (onToggleCollapse) {
      onToggleCollapse(!isSidebarCollapsed);
    }
  };

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: Home, pageName: "dashboard" },
    {
      key: "enquiry",
      label: "Enquiry",
      icon: MessageSquare,
      pageName: "enquiry",
    },
    // { key: "product", label: "Product", icon: Package, pageName: "product" },
    { key: "users", label: "User", icon: Users, pageName: "users" },
    { key: "settings", label: "Setting", icon: Settings, pageName: "settings" },
    { key: "pages", label: "Pages", icon: FileText, pageName: "pages" },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        id="left-sidebar"
        className={`sidebar ${isSidebarCollapsed ? "collapsed" : ""}`}
        style={{
          width: isSidebarCollapsed ? "70px" : "280px",
          transition: "width 0.3s ease",
          position: "fixed",
          left: 0,
          top: "64px",
          height: "calc(100vh - 64px)",
          backgroundColor: "#fff",
          borderRight: "1px solid #e5e7eb",
          overflow: "hidden",
          zIndex: 1000,
        }}
      >
        <div
          className="sidebar-scroll"
          style={{
            height: "100%",
            overflowY: "auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {/* Header with Logo and Toggle */}
          <div
            className="sidebar-header"
            style={{
              padding: "1rem",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: isSidebarCollapsed ? "center" : "space-between",
            }}
          >
            {!isSidebarCollapsed && (
              <Link href="/" style={{ display: "flex", alignItems: "center" }}>
                <Image
                  src={isDarkMode ? LogoWhite : Logo}
                  alt="Lucid Logo"
                  width={120}
                  height={40}
                  priority
                />
              </Link>
            )}

            {isSidebarCollapsed && (
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={isDarkMode ? LogoWhite : Logo}
                  alt="Lucid Logo"
                  width={40}
                  height={40}
                  priority
                />
              </Link>
            )}

            <button
              onClick={toggleSidebar}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.5rem",
                borderRadius: "0.375rem",
                color: "#6b7280",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isSidebarCollapsed ? (
                <ChevronRight size={20} />
              ) : (
                <ChevronLeft size={20} />
              )}
            </button>
          </div>

          {/* User Account Section */}
          {!isSidebarCollapsed && (
            <div
              className="user-account"
              style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <Image
                  src={UserImage}
                  alt="User"
                  className="rounded-circle user-photo"
                  width={48}
                  height={48}
                  style={{ borderRadius: "50%", marginRight: "0.75rem" }}
                />
                <div>
                  <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                    Welcome,
                  </div>
                  <div style={{ fontWeight: "600", color: "#111827" }}>
                    Alizee Thomas
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  textAlign: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                    Sales
                  </div>
                  <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>
                    456
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                    Order
                  </div>
                  <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>
                    1350
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                    Revenue
                  </div>
                  <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>
                    $2.13B
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Menu Items */}
          <div style={{ padding: "1rem 0" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const href = `/admin/${item.pageName}`;
                const isActive = pathname === href;

                return (
                  <li key={item.key} style={{ marginBottom: "0.25rem" }}>
                    <Link
                      href={href}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "0.75rem 1rem",
                        textDecoration: "none",
                        color: isActive ? "#000" : "#374151",
                        backgroundColor: isActive ? "#06b6d4" : "transparent",
                        borderRadius: "0.375rem",
                        margin: "0 0.5rem",
                        transition: "all 0.2s ease",
                        fontSize: isSidebarCollapsed ? "0.875rem" : "0.875rem",
                      }}
                    >
                      <IconComponent
                        size={20}
                        style={{
                          marginRight: isSidebarCollapsed ? "0" : "0.75rem",
                          minWidth: "20px",
                        }}
                      />
                      {!isSidebarCollapsed && <span>{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Welcome Toast */}
      <ToastContainer position="top-end" className="p-3">
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
        >
          <Toast.Header closeButton={true}>
            <strong className="me-auto">Lucid</strong>
            <small>Just now</small>
          </Toast.Header>
          <Toast.Body>Hello, welcome to Lucid Admin Panel!</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
};

export default Sidebar;
