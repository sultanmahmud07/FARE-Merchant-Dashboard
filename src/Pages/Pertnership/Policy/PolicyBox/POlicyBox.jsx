import React, { useState } from "react";

const FAQComponent = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  const faqData = [
    {
      question: "What is Lorem Ipsum?",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      question: "Why do we use it?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    },
    {
      question: "Where does it come from?",
      answer:
        "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
    },
    {
      question: "Is it suitable for my project?",
      answer:
        "Yes, Lorem Ipsum is suitable for various projects such as web design, graphic design, typesetting, and more.",
    },
    {
        question: "Where does it come from?",
        answer:
          "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
      },
      {
        question: "Is it suitable for my project?",
        answer:
          "Yes, Lorem Ipsum is suitable for various projects such as web design, graphic design, typesetting, and more.",
      },
      {
        question: "Why do we use it?",
        answer:
          "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
      },
  ];

  return (
    <div className="w-full">
      {faqData.map((faq, index) => (
        <div
          key={index}
          className="border-b border-gray-300 py-2 transition duration-300 ease-in-out"
        >
          <button
            className="flex items-center justify-between w-full px-4 py-2 focus:outline-none text-left font-medium text-lg text-gray-800 hover:bg-gray-100"
            onClick={() => handleToggle(index)}
          >
            {faq.question}
            <span className="ml-2">
              {activeIndex === index ? (
                <svg
                  className="w-4 h-4 fill-current text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm-2.293-7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 11-1.414 1.414L11 8.414l-2.293 2.293a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 fill-current text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 1a9 9 0 100-18 9 9 0 000 18zm-5-9a1 1 0 010-2h10a1 1 0 010 2H5z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </span>
          </button>
          {activeIndex === index && (
            <div className="px-4 py-2 mt-2 bg-gray-100 text-gray-700 rounded">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQComponent;
