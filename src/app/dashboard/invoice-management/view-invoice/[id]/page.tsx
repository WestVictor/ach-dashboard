import ViewInvoice from "@/pages/InvoicePages/ViewInvoice"
import { Types } from "mongoose"

export interface SearchParams {
    [key: string]: string | string[] | undefined
}

export default async function Page({ params, searchParams }: { params: Promise<{ id: Types.ObjectId | string}>, searchParams: Promise<SearchParams> }) {
    const { id } = await params;
    const { download } = await searchParams;

    return (
        <ViewInvoice id={id} download={download} />
    );
}