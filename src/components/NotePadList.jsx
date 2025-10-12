import React from "react";

function NoteList({notesList})
{
    return (
        <>
         <section className="notes-list">{
                notesList.map(note => (
                <div className="note-list_item">
                    <h3 className="note-list_item-title">{note.title}</h3>
                    <div className="note-list_item-info">
                        <p className="note-list_item-description">{note.text}</p>
                        <div className="note-list_item-features">
                            <span className="note-list_item-delete">❌</span>
                            <input type="checkbox" className="note-list_item-check"/>
                        </div>  
                    </div>
                    <div className="note-list_item-date">Mehr 13, 1404</div>
                </div>
                ))
            }
            </section>
        </>
       
    )
}

export default NoteList