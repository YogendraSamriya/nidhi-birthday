import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import "./Memories.css";

const memories = [
  {
    image: "/images/her-07.jpg",
    title: "That beautiful smile ❤️",
    text: "The smile that can make even an ordinary day feel special.",
  },
  {
    image: "/images/her-02.jpg",
    title: "Simply beautiful",
    text: "Some moments don't need words. They just need to be remembered.",
  },
  {
    image: "/images/her-03.jpg",
    title: "My favourite person",
    text: "Out of all the people in this world, I'm grateful that I found you.",
  },
  {
    image: "/images/her-04.jpg",
    title: "A little happiness",
    text: "You have no idea how many of my happiest thoughts have you in them.",
  },
  {
    image: "/images/her-05.jpg",
    title: "One of my favourite memories",
    text: "Some pictures become special simply because you're in them.",
  },
  {
    image: "/images/her-06.jpg",
    title: "And that smile again ❤️",
    text: "A smile I'll never get tired of seeing.",
  },
];

function Memories({ onContinue }) {
  return (
    <section className="memories">
      <div className="memories-container">
        <motion.div
          className="memories-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heart
            className="memories-heart"
            size={24}
            fill="currentColor"
          />

          <p>A few moments worth keeping</p>

          <h1>
            Beautiful
            <span>Memories</span>
          </h1>

          <div className="heading-line"></div>
        </motion.div>

        <div className="memory-list">
          {memories.map((memory, index) => (
            <motion.article
              className="memory-card"
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
            >
              <div className="memory-image-wrapper">
                <img
                  src={memory.image}
                  alt={memory.title}
                  loading="lazy"
                />

                <div className="memory-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="memory-info">
                <h2>{memory.title}</h2>
                <p>{memory.text}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="memories-ending"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Heart size={20} fill="currentColor" />

          <p>
            These are only a few moments...
            <br />
            but every moment with you is special.
          </p>
        </motion.div>

        <motion.button
          className="memories-continue"
          onClick={onContinue}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          There is something I want to tell you
          <span>→</span>
        </motion.button>
      </div>
    </section>
  );
}

export default Memories;