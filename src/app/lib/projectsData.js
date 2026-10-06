// lib/projectsData.js
const defaults = {
  year: "2025",
  category: "Category",
  description:
    "A short description of this project goes here. Briefly explain what the project is about and who it was built for.",
  overview:
    "A longer overview of the project goes here. Describe the goals, the scope of work, and the approach your team took to deliver the result.",
  challenge:
    "Describe the main challenge of this project here, and how your team solved it while balancing design, performance, and the client's needs.",
  liveUrl: "https://example.com",
  technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
  stats: {
    duration: "18",
    team: "10",
  },
  features: [
    {
      title: "Feature One",
      description:
        "A short description of the first key feature of this project goes here.",
    },
    {
      title: "Feature Two",
      description:
        "A short description of the second key feature of this project goes here.",
    },
    {
      title: "Feature Three",
      description:
        "A short description of the third key feature of this project goes here.",
    },
  ],
};

export const projectsData = {
  "project-1": {
    ...defaults,
    id: 1,
    title: "Project 1",
    slug: "project-1",
    image: "/Arcadian.webp",
    gallery: [
      "/Arcadian.webp",
      "/Arcadian.webp",
      "/Arcadian.webp",
      "/Arcadian.webp",
    ],
  },

  "project-2": {
    ...defaults,
    id: 2,
    title: "Project 2",
    slug: "project-2",
    image: "/arabian.webp",
    gallery: [
      "/arabian.webp",
      "/arabian.webp",
      "/arabian.webp",
      "/arabian.webp",
    ],
  },

  "project-3": {
    ...defaults,
    id: 3,
    title: "Project 3",
    slug: "project-3",
    image: "/bagh2.webp",
    gallery: ["/bagh2.webp", "/bagh2.webp", "/bagh2.webp", "/bagh2.webp"],
  },

  "project-4": {
    ...defaults,
    id: 4,
    title: "Project 4",
    slug: "project-4",
    image: "/bundu.webp",
    gallery: ["/bundu.webp", "/bundu.webp", "/bundu.webp", "/bundu.webp"],
  },

  "project-5": {
    ...defaults,
    id: 5,
    title: "Project 5",
    slug: "project-5",
    image: "/spice.webp",
    gallery: ["/spice.webp", "/spice.webp", "/spice.webp", "/spice.webp"],
  },

  "project-6": {
    ...defaults,
    id: 6,
    title: "Project 6",
    slug: "project-6",
    image: "/gwadar.webp",
    gallery: ["/gwadar.webp", "/gwadar.webp", "/gwadar.webp", "/gwadar.webp"],
  },

  "project-7": {
    ...defaults,
    id: 7,
    title: "Project 7",
    slug: "project-7",
    image: "/gwadar.webp",
    gallery: ["/gwadar.webp", "/gwadar.webp", "/gwadar.webp", "/gwadar.webp"],
  },

  "project-8": {
    ...defaults,
    id: 8,
    title: "Project 8",
    slug: "project-8",
    image: "/gwadar.webp",
    gallery: ["/gwadar.webp", "/gwadar.webp", "/gwadar.webp", "/gwadar.webp"],
  },

  "project-9": {
    ...defaults,
    id: 9,
    title: "Project 9",
    slug: "project-9",
    image: "/gwadar.webp",
    gallery: ["/gwadar.webp", "/gwadar.webp", "/gwadar.webp", "/gwadar.webp"],
  },
};