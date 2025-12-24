import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { Link } from 'react-router-dom'

const NotesGallery = ({ subject }) => {
  // Data for all subjects organized in one object
  const subjectData = {
    physics: [
      { id: 1, date: "12 Oct 2023", title: "Vectors" },
      { id: 2, date: "15 Oct 2023", title: "Newton's Laws" }
    ],
    math: [
      { id: 1, date: "10 Oct 2023", title: "Limits" },
      { id: 2, date: "14 Oct 2023", title: "Derivatives" },
      { id: 3, date: "14 Oct 2023", title: "Derivatives" }
    ],
    spl: [
      { id: 1, date: "05 Oct 2023", title: "Introduction to C" }
    ],
    chemistry: [
        { id: 1, date: "20 Oct 2023", title: "Atomic Structure" }
    ]
  };

  const lectures = subjectData[subject] || [];

  return (
    <div className='py-20 bg-[#0a0a0a] min-h-screen'>
      <Container>
        <Link to="/" className="text-purple-400 mb-4 inline-block hover:underline">← Back to Subjects</Link>
        <h1 className='text-[40px] pb-10 font-black text-purple-600 capitalize'>{subject} Notes</h1>
        <Flex className={"justify-start gap-x-[3.5%] flex-wrap gap-y-10"}>
          {lectures.map((lec) => (
            <div key={lec.id} className='w-[31%] flex flex-col items-center justify-center bg-[#181818] rounded-[40px] h-[220px] border border-gray-800/50 p-6 text-center'>
              <h2 className='text-purple-400 font-bold text-xl'>Lecture {lec.id}</h2>
              <p className='text-gray-400 text-sm mt-2'>{lec.title}</p>
              <p className='text-gray-500 text-xs mt-1'>{lec.date}</p>
              <Link to={`/notes/${subject}/${lec.id}`} className='mt-6 bg-purple-700 text-white py-2 px-8 rounded-full font-bold hover:bg-purple-600 transition-colors'>
                See Notes
              </Link>
            </div>
          ))}
        </Flex>
      </Container>
    </div>
  )
}

export default NotesGallery