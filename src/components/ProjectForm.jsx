import React from "react";

const ProjectForm = ({ form, setForm, onSubmit, loading, buttonText }) => {
  return (
    <form onSubmit={onSubmit} className="bg-secondary p-4 rounded d-flex flex-column gap-3">
      <input
        type="text"
        placeholder="Project Image URL"
        className="form-control"
        value={form.project_img}
        onChange={(e) => setForm({ ...form, project_img: e.target.value })}
      />
      <input
        type="text"
        placeholder="Project Name"
        className="form-control"
        value={form.project_name}
        onChange={(e) => setForm({ ...form, project_name: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        className="form-control"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Demo Link"
        className="form-control"
        value={form.demo_link}
        onChange={(e) => setForm({ ...form, demo_link: e.target.value })}
      />
      <input
        type="text"
        placeholder="Code Link"
        className="form-control"
        value={form.code_link}
        onChange={(e) => setForm({ ...form, code_link: e.target.value })}
        required
      />

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Saving..." : buttonText}
      </button>
    </form>
  );
};

export default ProjectForm;
