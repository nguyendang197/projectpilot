import { useEffect, useState } from "react";
import { MOCK_PROJECTS } from "./data/MockProjects";
import { Project } from "./models/Project";

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  const loadProjects = () => {
    setProjects(MOCK_PROJECTS);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <>
      <h1>Projects</h1>
      <pre>{JSON.stringify(projects, null, " ")}</pre>
    </>
  );
};

export default ProjectsPage;
