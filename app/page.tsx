import { auth } from "@clerk/nextjs/server";
import Herosection from "./components/Home/herosection/Herosection";
import Navbar from "./components/Home/navbar/Navbar";
import Portals from "./components/Home/PortalsCard/Portals";
import { getRole } from "@/utils/roles";
import { redirect } from "next/navigation";

export default async function Home() {

  const { userId } = await auth();
  const role = await getRole();

  if (userId && role) {
    redirect(`/${role}`);
  }
  return (
    <div>
      <Navbar />
      <Herosection />
      <Portals />
    </div>
  );
}
