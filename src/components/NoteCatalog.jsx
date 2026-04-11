import React, { useState } from 'react';

const NoteCatalog = ({ notes, set_note }) => {
  const [editingId, setEditingId] = useState(null);

  function handleEdit(id, newContent) {
    const updatedNotes = notes.map(note => 
      note.id === id ? { ...note, content: newContent } : note
    );
    set_note(updatedNotes);
    localStorage.setItem('List', JSON.stringify(updatedNotes));
  }

  function deleteNote(id) {
    const new_notes = notes.filter(note => note.id !== id);
    set_note(new_notes);
    localStorage.setItem('List', JSON.stringify(new_notes));
  }

  return (
    <ul className='catalog'>
      {notes.map(item => {
        const isEditing = editingId === item.id;

        return (
          <li key={item.id} className='note'>
            <div className={`container-card catalog-note ${isEditing ? 'editing-catalog-note' : ''}`} style={{ borderTop: `4px solid ${item.color}` }}>
              <h4 className='catalog-title'>{item.title}</h4>
              <textarea
                value={item.content}
                className={`content-text-area catalog-text-area ${isEditing ? 'editing-text-area' : ''}`}
                readOnly={!isEditing}
                onChange={(e) => handleEdit(item.id, e.target.value)}
                autoFocus={isEditing}
              />
              <div className='catalog-note-footer'>
                <p className='catalog-note-date'>{item.date}</p>
                <div className={`catalog-note-buttons ${isEditing ? 'editing-catalog-note-buttons' : ''}`}>
                    <button 
                    className='catalog-note-edit' 
                    onClick={() => setEditingId(isEditing ? null : item.id)}
                    >
                        <i className={`fa-solid ${isEditing ? 'fa-check' : 'fa-pen-to-square'} icon`} />
                    </button>
                    <button className='catalog-note-delete' onClick={() => deleteNote(item.id)}>
                        <i className="fa-solid fa-trash icon" />
                    </button>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default NoteCatalog;
