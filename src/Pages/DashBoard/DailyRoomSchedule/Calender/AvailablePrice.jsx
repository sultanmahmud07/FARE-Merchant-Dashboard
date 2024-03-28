import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../../../context/AuthProvider';

const AvailablePrice = ({ selectedRoom, daysInMonth }) => {
    const { inputDay, setinputDay } = useContext(AuthContext);
    const { basePrice, setBasePrice } = useContext(AuthContext);
    const { discount, setDiscount } = useContext(AuthContext);
    const { netPrice, setNetPrice } = useContext(AuthContext);

    useEffect(() => {
        // Calculate discount automatically when base price or net price changes
        calculateDiscount(basePrice, netPrice);
    }, [basePrice, netPrice]);

    const handleBasePriceChange = (e) => {
        const price = parseFloat(e.target.value);
        setBasePrice(price);
        // Calculate net price automatically when base price changes
        calculateNetPrice(price, discount);
    };

    const handleDiscountChange = (e) => {
        const discountValue = parseFloat(e.target.value);
        setDiscount(discountValue);
        // Calculate net price automatically when discount changes
        calculateNetPrice(basePrice, discountValue);
    };

    const handleNetPriceChange = (e) => {
        const price = parseFloat(e.target.value);
        setNetPrice(price);
        // Calculate discount automatically when net price changes
        calculateDiscount(basePrice, price);
    };

    const calculateNetPrice = (price, discountValue) => {
        const discountedPrice = price - (price * discountValue) / 100;
        setNetPrice(discountedPrice);
    };

    const calculateDiscount = (price, netPrice) => {
        if (price !== 0) {
            const calculatedDiscount = ((price - netPrice) / price) * 100;
            setDiscount(calculatedDiscount);
        }
    };

    const handleinputDayChange = (event) => {
        setinputDay(event.target.value);
    };

    return (
        <div className="grid grid-cols-4 gap-2 border-t bg-green-200 p-2 shadow-md rounded">
            <div className="form-control w-full">
                <label className="label">
                    <span className="label-text">Available</span>
                </label>
                <input
                    className='input input-sm input-bordered w-full'
                    type="number"
                    min="1"
                    max={daysInMonth}
                    placeholder='enter room'
                    // defaultValue={selectedRoom?.available}
                    onChange={handleinputDayChange}
                />
            </div>
            <div className="form-control w-full">
                <label className="label">
                    <span className="label-text">Base Rate</span>
                </label>
                <input
                    name="base_price"
                    required
                    type="number"
                    placeholder="0.00 BDT"
                    className="input input-sm input-bordered w-full"
                    value={basePrice}
                    onChange={handleBasePriceChange}
                />
            </div>
            <div className="form-control w-full">
                <label className="label">
                    <span className="label-text font-semibold">Net Price</span>
                </label>
                <input
                    name="net_price"
                    required
                    type="number"
                    placeholder="0.00"
                    className="input font-bold input-sm input-bordered w-full"
                    value={netPrice}
                    onChange={handleNetPriceChange}
                />
            </div>
            <div className="form-control w-full">
                <label className="label">
                    <span className="label-text">Discount (%)</span>
                </label>
                <input
                    name="discount"
                    required
                    type="number"
                    placeholder="0 %"
                    className="input input-sm input-bordered w-full"
                    value={discount}
                    onChange={handleDiscountChange}
                />
            </div>
        </div>
    )
}

export default AvailablePrice;
