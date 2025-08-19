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
  Users,
  Settings,
  FileText,
} from "lucide-react";

const Sidebar = ({ collapsed, onToggleCollapse }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    collapsed || false
  );
  const [showToast, setShowToast] = useState(true);

  const pathname = usePathname();

  // Update sidebar collapsed state when prop changes
  useEffect(() => {
    setIsSidebarCollapsed(collapsed);
  }, [collapsed]);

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
    { key: "users", label: "User", icon: Users, pageName: "users" },
    { key: "settings", label: "Setting", icon: Settings, pageName: "settings" },
    { key: "pages", label: "Pages", icon: FileText, pageName: "pages" },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        className={`d-flex flex-column bg-white border-end position-fixed top-0 h-100 ${
          isSidebarCollapsed ? "sidebar-collapsed" : "sidebar-expanded"
        }`}
        style={{
          width: isSidebarCollapsed ? "70px" : "250px",
          marginTop: "64px",
          transition: "0.3s",
        }}
      >
        {/* Header with Logo and Toggle */}
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
          <Link href="/" className="d-flex align-items-center">
            <Image
              src={Logo}
              alt="Lucid Logo"
              width={isSidebarCollapsed ? 40 : 120}
              height={40}
              priority
            />
          </Link>

          <button
            className="btn btn-sm btn-outline-secondary ms-2"
            onClick={toggleSidebar}
          >
            {isSidebarCollapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>

        {/* User Account */}
        {!isSidebarCollapsed && (
          <div className="border-bottom p-3">
            <div className="d-flex align-items-center mb-3">
              <Image
                src={UserImage}
                alt="User"
                className="rounded-circle me-2"
                width={48}
                height={48}
              />
              <div>
                <small className="text-muted">Welcome,</small>
                <div className="fw-bold">Alizee Thomas</div>
              </div>
            </div>

            <div className="d-flex justify-content-between text-center">
              <div>
                <small className="text-muted d-block">Sales</small>
                <span className="fw-semibold">456</span>
              </div>
              <div>
                <small className="text-muted d-block">Order</small>
                <span className="fw-semibold">1350</span>
              </div>
              <div>
                <small className="text-muted d-block">Revenue</small>
                <span className="fw-semibold">$2.13B</span>
              </div>
            </div>
          </div>
        )}

        {/* Menu Items */}
        <ul className="nav flex-column py-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const href = `/admin/${item.pageName}`;
            const isActive = pathname === href;

            return (
              <li key={item.key} className="nav-item">
                <Link
                  href={href}
                  className={`nav-link d-flex align-items-center px-3 py-2 ${
                    isActive
                      ? "active bg-info text-white fw-semibold rounded"
                      : "text-dark"
                  }`}
                >
                  <IconComponent size={18} className="me-2" />
                  {!isSidebarCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Toast */}
      <ToastContainer position="top-end" className="p-3">
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">INVOIDEA</strong>
            <small>Just now</small>
          </Toast.Header>
          <Toast.Body>Hello, welcome to INVOIDEA Admin Panel!</Toast.Body>
        </Toast>
      </ToastContainer>

      <style jsx>{`
        .sidebar-collapsed {
          width: 70px !important;
        }
        .sidebar-expanded {
          width: 250px !important;
        }
        .nav-link.active {
          font-weight: 600;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
