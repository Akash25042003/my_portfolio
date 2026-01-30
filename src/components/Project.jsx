import React, { useState, useEffect } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";

const Project = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setProjects(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  // Container animation
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Card animation (NEW STYLE)
  const cardVariants = {
    hidden: {
      opacity: 0,
      scale: 0.92,
    },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      className="section4 bg-dark text-light py-5"
      id="project"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* TITLE */}
      <motion.div
        className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.div>

      <div className="container">
        <motion.div
          className="row"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {projects.map((proj) => (
            <motion.div
              className="col-md-6 col-lg-4 d-flex"
              key={proj.id}
              variants={cardVariants}
            >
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Project;
