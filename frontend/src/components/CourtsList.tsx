import React from 'react'

export default function CourtsList() {
  const courts = ['Court 1', 'Court 2', 'Court 3', 'Court 4']
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-medium mb-2">Courts</h3>
      <ul className="text-sm text-gray-700">
        {courts.map(c => (
          <li key={c} className="py-1">{c}</li>
        ))}
      </ul>
    </div>
  )
}
