import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setnotes] = useState([]);

  async function getuserData() {
    const response = await axios.get("http://localhost:3000/api/notes");
    console.log(response.data.getdata);
    setnotes(response.data.getdata);
  }

  useEffect(() => {
    getuserData();
  },[]);

  return (
    <div>
      <div className="notes">
        {notes.map((val) => {
          return (
            <div key={val._id} className="note">
              <h1>{val.title}</h1>
              <h3>{val.description}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
