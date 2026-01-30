import { motion } from "framer-motion";

const Skillcard = ({ icon, title, description }) => {

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="col-lg-4 col-md-6 mb-4 tamil"
      variants={cardVariants}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="card border-2 skill-card">
        <div className="card-body">
          <h5 className="card-title mt-3 d-flex flex-row justify-content-start align-items-lg-center gap-3">
            <i className={`fs-1 sills_logo ${icon}`}></i>
            <span className="fs-3 text-uppercase" style={{ overflowY: "hidden" }}>
              {title}
            </span>
          </h5>
          <p className="card-text skill-heading" style={{ overflowY: "hidden" }}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Skillcard;
