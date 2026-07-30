export type AcademyLevel = "Beginner" | "Intermediate" | "Professional";

export type AcademyCourse = {
  title: string;
  slug: string;
  department?: "ECE" | "AGRI";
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
    title: "Embedded Systems Development",
    slug: "embedded-systems-development",
    department: "ECE",
    weeks: "8 weeks",
    summary:
      "For ECE students who want to design, program, test, and deploy microcontroller-based embedded products.",
    outcomes: [
      "Microcontroller programming with sensors and actuators",
      "Embedded C/C++ fundamentals and debugging workflows",
      "Peripheral interfaces including UART, SPI, I2C, ADC, and PWM",
      "Mini project development with documentation and testing",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Start with electronics basics, microcontroller setup, GPIO, sensors, and simple control programs.",
      },
      {
        level: "Intermediate",
        description:
          "Build interrupt-driven firmware, work with communication protocols, and integrate multiple hardware modules.",
      },
      {
        level: "Professional",
        description:
          "Create a product-style embedded prototype with testing, hardware documentation, and deployment-ready code.",
      },
    ],
  },
  {
    title: "Internet of Things (IoT)",
    slug: "internet-of-things-iot",
    department: "ECE",
    weeks: "8 weeks",
    summary:
      "For ECE students building connected devices, sensor networks, dashboards, and real-time monitoring systems.",
    outcomes: [
      "IoT architecture from device to cloud",
      "Sensor data acquisition and wireless communication",
      "Cloud dashboards and alerts",
      "Secure device connectivity and practical deployment",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Learn IoT fundamentals with sensors, boards, connectivity, and basic data visualization.",
      },
      {
        level: "Intermediate",
        description:
          "Build connected prototypes using MQTT/HTTP, cloud storage, dashboards, and automation triggers.",
      },
      {
        level: "Professional",
        description:
          "Design a complete IoT solution with reliability, security basics, analytics, and deployment planning.",
      },
    ],
  },
  {
    title: "PCB Design & Embedded Hardware",
    slug: "pcb-design-embedded-hardware",
    department: "ECE",
    weeks: "8 weeks",
    summary:
      "For ECE students who want practical PCB layout, schematic design, component selection, and hardware prototyping skills.",
    outcomes: [
      "Schematic capture and PCB layout workflow",
      "Component selection and datasheet reading",
      "Power, signal, and grounding design basics",
      "Prototype review, fabrication readiness, and testing",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Understand electronic components, circuit blocks, schematic design, and basic board layout practices.",
      },
      {
        level: "Intermediate",
        description:
          "Create multi-module PCB designs with power planning, connectors, routing rules, and manufacturable layouts.",
      },
      {
        level: "Professional",
        description:
          "Prepare a fabrication-ready embedded hardware board with design checks, BOM, and validation workflow.",
      },
    ],
  },
  {
    title: "Robotics & Industrial Automation",
    slug: "robotics-industrial-automation",
    department: "ECE",
    weeks: "10 weeks",
    summary:
      "For ECE students learning robotics control, automation logic, motors, sensors, and industrial system thinking.",
    outcomes: [
      "Robotics fundamentals with motors, drivers, and sensors",
      "Automation logic and control-system basics",
      "PLC/relay concepts and embedded control workflows",
      "Industrial prototype building and troubleshooting",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Start with robot motion, sensors, motor control, and simple automation sequences.",
      },
      {
        level: "Intermediate",
        description:
          "Build robotic and automation prototypes using control logic, feedback, and safety-aware wiring practices.",
      },
      {
        level: "Professional",
        description:
          "Develop an industrial-style automation project with structured logic, testing, and operational documentation.",
      },
    ],
  },
  {
    title: "Smart Agriculture & Precision Farming",
    slug: "smart-agriculture-precision-farming",
    department: "AGRI",
    weeks: "8 weeks",
    summary:
      "For Agricultural Engineering students applying sensors, data, and automation to modern farm decision-making.",
    outcomes: [
      "Precision farming concepts and field data strategy",
      "Soil, weather, water, and crop monitoring workflows",
      "Decision dashboards for farm operations",
      "Smart irrigation and resource optimization concepts",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Learn the foundations of precision farming, field variables, and smart agriculture use cases.",
      },
      {
        level: "Intermediate",
        description:
          "Design monitoring workflows for soil, water, crop health, and farm productivity insights.",
      },
      {
        level: "Professional",
        description:
          "Create a complete smart-farm proposal with data flow, implementation planning, and measurable outcomes.",
      },
    ],
  },
  {
    title: "IoT for Agriculture",
    slug: "iot-for-agriculture",
    department: "AGRI",
    weeks: "8 weeks",
    summary:
      "For Agricultural Engineering students building farm monitoring systems with sensors, wireless networks, and dashboards.",
    outcomes: [
      "Agriculture sensor selection and calibration basics",
      "Farm IoT network architecture",
      "Irrigation, weather, and soil monitoring prototypes",
      "Data visualization and alert workflows",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Understand agriculture IoT basics with soil moisture, temperature, humidity, and water-level sensors.",
      },
      {
        level: "Intermediate",
        description:
          "Build connected farm monitoring prototypes with wireless communication and dashboard reporting.",
      },
      {
        level: "Professional",
        description:
          "Plan a deployable agriculture IoT system with power, enclosure, data reliability, and maintenance strategy.",
      },
    ],
  },
  {
    title: "Drone Technology for Agriculture",
    slug: "drone-technology-for-agriculture",
    department: "AGRI",
    weeks: "8 weeks",
    summary:
      "For Agricultural Engineering students using drone technology for mapping, crop monitoring, spraying, and farm analytics.",
    outcomes: [
      "Drone components, safety, and mission planning",
      "Aerial mapping and crop observation workflows",
      "Agriculture spraying and monitoring use cases",
      "Farm analytics from drone-collected data",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Learn drone fundamentals, agriculture applications, flight safety, and basic mission planning.",
      },
      {
        level: "Intermediate",
        description:
          "Work with mapping workflows, crop observation data, and field-use planning for agriculture operations.",
      },
      {
        level: "Professional",
        description:
          "Design a drone-enabled agriculture project with survey planning, data interpretation, and operational reporting.",
      },
    ],
  },
  {
    title: "AutoCAD in Agricultural Engineering",
    slug: "autocad-in-agricultural-engineering",
    department: "AGRI",
    weeks: "6 weeks",
    summary:
      "For Agricultural Engineering students creating professional CAD drawings for farm structures, irrigation, layouts, and equipment concepts.",
    outcomes: [
      "2D drafting fundamentals for agricultural engineering",
      "Farm layout, irrigation, and structure drawings",
      "Dimensioning, annotation, layers, and plotting",
      "Project-ready CAD documentation",
    ],
    levels: [
      {
        level: "Beginner",
        description:
          "Start with AutoCAD tools, drawing setup, layers, dimensions, and clean drafting habits.",
      },
      {
        level: "Intermediate",
        description:
          "Create agricultural layouts, irrigation plans, and structure drawings with professional annotation.",
      },
      {
        level: "Professional",
        description:
          "Prepare complete CAD sheets for an agricultural engineering project with plotting and documentation standards.",
      },
    ],
  },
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

export const departmentCourseGroups = [
  {
    department: "Electronics & Communication Engineering",
    shortName: "ECE",
    description:
      "Hardware, embedded systems, connected devices, PCB design, robotics, and industrial automation courses for ECE students.",
    courses: academyCourses.filter((course) => course.department === "ECE"),
  },
  {
    department: "Agricultural Engineering",
    shortName: "AGRI",
    description:
      "Smart agriculture, farm IoT, drone technology, precision farming, and AutoCAD courses for Agricultural Engineering students.",
    courses: academyCourses.filter((course) => course.department === "AGRI"),
  },
];
