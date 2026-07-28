export type AcademyLevel = "Beginner" | "Intermediate" | "Professional";

export type AcademyCourse = {
  title: string;
  slug: string;
  weeks: string;
  summary: string;
  outcomes: string[];
  levels: {
    level: AcademyLevel;
    description: string;
  }[];
};

export const academyCourses: AcademyCourse[] = [
  {
    title: "Programming Foundations",
    slug: "programming-foundations",
    weeks: "8 weeks",
    summary:
      "A practical introduction to software development, coding fundamentals, and modern best practices for aspiring engineers.",
    outcomes: [
      "Fundamental programming skills",
      "Version control and collaboration",
      "Clean, maintainable code habits",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Start with the basics of JavaScript, HTML, CSS, and essential development workflows.",
      },
      {
        level: "Intermediate",
        description:
          "Build full stack prototypes, learn component-based UI design, and connect APIs.",
      },
      {
        level: "Professional",
        description:
          "Prepare for real-world engineering work with architecture patterns, deployment, and team collaboration.",
      },
    ],
  },
  {
    title: "Full Stack Engineering",
    slug: "full-stack-engineering",
    weeks: "24 weeks",
    summary:
      "An immersive program on product-grade web applications, scalable architectures, and end-to-end feature delivery.",
    outcomes: [
      "Client-facing web products",
      "Backend services and APIs",
      "Production deployment readiness",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Learn modern frontend frameworks, state management, and responsive interfaces.",
      },
      {
        level: "Intermediate",
        description:
          "Build server-side APIs, databases, and advanced client-server integration.",
      },
      {
        level: "Professional",
        description:
          "Ship product-quality applications with monitoring, testing, and performance tuning.",
      },
    ],
  },
  {
    title: "AI & Machine Learning",
    slug: "ai-machine-learning",
    weeks: "20 weeks",
    summary:
      "A practical track for building intelligent products with machine learning, computer vision, and NLP.",
    outcomes: [
      "AI model prototyping",
      "ML product integration",
      "Responsible deployment practices",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Understand core ML concepts, data pipelines, and simple predictive models.",
      },
      {
        level: "Intermediate",
        description:
          "Train and evaluate models, connect them to applications, and optimize performance.",
      },
      {
        level: "Professional",
        description:
          "Design AI systems for real-world products with robustness and user trust.",
      },
    ],
  },
  {
    title: "Data Analytics",
    slug: "data-analytics",
    weeks: "16 weeks",
    summary:
      "A focused program on data-driven decision-making, dashboards, and analytical product design.",
    outcomes: [
      "Analytical reporting skills",
      "Data visualization and storytelling",
      "Operational insights for teams",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Collect, clean, and visualize data using modern tools and techniques.",
      },
      {
        level: "Intermediate",
        description:
          "Build analytical workflows, dashboards, and performance metrics for teams.",
      },
      {
        level: "Professional",
        description:
          "Create actionable data products and reporting systems for business impact.",
      },
    ],
  },
];
