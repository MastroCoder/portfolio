"use client"
import { Link } from "@heroui/react"
import { Typewriter } from "nextjs-simple-typewriter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="z-0 min-h-screen flex flex-col justify-center items-center p-4">
      <h1 className="text-5xl md:text-6xl lg:text-7xl text-center text-[#ecf0f1] py-4">
        <Typewriter
          words={["Felipe Mastromauro"]}
          typeSpeed={70}
        />
      </h1>
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-center text-[#ecf0f1] py-4">
        <Typewriter
          words={["", "Fullstack Dev"]}
          typeSpeed={70}
          delaySpeed={2000}
        />
      </h2>
      <div className="my-4 z-0 flex flex-row justify-center items-center space-x-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, ease: "easeIn" }}
          viewport={{ once: true }}
        >
          <Link
            isExternal
            href="https://www.linkedin.com/in/felipemastromauro/"
            className="bg-transparent"
          >
            <FontAwesomeIcon
              icon={faLinkedinIn}
              size="3x"
              className="text-[#ecf0f1]"
            />
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, ease: "easeIn" }}
          viewport={{ once: true }}
        >
          <Link
            isExternal
            className="bg-transparent"
            href="https://github.com/MastroCoder"
          >
            <FontAwesomeIcon
              icon={faGithub}
              size="3x"
              className="text-[#ecf0f1]"
            />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}