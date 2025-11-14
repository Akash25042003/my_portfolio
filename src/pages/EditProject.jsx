import React, { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    project_img: "",
    project_name: "",
    description: "",
    demo_link: "",
    code_link: "",
  });
const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const docRef = doc(db, "projects", id);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          setForm(snapshot.data());
        } else {
          showToast("Project not found!", "error");
          navigate("/admin/projects");
        }
      } catch (error) {
        console.error("Error fetching project:", error);
          showToast("Failed to fetch project", "error");
        navigate("/admin/projects");
      } finally {
        setFetching(false);
      }
    };
    fetchProject();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    try {
      setLoading(true);
      const docRef = doc(db, "projects", id);
      await updateDoc(docRef, form);
      showToast("Project updated successfully!", "success");
      navigate("/admin/projects");
    } catch (error) {
      console.error("Error updating project:", error);
      showToast("Failed to update project", "error");

    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="text-center mt-5 text-white">Loading...</div>;

  return (
    <div className="bg-dark vh-100 w-100 p-5 text-white d-flex justify-content-center align-items-center">
      <div className="card w-100 bg-light border-0 shadow-lg p-4">
        <div className="d-flex justify-content-between">
        <h2 className="text_overflow">Edit Project</h2>
        <button
              type="submit"
              className="btn btn-dark px-4 py-2 fw-semibold"
              disabled={loading}
              onClick={handleUpdate}
            >
              {loading ? "Updating..." : "Update Project"}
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
                  type="text"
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
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="Enter demo link"
                  value={form.demo_link}
                  onChange={(e) => setForm({ ...form, demo_link: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Code Link</label>
                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="Enter code link"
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
                  rows="8"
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

export default EditProject;
