import { Customer } from "@/pages/CustomerPages/interface/customer-interface";;

export function formatCurrency(number: number) {
    const isNegative = number < 0;

    const absoluteNumber = Math.abs(number);
    
    // Format the number as currency
    const formattedNumber = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(absoluteNumber);
    
    return isNegative ? `-${formattedNumber}` : formattedNumber;
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function formatDate(timestamp: string | Date, withYear=false, shortHand=false){
    timestamp = timestamp.toLocaleString()
    
    const match = timestamp.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (match && !shortHand) {
        const [_, year, month, day] = match;
        return withYear ? `${months[+month - 1]} ${day}, ${year}` : `${months[+month - 1].slice(0,3)} ${day}`
    } 

    if (match && shortHand){
      const [_, year, month, day] = match;
      return `${month}/${day}/${year.slice(2)}`
    }
    return timestamp
}

export function formatDateDayMonth(timestamp: string | Date, withYear=false){
    timestamp = timestamp.toLocaleString()

    const match = timestamp.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);

    if (match) {
        const [_, month, day, year] = match;
        return withYear ? `${months[+month - 1]} ${day}, ${year}` : `${months[+month - 1].slice(0,3)} ${day}`
    } 
    return timestamp
}

export function formatDateForInput(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatTime(timestamp: string | Date): string {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes.toString().padStart(2, '0');

  return `${formattedHours}:${formattedMinutes} ${ampm}`;
}

export function maskAccountInfo(input: string | number): string {
  const str = input.toString();

  return str.replace(/\d{5,}/g, (match) => {
    return 'XXXX' + "-" + match.slice(-4);
  });
}


export const handleCustomerEmailToName = (email: string, customerDetails: Customer[]): string | undefined => {
    const match = customerDetails?.find((item: Customer) => item.email === email)
    return match?.name
}

export const handleCustomerEmailToBankInfo = (email: string, customerDetails: Customer[]): string | undefined => {
    const match = customerDetails?.find((item: Customer) => item.email === email)
    return match?.bankName
}

export const handleDateRange = (startDate: Date, endDate: Date, target: Date): boolean => {
  const startDateTimeInSeconds = new Date(formatDateString(startDate)).getTime()
  const endDateTimeInSeconds = new Date(formatDateString(endDate)).getTime()
  
  const targetTime = target.toString().match(/\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])/)
  if (targetTime === null) return false

  const targetTimeInSeconds = new Date(formatDateString(new Date(targetTime[0]))).getTime()

  if (startDateTimeInSeconds === endDateTimeInSeconds){
    if (startDateTimeInSeconds === targetTimeInSeconds){
      return true
    } 
    return false
  } 
  
  if (startDateTimeInSeconds <= targetTimeInSeconds && endDateTimeInSeconds >= targetTimeInSeconds){
    return true
  }

  return false
}

export const formatDateString = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1 < 10 ? '0' : ''}${date.getMonth() + 1}-${date.getDate() < 10 ? '0' : ''}${date.getDate()}`
export const formatDateStringUS = (date: Date) => `${date.getMonth() + 1 < 10 ? '0' : ''}${date.getMonth() + 1}/${date.getDate() < 10 ? '0' : ''}${date.getDate()}/${date.getFullYear()}`