import React, { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';

const MapLocation = () => {
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState('');
    const hotelId = localStorage.getItem("hotelId")
    const formData = new FormData();
    const defaultLocation = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.7297544220996!2d90.40193357373224!3d23.792635887156568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c419a421d7c3%3A0xf3e1145be10849d5!2sUnited%20Saud%20Group!5e0!3m2!1sen!2sbd!4v1726048853799!5m2!1sen!2sbd";
    // Get Map Location src =================
    const { data: mapLocationData = [], refetch, isLoading } = useQuery({
        queryKey: ['hotel-map-location'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/hotel-info/${hotelId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })


    const handleSaveMapLocation = async () => {
        setLoading(true);
    
        // Regex for validating Google Maps embed URL
        const googleMapsEmbedUrlPattern = /^https:\/\/www\.google\.com\/maps\/embed\?pb=.+/;
        
        if (!location) {
            toast.error("Please provide a location");
            setLoading(false);
            return;
        }
    
        if (!googleMapsEmbedUrlPattern.test(location)) {
            toast.error("Please provide a valid Google Maps embed URL");
            setLoading(false);
            return;
        }
    
        const data = {
            locationSRC: location,
        };
        
        formData.append('data', JSON.stringify(data));
    
        try {
            const response = await axios.patch(`${BASEURL}/partner/update-hotel-info/${hotelId}`, formData, {
                headers: {
                    Authorization: localStorage.getItem("token"),
                },
            });
            refetch();
            toast.success("Hotel Map Location updated successfully");
            setLocation("");
            setLoading(false);
            return response.data;
        } catch (error) {
            toast.error("Map Location Update Failed", {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            setLoading(false);
            console.error(error.response?.data?.message || error.message);
        }
    };
    
   
    if(isLoading){
        return <Loader></Loader>
    }
    // console.log(mapLocationData?.data?.locationSRC)
    return (
        <div className='bg-white p-5 rounded-md shadow-md mt-3'>
            <div className="ll">
                <h4 className='text-md font-bold mb-2'>Update Hotel Map Location (URL)</h4>
            </div>
            <div className="relative">
                <input
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    name="facility"
                    type="url"
                    placeholder="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.7297544220996!2d90.40193357373224!3d23.792635887156568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c419a421d7c3%3A0xf3e1145be10849d5!2sUnited%20Saud%20Group!5e0!3m2!1sen!2sbd!4v1726048853799!5m2!1sen!2sbd"
                    className="input input-md outline-none w-full pr-16"
                />
                <button
                    onClick={handleSaveMapLocation}
                    className="bg-green-500 hover:bg-green-600 text-white absolute top-0 right-0 px-6 h-full text-md font-semibold uppercase rounded-l-none rounded-md cursor-pointer"
                >
                    {loading ? "Uploading.." : "Update Now"}
                </button>
            </div>
            <div className=" mt-5 rounded-md  w-full">
                <iframe
                    src={mapLocationData?.data?.locationSRC ? mapLocationData?.data?.locationSRC : defaultLocation}
                    width={`100%`}
                    height={250}
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
    )
}

export default MapLocation