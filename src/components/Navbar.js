"use client";

import React from "react";
import {
  Search,
  Folder,
  Calendar,
  MessageCircle,
  Mail,
  Bell,
  SlidersHorizontal,
  LogOut,
} from "lucide-react";

const Navbar = ({ className = "" }) => {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm fixed-top ${className}`}
    >
      <div className="container-fluid px-3">
        <div className="d-flex justify-content-between align-items-center w-100">
          {/* Left Section - Brand/Logo */}
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center me-2">
              {/* Stylized logo */}
              <div
                className="d-flex align-items-center justify-content-center bg-dark rounded"
                style={{ width: "32px", height: "32px" }}
              >
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid white",
                    borderRight: "0",
                    borderBottom: "0",
                    transform: "rotate(45deg)",
                  }}
                ></div>
              </div>
              {/* LUCID text */}
              <span className="fw-semibold fs-5 text-dark">LUCID</span>
            </div>
          </div>

          {/* Center Section - Search Bar */}
          <div className="flex-grow-1 mx-4" style={{ maxWidth: "400px" }}>
            <div className="position-relative">
              <input
                type="text"
                placeholder="Search here..."
                className="form-control"
              />
              <Search
                className="position-absolute"
                style={{
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#6c757d",
                  width: "16px",
                  height: "16px",
                }}
              />
            </div>
          </div>

          {/* Right Section - Utility Icons */}
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-link text-secondary p-0">
              <Folder size={20} />
            </button>
            <button className="btn btn-link text-secondary p-0">
              <Calendar size={20} />
            </button>
            <button className="btn btn-link text-secondary p-0">
              <MessageCircle size={20} />
            </button>
            {/* Mail Icon with notification dot */}
            <button className="btn btn-link text-secondary p-0 position-relative">
              <Mail size={20} />
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-dark border border-light rounded-circle"></span>
            </button>
            {/* Bell Icon with notification dot */}
            <button className="btn btn-link text-secondary p-0 position-relative">
              <Bell size={20} />
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-dark border border-light rounded-circle"></span>
            </button>
            <button className="btn btn-link text-secondary p-0">
              <SlidersHorizontal size={20} />
            </button>
            <button className="btn btn-link text-secondary p-0">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
