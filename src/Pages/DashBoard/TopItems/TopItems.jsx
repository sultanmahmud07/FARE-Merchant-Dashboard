import { BsFillBookmarkCheckFill } from 'react-icons/bs';
// import { IoFlashOutline } from 'react-icons/io';
const TopItems = () => {
    const items = [
        {
            id: 1,
            title: 'Visits',
            icon: <BsFillBookmarkCheckFill />,
            color: "#ade8f4"
        },
        {
            id: 2,
            title: 'Visits',
            icon: <BsFillBookmarkCheckFill />,
            color: "#4ADF97"
        },
        {
            id: 3,
            title: '#FDBF6C',
            icon: <BsFillBookmarkCheckFill />,
            color: "#FCBE6B"
        },
        {
            id: 4,
            title: 'Visits',
            icon: <BsFillBookmarkCheckFill />,
            color: "#f8edeb"
        },
    ]
    console.log(items.color)
    return (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-5'>
            {
                items.map(item => {
                    return (
                        <div key={item.id} className={`flex items-center bg-[${item.color}] shadow justify-around gap-3 rounded-2xl p-4 bg-${item.color}`}>
                            <div className=" text-black font-semibold text-2xl">
                                {item.icon}
                            </div>
                            <div className="">
                                <p className='text-sm'>{item.title}</p>
                                <span className='text-sm font-semibold'>200K</span>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default TopItems;