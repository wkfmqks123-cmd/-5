import React from 'react'
export default function CategoryHeader({ title, note }) {
  return (
    <div className="card">
      <div className="section-title"><h3 style={{margin:0,fontSize:16}}>{title}</h3><span className="muted">경기도 안성시 일죽면</span></div>
      {note ? <div className="muted">메모: {note}</div> : null}
    </div>
  )
}
