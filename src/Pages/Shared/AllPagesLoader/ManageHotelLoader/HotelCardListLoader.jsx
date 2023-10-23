import React from 'react'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const HotelCardListLoader = () => {
    return (
        <div>
            <SkeletonTheme baseColor="#55608059" highlightColor="#47A2D8">
                <div>
                <Skeleton  />
                </div>
                <p>
                    <Skeleton count={2} />
                </p>
            </SkeletonTheme>
        </div>
    )
}

export default HotelCardListLoader