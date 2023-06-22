import React, { useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';
import { MdAddchart } from 'react-icons/md';
import SliderCard from '../SliderCard/SliderCard';
import { toast } from 'react-hot-toast';
const sliderInfo = [
    {
        id: 1,
        title: "Coupple room with belconi",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPL94XqGNX-A2MlW9SeAAQyOnxA5KWMxo2WA&usqp=CAU",
        link: "https://www.pexels.com/search/hotels/",
        disc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis provident mollitia omnis dolorem pariatur ullam impedit et voluptatem eveniet doloribus!"
    },
    {
        id: 2,
        title: "Coupple room with belconi",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPL94XqGNX-A2MlW9SeAAQyOnxA5KWMxo2WA&usqp=CAU",
        link: "https://www.pexels.com/search/hotels/",
        disc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis provident mollitia omnis dolorem pariatur ullam impedit et voluptatem eveniet doloribus!"
    },
    {
        id: 3,
        title: "Coupple room with belconi",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPL94XqGNX-A2MlW9SeAAQyOnxA5KWMxo2WA&usqp=CAU",
        link: "https://www.pexels.com/search/hotels/",
        disc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis provident mollitia omnis dolorem pariatur ullam impedit et voluptatem eveniet doloribus!"
    },
    {
        id: 4,
        title: "Coupple room with belconi",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPL94XqGNX-A2MlW9SeAAQyOnxA5KWMxo2WA&usqp=CAU",
        link: "https://www.pexels.com/search/hotels/",
        disc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis provident mollitia omnis dolorem pariatur ullam impedit et voluptatem eveniet doloribus!"
    },
]

const LeftSlider = () => {
    const [addActive, setAddActive] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const handleAddSliderBtnActive = () => {
        setAddActive(true)
    }
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleSliderCancle = () => {
        setAddActive(false)
    }

    const handleAddSlider = (event) => {
        event.preventDefault()
        const form = event.target;
        const title = form.title.value;
        const img = form.image.value;
        const disc = form.disc.value;
        const link = form.link.value;
        const sliderData = {
            title,
            img,
            disc,
            link,
        }
        console.log(sliderData)
        toast.success("Your slider added!!")
        setAddActive(false)
    }

    return (
        <div className=''>

            {
                addActive ?
                    <form onSubmit={handleAddSlider} className="form w-full flex  shadow-md rounded-md p-5">
                        <div className="md:w-1/4 w-full mt-3">
                            <div className="flex items-center justify-center">
                                {/* <label htmlFor="image" className="mr-2">Select an image:</label> */}
                                <input
                                    type="file"
                                    id="image"
                                    name="image"
                                    accept="image/*"
                                    className="hidden input-fild bg-white"
                                    onChange={handleImageChange}
                                />
                                <div className="flex items-center justify-start flex-col gap-1 w-full h-full rounded-md">
                                    {previewImage ? (
                                        <img
                                            src={previewImage}
                                            alt="Selected Image"
                                            className="w-full h-full shadow mr-2 "
                                        />
                                    ) : (
                                        <span className="mr-2 text-xs font-semibold text-green-600"></span>
                                    )}
                                    {
                                        previewImage ?
                                            <span className='text-xs bg-green-300 py-1 px-2 rounded-xl cursor-pointer' onClick={() => document.getElementById('image').click()}>Change image</span>
                                            :
                                            <button
                                                type="button"
                                                className=" rounded-md text-4xl md:mt-2 px-12 py-12 flex items-center justify-center text-gray-500 bg-[#F9FAFD] border-dashed p-3"
                                                onClick={() => document.getElementById('image').click()}
                                            >
                                                <LuImagePlus />
                                            </button>
                                    }


                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-3/4 p-2 relative">
                            <div className="w-full flex gap-4 items-center">
                                <div className="w-full md:w-3/4">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Title</span>
                                        </label>
                                        <input name="title" type="text" placeholder="Enter your slider title" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 w-full">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">discripttion</span>
                                            </label>
                                            <textarea name='disc' className="textarea textarea-bordered w-full textarea-xs" placeholder="Description"></textarea>
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Link (optional)</span>
                                            </label>
                                            <textarea name='link' className="textarea textarea-bordered w-full textarea-xs" placeholder="Provite Your Link"></textarea>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-1/4 md:px-8 flex flex-col gap-2 mt-2 items-center justify-center">
                                    <button onClick={handleSliderCancle} type='button' className='btn btn-outline btn-error w-full btn-sm'>Cancle</button>
                                    <input type="submit" value="add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
                                </div>
                            </div>
                        </div>
                    </form>
                    :
                    <div className="flex items-center justify-start my-5">
                        <span onClick={handleAddSliderBtnActive} className='text-4xl text-gray-600 font-bold cursor-pointer shadow-md p-2 rounded'><MdAddchart /> </span>
                    </div>
            }
            <div className="mt-8">
                <h3 className='text-xl font-semibold text-gray-600'>Already added Slider !!</h3>
                <div className="flex flex-col gap-5">
                    {
                        sliderInfo.map((slider, i) => <SliderCard
                            key={i}
                            sliderInfo={slider}
                        ></SliderCard>)
                    }
                </div>
            </div>
        </div>
    )
}

export default LeftSlider