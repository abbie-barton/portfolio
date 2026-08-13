import type { FC } from "react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const blob = (delay: number, x: number, y: number) => ({
  initial: { opacity: 0, x, y },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 1.6, delay, ease: EASE },
});

const BirdIcon: FC = () => (
  <svg
    width="32"
    height="24"
    viewBox="0 0 36 28"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M2 16C5 9 14 6 20 10C24 6 29 3 36 1C31 9 22 11 19 10C23 15 24 22 21 26C17 22 12 23 10 27C8 22 5 18 2 16Z" />
  </svg>
);

const Header: FC = () => {
  return (
    <header
      className="relative w-full"
      style={{
        height: "clamp(300px, 39.375vw, 756px)",
        clipPath: "inset(-300px 0 -300px 0)",
      }}
    >
      {/* Nav */}
      <nav className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-10 pt-6 pb-12">
        <BirdIcon />
        <ul
          className="flex list-none gap-10 p-0 text-black"
          style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "clamp(11px, 0.73vw, 14px)",
            fontWeight: 500,
            letterSpacing: "0.15em",
          }}
        >
          <li>
            <a href="#about" className="text-black no-underline">
              ABOUT ME
            </a>
          </li>
          <li>
            <a href="#skills" className="text-black no-underline">
              SKILLS
            </a>
          </li>
          <li>
            <a href="#projects" className="text-black no-underline">
              PROJECTS
            </a>
          </li>
        </ul>
      </nav>

      {/* Top-right green/yellow blob — slides in from top-right */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "73.6%",
          top: "10.6%",
          width: "22.8%",
          height: "23.5%",
          backgroundImage:
            "linear-gradient(175.89deg, rgb(255,255,235) 0%, rgb(153,241,158) 100%)",
        }}
        {...blob(0.0, 60, -40)}
      />

      {/* Top-left tall blue blob — slides in from top-left */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "3.1%",
          top: "9.7%",
          width: "9.3%",
          height: "39.7%",
          backgroundImage:
            "linear-gradient(163.44deg, rgb(201,248,248) 0%, rgb(116,199,255) 100%)",
        }}
        {...blob(0.2, -40, -30)}
      />

      {/* Bottom-right green blob — slides in from bottom-right */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "75.5%",
          top: "61.6%",
          width: "9.5%",
          height: "38.1%",
          backgroundImage:
            "linear-gradient(164.48deg, rgb(255,255,235) 0%, rgb(153,241,158) 100%)",
        }}
        {...blob(0.5, 40, 40)}
      />

      {/* Green border frame — fades up */}
      <motion.div
        aria-hidden="true"
        className="absolute shadow-[0px_10px_50px_0px_rgba(0,0,0,0.25)]"
        style={{
          left: "2%",
          top: "16.1%",
          width: "96%",
          height: "70.6%",
          padding: "clamp(6px, 0.73vw, 14px)",
          borderRadius: "6px",
          background:
            "linear-gradient(90deg, #59E04A 0%, rgba(92, 178, 243, 0.8) 100%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        {...blob(0.1, 0, 20)}
      />

      {/* Right-middle green blob — slides in from right */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "85.7%",
          top: "39.7%",
          width: "22.8%",
          height: "14.8%",
          backgroundImage:
            "linear-gradient(177.41deg, rgb(255,255,235) 0%, rgb(153,241,158) 100%)",
        }}
        {...blob(0.7, 60, 0)}
      />

      {/* Left-middle blue blob — slides in from left */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "-1.6%",
          top: "54%",
          width: "16.3%",
          height: "15.3%",
          backgroundImage:
            "linear-gradient(176.25deg, rgb(201,248,248) 0%, rgb(116,199,255) 100%)",
        }}
        {...blob(0.4, -50, 0)}
      />

      {/* Small blue blob — slides in from top */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-[40px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.1)]"
        style={{
          left: "14.7%",
          top: "32.9%",
          width: "5.8%",
          height: "20.6%",
          backgroundImage:
            "linear-gradient(166.07deg, rgb(201,248,248) 0%, rgb(116,199,255) 100%)",
        }}
        {...blob(0.6, -20, -30)}
      />

      {/* Name */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: "45%", overflow: "hidden" }}
        initial={{ opacity: 1, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.h1
          className="text-center"
          style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "clamp(28px, 3.33vw, 64px)",
            fontWeight: 500,
            lineHeight: 1,
            margin: 0,
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            position: "relative",
          }}
          initial={{ color: "#fff" }}
          animate={{ color: "#000" }}
          transition={{ duration: 2.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          ABIGAIL BARTON
          <motion.span
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.75) 50%, transparent 70%)",
              pointerEvents: "none",
            }}
            initial={{ x: "-100%" }}
            animate={{ x: "250%" }}
            transition={{ duration: 3.5, delay: 1.2, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        className="absolute left-1/2 -translate-x-1/2 text-center"
        style={{
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "clamp(14px, 1.67vw, 32px)",
          fontWeight: 400,
          lineHeight: 1,
          top: "57%",
          whiteSpace: "nowrap",
        }}
        initial={{ color: "#fff", y: 10 }}
        animate={{ color: "#000", y: 0 }}
        transition={{ duration: 2.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        FULL-STACK WEB DEVELOPER
      </motion.p>
    </header>
  );
};

export default Header;
