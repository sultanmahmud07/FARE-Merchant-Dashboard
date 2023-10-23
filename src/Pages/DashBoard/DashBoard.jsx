import React, { PureComponent } from 'react';

import { Link } from 'react-router-dom';
import { BarChart, Bar,  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, PieChart, Pie, LineChart, ComposedChart, Scatter, Line } from 'recharts';
import TopItems from './TopItems/TopItems';
import YearlyChartDesign from './YearlyChartDesign/YearlyChartDesign';


const DashBoard = () => {

    // this data for fast and secound chart 
    const weeklySelData = [
        {
            name: 'Page A',
            uv: 2000,
            pv: 2400,
            amt: 2400,
        },
        {
            name: 'Page B',
            uv: 3000,
            pv: 1398,
            amt: 2210,
        },
        {
            name: 'Page C',
            uv: 2400,
            pv: 9800,
            amt: 2290,
        },
        {
            name: 'Page D',
            uv: 2780,
            pv: 3908,
            amt: 2000,
        },
        {
            name: 'Page E',
            uv: 1890,
            pv: 4800,
            amt: 2181,
        },
        {
            name: 'Page F',
            uv: 2390,
            pv: 3800,
            amt: 2500,
        },
        {
            name: 'Page G',
            uv: 3490,
            pv: 4300,
            amt: 2100,
        },
    ];
    const weeklyProfitData = [
        {
            name: 'Page A',
            uv: 4000,
            pv: 2400,
            amt: 2400,
        },
        {
            name: 'Page B',
            uv: 3000,
            pv: 1398,
            amt: 2210,
        },
        {
            name: 'Page C',
            uv: 2000,
            pv: 9800,
            amt: 2290,
        },
        {
            name: 'Page D',
            uv: 2780,
            pv: 3908,
            amt: 2000,
        },
        {
            name: 'Page E',
            uv: 1890,
            pv: 4800,
            amt: 2181,
        },
        {
            name: 'Page F',
            uv: 2390,
            pv: 3800,
            amt: 2500,
        },
        {
            name: 'Page G',
            uv: 3490,
            pv: 4300,
            amt: 2100,
        },
    ];

    const data = [
        {
            name: 'Page A',
            uv: 4000,
            pv: 2400,
            amt: 2400,
        },
        {
            name: 'Page B',
            uv: 3000,
            pv: 1398,
            amt: 2210,
        },
        {
            name: 'Page C',
            uv: 2000,
            pv: 9800,
            amt: 2290,
        },
        {
            name: 'Page D',
            uv: 2780,
            pv: 3908,
            amt: 2000,
        },
        {
            name: 'Page E',
            uv: 1890,
            pv: 4800,
            amt: 2181,
        },
        {
            name: 'Page F',
            uv: 2390,
            pv: 3800,
            amt: 2500,
        },
        {
            name: 'Page G',
            uv: 3490,
            pv: 4300,
            amt: 2100,
        },
    ];

    // this data for 3d chart 
    const data01 = [
        { name: 'Group A', value: 400 },
        { name: 'Group B', value: 300 },
        { name: 'Group C', value: 300 },
        { name: 'Group D', value: 200 },
        { name: 'Group E', value: 278 },
        { name: 'Group F', value: 189 },
    ];

    const data02 = [
        { name: 'Group A', value: 2400 },
        { name: 'Group B', value: 4567 },
        { name: 'Group C', value: 1398 },
        { name: 'Group D', value: 9800 },
        { name: 'Group E', value: 3908 },
        { name: 'Group F', value: 4800 },
    ];
    // this data for 3d chart 
    const circleData = [
        { name: 'Group A', value: 400 },
        { name: 'Group B', value: 300 },
        { name: 'Group C', value: 300 },
        { name: 'Group D', value: 200 },
        { name: 'Group E', value: 278 },
        { name: 'Group F', value: 189 },
    ];

    const optiondata = [
        {
            name: 'Page A',
            uv: 4000,
            pv: 2400,
            amt: 2400,
        },
        {
            name: 'Page B',
            uv: 3000,
            pv: 1398,
            amt: 2210,
        },
        {
            name: 'Page C',
            uv: 2000,
            pv: 9800,
            amt: 2290,
        },
        {
            name: 'Page D',
            uv: 2780,
            pv: 3908,
            amt: 2000,
        },
        {
            name: 'Page E',
            uv: 1890,
            pv: 4800,
            amt: 2181,
        },
        {
            name: 'Page F',
            uv: 2390,
            pv: 3800,
            amt: 2500,
        },
        {
            name: 'Page G',
            uv: 3490,
            pv: 4300,
            amt: 2100,
        },
    ];




    


    // multipol data 
    // const multipleChartdata = [
    //     {
    //         name: 'Page A',
    //         uv: 4000,
    //         pv: 2400,
    //         amt: 2400,
    //     },
    //     {
    //         name: 'Page B',
    //         uv: 3000,
    //         pv: 1398,
    //         amt: 2210,
    //     },
    //     {
    //         name: 'Page C',
    //         uv: 2000,
    //         pv: 9800,
    //         amt: 2290,
    //     },
    //     {
    //         name: 'Page D',
    //         uv: 2780,
    //         pv: 3908,
    //         amt: 2000,
    //     },
    //     {
    //         name: 'Page E',
    //         uv: 1890,
    //         pv: 4800,
    //         amt: 2181,
    //     },
    //     {
    //         name: 'Page F',
    //         uv: 2390,
    //         pv: 3800,
    //         amt: 2500,
    //     },
    //     {
    //         name: 'Page G',
    //         uv: 3490,
    //         pv: 4300,
    //         amt: 2100,
    //     },
    // ];


    return (
        <>
            <div className="mt-4 text-gray-600">
                <TopItems></TopItems>
                <div className="grid grid-cols-2 my-5 gap-4">
                    <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-xl">
                        <div>
                            <span className="text-sm font-semibold">Weekly Sales</span>
                            <h6 className="font-bold flex items-end gap-3 text-gray-600 text-4xl py-3"><span>0.00 </span> <span className='text-sm'>BDT</span></h6>
                        </div>
                        <div className="h-24 w-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart width={150} height={40} data={weeklySelData}>
                                    <Bar dataKey="uv" fill="#246a73" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-xl">
                        <div>
                            <span className="text-sm font-semibold">Monthly seles</span>
                            <h6 className="font-bold flex items-end gap-3 text-gray-600 text-4xl py-3"><span>0.00 </span> <span className='text-sm'>BDT</span></h6>
                        </div>
                        <div className="h-24 w-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart width={150} height={40} data={weeklyProfitData}>
                                    <Bar dataKey="uv" fill="#368f8b" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    {/* <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-xl">
                        <div>
                            <span className="text-sm font-semibold">Total Order</span>
                            <h6 className="font-bold flex items-end gap-3 text-gray-600 text-4xl py-3"><span>44K</span> <span className='text-sm'>BDT</span></h6>
                        </div>
                        <div className="h-24 w-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    width={500}
                                    height={400}
                                    data={data}
                                    margin={{
                                        top: 10,
                                        right: 30,
                                        left: 0,
                                        bottom: 0,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div> */}
                    {/* <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-xl">
                        <div>
                            <span className="text-sm font-semibold">Total Order</span>
                            <h6 className="font-bold flex items-end gap-3 text-gray-600 text-4xl py-3"><span>44K</span> <span className='text-sm'>BDT</span></h6>
                        </div>
                        <div className="h-24 w-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart width={300} height={100} data={optiondata}>
                                    <Line type="monotone" dataKey="pv" stroke="#8884d8" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div> */}
                    {/* <div className="bg-white flex justify-between items-center p-4 shadow-md rounded-sm">
                        <div>
                            <span className="text-sm font-semibold">Total Order</span>
                            <h6 className="font-bold text-gray-600 text-4xl py-2">58.4K</h6>
                        </div>
                        <div className="h-24 w-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    width={500}
                                    height={300}
                                    data={data}
                                    margin={{
                                        top: 5,
                                        right: 30,
                                        left: 20,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="pv" fill="#8884d8" />
                                    <Bar dataKey="uv" fill="#82ca9d" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div> */}
                </div>



                {/*<<<<<<<< Yearly Calculate charte here >>>>>>>>>> */}
                <div className="bg-white my-5 rounded-md shadow-md ">
                    <h3 className="px-5 py-4 mb-5 add_h_d_heater bg-[#F9FAFD]"><span className="text-sm text-gray-700 font-bold">Last 1 Year Orders</span></h3>
                    <div className="grid grid-cols-1 p-5 gap-4 h-96 w-full">
                        <YearlyChartDesign></YearlyChartDesign>
                    </div>
                </div>


                {/*<<<<<<<< Bottom tow  charte here >>>>>>>>>> */}
                <div className="grid grid-cols-1 md:grid-cols-2 my-5 gap-5">

                    {/* bottom big chart  */}
                    <div className="bg-white  p-4 rounded-xl">
                        <div className=" w-full">
                            <span className="text-sm">Market Share</span>
                            {/* <h6 className="font-bold text-black text-4xl py-2">58.4K</h6> */}
                        </div>
                        <div className="flex w-full justify-center items-center">
                            <span></span>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart width="100%" height="100%">
                                        <Pie width="100%" height="100%"
                                            dataKey="value"
                                            isAnimationActive={false}
                                            data={data01}
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={80}
                                            fill="#8884d8"
                                            label
                                        />
                                        <Pie dataKey="value" data={data02} cx={500} cy={200} innerRadius={40} outerRadius={80} fill="#82ca9d" />
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                    {/* bottom big chart  */}
                    <div className="bg-white  p-4 rounded-xl">
                        <div className=" w-full">
                            <span className="text-sm">Total Order</span>
                            {/* <h6 className="font-bold text-black text-4xl py-2">58.4K</h6> */}
                        </div>
                        <div className="flex w-full justify-center items-center">
                            <span></span>
                            <div className="h-64 w-full">

                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart
                                        width={500}
                                        height={400}
                                        data={data}
                                        margin={{
                                            top: 20,
                                            right: 20,
                                            bottom: 20,
                                            left: 20,
                                        }}
                                    >
                                        <CartesianGrid stroke="#f5f5f5" />
                                        <XAxis dataKey="name" scale="band" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Area type="monotone" dataKey="amt" fill="#8884d8" stroke="#8884d8" />
                                        <Bar dataKey="pv" barSize={20} fill="#413ea0" />
                                        <Link type="monotone" dataKey="uv" stroke="#ff7300" />
                                        <Scatter dataKey="cnt" fill="red" />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default DashBoard;