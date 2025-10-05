import React from "react";

function NoteList()
{
    return (
        <>
         <section className="notes-list">
                <div className="note-list_item">
                    <h3 className="note-list_item-title">Hi</h3>
                    <div classNameass="note-list_item-info">
                        <p className="note-list_item-description">Hi</p>
                        <div className="note-list_item-features">
                            <span classNames="note-list_item-delete">❌</span>
                            <input type="checkbox" classNameass="note-list_item-check"/>
                        </div>
                    </div>
                    <div className="note-list_item-date">Mehr 13, 1404</div>
                </div>
            </section>
        </>
       
    )
}

export default NoteList