import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import "./Welcome.css";

function Welcome({ onOpen }) {
  return (
    <section className="welcome">
      {/* Background glow */}
      <div className="welcome-glow glow-one"></div>
      <div className="welcome-glow glow-two"></div>

      {/* Floating hearts */}
      <motion.div
        className="floating-heart heart-one"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Heart fill="currentColor" size={22} />
      </motion.div>

      <motion.div
        className="floating-heart heart-two"
        animate={{
          y: [0, -35, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Heart fill="currentColor" size={16} />
      </motion.div>

      <motion.div
        className="floating-heart heart-three"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Heart fill="currentColor" size={18} />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="sparkle-icon"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <Sparkles size={28} />
        </motion.div>

        <p className="small-text">A little surprise for my Princess...</p>

        <h1>
          Happy Birthday,
          <span>Beautiful Nidhi ❤️</span>
        </h1>

        <p className="welcome-message">
          I made something special for you.
          <br />
          Take a little moment and open it...
        </p>

        <motion.button
          className="open-button"
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Heart size={20} fill="currentColor" />
          Open Your Surprise
        </motion.button>

        <p className="bottom-text">
          Made with love, just for you ❤️
        </p>
      </motion.div>
    </section>
  );
}

export default Welcome;