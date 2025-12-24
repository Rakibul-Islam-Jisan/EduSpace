import React from 'react'
import Container from '../Container'
import Flex from '../Flex'

const Nav = () => {
  return (
    <div className=' py-7'>
      <Container>
        <Flex className={"justify-between text-white"}>
            <div className='w-[20%] flex justify-center'>
                <h1>EduSpace</h1>
            </div>
            <div className='w-[80%] flex  justify-center'>
                <ul className='flex items-center gap-x-7'>
                    <li>Home</li>
                    <li>Notes</li>
                    <li>Assignment</li>
                </ul>
            </div>
        </Flex>
      </Container>
    </div>
  )
}

export default Nav
