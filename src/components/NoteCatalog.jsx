import React from 'react'

const NoteCatalog = ({notes, set_note}) => {
  return (
    <>
        <div>
            <ul className='catalog'>
                {notes.map(item => (
                <li key={item.id} className='note'>
                    <div className='container-card' style={{ borderTop: `4px solid ${item.color}` }}>
                        <h4 className='catalog-title'>{item.title}</h4>
                        <textarea value={item.content} className='content-text-area catalog-text-area' readOnly/>
                    </div>
                </li>
                ))}
            </ul>
        </div>
    </>
  )
}

export default NoteCatalog
