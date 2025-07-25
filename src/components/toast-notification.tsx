import { useEffect } from 'react';
import { Bounce, ToastContainer, toast } from 'react-toastify';

export default function ToastNotifiction({ value }: { value: React.ReactNode | string}){
    const notify = () => toast(value)

    useEffect (() => {
        notify()
    }, [])

    return <ToastContainer
        position="top-right"
        autoClose={10000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
    />
}