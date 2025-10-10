import { MonthlyStats } from '@/pages/DashboardPages/interfaces/stats-interface';
import { themeColour } from '@/utils/data';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Legend, Tooltip } from 'recharts';

export default function MonthlyStatChart ({ monthlyStats }: { monthlyStats: MonthlyStats[]}) {
  return(
    <div className='text-black'>
        <div className='font-bold mb-5'>Transaction Trend <span className='font-normal'>(Last 30 Days)</span></div>
        <LineChart width={600} height={300} data={monthlyStats} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid stroke="#f5f5f4" vertical={false} />
            <Line type="monotone" dataKey="revenue" stroke={themeColour} strokeWidth={2} name="Revenue per Day" />
            <XAxis dataKey="date" label={{ value: 'Time Period', position: 'bottom', fill: 'black' }} tick={{ fill: "black" }} />
            <YAxis width="auto" label={{ value: 'Revenue', position: 'insideLeft', angle: -90, fill: 'black'  }} tick={{ fill: "black" }} tickFormatter={(value) => `$${value}`} />
            <Legend align="right" wrapperStyle={{ color: "black" }} />
            <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]} />
        </LineChart>      
    </div>
  )

}