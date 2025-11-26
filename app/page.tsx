'use client';

import { useState } from 'react';
import Terminal from "@/components/Terminal";
import BootSequence from "@/components/BootSequence";
import ProfileCard from "@/components/ProfileCard";
import LayoutWrapper from "@/components/LayoutWrapper";

export default function Home() {
  const [isBooting, setIsBooting] = useState(true);

  if (isBooting) {
    return <BootSequence onComplete={() => setIsBooting(false)} />;
  }

  return (
    <LayoutWrapper>
      {/* Left Panel: Profile */}
      <div className="w-full md:w-[400px] border-r border-green-900/30 relative">
        <ProfileCard />
      </div>

      {/* Right Panel: Terminal */}
      <div className="flex-1 bg-black relative h-full overflow-hidden">
        <Terminal />
      </div>
    </LayoutWrapper>
  );
}
