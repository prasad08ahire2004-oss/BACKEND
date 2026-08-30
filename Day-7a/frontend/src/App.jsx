import React from 'react'
import { useState , useEffect} from 'react'
import axios from 'axios'

const App = () => {

  const [notes, setNotes] = useState([]);

  console.log("hello");

  function getNotes() {
    axios.get('https://backend-ncf1.onrender.com/api/notes')
      .then((res) => {
        setNotes(res.data.notes);
      })
  }

  useEffect(() => {
    getNotes();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const {Name, Description} = e.target.elements;
    
    axios.post('https://backend-ncf1.onrender.com/api/notes', {
      Name: Name.value,
      Description: Description.value
    })
    .then((res) => {
      getNotes();
    })
  }

  function handleDeleteNote(id) {
    axios.delete(`https://backend-ncf1.onrender.com/api/notes/${id}`)
      .then((res) => {
        getNotes();
      })
  }

  return (
    <>

      <form className='note-create-form' onSubmit={handleSubmit}>

        <input name='Name' type="text" placeholder="Name" />
        <textarea name='Description' placeholder="Description"></textarea>
        <button type="submit">Create Note</button>

      </form>


      <div className='notes'>

        {
          notes.map((note) =>{
            return (
              <div className='note' key={note.Name}>

                <h1>{note.Name}</h1>
                <p>{note.Description}</p>
                <button onClick={() => {handleDeleteNote(note._id)}}>Delete</button>

              </div>
            )
          })
        }

      </div>

    </>
  )
}

export default App
