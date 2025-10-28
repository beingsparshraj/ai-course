import Image from 'next/image';
import React from 'react';
import CategoryList from '../_shared/CategoryList';
import { UserInputContext } from '../../_context/UserInputContext';

const SelectCategory = () => {
  const { userCourseInput, setUserCourseInput } = React.useContext(UserInputContext);

  const handleCategoryChange = (category) => {
    setUserCourseInput({ ...userCourseInput, category }); // store selected category
  };

  return (
    <div className="px-6 sm:px-10 md:px-20 lg:px-32 py-10">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-8">
        Select the Course Category
      </h2>

      {/* Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
        {CategoryList.map((item) => (
          <div
            onClick={() => handleCategoryChange(item.name)}
            key={item.id}
            className={`flex flex-col items-center rounded-2xl border p-5 transition cursor-pointer
              ${userCourseInput?.category === item.name
                ? 'border-primary bg-blue-100'
                : 'border-gray-300 bg-white'
              }`}
          >
            <Image
              src={item.icon}
              width={60}
              height={60}
              alt={item.name}
              className="rounded-full object-cover"
            />
            <h3 className="text-base sm:text-lg font-medium mt-3 text-gray-700">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectCategory;
