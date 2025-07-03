import { dashboardRoute } from "@/utils/routeMap";
import { redirect } from "next/navigation";

export default async function Home() {
  redirect(dashboardRoute)
}