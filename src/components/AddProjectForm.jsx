import { useState } from "react";

function AddProjectForm({ addProject }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      title,
      description,
      image,
    };

    addProject(newProject);

    setTitle("");
    setDescription("");
    setImage("");
  }

  return (
    <form onSubmit={handleSubmit}>

      className="
        bg-white
        p-8
        rounded-xl
        shadow-md
        mb-12
      "
    

      <h2 className="text-2xl font-bold mb-6">
        Add New Project
      </h2>

      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }

        required

        className="
          w-full
          p-4
          border
          border-gray-300
          rounded-lg
          mb-4
        "
      />

      <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }

        required

        className="
          w-full
          p-4
          border
          border-gray-300
          rounded-lg
          mb-4
        "
      />

      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) =>
          setImage(e.target.value)
        }

        required

        className="
          w-full
          p-4
          border
          border-gray-300
          rounded-lg
          mb-6
        "
      />

      <button
        type="submit"

        className="
          bg-gray-900
          text-white
          px-6
          py-3
          rounded-lg
          hover:bg-black
          transition
        "
      >
        Add Project
      </button>

    </form>
  );
}

export default AddProjectForm;