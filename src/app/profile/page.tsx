"use client";
import { useSession } from "next-auth/react";
import React from "react";

const Profile = () => {
  const session = useSession();
  console.log("session:", session);
  return <div>{session?.data?.user?.name}</div>;
};

export default Profile;
