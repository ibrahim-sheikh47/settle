// app/projects/[slug]/page.js
import { notFound } from "next/navigation";
import ProjectPage from "../../Sections/ProjectPage";
import { projectsData } from "../../lib/projectsData";

export async function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }) {
  const project = projectsData[params.slug];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} - Settle Projects`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = projectsData[params.slug];

  if (!project) {
    notFound();
  }

  return <ProjectPage projectData={project} />;
}
