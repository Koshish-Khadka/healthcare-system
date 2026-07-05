"use client";
import { Button } from "@/components/ui/button";
import { useClerk } from "@clerk/nextjs";


const Logoutbutton = () => {
  const { signOut } = useClerk();
  return (
    <div>
      <Button
        variant={"outline"}
        className="w-full flex items-center gap-2"
        onClick={() => signOut({ redirectUrl: "/sign-in" })}
      >
        <p>Logout</p>
      </Button>
    </div>
  );
};

export default Logoutbutton;
