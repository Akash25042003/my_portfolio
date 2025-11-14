import React, { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const ProjectsList = () => {
  const { showToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    const q= query(collection(db,"projects"),orderBy("createdAt","desc"));
    const unsub=onSnapshot(q,(snapsort)=>{
      setProjects(snapsort.docs.map((a)=>({id:a.id,...a.data()})))
    })
    return()=> unsub();
  },[])

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      setDeletingId(id);
      await deleteDoc(doc(db, "projects", id));
    } catch (error) {
      console.error(error);
      showToast("Failed to delete project", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-4 bg-dark projectedit_container message_container text-white">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-2xl font-bold text_overflow">🚀 Projects</h2>
        <button className="btn btn-light text-dark" onClick={() => navigate("/admin/projects/add")}>
           Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center text-light">No projects added yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-dark table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Project Name</th>
                <th>Description</th>
                <th>Demo</th>
                <th>Code</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((proj, i) => (
                <tr key={proj.id}>
                  <td>{i + 1}</td>
                  <td>{proj.project_name}</td>
                  <td>{proj.description}</td>
                  <td>
                    {proj.demo_link ? (
                      <a href={proj.demo_link} target="_blank" rel="noreferrer">
                        Demo
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    <a href={proj.code_link} target="_blank" rel="noreferrer">
                      Code
                    </a>
                  </td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2 my-2 action_btn"
                      onClick={() => navigate(`/admin/projects/edit/${proj.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm action_btn"
                      onClick={() => handleDelete(proj.id)}
                      disabled={deletingId === proj.id}
                    >
                      {deletingId === proj.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProjectsList;
