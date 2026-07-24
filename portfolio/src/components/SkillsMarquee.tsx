import { useEffect, useRef, useState, type FC } from "react";

const SPEED_PX_PER_SEC = 55;

const TECHNICAL_SKILLS = [
  "CSS",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "AWS",
  "Python",
  "HTML",
  "Debugging",
  "TypeScript",
  "React",
  "Node.js",
  "Git",
  "NextJS"
];

const SOFT_SKILLS = [
  "Technical Documentation",
  "Problem-Solving",
  "Communication",
  "Design",
  "Collaboration",
  "Full-Stack Development",
  "Teamwork",
  "Adaptability",
];

const DOT_COLORS = {
  technical: "#bcdcfa",
  soft: "#c9ecc0",
} as const;

const Pill: FC<{ label: string; dotColor: string }> = ({ label, dotColor }) => (
  <span
    className="mx-2 flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-[#F1F1F1] px-6 py-3.5 shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
    style={{
      fontFamily: "'Josefin Sans', sans-serif",
      fontSize: "clamp(12px, 1vw, 15px)",
      fontWeight: 500,
      letterSpacing: "0.08em",
      color: "#08060d",
    }}
  >
    <span
      className="rounded-full"
      style={{
        width: "14px",
        height: "14px",
        backgroundColor: dotColor,
        flexShrink: 0,
      }}
    />
    {label.toUpperCase()}
  </span>
);

const Row: FC<{ items: string[]; dotColor: string }> = ({ items, dotColor }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const singleCopyWidth = track.scrollWidth / 2;
      setDuration(singleCopyWidth / SPEED_PX_PER_SEC);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={trackRef}
        className="animate-marquee flex w-max"
        style={{ animationDuration: duration ? `${duration}s` : undefined, animationPlayState: duration ? "running" : "paused" }}
      >
        {doubled.map((label, i) => (
          <Pill key={`${label}-${i}`} label={label} dotColor={dotColor} />
        ))}
      </div>
    </div>
  );
};

const SkillsMarquee: FC = () => {
  return (
    <section
      className="w-full"
      style={{ padding: "clamp(40px, 7vw, 80px) 0" }}
    >
      <div className="flex flex-col" style={{ gap: "clamp(16px, 2vw, 28px)" }}>
        <Row items={TECHNICAL_SKILLS} dotColor={DOT_COLORS.technical} />
        <Row items={SOFT_SKILLS} dotColor={DOT_COLORS.soft} />
      </div>
    </section>
  );
};

export default SkillsMarquee;
