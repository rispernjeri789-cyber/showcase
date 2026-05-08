function ProjectCard({ project }) {
  return (
    <div
      className="
        bg-white
        rounded-xl
        overflow-hidden
        shadow-md
        hover:shadow-xl
        transition
        duration-300
      "
    >

      <img
        src={project.image}
        alt={project.title}
        className="
          w-full
          h-56
          object-cover
        "
      />

      <div className="p-5">

        <h3 className="text-xl font-bold mb-2">
          {project.title}
        </h3>

        <p className="text-gray-600">
          {project.description}
        </p>

      </div>

    </div>
  );
}

export default ProjectCard;