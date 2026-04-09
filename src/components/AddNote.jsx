import React, { useState } from 'react'

const AddNote = ({ notes, set_note }) => {

    const [note_content, set_content] = useState("");
    const [note_title, set_title] = useState("");

    function add_note() {
        const ids = notes.map(item => Number(item.id));
        const recent_id = ids.length > 0 ? Math.max(...ids) : 0;

        const new_note = {
            id: (recent_id + 1).toString(),
            title: note_title,
            content: note_content,
            status: "Pending"
        };

        const updatednote = [...notes, new_note];

        // Update State
        set_note(updatednote);
        set_title("");
        set_content("");

        // Update LocalStorage with the new array directly
        localStorage.setItem('note', JSON.stringify(updatednote));
    }
    return (
        <div className='container-card' id='add-note-container'>
            <header>
                <i className="fa-solid fa-pen-to-square" />
                <h1>ADD NOTE</h1>
            </header>
            <input
                type="text"
                className="title-input"
                placeholder="Enter a title..."
                onChange={(e) => set_title(e.target.value)}
                value={note_title}
            />
            <textarea
                className="content-input"
                placeholder="Enter a content..."
                onChange={(e) => set_content(e.target.value)}
                value={note_content}
            ></textarea>
            <button className="add-btn" onClick={add_note}>Add</button>
        </div>
    )
}

export default AddNote
