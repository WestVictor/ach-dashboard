export default function ErrorMessage({errorMessage}:{errorMessage: string}){
    return <p className="text-red-800 text-xs mt-5">{errorMessage}</p>
}