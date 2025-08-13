export default function PossibleReasons(){
    const reasons = ["Invalid Routing Number", "Bank account is closed", "Temporary bank server issue"]

    return <div className="w-full rounded-xl border p-5 space-y-3">
        <h1 className="font-semibold">Possible Reasons</h1>
        <div className="space-y-2">
            {reasons.map(item => (
                <div className="flex items-center gap-1">
                    <span><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.50016 2.40527L13.7452 6.41444C14.5847 7.20679 15.1565 8.21649 15.3883 9.31581C15.6202 10.4151 15.5016 11.5547 15.0476 12.5904C14.5936 13.626 13.8245 14.5113 12.8377 15.1341C11.851 15.7569 10.6908 16.0894 9.50391 16.0894C8.31705 16.0894 7.15686 15.7569 6.17008 15.1341C5.1833 14.5113 4.41427 13.626 3.96026 12.5904C3.50625 11.5547 3.38766 10.4151 3.61949 9.31581C3.85132 8.21649 4.42315 7.20679 5.26266 6.41444L9.50016 2.40527Z" stroke="#009689" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    <p className="text-stone-500">{item}</p>
                </div>
            ))}
        </div>
    </div>
}