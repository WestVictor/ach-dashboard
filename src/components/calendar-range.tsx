import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

import * as React from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { Calendar, DateRangePicker } from 'react-date-range';
import { useEffect } from 'react';

type CalendarRangeProps = React.ComponentProps<typeof Calendar>
type DateRangePickProps = React.ComponentProps<typeof DateRangePicker>

export default function CalendarRange(props: CalendarRangeProps){
    return <Calendar 
        className={`shadow-lg rounded-xl border-1 border-stone-300 ${props.className ?? ''}`}
        {...props}
    />
}

export function DateRangePick(props: DateRangePickProps){
    const [ selectionRange, setSelectionRange ] = React.useState({
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    })

    const handleSelectionRange = (range: any) => {
      console.log(range);
      setSelectionRange(range.selection)
    }
    
    return (
      <DateRangePicker
        ranges={[selectionRange]}
        onChange={handleSelectionRange}
      />
    )
}

export function BasicDatePicker() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer components={['DatePicker']}>
        <DatePicker label="Basic date picker" />
      </DemoContainer>
    </LocalizationProvider>
  );
}

