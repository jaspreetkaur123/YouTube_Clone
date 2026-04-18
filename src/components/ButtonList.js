import React from 'react';

const DynamicButtons = () => {
  // Define an array of button data
  const buttonsData = [
    { id: 1, label: 'All', onClick: () => console.log('Clicked All') },
    { id: 2, label: 'Gaming', onClick: () => console.log('Clicked Gaming') },
    { id: 3, label: 'Cricket', onClick: () => console.log('Clicked Cricket') },
    { id: 4, label: 'Songs', onClick: () => console.log('Clicked Songs') },
    { id: 5, label: 'Live', onClick: () => console.log('Clicked Live') },
    { id: 6, label: 'Soccer', onClick: () => console.log('Clicked Soccer') },
    { id: 7, label: 'Cooking', onClick: () => console.log('Clicked Cooking') },
    { id: 8, label: 'Valentines', onClick: () => console.log('Clicked Valentines') },
    { id: 9, label: 'Mixes', onClick: () => console.log('Clicked Mixes') },
    { id: 10, label: 'Matches', onClick: () => console.log('Clicked Matches') },
    
    
  ];

  return (
    <div className="flex gap-2 p-5 ">
      {buttonsData.map((button) => (
        <button
          key={button.id} // Essential for list items in React
          onClick={button.onClick}
          // Add Tailwind CSS classes for styling
          className=" w-13 font-normal bg-gray-200 hover:bg-gray-400 text-black py-2 px-4 rounded shadow-md transition duration-150 ease-in-out">
          {button.label}
        </button>
      ))}
    </div>
  );
};

export default DynamicButtons;
