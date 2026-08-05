// import React from 'react'

// const LocationSearchPanel = (props) => {
//   // sample array for location
//   const locations = [
//     "248, Near Kapoor's cafe, Sheryians coding School, Bhopal",
//     "123, MG Road, Bhopal",
//     "456, City Center, Bhopal",
//     "789, Airport Road, Bhopal"
//   ];
//   return (
//     <div>
//       {
//         locations.map(function(elem, idx){
//           return  <div key={idx} onClick={() => { props.setVehiclePanel(true); props.setPanelOpen(false); }} className='flex gap-4 border-2 p-3 rounded-xl  border-gray-100  active:border-black items-center my-2 justify-start'>
//              <h2 className='bg-[#eee h-8 w-12 flex items-center justify-center rounded-full'><i className="ri-map-pin-fill"></i></h2>
//            c <h4 className=' font-medium'>{elem}</h4>
//            </div>
//         })
//       }
      
//     </div>
//   )
// }

// export default LocationSearchPanel








import React from 'react'

const LocationSearchPanel = ({ suggestions ,setPickup, setDestination, activeField }) => {

    const handleSuggestionClick = (suggestion) => {
        console.log(suggestions);
        if (activeField === 'pickup') {
            setPickup(suggestion)
        } else if (activeField === 'destination') {
            setDestination(suggestion)
        }
        // setVehiclePanel(true)
        // setPanelOpen(false)
    }

    return (
        <div>
            {/* Display fetched suggestions */}
            {/* {
                suggestions.map((elem, idx) => {
                       console.log(elem);
                    <div key={idx} onClick={() => handleSuggestionClick(elem.description)} className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start'>
                        <h2 className='bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full'><i className="ri-map-pin-fill"></i></h2>
                        <h4 className='font-medium'>{elem.description}</h4>
                    </div>
               })
            } */}
  {
    suggestions.map((elem, idx) => (
        <div
            key={idx}
            onClick={() => handleSuggestionClick(elem.description)}
            className="flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start"
        >
            <h2 className="bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full">
                <i className="ri-map-pin-fill"></i>
            </h2>

            <h4 className="font-medium">{elem.description}</h4>
        </div>
    ))
 }
        </div>
    )
}

export default LocationSearchPanel