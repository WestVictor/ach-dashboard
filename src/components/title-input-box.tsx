export default function TitleInputBox({ title, input }: { title: string, input: string | React.ReactNode }){
    return <div className="space-y-2">
        <p className="capitalize text-stone-400 text-sm">{title}</p>
        <div className="bg-stone-50 rounded-lg w-full px-5 py-3 capitalize">{input}</div>
    </div>
}