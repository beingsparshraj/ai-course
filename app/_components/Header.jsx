import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between p-5 shadow-md'>
        <Image src={"/next.svg"} height={100} width={150} alt="Logo" />
      
    </div>
  )
}

export default Header
