import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const FasilitesTestingComponent = ({selectedFacilities, setSelectedFacilities}) => {
//   const [selectedFacilities, setSelectedFacilities] = useState([]);

  const facilities = [
    {
        id: 1,
        name: 'Bedroom',
        items: ["In-Room Safe", "Air Conditioning", "Blankets", "Fan"]
    },
    {
        id: 2,
        name: 'Media & Technology',
        items: ["Wi-Fi", "Cable TV", "Internet", "TV"]
    },
    {
        id: 3,
        name: 'Car Services',
        items: ["Car Rental", "Security", "Washing"]

    },
    {
        id: 4,
        name: 'Bathroom',
        items: ["Toiletries", "Bathroom", "Towels"]
    },
    {
        id: 5,
        name: 'Food & Drink',
        items: ["Free Welcome Drink", "Free Bottled Water", "Free Coffe",]
    },
    {
        id: 6,
        name: 'Others',
        items: ["Wheelchair Friendly", "Housekeeping", "Disability-friendly Bathroom", "Room Service"]
       
    },
]

  const handleFacilityChange = (facilityId, facilityName, item) => {
    setSelectedFacilities(prevState => {
      const facilityIndex = prevState.findIndex(f => f.facilityId === facilityId);

      if (facilityIndex === -1) {
        // Facility not found in the state, so add it
        return [...prevState, { facilityId, facilityName, items: [item] }];
      } else {
        // Facility found in the state, so update its items
        const updatedItems = [...prevState[facilityIndex].items];
        const itemIndex = updatedItems.indexOf(item);

        if (itemIndex === -1) {
          // Item not found, so add it
          updatedItems.push(item);
        } else {
          // Item found, so remove it
          updatedItems.splice(itemIndex, 1);
        }

        const updatedState = [...prevState];
        updatedState[facilityIndex].items = updatedItems;
        return updatedState;
      }
    });
  };
//   console.log(selectedFacilities)

 

  return (
    <div className="bg-white shadow-xl rounded-xl">
      <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Room Facilities</h5>
      <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">
        {facilities.map((facility) => (
          <div key={facility.id} className="shadow-lg p-3  rounded-md">
            <p className="font-bold text-sm mt-2">{facility.name}</p>
            <div className="">
              {facility.items.map((item, index) => (
                <div key={index} className="form-control w-full">
                  <label className="cursor-pointer justify-start gap-3 label">
                    <input
                      type="checkbox"
                      className="toggle toggle-xs toggle-primary"
                      checked={selectedFacilities.some(f => f.facilityId === facility.id && f.items.includes(item))}
                      onChange={() => handleFacilityChange(facility.id, facility.name, item)}
                    />
                    <span className="label-text">{item}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* <button onClick={handleAddFacility}>Add Facility</button> */}
      <Toaster position="top-right" />
    </div>
  );
};

export default FasilitesTestingComponent;
