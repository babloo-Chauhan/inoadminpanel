import React, { useEffect, useState, useRef } from "react";

const Page = () => {
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [contentMode, setContentMode] = useState("html"); // 'html' or 'preview'
  const textareaRef = useRef(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    status: "draft",
  });

  // Fetch pages
  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/pages`);
        const data = await res.json();
        setPages(data);
      } catch (error) {
        console.error("Error fetching pages:", error);
      }
    };
    fetchPages();
  }, []);

  // Auto-grow textarea
  useEffect(() => {
    if (textareaRef.current && showForm) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [formData.content, showForm]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "title") {
      const slug = value
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
      setFormData({ ...formData, title: value, slug });
    } else if (name === "status") {
      setFormData({
        ...formData,
        status: checked ? "published" : "draft",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Toggle content mode
  const toggleContentMode = () => {
    setContentMode(contentMode === "html" ? "preview" : "html");
  };

  // Open form for adding new page
  const handleAddNew = () => {
    setEditingPage(null);
    setContentMode("html");
    setFormData({
      title: "",
      slug: "",
      content: "",
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      status: "draft",
    });
    setShowForm(true);
  };

  // Open form for editing existing page
  const handleEdit = (page) => {
    setEditingPage(page._id);
    setContentMode("html");
    setFormData({
      title: page.title,
      slug: page.slug,
      content: page.content,
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
      metaKeywords: page.metaKeywords,
      status: page.status || "draft",
    });
    setShowForm(true);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editingPage ? "PUT" : "POST";
      const url = editingPage
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/pages/${editingPage}`
        : `${process.env.NEXT_PUBLIC_BASE_URL}/pages`;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (editingPage) {
        setPages(pages.map((p) => (p._id === editingPage ? data : p)));
      } else {
        setPages([...pages, data]);
      }
      setShowForm(false);
    } catch (error) {
      console.error("Error saving page:", error);
    }
  };

  // Filtered pages
  const filteredPages = pages.filter((page) => {
    const title = page.title || "";
    const slug = page.slug || "";
    return (
      title.toLowerCase().includes(search.toLowerCase()) ||
      slug.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h2 mb-0">Pages Management</h2>
        <button onClick={handleAddNew} className="btn btn-primary">
          Add New Page
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search pages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control"
        />
      </div>

      {/* Form (inline instead of popup) */}
      {showForm && (
        <div className="card mb-4 border-primary">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">
              {editingPage ? "Edit Page" : "Add New Page"}
            </h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Page Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Slug</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <label className="form-label">Content</label>
                  <button
                    type="button"
                    onClick={toggleContentMode}
                    className="btn btn-sm btn-outline-secondary"
                  >
                    {contentMode === "html" ? "Preview" : "Edit HTML"}
                  </button>
                </div>

                {contentMode === "html" ? (
                  <textarea
                    ref={textareaRef}
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    className="form-control font-monospace"
                    placeholder="Enter HTML content here..."
                    style={{
                      minHeight: "200px",
                      resize: "vertical",
                      overflow: "auto",
                    }}
                  />
                ) : (
                  <div
                    className="border p-3 bg-light rounded"
                    style={{ minHeight: "200px" }}
                  >
                    <div
                      dangerouslySetInnerHTML={{ __html: formData.content }}
                    />
                  </div>
                )}
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Meta Title</label>
                  <input
                    type="text"
                    name="metaTitle"
                    value={formData.metaTitle}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Meta Keywords</label>
                  <input
                    type="text"
                    name="metaKeywords"
                    value={formData.metaKeywords}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Meta Description</label>
                <textarea
                  name="metaDescription"
                  value={formData.metaDescription}
                  onChange={handleChange}
                  className="form-control"
                  rows={2}
                />
              </div>

              <div className="form-check form-switch mb-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="status"
                  checked={formData.status === "published"}
                  onChange={handleChange}
                  id="statusSwitch"
                />
                <label className="form-check-label" htmlFor="statusSwitch">
                  Published
                </label>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPage ? "Update Page" : "Add Page"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pages Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Page Name</th>
              <th>Slug Name</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPages.map((page) => (
              <tr key={page._id}>
                <td>{page.title}</td>
                <td>{page.slug}</td>
                <td>
                  <span
                    className={`badge ${
                      page.status === "published"
                        ? "bg-success"
                        : "bg-secondary"
                    }`}
                  >
                    {page.status}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(page)}
                    className="btn btn-sm btn-outline-primary"
                  >
                    ✏️ Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page;
