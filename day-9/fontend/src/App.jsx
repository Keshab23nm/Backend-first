import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {


const [note, setnote] = useState([{
  title: "note1",
  description:"this is my first note"
},{
  title: "note2",
  description:"this is my second note"
},{
  title: "note3",
  description:"this is my third note"
},{
  title: "note4",
  description:"this is my fourth note"
}])


  useEffect(() => {
    axios.get("http://localhost:2000/note")
      .then((res) => {
        console.log(res.data)
        setnote(res.data.note);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);



  return (
    <>
     <div className="nots">
      
        {note.map((n, index) => (
         <div className="note" key={index}>
            <h2>{n.title}</h2>
            <p>{n.description}</p>
          </div>
        ))}
      </div>
   

    </>
  )
}

export default App
