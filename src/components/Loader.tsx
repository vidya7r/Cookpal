import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      className="flex justify-center items-center h-screen bg-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold text-green-600"
      >
        Cookpal
      </motion.h1>
    </motion.div>
  );
}

export default Loader;
