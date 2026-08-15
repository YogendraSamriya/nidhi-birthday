import { useEffect, useRef, useState } from "react";

import Welcome from "./components/Welcome";
import Birthday from "./components/Birthday";
import Memories from "./components/Memories";
import LoveLetter from "./components/LoveLetter";
import FinalSurprise from "./components/FinalSurprise";
import MusicControl from "./components/MusicControl";

import "./App.css";

const screenNames = [
  "welcome",
  "birthday",
  "memories",
  "letter",
  "final",
];

function getScreenFromHash() {
  const hash = window.location.hash.replace("#", "");

  if (screenNames.includes(hash)) {
    return hash;
  }

  return "welcome";
}

function App() {
  const [screen, setScreen] = useState(getScreenFromHash);

  // Global music
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);

  /*
   * ----------------------------------------------------
   * INITIALIZE WEBSITE + MUSIC
   * ----------------------------------------------------
   */

  useEffect(() => {
    // Set initial URL
    if (!window.location.hash) {
      window.history.replaceState(
        { screen: "welcome" },
        "",
        "#welcome"
      );
    }

    // Create ONE audio instance for the entire website
    const audio = new Audio(
      "/music/birthday-song.mp3"
    );

    audio.loop = true;
    audio.volume = 0.6;

    audioRef.current = audio;

    /*
     * Browser back / forward button
     */
    const handleBackForward = () => {
      setScreen(getScreenFromHash());
    };

    window.addEventListener(
      "popstate",
      handleBackForward
    );

    window.addEventListener(
      "hashchange",
      handleBackForward
    );

    /*
     * Cleanup when entire website is closed
     */
    return () => {
      window.removeEventListener(
        "popstate",
        handleBackForward
      );

      window.removeEventListener(
        "hashchange",
        handleBackForward
      );

      audio.pause();
      audio.currentTime = 0;

      audioRef.current = null;
    };
  }, []);

  /*
   * ----------------------------------------------------
   * VOLUME CONTROL
   * ----------------------------------------------------
   */

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  /*
   * ----------------------------------------------------
   * NAVIGATION
   * ----------------------------------------------------
   */

  const goToScreen = (nextScreen) => {
    if (!screenNames.includes(nextScreen)) {
      return;
    }

    window.location.hash = nextScreen;

    setScreen(nextScreen);
  };

  /*
   * ----------------------------------------------------
   * PLAY / PAUSE MUSIC
   * ----------------------------------------------------
   */

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    try {
      if (audio.paused) {
        await audio.play();

        setIsPlaying(true);
      } else {
        audio.pause();

        setIsPlaying(false);
      }
    } catch (error) {
      console.error(
        "Audio playback failed:",
        error
      );
    }
  };

  /*
   * ----------------------------------------------------
   * UI
   * ----------------------------------------------------
   */

  return (
    <>
      {/* GLOBAL MUSIC CONTROL */}

      <MusicControl
        isPlaying={isPlaying}
        onToggle={toggleMusic}
        volume={volume}
        onVolumeChange={setVolume}
      />

      {/* WELCOME */}

      {screen === "welcome" && (
        <Welcome
          onOpen={() =>
            goToScreen("birthday")
          }
        />
      )}

      {/* BIRTHDAY */}

      {screen === "birthday" && (
        <Birthday
          onContinue={() =>
            goToScreen("memories")
          }
          onMusicToggle={toggleMusic}
          isPlaying={isPlaying}
        />
      )}

      {/* MEMORIES */}

      {screen === "memories" && (
        <Memories
          onContinue={() =>
            goToScreen("letter")
          }
        />
      )}

      {/* LOVE LETTER */}

      {screen === "letter" && (
        <LoveLetter
          onContinue={() =>
            goToScreen("final")
          }
        />
      )}

      {/* FINAL SURPRISE */}

      {screen === "final" && (
        <FinalSurprise />
      )}
    </>
  );
}

export default App;