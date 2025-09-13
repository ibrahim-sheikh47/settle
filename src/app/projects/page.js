// app/projects/page.js
import ProjectsPage from "../Sections/ProjectsPage";

export const metadata = {
  title: "Settle -  All Projects",
  description:
    "Explore our complete portfolio of projects across various industries. Each project represents our commitment to excellence and innovation.",
  openGraph: {
    title: "Settle -  All Projects",
    description:
      "Explore our complete portfolio of projects across various industries.",
    images: ["/logo.png"],
  },
};

export default function Projects() {
  return <ProjectsPage />;
}
