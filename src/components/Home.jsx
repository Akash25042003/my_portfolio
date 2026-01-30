import photo from "../assets/photo.jpg";
import { motion } from "framer-motion";

const Home = () => {

  const name_text = "I am Akash";
  const role_text = "Full stack developer";
  const description_text =
    "Passionate about creating responsive and dynamic websites that deliver a seamless user experience.";

  const role_style = { color: "#ff6f61", fontWeight: 700 };

  return (
    <motion.section
      id="section_one"
      className="container-fluid bg-dark d-flex justify-content-around align-items-center text-light flex-wrap-reverse p-3 row section1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* TEXT SECTION */}
      <motion.div
        className="col-lg-6 col-md-10 col-sm-9 col-12 d-flex flex-column justify-content-center gap-3 p-3 h-50"
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        <motion.div
          className="akash"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {name_text}
        </motion.div>

        <motion.div
          className="web"
          style={role_style}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {role_text}
        </motion.div>

        <motion.div
          className="webdes"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {description_text}
        </motion.div>
      </motion.div>

      {/* IMAGE SECTION */}
      <div className="col-lg-4 col-md-4 col-sm-6 col-10 my-3 d-flex justify-content-center">
        <motion.img
          src={photo}
          alt="myphoto"
          className="img-fluid img-thumbnail mypic uppic"
        />
      </div>
    </motion.section>
  );
};

export default Home;
