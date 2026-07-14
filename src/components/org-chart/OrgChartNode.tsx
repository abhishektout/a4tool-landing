import { Handle, Position } from '@xyflow/react';
import React from 'react';
import Image from 'next/image';

interface OrgChartNodeData {
  name: string;
  role: string;
  imageUrl: string;
}

export default function OrgChartNode({ data }: { data: OrgChartNodeData }) {
  return (
    <div className="relative flex flex-col items-center justify-center p-5 w-[280px] bg-card border-2 border-border-muted rounded-2xl shadow-md dark:shadow-lg transition-all hover:shadow-[0_8px_30px_-12px_rgba(146,64,14,0.3)] hover:-translate-y-1 hover:border-amber-600/50 group text-center">
      {/* Invisible Handles for connections */}
      <Handle type="target" position={Position.Top} className="!opacity-0 !border-0 !w-0 !h-0" />

      {/* Profile Image */}
      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border-muted group-hover:border-amber-500/50 transition-colors mb-3 shadow-sm relative">
        <Image
          src={data.imageUrl}
          alt={data.name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      {/* Details */}
      <div className="text-center">
        <h3 className="font-black text-base sm:text-lg text-foreground tracking-tight">{data.name}</h3>
        <p className="text-xs sm:text-sm text-text-muted font-bold uppercase tracking-widest mt-1">{data.role}</p>
      </div>

      <Handle type="source" position={Position.Bottom} className="!opacity-0 !border-0 !w-0 !h-0" />
    </div>
  );
}
