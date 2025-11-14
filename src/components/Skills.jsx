import { useEffect, useState } from "react";
import Skillcard from "./Skillcard";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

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

  return (
    <section
      id="skills"
      className="py-5 section3 bg-dark"
      style={{ borderBottom: "1px solid white" }}
    >
      <div className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold">
        Skills
      </div>

      <div className="container">
        <div className="row p-5">
          {skills.map((skill) => (
            <Skillcard
              key={skill.id}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
