import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setnotes] = useState([]);

  async function getData() {
    const response = await axios.get("http://localhost:3000/api/notes");
    const data = response.data.getdata;
    setnotes(data);
  }

  useEffect(() => {
    getData();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    const { title, description } = e.target.elements;
    axios
      .post("http://localhost:3000/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        console.log(res.data);
        getData();
      });
  }

  function handleDelete(val_id) {
    axios.delete(`http://localhost:3000/api/notes/${val_id}`).then((res) => {
      console.log(res.data);
      getData();
    });
  }

  return (
    <div>
      <form className="notes_form" onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Enter the title" />
        <input
          type="text"
          name="description"
          placeholder="Enter the description"
        />
        <button>Submit</button>
      </form>
      <div className="notes">
        {notes.map((val) => {
          return (
            <div key={val._id} className="note">
              <h1>{val.title}</h1>
              <h3>{val.description}</h3>
              <button onClick={() => handleDelete(val._id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
