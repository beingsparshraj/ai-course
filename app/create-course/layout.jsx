"use client";
import React, { useState } from 'react';
import Header from '../dashboard/_components/Header';
import { UserInputContext } from '../_context/UserInputContext';

const Layout = ({ children }) => {
  const [userCourseInput, setUserCourseInput] = useState([]);

  return (
    <UserInputContext.Provider value={{ userCourseInput, setUserCourseInput }}>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>{children}</main>
      </div>
    </UserInputContext.Provider>
  );
};

export default Layout;
