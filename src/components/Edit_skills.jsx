import React, { useEffect, useState } from "react";
import { collection, addDoc, onSnapshot, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useToast } from "../context/ToastContext";

const Edit_skills = () => {
  const { showToast } = useToast();
  const [skills, setSkills] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSkill, setCurrentSkill] = useState({ icon: "", title: "", description: "", id: null });
  const [loading, setLoading] = useState(false);

  // Fetch skills from Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "skills"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSkills(data);
    });
    return () => unsub();
  }, []);

  // Add new skill
  const handleAdd = () => {
    setCurrentSkill({ icon: "", title: "", description: "", id: null });
    setModalOpen(true);
  };

  // Edit existing skill
  const handleEdit = (skill) => {
    setCurrentSkill(skill);
    setModalOpen(true);
  };

  // Save skill (add or update)
  const handleSave = async (e) => {
    e.preventDefault();   
    if (!currentSkill.title.trim()) return showToast("Skill title is required", "error"); 
    setLoading(true);
    try {
      if (currentSkill.id) {
        const skillRef = doc(db, "skills", currentSkill.id);
        await updateDoc(skillRef, {
          icon: currentSkill.icon,
          title: currentSkill.title,
          description: currentSkill.description
        });
      } else {
        await addDoc(collection(db, "skills"), {
          icon: currentSkill.icon,
          title: currentSkill.title,
          description: currentSkill.description
        });
      }
      setModalOpen(false);
    } catch (error) {
      console.error("Error saving skill:", error);
      showToast("Failed to save skill", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this skill?")) return;
    try {
      await deleteDoc(doc(db, "skills", id));
    } catch (error) {
      console.error(error);
      showToast("Failed to delete skill", "error");

    }
  };

  return (
    <div className="p-5 bg-dark vh-100 projectedit_container text-white">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text_overflow">💡 Skills</h2>
        <button className="btn btn-light text-dark" onClick={handleAdd}> Add Skill</button>
      </div>

      <div className="row g-3">
        {skills.length === 0 ? (
          <div className="text-light">No skills added yet.</div>
        ) : (
          skills.map((skill) => (
            <div className="col-md-4" key={skill.id}>
              <div className="card bg-light text-dark h-100 shadow-sm">
                <div className="card-body d-flex justify-content-between gap-3 flex-column">
<div>
                    <h5 className="card-title text_overflow">
                    <i className={`${skill.icon} me-2`}></i>
                    {skill.title}
                  </h5>
                  <p className="card-text">{skill.description || "No description"}</p>
</div>
                 <div className="d-flex justify-content-start gap-2">
                   <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(skill)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(skill.id)}
                  >
                    Delete
                  </button>
                 </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog">
            <div className="modal-content bg-dark text-white">
              <div className="modal-header">
                <h5 className="modal-title">{currentSkill.id ? "Edit Skill" : "Add Skill"}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setModalOpen(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Icon (FontAwesome class)</label>
                    <input
                      type="text"
                      className="form-control bg-dark text-white border-secondary"
                      placeholder="e.g., fa-brands fa-database"
                      value={currentSkill.icon}
                      onChange={(e) => setCurrentSkill({ ...currentSkill, icon: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control bg-dark text-white border-secondary"
                      value={currentSkill.title}
                      onChange={(e) => setCurrentSkill({ ...currentSkill, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control bg-dark text-white border-secondary"
                      rows="3"
                      value={currentSkill.description}
                      onChange={(e) => setCurrentSkill({ ...currentSkill, description: e.target.value })}
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Saving..." : currentSkill.id ? "Update Skill" : "Add Skill"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {modalOpen && <div className="modal-backdrop show"></div>}
    </div>
  );
};

export default Edit_skills;
