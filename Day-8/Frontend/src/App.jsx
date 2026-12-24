import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setnotes] = useState([]);

  const [editID, seteditID] = useState(null);
  const [editdata, seteditdata] = useState({
    title: "",
    description: "",
  });

  async function getData() {
    const response = await axios.get(
      "https://backend-development-5-09kz.onrender.com/api/notes",
    );
    const data = response.data.getdata;
    setnotes(data);
  }

  useEffect(() => {
    getData();
  }, []);

  function handleEdit(val) {
    seteditID(val._id);
    seteditdata({
      title: val.title,
      description: val.description,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editID) {
      axios
        .patch(
          `https://backend-development-5-09kz.onrender.com/api/notes/${editID}`,
          {
            title: editdata.title,
            description: editdata.description,
          },
        )
        .then((res) => {
          console.log(res.data);
          getData();
        });

      seteditID(null);
      seteditdata({
        title: "",
        description: "",
      });
    } else {
      const { title, description } = e.target.elements;
      axios
        .post("https://backend-development-5-09kz.onrender.com/api/notes", {
          title: title.value,
          description: description.value,
        })
        .then((res) => {
          console.log(res.data);
          getData();
        });
    }
  }
  function handleDelete(val_id) {
    axios
      .delete(
        `https://backend-development-5-09kz.onrender.com/api/notes/${val_id}`,
      )
      .then((res) => {
        console.log(res.data);
        getData();
      });
  }

  return (
    <div>
      <form className="notes_form" onSubmit={handleSubmit}>
        <input
          value={editdata.title}
          onChange={(e) => {
            seteditdata({
              ...editdata,
              title: e.target.value,
            });
          }}
          type="text"
          name="title"
          placeholder="Enter the title"
        />
        <input
          value={editdata.description}
          onChange={(e) => {
            seteditdata({
              ...editdata,
              description: e.target.value,
            });
          }}
          type="text"
          name="description"
          placeholder="Enter the description"
        />
        <button>{editID ? "update" : "submit"}</button>
      </form>
      <div className="notes">
        {notes.map((val) => {
          return (
            <div key={val._id} className="note">
              <h1>{val.title}</h1>
              <h3>{val.description}</h3>
              <button onClick={() => handleDelete(val._id)}>Delete</button>
              <button
                onClick={() => {
                  handleEdit(val);
                }}
                className="editbtn"
              >
                Edit
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
