import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'

function Header() {
  return (
    <div className='flex justify-between items-center p-5 '>
      <Image src="/next.svg" width={160} height={100} alt="logo" />
      <UserButton></UserButton>
    </div>
  )
}

export default Header
