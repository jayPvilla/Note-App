import React from 'react'

const NoteCatalog = ({ notes, set_note }) => {

    function deleteNote(id){

        const new_notes = notes.filter(note => note.id != id);
        set_note(new_notes);
        localStorage.setItem('List', JSON.stringify(new_notes));

    }

    return (
        <>
            <ul className='catalog'>
                {notes.map(item => (
                    <li key={item.id} className='note'>
                        <div className='container-card catalog-note' style={{ borderTop: `4px solid ${item.color}` }}>
                            <h4 className='catalog-title'>{item.title}</h4>
                            <textarea value={item.content} className='content-text-area catalog-text-area' readOnly />
                            <div className='catalog-note-buttons'>
                                <button className='catalog-note-delete' onClick={() => deleteNote(item.id)}><i className="fa-solid fa-trash icon" /></button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default NoteCatalog
