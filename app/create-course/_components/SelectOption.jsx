import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { UserInputContext } from '../../_context/UserInputContext';

const SelectOption = () => {
  const { userCourseInput, setUserCourseInput } = React.useContext(UserInputContext);

  const handleInputChange = (field, value) => {
    setUserCourseInput(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="px-6 sm:px-10 md:px-20 lg:px-40 py-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
        Course Options
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
        {/* Difficulty Level */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Difficulty Level
          </label>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth size="medium">
              <InputLabel id="difficulty-label">Difficulty</InputLabel>
              <Select
                defaultValue={userCourseInput?.level || ''}
                labelId="difficulty-label"
                id="difficulty-select"
                name="level"
                value={userCourseInput.level || ''}
                label="Difficulty"
                onChange={(e) => handleInputChange('level', e.target.value)}
              >
                <MenuItem value="Easy">Easy</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Hard">Hard</MenuItem>
              </Select>

            </FormControl>
          </Box>
        </div>

        {/* Course Duration */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Course Duration
          </label>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth size="medium">
              <InputLabel id="duration-label">Duration</InputLabel>
              <Select
                defaultValue={userCourseInput?.duration}
                labelId="duration-label"
                id="duration-select"
                name="duration"
                value={userCourseInput.duration || ''}
                label="Duration"
                onChange={(e) => handleInputChange('duration', e.target.value)}
              >
                <MenuItem value="1 Hour">1 Hour</MenuItem>
                <MenuItem value="2 Hours">2 Hours</MenuItem>
                <MenuItem value="3+ Hours">More than 3 Hours</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </div>

        {/* Add Video */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Add Video
          </label>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth size="medium">
              <InputLabel id="video-label">Add Video</InputLabel>
              <Select
                defaultValue={userCourseInput?.displayVideo}
                labelId="video-label"
                id="video-select"
                name="displayVideo"
                value={userCourseInput.displayVideo || ''}
                label="Add Video"
                onChange={(e) => handleInputChange('displayVideo', e.target.value)}
              >
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </div>

        {/* Number of Chapters */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Number of Chapters
          </label>
          <TextField
            fullWidth
            id="chapters"
            name="noOfChapters"
            type="number"
            variant="outlined"
            placeholder="Enter number of chapters"
            value={userCourseInput.noOfChapters || ''}
            onChange={(e) => handleInputChange('noOfChapters', e.target.value)}
            defaultValue={userCourseInput?.noOfChapters}
          />
        </div>
      </div>
    </div>
  );
};

export default SelectOption;
