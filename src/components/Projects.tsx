import type { FC } from "react";

type Project = {
  title: string;
  dates: string;
  description: string;
  url: string;
  buttonText: string;
};

const PROJECTS: Project[] = [
  {
    title: "BYU Studies Publishing Platform",
    dates: "July 2023 - Present",
    description:
      "Migrated a 65-year academic archive — 13,000+ articles and 700 titles — from legacy WordPress and Drupal into a serverless Next.js platform, cutting initial page load time 10×.",
    url: "https://byustudies.byu.edu",
    buttonText: "View Live Site",
  },
  {
    title: "Coquito",
    dates: "Jan 2026 - April 2026",
    description:
      "A cross-platform fitness app that generates personalized workouts from onboarding data using the Gemini API. Team of 3 — I built the Gemini integration and the workout logging frontend and backend integration.",
    url: "",
    buttonText: "Private Repo",
  },
  {
    title: "Animal Shelter Admin Portal",
    dates: "Sept 2025 - December 2025",
    description:
      "An example admin portal that lets shelter staff manage animal records, built for a local shelter running on an outdated site. Rearchitected the AWS infrastructure after the first CDK design projected ~$60/month.",
    url: "https://github.com/abbie-barton/animal-shelter-admin",
    buttonText: "View on GitHub",
  },
  {
    title: "Tweeter Web Project",
    dates: "Sept 2025 - Dec 2025",
    description:
      "A web application similar to Twitter that allows users to post and interact with short messages.",
    url: "https://github.com/abbie-barton/cs-340-tweeter",
    buttonText: "View on GitHub",
  },
];

const ProjectCard: FC<{ project: Project }> = ({ project }) => (
  <div
    className="flex flex-col items-center text-center"
    style={{ maxWidth: "340px" }}
  >
    <h3
      className="relative"
      style={{
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "clamp(20px, 2vw, 28px)",
        fontWeight: 500,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        color: "#08060d",
        margin: 0,
        paddingBottom: "clamp(10px, 1.2vw, 16px)",
      }}
    >
      {project.title}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 0%, #b3b3b3 50%, transparent 100%)",
        }}
      />
    </h3>

    <p
      style={{
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "clamp(14px, 1.1vw, 16px)",
        color: "#6b6375",
        margin: "clamp(14px, 1.6vw, 20px) 0 0",
      }}
    >
      {project.dates}
    </p>

    <p
      style={{
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "clamp(14px, 1.1vw, 16px)",
        lineHeight: 1.5,
        color: "#6b6375",
        margin: "clamp(14px, 1.6vw, 20px) 0 0",
      }}
    >
      {project.description}
    </p>

    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center no-underline"
      style={{
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "clamp(13px, 1vw, 15px)",
        fontWeight: 600,
        letterSpacing: "0.08em",
        color: "#000",
        border: "1.5px solid #b3b3b3",
        borderRadius: "8px",
        padding: "clamp(12px, 1.6vw, 16px) clamp(24px, 3vw, 32px)",
        marginTop: "clamp(28px, 3vw, 40px)",
        whiteSpace: "nowrap",
      }}
    >
      {project.buttonText}
    </a>
  </div>
);

const Projects: FC = () => {
  return (
    <section
      id="projects"
      className="mx-auto w-full"
      style={{
        maxWidth: "1100px",
        padding: "clamp(32px, 6vw, 80px) clamp(24px, 4vw, 48px)",
      }}
    >
      <div
        className="relative mx-auto text-center"
        style={{
          width: "fit-content",
          paddingBottom: "clamp(12px, 1.4vw, 18px)",
          marginBottom: "clamp(48px, 6vw, 80px)",
        }}
      >
        <h2
          style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "clamp(24px, 2.5vw, 36px)",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#08060d",
            margin: 0,
          }}
        >
          Projects
        </h2>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, #b3b3b3 50%, transparent 100%)",
          }}
        />
      </div>

      <div
        className="flex flex-wrap justify-center"
        style={{ gap: "clamp(32px, 5vw, 64px)" }}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
