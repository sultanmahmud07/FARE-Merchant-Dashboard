import React from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';

const BlogsDetailsPage = () => {
    const hotelId = localStorage.getItem("hotelId")
    const { slag } = useParams()
    // console.log( slag)
    // <<<<<<<<<  Partner Blog Details Data Recived function here  >>>>>>>>>>
    const { data: singleBlogData = [], isLoading } = useQuery({
        queryKey: ['singleBlogData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-blog-details/${slag}`,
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
    console.log(singleBlogData?.data[0])
    const { images, title, description } = singleBlogData?.data[0]
    return (
        <div className=' bg-white shadow-md'>
            <div className="p-5">
                <div className="">
                    <div className="top w-full">
                        <img className='w-full' src={images[0].image} alt="" />
                    </div>
                    <div className="flex items-center gap-5 py-5">
                        {
                            images?.map((imageData, i) => {
                                return (
                                    <div key={i} className="image w-32">
                                        <img className='w-full' src={imageData?.image} alt="image" />
                                    </div>
                                )
                            })
                        }
                    </div>
                    <h1 className='text-black text-xl font-semibold'>{title}</h1>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    )
}

export default BlogsDetailsPage