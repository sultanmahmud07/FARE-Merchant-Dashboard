import React from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import BlogCard from './BlogsCard/BlogCard';
import Loader from '../../Shared/Loader/Loader';
import BASEURL from '../../../../Constants';

const ShowBlogs = () => {
    const { id } = useParams()
    
    const hotelSlag = localStorage.getItem("hotel_slag")

        // <<<<<<<<<  Partner blogs Data Recived function here  >>>>>>>>>>
        const { data: blogs = [], refetch, isLoading } = useQuery({
            queryKey: ['blogs'],
            queryFn: async () => {
                const response = await axios.get(`${BASEURL}/partner/partner-blogs/${'Partner'}/${hotelSlag}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization: "Bearer " + localStorage.getItem("token")
                        }
                    }
                )
                return response.data;
            }
        })
      
    

    if (isLoading) {
        return <Loader></Loader>
    }
    // console.log(blogs.data)
    return (
       <>
       {
        blogs?.data?.length > 0 ?
        <div className='bg-white h-screen my-4'>
        <div className="grid grid-cols-2 lg:grid-cols-5 w-full bg-[#EDF2F9] px-5 shadow-md py-2 mt-2">
            <div className="flex items-center gap-6">
                <h2 className='text-gray-600 text-sm font-bold'>SL No:</h2>
                <h2 className='text-gray-600 text-sm font-bold'>Images</h2>
            </div>
            <div className="">
                <h2 className='text-gray-600 text-sm font-bold'>Title</h2>
            </div>
            <div className="">
                <h2 className='text-gray-600 text-sm font-bold'>Discript</h2>
            </div>
            <div className="">
                <h2 className='text-gray-600 text-sm font-bold'>Data</h2>
            </div>
            <div className="flex items-center justify-around">
                <h2 className='text-gray-600 text-sm font-bold'>Creator</h2>
                <h2 className='text-gray-600 text-sm font-bold'>Status</h2>
            </div>
            {/* <div className="">
                <h2 className='text-gray-600 text-sm font-bold'>Status</h2>
            </div> */}
        </div>
        <div className=' flex flex-col gap-2 mt-2'>
            {
                blogs?.data.map((data, i) => <BlogCard
                    key={i}
                    index={i}
                    data={data}
                    refetch={refetch} >
                </BlogCard>)
            }
        </div>
    </div>
    : 
    <p className='text-center text-gray-300 font-bold text-3xl md:py-36'>No blog uploaded !</p>
       }
       </>
    )
}

export default ShowBlogs