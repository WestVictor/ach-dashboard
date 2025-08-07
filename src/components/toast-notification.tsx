import { useEffect } from 'react';
import { Bounce, ToastContainer, toast } from 'react-toastify';

export default function ToastNotification({ value }: { value: React.ReactNode | string}){
    window.scrollTo({ top: 0, behavior: "smooth" })

    const notify = () => toast(value)

    useEffect (() => {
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