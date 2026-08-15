import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";
import confetti from "canvas-confetti";
import "./FinalSurprise.css";

function FinalSurprise() {
  const [wished, setWished] = useState(false);

  const makeWish = () => {
    setWished(true);

    confetti({
      particleCount: 120,
      spread: 100,
      origin: {
        y: 0.65,
      },
      colors: [
        "#ff8fbd",
        "#ffd6e7",
        "#ffffff",
        "#d96c9b",
      ],
    });
  };

  return (
    <section className="final-surprise">
      <div className="final-glow final-glow-one"></div>
      <div className="final-glow final-glow-two"></div>

      {/* Floating stars */}

      <motion.div
        className="final-star star-one"
        animate={{
          opacity: [0.2, 1, 0.2],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      >
        <Stars size={20} />
      </motion.div>

      <motion.div
        className="final-star star-two"
        animate={{
          opacity: [0.3, 1, 0.3],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      >
        <Sparkles size={18} />
      </motion.div>

      <div className="final-container">

        {/* Heart */}

        <motion.div
          className="final-heart"
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="heart-circle">
            <Heart
              size={65}
              fill="currentColor"
            />
          </div>
        </motion.div>

        <motion.p
          className="final-small"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          And one last thing...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.8,
          }}
        >
          Happy Birthday
          <span>My Princess Nidhi ❤️</span>
        </motion.h1>

        <motion.div
          className="final-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1,
            duration: 1,
          }}
        >
          <p>
            I hope this little surprise made
            you smile.
          </p>

          <p>
            You deserve a birthday as beautiful
            as your heart and a life filled with
            moments that make you genuinely happy.
          </p>

          <p>
            Never forget that somewhere in this
            world, there is someone who is always
            cheering for you, believing in you,
            and wishing the very best for you.
          </p>
        </motion.div>

        {!wished ? (
          <motion.div
            className="wish-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <p>Close your eyes and make a wish ✨</p>

            <motion.button
              className="wish-button"
              onClick={makeWish}
              whileHover={{
                scale: 1.06,
              }}
              whileTap={{
                scale: 0.94,
              }}
            >
              <Sparkles size={18} />
              Make a Wish
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            className="wish-complete"
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
          >
            <Sparkles size={22} />

            <p>
              I hope your wish comes true. ❤️
            </p>

            <span>
              You deserve all the happiness in
              the world.
            </span>
          </motion.div>
        )}

        <motion.div
          className="final-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span>Made especially for you</span>
          <Heart size={13} fill="currentColor" />
        </motion.div>
      </div>
    </section>
  );
}

export default FinalSurprise;