import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import SubCard from '../SubCard'
import { Link } from 'react-router-dom'

const Subjects = () => {
    const subjectList = [
        {
            title: "Structure Programming Language",
            topic: "C Programming Notes",
            img: "/spl.jpg",
            link: "/spl" 
        },
        {
            title: "Mathematics - I",
            topic: "Calculus & Algebra",
            img: "/math.avif",
            link: "/math" 
        },
        {
            title: "Physics",
            topic: "Mechanics & Waves",
            img: "/physics.png",
            link: "/physics" 
        },
        {
            title: "Chemistry",
            topic: "Organic & Inorganic",
            img: "/chemistry.avif",
            link: "/chemistry"
        }
    ];

    return (
        <div className='relative py-24 bg-[#050505] min-h-screen overflow-hidden'>
            
            {/* --- BACKGROUND DESIGN ELEMENTS --- */}
            {/* Purple Glow Top Left */}
            <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
            {/* Blue Glow Bottom Right */}
            <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>
            {/* Suble Grid Overlay (Optional) */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>

            <Container className="relative z-10">
                {/* --- HERO SECTION --- */}
                <div className='text-center mb-20'>
                    <h1 className='text-[54px] font-black tracking-tight'>
                        <span className='text-purple-500'>Class Notes</span> 
                        <span className='text-white'> and </span> 
                        <span className='text-blue-500'>Assignment</span>
                    </h1>
                    <p className='text-gray-400 text-lg font-medium mt-2 tracking-[0.2em] uppercase'>
                        Your Gateway to Knowledge
                    </p>
                    <div className='w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mt-6 rounded-full'></div>
                </div>

                {/* --- SUBJECT CARDS GRID --- */}
                <Flex className={"justify-between flex-wrap gap-y-12"}>
                    {subjectList.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.link} 
                            className="w-[31%] block group"
                        >
                            {/* We pass the img as a prop to SubCard */}
                            <SubCard 
                                title={item.title} 
                                topic={item.topic} 
                                img={item.img} 
                            />
                        </Link>
                    ))}
                </Flex>
            </Container>
        </div>
    )
}

export default Subjects