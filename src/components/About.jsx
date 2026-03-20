import photo from "../assets/new_photo.jpg";
import { motion } from "framer-motion";

const About = () => {

  const image_src = photo;
  const image_alt = "myphoto";
  const image_classes = "img-fluid img-thumbnail mypic";

  const paragraphStyle = { color: "rgba(255, 255, 255, 0.634)" };
  const highlightStyle = { fontWeight: 700, color: "#ff6f61" };
  const sectionTitleStyle = { color: "white", fontWeight: 700 };
  const journeyTitleStyle = { color: "rgb(248, 247, 247)", fontWeight: 700 };

  const introText = (
    <>
      I'm Akash M, a <span style={highlightStyle}>Full Stack Developer with 1 year of experience</span> currently working as a 
      <span style={highlightStyle}> Software Engineer Trainee at Imai Technologies</span>. I completed my 
      <span style={highlightStyle}> Bachelor of Engineering in Computer Science</span> with a CGPA of 
      <span style={highlightStyle}> 7.89</span>. I specialize in building scalable and user-friendly web applications using modern technologies.
    </>
  );

  const journeyText = (
    <>
      I began my professional journey at 
      <span style={highlightStyle}> BrandCrock Private Limited</span>, where I worked as a Full Stack Developer and contributed to a POS-based product. 
      I built responsive UI, developed REST APIs, and improved application performance.  
      My core skills include 
      <span style={highlightStyle}> HTML, CSS, JavaScript, jQuery, Bootstrap, Tailwind CSS, React.js</span> on the frontend, and 
      <span style={highlightStyle}> Node.js, Express.js, MongoDB, and SQL</span> on the backend.
    </>
  );

  const passionText = (
    <>
      I am passionate about building efficient full-stack applications that deliver seamless user experiences. 
      I focus on writing clean, maintainable code and continuously improving my skills to stay updated with industry trends.
    </>
  );

  return (
    <motion.section
      className="bg-dark d-flex justify-content-around align-items-center text-light flex-wrap p-3 row section2"
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >

      {/* SECTION TITLE */}
      <motion.div
        className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        About
      </motion.div>

      {/* IMAGE */}
      <motion.div
        className="col-lg-4 col-md-4 col-sm-6 my-3 se2-img"
        initial={{ x: -60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <motion.img
          src={image_src}
          className={image_classes}
          alt={image_alt}
        />
      </motion.div>

      {/* TEXT CONTENT */}
      <motion.div
        className="col-lg-7 col-md-8 col-sm-9 d-flex flex-column gap-md-2 gap-1 p-4 h-80"
        initial={{ x: 60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >

        <motion.div
          className="webdes"
          style={paragraphStyle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {introText}
        </motion.div>

        <motion.div
          className="journy mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="web" style={journeyTitleStyle}>
            My Journey:
          </div>
          <div className="webdes" style={paragraphStyle}>
            {journeyText}
          </div>
        </motion.div>

        <motion.div
          className="passion mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="web" style={sectionTitleStyle}>
            Passion for Web Development:
          </div>
          <div className="webdes" style={paragraphStyle}>
            {passionText}
          </div>
        </motion.div>

      </motion.div>
    </motion.section>
  );
};

export default About;