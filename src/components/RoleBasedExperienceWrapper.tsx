"use client";

import dynamic from "next/dynamic";

const RoleBasedExperience = dynamic(() => import("@/components/RoleBasedExperience"), { 
  ssr: false 
});

export default function RoleBasedExperienceWrapper() {
  return <RoleBasedExperience />;
}
