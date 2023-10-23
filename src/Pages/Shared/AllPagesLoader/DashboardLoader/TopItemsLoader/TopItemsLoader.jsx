import React from 'react'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const TopItemsLoader = () => {
    return (
        <SkeletonTheme baseColor="#b6bdd136" highlightColor="#fff">
            <div className='flex items-center gap-5 p-2 shadow-md rounded-md bg-white'>
                <div className='w-1/3 flex flex-col gap-0 justify-center items-center'>
                    <Skeleton
                        circle 
                        // height="60%"
                        height={50}
                        width={50}
                        containerClassName="avatar-skeleton"
                    />
                    <Skeleton width={50} height={10} />
                </div>
                <div className='w-2/3'>
                    <Skeleton count={3}  height={10} />
                </div>
            </div>
        </SkeletonTheme>
    )
}

export default TopItemsLoader;