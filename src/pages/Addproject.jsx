import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const AddProject = () => {
const navigate = useNavigate();
const { showToast } = useToast();
  const [form, setForm] = useState({
    project_img: "",
    project_name: "",
    description: "",
    demo_link: "",
    code_link: "",
  });
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    try {
      setLoading(true);

      await addDoc(collection(db, "projects"), {
        project_img: form.project_img,
        project_name: form.project_name,
        description: form.description,
        demo_link: form.demo_link,
        code_link: form.code_link,
        createdAt: serverTimestamp(),
      });
      showToast("Project added successfully!","success")
      navigate("/admin/projects");
    } catch (error) {
      console.error("Error adding project:", error);
      showToast("Failed to add project","error")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" bg-dark vh-100 w-100 p-5 text-white d-flex justify-content-center align-items-center">
      <div className="card w-100 bg-light border-0 shadow-lg p-4">
        <div className="d-flex justify-content-between"> 
           <div className="d-flex gap-2">
             <h2 className="text_overflow"> Add Project</h2>
        <a href="https://cloudinary.com/users/login" className="fs-4" target="blank">imageupload link</a>
           </div>

             <button
              type="button"
              className="btn btn-dark px-4 py-2 fw-semibold"
              disabled={loading}
              onClick={handleAdd}
            >
              {loading ? "Adding..." : "Add Project"}
            </button>
        </div>

        <form>
          <div className="row">
            {/* LEFT SIDE */}
            <div className="col-md-5 border-end border-secondary">
              {/* Image URL */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Project Image URL</label>
                <input
                  type="url"
                  placeholder="Enter image URL"
                  className="form-control bg-dark text-white border-secondary"
                  value={form.project_img}
                  onChange={(e) => setForm({ ...form, project_img: e.target.value })}
                  required
                />
              </div>

              {/* Project Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Project Name</label>
                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="Enter project name"
                  value={form.project_name}
                  onChange={(e) => setForm({ ...form, project_name: e.target.value })}
                  required
                />
              </div>

              {/* Demo Link */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Demo Link</label>
                <input
                  type="url"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="https://demo-link.com"
                  value={form.demo_link}
                  onChange={(e) => setForm({ ...form, demo_link: e.target.value })}
                />
              </div>
                            <div className="mb-3">
                <label className="form-label fw-semibold">Code Link</label>
                <input
                  type="url"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="https://github.com/..."
                  value={form.code_link}
                  onChange={(e) => setForm({ ...form, code_link: e.target.value })}
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-md-7">
              {/* Code Link */}


              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control bg-dark text-white border-secondary"
                  rows="13"
                  placeholder="Write something about your project..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                ></textarea>
              </div>
            </div>
          </div>


        </form>
      </div>
    </div>
  );
};

export default AddProject;
