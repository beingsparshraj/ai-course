import React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import { TextareaAutosize } from '@mui/material';
import { UserInputContext } from '../../_context/UserInputContext';

const TopicDescription = () => {
  const { userCourseInput, setUserCourseInput } = React.useContext(UserInputContext);

  const handleInputChange = (field, value) => {
    setUserCourseInput(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="mx-6 sm:mx-10 md:mx-20 lg:mx-44 py-6">
      {/* Topic Input */}
      <div className="mt-5">
        <label className="block mb-2 text-sm font-bold text-gray-900">
          Write the topic for which you want to generate a course
        </label>
        <OutlinedInput
          value={userCourseInput?.topic || ''}
          onChange={(e) => handleInputChange("topic", e.target.value)}
          placeholder="Enter course topic"
          fullWidth
        />
      </div>

      {/* Description Input */}
      <div className="mt-5">
        <label className="block mb-2 text-sm font-bold text-gray-900">
          Write a brief description for the course
        </label>
        <TextareaAutosize
          value={userCourseInput?.description || ''}
          onChange={(e) => handleInputChange("description", e.target.value)}
          aria-label="minimum height"
          minRows={3}
          placeholder="About your course"
          className="w-full p-2 border border-gray-300 rounded-md"
        />
      </div>
    </div>
  );
};

export default TopicDescription;
