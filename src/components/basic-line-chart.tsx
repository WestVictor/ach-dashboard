import { formatCurrency } from '@/utils/helpers';
import { LineChart } from '@mui/x-charts/LineChart';

export default function TransactionTrendChart({ dateData, revenueData }: { dateData: string[], revenueData: number[] }) {
  return (
    <div>
        <div className='font-bold'>Transaction Trend <span className='font-normal'>(Last 30 Days)</span></div>
      
      <LineChart
        xAxis={[
          { 
            data: dateData,
            scaleType: 'point',
            label: 'Time Period',
            labelStyle: {
              fontSize: 12,
              // fill: '#666',
              fontWeight: 'bold'
            },
            tickLabelStyle: {
              fontSize: 10,
              // fill: '#666',
              fontWeight: 'bold'
            }
          }
        ]}
        yAxis={[
          {
            data: [500, 2000, 5000, 10000, 12000],
            valueFormatter: (value: number) => `$${value.toLocaleString()}`,
            // label: 'Amount ($)',
            // labelStyle: {
            //   fontSize: 12,
            //   fill: '#666',
            //   fontWeight: 'bold'
            // },
            tickLabelStyle: {
              fontSize: 10,
              // fill: '#666',
              fontWeight: 'bold'
            }
          }
        ]}
        series={[
          {
            data: revenueData,
            // area: true,
            valueFormatter: (value) => formatCurrency(value || 0),
            color: '#009689',
            showMark: false,
          },
        ]}
        height={400}
        grid={{ vertical: false, horizontal: true }}
        // margin={{ top: 20, right: 30, left: 60, bottom: 60 }}
        sx={{
          fontFamily: (theme) => theme.typography.fontFamily,
          '.MuiChartsAxis-tickLabel': {
            fontSize: 12,
            fontWeight: 500,
          },
          '.MuiChartsAxis-label': {
            fontSize: 14,
            fontWeight: 'bold',
          },
          '.MuiChartsAxis-line': {
            stroke: '#d3d3d3',
          },
          '.MuiChartsAxis-tick': {
            stroke: '#d3d3d3',
          },
          '.MuiChartsGrid-line': {
            stroke: '#f0f0f0',
          },
        }}
      />
    </div>
  );
}