import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Music, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import "./Birthday.css";

function Birthday({
  onContinue,
  onMusicToggle,
  isPlaying,
}) {
  useEffect(() => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const colors = [
      "#ff8fbd",
      "#ffd6e7",
      "#ffffff",
      "#d96c9b",
    ];

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors,
      });

      confetti({
        particleCount: 5,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <section className="birthday">
      <div className="birthday-glow birthday-glow-one"></div>
      <div className="birthday-glow birthday-glow-two"></div>

      <motion.div
        className="birthday-heart heart-left"
        animate={{
          y: [0, -25, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        <Heart fill="currentColor" />
      </motion.div>

      <motion.div
        className="birthday-heart heart-right"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      >
        <Heart fill="currentColor" />
      </motion.div>

      <motion.div
        className="birthday-content"
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >
        <motion.div
          className="birthday-sparkle"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Sparkles size={25} />
        </motion.div>

        <p className="birthday-top-text">
          Today is Princess Nidhi's special day
        </p>

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
          }}
        >
          Happy Birthday
          <span>Nidhi ❤️</span>
        </motion.h1>

        <motion.div
          className="birthday-photo-wrapper"
          initial={{
            opacity: 0,
            scale: 0.8,
            rotate: -3,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
        >
          <div className="photo-glow"></div>

          <div className="birthday-photo">
            <img
              src="/images/her-01.jpg"
              alt="My beautiful girl"
            />
          </div>

          <div className="photo-heart">
            <Heart
              size={18}
              fill="currentColor"
            />
          </div>
        </motion.div>

        <motion.p
          className="birthday-message"
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.9,
            duration: 0.8,
          }}
        >
          Today the world celebrates the day
          <br />
          someone incredibly special was born.
        </motion.p>

        <motion.button
          className="music-button"
          onClick={onMusicToggle}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          <Music size={18} />

          {isPlaying
            ? "Pause Birthday Song"
            : "Play Your Birthday Song"}
        </motion.button>

        <motion.button
          className="continue-button"
          onClick={onContinue}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          Continue
          <span>→</span>
        </motion.button>
      </motion.div>
    </section>
  );
}

export default Birthday;