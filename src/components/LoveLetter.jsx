import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import "./LoveLetter.css";

function LoveLetter({ onContinue }) {
  return (
    <section className="love-letter">
      <div className="letter-glow letter-glow-one"></div>
      <div className="letter-glow letter-glow-two"></div>

      <motion.div
        className="letter-container"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="letter-sparkle"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        >
          <Sparkles size={23} />
        </motion.div>

        <p className="letter-small-title">
          From my heart to yours
        </p>

        <h1>
          A Little
          <span>Letter For You</span>
        </h1>

        <div className="letter-divider">
          <span></span>
          <Heart size={16} fill="currentColor" />
          <span></span>
        </div>

<motion.div
  className="letter-paper"
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 0.5,
    duration: 0.9,
  }}
>
  <p className="letter-greeting">
    My Princess, ❤️
  </p>

  <p>
    Four years ago, I saw you for the first time at a
    marriage. I still remember how adorable and stunning
    you looked that day. I don't think I knew then how
    important that beautiful girl would become in my life.
  </p>

  <p>
    And somehow, four years later, here we are. Two years
    of being together, countless conversations, countless
    little moments, and of course... me calling you
    <strong> euuu</strong> whenever I get the chance. 😭❤️
  </p>

  <p>
    There are so many things I love about you, but your
    sweetness, your smile, and the way you understand me
    have a very special place in my heart. You have this
    beautiful way of making things feel better without
    even trying.
  </p>

  <p>
    One of my favourite memories will always be the simple
    moments we have shared together — even something as
    ordinary as watching a movie together somehow becomes
    special when I'm watching it with you.
  </p>

  <p>
    My momo, I know you're working hard right now and
    preparing for your exam. I know it isn't always easy,
    but I want you to remember something: I believe in you.
    Believe in yourself too. Keep going, keep working hard,
    and don't let temporary difficulties make you doubt
    how capable you are.
  </p>

  <p>
    And on your birthday, I don't just want to wish you
    happiness for today. I want you to always be happy.
    I want you to achieve everything you dream about,
    everything you work for, and everything you truly
    deserve in life.
  </p>

  <p>
    And there is one promise I want to make to you —
    whatever happens, whatever life brings our way,
    I want us to keep choosing each other. I want us to
    keep going together and never leave each other alone
    when things get difficult.
  </p>

  <p>
    We've already come a long way, Princess. And I hope
    there are many, many more memories waiting for us —
    more movies, more laughs, more silly conversations,
    more <strong>euuu</strong>, and a lot more moments that
    we'll look back on someday and smile about.
  </p>

  <p className="letter-ending">
    Happy Birthday, Nidhi. ❤️
    <br />
    Always keep that beautiful smile.
    <br />
    Keep shining, keep growing, and keep being you.
    <br />
    You deserve the very best in life.
  </p>

  <div className="letter-signature">
    <span>Forever cheering for you,</span>
    <strong>Yogi ❤️</strong>
  </div>
</motion.div>

        <motion.button
          className="letter-button"
          onClick={onContinue}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Heart size={17} fill="currentColor" />
          One Last Surprise
        </motion.button>
      </motion.div>
    </section>
  );
}

export default LoveLetter;