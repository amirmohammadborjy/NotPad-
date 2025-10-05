
import './App.css'
import AddForm from './components/NotPadAddForm'
import NoteHead from './components/NotPadHead'
import NoteList from './components/NotePadList'
import NoteStat from './components/NotePadStatus'
function App() {

  

  return (
    <>
      <NoteHead/>
      <NoteStat/>
      <NoteList/>
      <AddForm/>
    </>
  )
}

export default App
