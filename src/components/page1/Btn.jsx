import { useRef, useState } from "react";
import { FiLock } from "react-icons/fi";
import { motion } from "motion/react";

const Btn = () => {
  return (
    <div className="bg-black">
        <EncryptButton />
    </div>
  );
};

const TARGET_TEXT = "Download";
const TARGET_END = "Resume";
const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;

const CHARS = "!@#$%^&*():{};|,.<>/?";

const EncryptButton = () => {
  const intervalRef = useRef(null);

  const [text, setText] = useState(TARGET_TEXT);

  const scramble = (targetText) => {
    clearInterval(intervalRef.current || undefined);
    let pos = 0;

    intervalRef.current = setInterval(() => {
      const scrambled = targetText.split("")
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }

          const randomCharIndex = Math.floor(Math.random() * CHARS.length);
          const randomChar = CHARS[randomCharIndex];

          return randomChar;
        })
        .join("");

      setText(scrambled);
      pos++;

      if (pos >= targetText.length * CYCLES_PER_LETTER) {
        clearInterval(intervalRef.current || undefined);
        setText(targetText);
      }
    }, SHUFFLE_TIME);
  };

  const handleMouseEnter = () => {
    scramble(TARGET_END);
  };

  const handleMouseLeave = () => {
    scramble(TARGET_TEXT);
  };

  return (
    <a href="/Abhishek_Resume.pdf" download="Resume.pdf">
    <motion.button
      whileHover={{
        scale: 1.025,
      }}
      whileTap={{
        scale: 0.975,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group h-15 w-35 relative overflow-hidden rounded-lg border border-white bg-black px-4  py-2 font-mono font-medium uppercase text-neutral-300 transition-colors hover:text-indigo-300"
    >
      <div className="relative z-10 flex items-center gap-2">
        <FiLock />
        <span>{text}</span>
      </div>
      <motion.span
        initial={{
          y: "100%",
        }}
        animate={{
          y: "-100%",
        }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 1,
          ease: "linear",
        }}
        className="duration-300 absolute inset-0 z-0 scale-125 bg-linear-to-t from-indigo-400/0 from-40% via-indigo-400 to-indigo-400/0 to-60% opacity-0 transition-opacity group-hover:opacity-100"
      />
    </motion.button>
    </a>
  );
};

export default Btn;