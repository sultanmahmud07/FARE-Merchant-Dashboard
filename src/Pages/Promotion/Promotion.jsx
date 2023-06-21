import React, { useState } from 'react';
import MiddleSlider from './MiddleSlider/MiddleSlider';
import LeftSlider from './LeftSlider/LeftSlider';
import RightSlider from './RightSlider/RightSlider';

const Promotion = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabChange = (tabNumber) => {
    setActiveTab(tabNumber);
  };

  return (
    <div className="bg-white mt-2">
      <div className="w-full">
        <div className="flex bg-gray-200">
          <button
            className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 1 ? 'bg-blue-300 text-white' : 'bg-gray-200'
              }`}
            onClick={() => handleTabChange(1)}
          >
            Left Slider
          </button>
          <button
            className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 2 ? 'bg-blue-300 text-white' : 'bg-gray-200'
              }`}
            onClick={() => handleTabChange(2)}
          >
            Middle Slider
          </button>
          <button
            className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 3 ? 'bg-blue-300 text-white' : 'bg-gray-200'
              }`}
            onClick={() => handleTabChange(3)}
          >
            Right Slider
          </button>
        </div>
        <div className="bg-white p-5">
          {activeTab === 1 &&
            <div>
              <LeftSlider></LeftSlider>
            </div>
          }
          {activeTab === 2 &&
            <div>
              <MiddleSlider></MiddleSlider>
              <LeftSlider></LeftSlider>
            </div>
          }
          {activeTab === 3 &&
            <div>
              <RightSlider></RightSlider>
              <LeftSlider></LeftSlider>
            </div>
          }
        </div>
      </div>
    </div>
  );
};

export default Promotion;
