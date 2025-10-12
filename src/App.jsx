
import { useState } from 'react'
import './App.css'
import AddForm from './components/NotPadAddForm'
import NoteHead from './components/NotPadHead'
import NoteList from './components/NotePadList'
import NoteStat from './components/NotePadStatus'

function App() {

  const [notes, setNotes] = useState([])

  const newNoteHandler = (data) => {
    setNotes(prev => ([...prev, {...data}]))
  }
  
  return (
    <>
      <NoteHead/>
      <NoteStat notesList={[...notes]}/>
      <NoteList notesList={[...notes]}/>
      <AddForm noteHandler={newNoteHandler} />
    </>
  )
}

export default App
