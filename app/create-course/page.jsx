"use client";
import { Button } from "@mui/material";
import React, { useEffect, useState, useContext } from "react";
import {
  HiClipboardDocumentCheck,
  HiLightBulb,
  HiMiniSquares2X2,
} from "react-icons/hi2";
import SelectCategory from "../create-course/_components/SelectCategory";
import TopicDescription from "../create-course/_components/TopicDescription";
import SelectOption from "../create-course/_components/SelectOption";
import { UserInputContext } from "../_context/UserInputContext";
import LoadingDialog from "../create-course/_components/LoadingDialog";

const Stepper = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [courseData, setCourseData] = useState(null);
  const { userCourseInput } = useContext(UserInputContext);

  const StepperOptions = [
    { id: 1, name: "Category", icon: <HiMiniSquares2X2 className="text-white w-6 h-6" /> },
    { id: 2, name: "Topic & Desc", icon: <HiLightBulb className="text-white w-6 h-6" /> },
    { id: 3, name: "Options", icon: <HiClipboardDocumentCheck className="text-white w-6 h-6" /> },
  ];

  const handleNext = () => {
    if (activeIndex < StepperOptions.length - 1) setActiveIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex(prev => prev - 1);
  };

  // Disable "Next" button if inputs not ready
  const checkStatus = () => {
    if (activeIndex === 0 && !userCourseInput?.category) return true;
    if (activeIndex === 1 && !userCourseInput?.topic) return true;
    return false;
  };

  const GenerateCourseLayout = async () => {
    if (!userCourseInput) return;

    setLoading(true);
    try {
      const res = await fetch("/api/create-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: userCourseInput.category,
          topic: userCourseInput.topic,
          level: userCourseInput.level,
          duration: userCourseInput.duration,
          noOfChapters: userCourseInput.noOfChapters,
        }),
      });

      const data = await res.json();
      setCourseData(data);
      console.log("Generated Course:", data);
    } catch (err) {
      console.error("Error generating course:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("User input changed:", userCourseInput);
  }, [userCourseInput]);

  return (
    <div className="flex flex-col justify-center items-center p-4">
      <h2 className="text-4xl text-primary font-medium">Create Course</h2>

      {/* Stepper Indicators */}
      <div className="flex mt-10 space-x-8">
        {StepperOptions.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => setActiveIndex(index)}
          >
            <div
              className={`p-3 rounded-full transition-colors duration-300 ${
                activeIndex === index ? "bg-primary" : "bg-gray-200"
              }`}
            >
              {item.icon}
            </div>
            <span className="hidden md:block md:text-sm mt-2">{item.name}</span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="pt-10 w-auto">
        {activeIndex === 0 && <SelectCategory />}
        {activeIndex === 1 && <TopicDescription />}
        {activeIndex === 2 && <SelectOption />}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        <Button
          variant="outlined"
          color="secondary"
          disabled={activeIndex === 0}
          onClick={handlePrev}
        >
          Previous
        </Button>

        {activeIndex < 2 && (
          <Button
            disabled={checkStatus()}
            variant="contained"
            color="primary"
            onClick={handleNext}
          >
            Next
          </Button>
        )}

        {activeIndex === 2 && (
          <Button
            variant="contained"
            color="success"
            onClick={GenerateCourseLayout}
          >
            Generate Course Layout
          </Button>
        )}
      </div>

      {/* Loading Dialog */}
      <LoadingDialog loading={loading} />

      {/* Optional: show generated data for debugging */}
      {/* {courseData && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg max-w-lg overflow-auto text-sm">
          <pre>{JSON.stringify(courseData, null, 2)}</pre>
        </div>
      )} */}
    </div>
  );
};

export default Stepper;
