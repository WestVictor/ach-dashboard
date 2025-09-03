import { useEffect } from 'react';
import { Bounce, ToastContainer, toast } from 'react-toastify';

export default function ToastNotification({ value }: { value: React.ReactNode | string}){
    

    const notify = () => toast(value)

    useEffect (() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
        notify()
    }, [])

    return <ToastContainer
        position="top-right"
        autoClose={5000}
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