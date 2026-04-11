import React, { useState } from 'react';

const AddNote = ({ notes, set_note }) => {
    const [note_content, set_content] = useState("");
    const [note_title, set_title] = useState("");
    // 1. Add state for the selected color (defaulting to the first color)
    const [selectedColor, set_note_color] = useState('#ff4d4d');

    const colors = [
        { name: 'Red', hex: '#83affa' },
        { name: 'Blue', hex: '#fdf98b' },
        { name: 'Green', hex: '#f39ef7' },
        { name: 'Purple', hex: '#fba990' } // Added a fourth for more "aesthetic" variety
    ];

    function add_note() {
        const ids = notes.map(item => Number(item.id));
        const recent_id = ids.length > 0 ? Math.max(...ids) : 0;

        const new_note = {
            id: (recent_id + 1).toString(),
            title: note_title,
            content: note_content,
            color: selectedColor, // 2. Save the color to the note object
            status: "Pending"
        };

        const updatednote = [...notes, new_note];

        set_note(updatednote);
        set_title("");
        set_content("");
        localStorage.setItem('note', JSON.stringify(updatednote));
    }

    return (
        <div className='container-card' id='add-note-container'>
            <header>
                <i className="fa-regular fa-note-sticky icon" />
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
                className="content-text-area content-input"
                placeholder="Enter a content..."
                onChange={(e) => set_content(e.target.value)}
                value={note_content}
            ></textarea>
            <div className="color-picker" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                {colors.map((c) => (
                    <button
                        key={c.name}
                        type="button"
                        className={`color-dot ${selectedColor === c.hex ? 'active' : ''}`}
                        style={{ 
                            backgroundColor: c.hex,
                            width: '25px',
                            height: '25px',
                            borderRadius: '50%',
                            border: selectedColor === c.hex ? '3px solid white' : '1px solid rgba(255,255,255,0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            transform: selectedColor === c.hex ? 'scale(1.2)' : 'scale(1)'
                        }}
                        onClick={() => set_note_color(c.hex)}
                    />
                ))}
            </div>
            
            <button className="add-btn" onClick={add_note}>Add Note</button>
        </div>
    );
};

export default AddNote;
