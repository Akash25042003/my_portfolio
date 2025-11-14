import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";

const Project = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })));
    });

    return () => unsub();
  }, []);

  return (
    <section className="section4 bg-dark text-light py-5" id="project">
      <div className='d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold'>
        Projects
      </div>

      <div className="container">
        <div className="row">

          {projects.map((proj) => (
            <div className="col-md-6 col-lg-4 d-flex" key={proj.id}>
              <div className="card mb-4 project-card border-2 mt-5 d-flex flex-column w-100">

                <img
                  src={proj.project_img}
                  alt={proj.project_name}
                  className="card-img p-4 project-image"
                  style={{ objectFit: "contain", maxHeight: "200px" }}
                />

                <div className="card-body">
                  <h4 className="card-title" style={{ overflowY: "hidden" }}>
                    {proj.project_name}
                  </h4>
                  <div className="card-text">{proj.description}</div>
                </div>

                <div className="mt-auto d-flex flex-row justify-content-between p-3">
                  {proj.demo_link && (
                    <a href={proj.demo_link} target="_blank" rel="noreferrer">
                      <button className="btn project-btn">Demo</button>
                    </a>
                  )}

                  {proj.code_link && (
                    <a href={proj.code_link} target="_blank" rel="noreferrer">
                      <button className="btn project-btn">View Code</button>
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Project;
