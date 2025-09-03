import ProfilePage from "@/pages/UserPages/ProfilePage"

export default async function Page({ params }:{ params: Promise<{ id: string }> }){
    const { id } = await params
    return <ProfilePage id={id} />
}