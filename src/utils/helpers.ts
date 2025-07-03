import { emailRegex } from "./data";

export function formatCurrency(number: number) {
    const isNegative = number < 0;

    const absoluteNumber = Math.abs(number);
    
    // Format the number as currency
    const formattedNumber = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        // minimumFractionDigits: 2,
        // maximumFractionDigits: 2
    }).format(absoluteNumber);
    
    return isNegative ? `-${formattedNumber}` : formattedNumber;
}

export function formatDate(timestamp: string){
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const match = timestamp.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (match) {
        const [_, year, month, day] = match;
        return `${months[+month - 1].slice(0,3)} ${day}`
    } 
    return timestamp
}
