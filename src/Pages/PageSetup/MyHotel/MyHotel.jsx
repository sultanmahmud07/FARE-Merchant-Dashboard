// const { default: MyHotelCard } = require("./MyHotelCard")

import MyHotelCard from "./MyHotelCard";

const MyHotel = () => {
    const hotels = [
        {
            id: 1,
        },
        {
            id: 2,
        },
        {
            id: 3,
        },
        {
            id: 4,
        },
    ]
    return(
        <div className="my-12">
            <h2 className="text-2xl font-bold my-4 text-black">My Hotel Rooms</h2>
            <div>
                {
                    hotels.map((hotel, index) => {
                        return(
                            <MyHotelCard
                            key={index}
                            hotel={hotel}
                            ></MyHotelCard>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default MyHotel;