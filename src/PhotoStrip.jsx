import React from 'react'

/* A row of photographs, edge to edge. Lived inside App.jsx until Dec 14 2026;
   moved out when the homepage was rebuilt so /global could keep importing it
   without dragging the homepage along. App.jsx still re-exports it. */
export default function PhotoStrip({ images, height = 220 }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${images.length}, 1fr)`,
        gap: 3,
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {images.map((src, i) => (
        <div key={i} style={{ height, overflow: 'hidden' }}>
          <img
            src={src}
            alt=""
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
      ))}
    </div>
  )
}
