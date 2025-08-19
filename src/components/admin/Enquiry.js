"use client";
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Enquiry = () => {
  
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [enquiriesPerPage] = useState(5);
  const [filterStatus, setFilterStatus] = useState("All"); // New state for filter

  // Fetch enquiries
  const fetchEnquiries = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/enquiry`);
      const data = await res.json();
      setEnquiries(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // Delete enquiry
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?"))
      return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/enquiry/${id}`,
        {
          method: "DELETE",
        }
      );
      if (res.ok) setEnquiries(enquiries.filter((enq) => enq._id !== id));
      else console.error("Failed to delete enquiry");
    } catch (error) {
      console.error("Error deleting enquiry:", error);
    }
  };

  // Update enquiry status
  const handleUpdate = async (id, currentStatus) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/enquiry/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: currentStatus === "Pending" ? "Resolved" : "Pending",
          }),
        }
      );
      if (res.ok) fetchEnquiries();
      else console.error("Failed to update enquiry");
    } catch (error) {
      console.error("Error updating enquiry:", error);
    }
  };

  // Filtered enquiries
  const filteredEnquiries =
    filterStatus === "All"
      ? enquiries
      : enquiries.filter((enq) => enq.status === filterStatus);

  // Pagination
  const indexOfLastEnquiry = currentPage * enquiriesPerPage;
  const indexOfFirstEnquiry = indexOfLastEnquiry - enquiriesPerPage;
  const currentEnquiries = filteredEnquiries.slice(
    indexOfFirstEnquiry,
    indexOfLastEnquiry
  );
  const totalPages = Math.ceil(filteredEnquiries.length / enquiriesPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <p className="text-center mt-5">Loading enquiries...</p>;

  return (
    <div className="container mt-2 bg-white rounded-2xl">
      {/* Header & Stats */}
      <div className="row py-4 ">
        <div className="col-md-6">
          <h2>Enquiry List</h2>
        </div>
        <div className="col-md-6 text-end">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="card-subtitle mb-2 text-muted">Total Enquiries</h6>
              <h3 className="card-title">{enquiries.length}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="row mb-3">
        <div className="col-md-3 ms-auto text-end">
          <select
            className="form-select"
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1); // reset page to 1 when filter changes
            }}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Enquiry Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Message</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentEnquiries.map((enquiry, index) => (
              <tr key={enquiry._id}>
                <td>{indexOfFirstEnquiry + index + 1}</td>
                <td>{enquiry.name}</td>
                <td>{enquiry.email}</td>
                <td>{enquiry.phone}</td>
                <td>{enquiry.message}</td>
                <td>
                  <span
                    className={`badge ${
                      enquiry.status === "Pending" ? "bg-warning" : "bg-success"
                    }`}
                  >
                    {enquiry.status}
                  </span>
                </td>
                <td>{new Date(enquiry.createdAt).toLocaleDateString()}</td>
                <td>{new Date(enquiry.updatedAt).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-success me-2"
                    onClick={() => handleUpdate(enquiry._id, enquiry.status)}
                  >
                    {enquiry.status === "Pending" ? "Resolve" : "Pending"}
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(enquiry._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center mt-3">
          {[...Array(totalPages)].map((_, idx) => (
            <li
              key={idx}
              className={`page-item ${currentPage === idx + 1 ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => paginate(idx + 1)}>
                {idx + 1}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Enquiry;
