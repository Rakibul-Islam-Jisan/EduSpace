import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../Container';

const Notes = ({ subject }) => {
  const { lectureId } = useParams();

  // Nested data: Subject -> Lecture ID -> Array of Images
  const allImages = {
    physics: {
      "1": ["/ph1.jpeg", "/ph2.jpeg", "/ph3.jpeg"],
      "2": ["/ph1-2.jpeg", "/ph2-2.jpeg"],
    },
    math: {
      "1": ["/public/mathp1d1.jpeg", "/public/mathp2d1.jpeg", "/public/mathp3d1.jpeg", "/public/mathp4d1.jpeg"],
      "2": ["/public/mathp1d2.jpeg", "/public/mathp2d2.jpeg", "/public/mathp3d2.jpeg", "/public/mathp4d2.jpeg", "/public/mathp5d2.jpeg", "/public/mathp6d2.jpeg"],
      "3": ["/public/mathp1d3.jpeg", "/public/mathp2d3.jpeg", "/public/mathp3d3.jpeg", "/public/mathp4d3.jpeg", "/public/mathp5d3.jpeg", "/public/mathp6d3.jpeg", "/public/mathp7d3.jpeg", "/public/mathp8d3.jpeg"],
    },
    spl: {
        "1": ["/spl1.jpeg"]
    },
    chemistry: {
        "1": ["/chem1.jpeg"]
    }
  };

  const currentNotes = allImages[subject]?.[lectureId] || [];

  return (
    <div className="min-h-screen py-14 bg-[#0a0a0a] text-white pb-20">
      <Container>
        <div className='flex flex-col items-center'>
            <Link to={`/${subject}`} className="text-gray-500 mb-4 hover:text-purple-500 capitalize">← Back to {subject} Gallery</Link>
            <h1 className="text-purple-600 text-4xl font-black mb-10 capitalize">{subject} - Lecture {lectureId}</h1>
            
            <div className="flex flex-col w-full md:w-[40%] gap-y-8">
              {currentNotes.length > 0 ? (
                currentNotes.map((url, index) => (
                  <img key={index} src={url} className="w-full rounded-3xl border border-gray-800 shadow-2xl" alt={`Page ${index + 1}`} />
                ))
              ) : (
                <p className="text-gray-500 italic">No images found for this lecture.</p>
              )}
            </div>
        </div>
      </Container>
    </div>
  );
};

export default Notes;