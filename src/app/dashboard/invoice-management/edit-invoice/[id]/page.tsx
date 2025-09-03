import CreateInvoice from "@/pages/InvoicePages/CreateInvoice"
import { Types } from "mongoose"

export default async function Page({ params }: { params: Promise<{ id: Types.ObjectId | string}>}){
    const { id } = await params

    return(
        <CreateInvoice id={id} />
    )
}