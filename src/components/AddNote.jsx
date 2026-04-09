import React from 'react'

const AddNote = () => {
  return (
    <>
        <header>
            <i class="fa-solid fa-pen-to-square">
            </i><h1>ADD NOTE</h1>
        </header>
        <input 
            type="text"
            className="title-input"
            placeholder="Enter a title..."
        />
        <textarea 
            className="content-input"
            placeholder="Enter a content..."
        ></textarea>
        <button className="add-btn">Add</button>
    </>
  )
}

export default AddNote
