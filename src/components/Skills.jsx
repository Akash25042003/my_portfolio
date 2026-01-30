import { useEffect, useState } from "react";
import Skillcard from "./Skillcard";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "skills"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSkills(data);
    });

    return () => unsub();
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <motion.section
      id="skills"
      className="py-5 section3 bg-dark"
      style={{ borderBottom: "1px solid white" }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* SECTION TITLE */}
      <motion.div
        className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.div>

      <div className="container">
        <motion.div
          className="row p-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {skills.map((skill) => (
            <Skillcard
              key={skill.id}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
