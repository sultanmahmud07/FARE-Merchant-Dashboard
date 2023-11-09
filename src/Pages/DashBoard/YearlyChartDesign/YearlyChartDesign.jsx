import React, { PureComponent } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    {
        name: 'Jan',
        uv: 4000,
        TK: 2400,
        amt: 2400,
    },
    {
        name: 'Feb',
        uv: 3000,
        TK: 5398,
        amt: 2210,
    },
    {
        name: 'March',
        uv: 2000,
        TK: 4800,
        amt: 2290,
    },
    {
        name: 'April',
        uv: 2780,
        TK: 3908,
        amt: 2000,
    },
    {
        name: 'May',
        uv: 1890,
        TK: 7800,
        amt: 2181,
    },
    {
        name: 'June',
        uv: 2390,
        TK: 3800,
        amt: 2500,
    },
    {
        name: 'July',
        uv: 3490,
        TK: 9300,
        amt: 2100,
    },
    {
        name: 'Aug',
        uv: 3490,
        TK: 8300,
        amt: 2100,
    },
    {
        name: 'Sep',
        uv: 3490,
        TK: 8800,
        amt: 2100,
    },
    {
        name: 'Oct',
        uv: 3490,
        TK: 6900,
        amt: 2100,
    },
    {
        name: 'Nov',
        uv: 3490,
        TK: 4300,
        amt: 2100,
    },
    {
        name: 'Dec',
        uv: 3490,
        TK:  6400,
        amt: 2100,
    },
];



const YearlyChartDesign = () => {
    return (
        <div>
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
                    barSize={20}
                >
                    <XAxis dataKey="name" scale="point" padding={{ left: 10, right: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <CartesianGrid strokeDasharray="3 3" />
                    <Bar dataKey="TK" fill="#44A0D8" background={{ fill: '#eee' }} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default YearlyChartDesign