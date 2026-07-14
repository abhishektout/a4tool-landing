"use client";

import React, { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
  Background,
  Controls,
  Edge,
  Node,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import OrgChartNode from './OrgChartNode';

// --- Sample Data ---
const initialNodes: Node[] = [
  { id: '1', type: 'org', data: { name: 'Varun kothari', role: 'Director', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }, position: { x: 0, y: 0 } },
  { id: '2', type: 'org', data: { name: 'Swati Kothari', role: 'CEO', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' }, position: { x: 0, y: 0 } },
  { id: '3', type: 'org', data: { name: 'Subham Prajapat', role: 'Team Lead', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704f' }, position: { x: 0, y: 0 } },
  { id: '4', type: 'org', data: { name: 'Abhishek Sen', role: 'Senior Software Engineer', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704g' }, position: { x: 0, y: 0 } },
  { id: '5', type: 'org', data: { name: 'Rajat Baghel', role: 'Senior Software Engineer', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704h' }, position: { x: 0, y: 0 } },
  { id: '6', type: 'org', data: { name: 'Nitesh Bagora', role: 'Senior Software Engineer', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704i' }, position: { x: 0, y: 0 } },
  { id: '7', type: 'org', data: { name: 'Manish Yadav', role: 'Senior Software Engineer', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704j' }, position: { x: 0, y: 0 } },
  { id: '8', type: 'org', data: { name: 'Himani Sharma', role: 'Senior QA Engineer', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704k' }, position: { x: 0, y: 0 } },
  { id: '9', type: 'org', data: { name: 'Swati', role: 'BDE', imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704k' }, position: { x: 0, y: 0 } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },

  // This edge tells the layout engine to place Himani (8) next to Subham (3),
  // but `hidden: true` means no visible line will be drawn from Swati (2).
  { id: 'e2-8', source: '2', target: '8', hidden: true },
  { id: 'e2-9', source: '1', target: '9', hidden: true },

  { id: 'e3-4', source: '3', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e3-6', source: '3', target: '6' },
  { id: 'e3-7', source: '3', target: '7' },
];

const nodeTypes = {
  org: OrgChartNode,
};

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 280;
const nodeHeight = 180;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction, ranker: 'tight-tree', nodesep: 50, ranksep: 90 });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    const newNode = { ...node };

    newNode.targetPosition = isHorizontal ? Position.Left : Position.Top;
    newNode.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

    // Shift dagre anchor point to React Flow top-left anchor point
    newNode.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };

    return newNode;
  });

  return { nodes: layoutedNodes, edges };
};

export default function OrgChart() {
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(initialNodes, initialEdges),
    []
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  return (
    <div className="w-full h-full relative overflow-hidden bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes as any}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        defaultEdgeOptions={{
          type: 'smoothstep',
          style: { stroke: '#92400e', strokeWidth: 2 }, // Amber-800 — visible on both light and dark
        }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
        className="bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(251,191,36,0.05),transparent_80%)]"
      >
        <Background gap={24} color="#d97706" size={1} />
        <Controls showInteractive={false} className="!bg-bg-card/80 !backdrop-blur-md border !border-border-muted !rounded-xl !overflow-hidden [&>button]:!bg-transparent [&>button]:!border-b [&>button]:!border-b-border-muted hover:[&>button]:!bg-border-muted/30 [&>button_svg]:!fill-foreground" />
      </ReactFlow>

      {/* Decorative Bottom Navigation */}

    </div>
  );
}
