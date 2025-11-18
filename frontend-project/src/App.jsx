import React, { useEffect, useState } from "react";
import axios from "axios";
const App = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("/api/students")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });
  return (
    <center>
      <div>
        <h1>React App Front End</h1>
        <h3>{data.length}</h3>
        {data.map((student, idx) => (
          <div key={idx}>
            <h2>Name is {student.name}</h2>
            <h2>Degree is {student.degree}</h2>
            <h2>City is {student.city}</h2>
          </div>
        ))}
      </div>
    </center>
  );
};

export default App;
