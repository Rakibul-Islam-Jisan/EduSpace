import { useState } from 'react';

export default function NoteUpload() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [images, setImages] = useState([]);

  const handleFileChange = (e) => {
    // Convert FileList to an Array to map over it
    const selectedFiles = Array.from(e.target.files);
    setImages(selectedFiles);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is where you will link your Backend/Cloudinary API
    console.log({ title, subject, images });
    alert("Uploading... check console for data structure.");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-[#1e1e1e] shadow-lg rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-purple-800">Share Your Notes</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Subject Selection */}
        <div>
          <label className="block text-sm font-medium text-purple-600">Subject</label>
          <select 
            className="mt-1 block w-full shadow-[inset_5px_5px_12px_#141414,inset_-3px_-3px_12px_#282828]  border-gray-300 rounded-md  p-2 bg-[#181818] focus:ring-blue-500 focus:border-blue-500"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          >
            <option className='text-purple-800' value="">Select a Subject</option>
            <option className='text-purple-800' value="math">Mathematics</option>
            <option className='text-purple-800' value="physics">Physics</option>
            <option className='text-purple-800' value="cs">Computer Science</option>
          </select>
        </div>

        {/* Note Title */}
        <div>
          <label className="block text-sm font-medium text-purple-700">Note Title</label>
          <input 
            type="text"
            placeholder="e.g. Calculus II - Derivatives"
            className="mt-1 block w-full text-purple-700 border-gray-300 rounded-md shadow-[inset_5px_5px_12px_#141414,inset_-3px_-3px_12px_#282828] p-2 bg-[#181818]"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* File Dropzone */}
        <div className="border-2 border-dashed border-purple-700 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
          <input 
            type="file" 
            multiple 
            accept="image/*"
            onChange={handleFileChange}
            className="hidden" 
            id="file-upload" 
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="text-gray-500">
              <span className="text-purple-700 font-semibold">Click to upload</span> or drag and drop images
            </div>
          </label>
        </div>

        {/* Preview Thumbnails */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {images.map((img, index) => (
            <div key={index} className="w-20 h-20 bg-gray-200 rounded overflow-hidden relative">
               <img 
                 src={URL.createObjectURL(img)} 
                 alt="preview" 
                 className="w-full h-full object-cover" 
               />
            </div>
          ))}
        </div>

        <button 
          type="submit"
          className="w-full bg-purple-700 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Post Notes
        </button>
      </form>
    </div>
  );
}