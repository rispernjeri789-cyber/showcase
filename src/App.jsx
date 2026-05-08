import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";

import projectsData from "./data/projects";

function App() {

  const [projects, setProjects] =
    useState(projectsData);

  const [search, setSearch] =
    useState("");

  function addProject(project) {
    setProjects([project, ...projects]);
  }

  const filteredProjects =
    projects.filter((project) =>
      project.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="bg-gray-100 min-h-screen">

      <Header />

      <main
        className="
          max-w-7xl
          mx-auto
          px-6
          py-12
        "
      >

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <AddProjectForm
          addProject={addProject}
        />

        <ProjectList
          projects={filteredProjects}
        />

      </main>

    </div>
  );
}

export default App;