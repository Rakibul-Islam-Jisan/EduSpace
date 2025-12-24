import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/layouts/Nav'
import Subjects from './components/layouts/Subjects'
import NotesGallery from './components/layouts/NotesGallery'
import Notes from './components/layouts/Notes'

const App = () => {
  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/" element={<Subjects />} />
        
        {/* Physics */}
        <Route path="/physics" element={<NotesGallery subject="physics" />} />
        <Route path="/notes/physics/:lectureId" element={<Notes subject="physics" />} />

        {/* Math */}
        <Route path="/math" element={<NotesGallery subject="math" />} />
        <Route path="/notes/math/:lectureId" element={<Notes subject="math" />} />

        {/* SPL */}
        <Route path="/spl" element={<NotesGallery subject="spl" />} />
        <Route path="/notes/spl/:lectureId" element={<Notes subject="spl" />} />

        {/* Chemistry */}
        <Route path="/chemistry" element={<NotesGallery subject="chemistry" />} />
        <Route path="/notes/chemistry/:lectureId" element={<Notes subject="chemistry" />} />
      </Routes>
    </>
  )
}

export default App