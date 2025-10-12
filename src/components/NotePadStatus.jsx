import React from 'react'

function NoteStat({notesList}) {
  
  return (
    <>
    <ul className="note-system_status-list">
    <li className="note-system_status-item">All <span className="note-system_status-badge">{notesList.length}</span></li>
    <li className="note-system_status-item">Completed <span className="note-system_status-badge">{notesList.filter((note) => note.status == "completed").length}</span></li>
    <li className="note-system_status-item">Open <span className="note-system_status-badge">{notesList.filter((note => note.status != "completed")).length}</span></li>
     </ul>
    </>
    
  )
}

export default NoteStat