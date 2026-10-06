// app/projects/page.js
import ProjectsPage from "../Sections/ProjectsPage";

export const metadata = {
  title: "Name -  All Projects",
  description:
    "Explore our complete portfolio of projects across various industries. Each project represents our commitment to excellence and innovation.",
  openGraph: {
    title: "Name -  All Projects",
    description:
      "Explore our complete portfolio of projects across various industries.",
    images: ["/logo.webp"],
  },
};

export default function Projects() {
  return <ProjectsPage />;
}
