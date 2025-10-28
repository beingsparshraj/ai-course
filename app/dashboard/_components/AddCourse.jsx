"use client"
import React from 'react'
import { useUser } from '@clerk/nextjs'
import Button from '@mui/material/Button';
import Link from 'next/link';

const AddCourse = () => {
  const { user } = useUser();
  return (
    <div className='flex justify-between items-center '>
      <div className="">
        <h2 className='text-3xl'>Hello, <span className='font-bold'>{user?.fullName}</span></h2>
        <p>Create new Course with AI, and Gain knowledge from those Courses.</p>
      </div>
      <Link href={"/create-course"}>
        <Button variant="contained">Add Course</Button></Link>
    </div>
  )
}

export default AddCourse
