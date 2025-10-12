import React, { useState }  from "react";


function AddForm({noteHandler})
{
    const [singleNote, setSingleNote] = useState({text : "", title : "", status : "open"})

    const noteTitleHandler = (e) => {
        setSingleNote(prev => ({...prev, title : e.target.value}))
    }
    
    const noteTextHandler = (e) => {
        setSingleNote(singleNote => ({...singleNote, text : e.target.value}))
    }

    return(
        <>
        <div className="note-system">
            <section className="note-system_add">
            <h2 className="note-system_add-title">Add New Note</h2>
            <div className="note-system_form">
                <input value={singleNote.title} type="text" className="note-system_form-title" placeholder="Note title" onChange={(e) => {noteTitleHandler(e)}} />
                <input value={singleNote.text} type="text" className="note-system_form-description" placeholder="Note description" onChange={(e) => {noteTextHandler(e)}} />
                <button className="note-system_form-submit" onClick={()=>noteHandler(singleNote)}>Add New Note</button>
            </div>
            </section>
        </div>
        
        </>
    )
}

export default AddForm