import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [editid, setEditid] = useState(null);

  // fetch notes
  function toshow() {
    axios.get("http://localhost:2000/note")
      .then((res) => {
        console.log(res.data.notes);
        setNotes(res.data.notes || []);
      })
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    toshow();
  }, []);


  function hendelsubmit(e) {
    e.preventDefault();

    if (editid) {
      axios.patch(`http://localhost:2000/note/${editid}`, {
        title,
        description
      })
        .then(() => {
          setEditid(null);
          setTitle("");
          setDescription("");
          toshow();
        });
    }
    else {
      axios.post("http://localhost:2000/note", {
        title,
        description
      })
        .then(() => {
          setTitle("");
          setDescription("");
          toshow();
        });
    }
  }


  function deleted(id) {
    axios.delete(`http://localhost:2000/note/${id}`)
      .then(() => {
        toshow();
      });
  }


  function update(note) {
    setEditid(note._id);
    setTitle(note.title);
    setDescription(note.description);
  }

  return (

    <div>

      <form
        onSubmit={hendelsubmit}
        className="bg-white gap-2 flex flex-col p-6 rounded-lg shadow-md w-96 mx-auto mt-5"
      >

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 rounded py-2 px-4"
          type="text"
          placeholder="title"
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 rounded py-2 px-4"
          type="text"
          placeholder="description"
        />

        <button className="bg-blue-500 text-white py-2 px-4 rounded">
          {editid ? "Update Note" : "Create Note"}
        </button>

      </form>

      <h1 className="text-3xl font-bold text-center mt-5">
        Notes
      </h1>

   
      <div className="flex flex-wrap gap-5 justify-center mt-5">

        {Array.isArray(notes) && notes.map((note) => (
          <div
            key={note._id}
            className="border-2 border-gray-300 rounded-lg p-5 w-80"
          >

            <h2 className="text-xl font-bold mb-2">
              {note.title}
            </h2>

            <p>{note.description}</p>

            <div className="flex gap-3 mt-3">

              <button
                onClick={() => deleted(note._id)}
                className="p-2 bg-red-500 text-white rounded"
              >
                Delete
              </button>

              <button
                onClick={() => update(note)}
                className="p-2 bg-blue-500 text-white rounded"
              >
                Update
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default App;