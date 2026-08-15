import { useState } from "react";
import {
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./MusicControl.css";

function MusicControl({
  isPlaying,
  onToggle,
  volume,
  onVolumeChange,
}) {
  const [showVolume, setShowVolume] = useState(false);

  return (
    <motion.div
      className="music-control"
      initial={{
        opacity: 0,
        y: -15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.5,
      }}
    >
      <motion.button
        className="music-control-button"
        onClick={onToggle}
        whileTap={{ scale: 0.9 }}
        aria-label={
          isPlaying
            ? "Pause birthday song"
            : "Play birthday song"
        }
      >
        {isPlaying ? (
          <Pause size={16} />
        ) : (
          <Play size={16} />
        )}
      </motion.button>

      <Music
        className={
          isPlaying
            ? "music-icon playing"
            : "music-icon"
        }
        size={17}
      />

      <AnimatePresence>
        {showVolume && (
          <motion.div
            className="volume-container"
            initial={{
              opacity: 0,
              width: 0,
            }}
            animate={{
              opacity: 1,
              width: 105,
            }}
            exit={{
              opacity: 0,
              width: 0,
            }}
          >
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) =>
                onVolumeChange(
                  Number(e.target.value)
                )
              }
              className="volume-slider"
              aria-label="Music volume"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="volume-button"
        onClick={() =>
          setShowVolume((previous) => !previous)
        }
        aria-label="Music volume"
      >
        {volume === 0 ? (
          <VolumeX size={17} />
        ) : (
          <Volume2 size={17} />
        )}
      </button>
    </motion.div>
  );
}

export default MusicControl;