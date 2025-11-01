import { motion } from "framer-motion";

const Bannerani = ({ title, img, style }) => {
  return (
    <div className="bannerani-container" style={{ display: "flex", alignItems: "center", ...style }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>{title}</h1>
      </motion.div>
      <motion.img
        src={img}
        alt="Bannerani Image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ maxWidth: "100%", marginLeft: "20px" }}
      />
    </div>
  );
};

export default Bannerani;
