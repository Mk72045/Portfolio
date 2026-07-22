import { motion } from "framer-motion";

// Signature visual: a distributed "node network" — a nod to cloud/distributed
// systems (Manoj's specialization) instead of a generic gradient blob.
// Nodes pulse gently and connecting lines draw in on load.

const nodes = [
  { x: 80, y: 90 }, { x: 260, y: 40 }, { x: 430, y: 120 }, { x: 610, y: 60 },
  { x: 150, y: 230 }, { x: 350, y: 260 }, { x: 540, y: 220 }, { x: 700, y: 190 },
  { x: 60, y: 380 }, { x: 240, y: 400 }, { x: 460, y: 380 }, { x: 640, y: 400 },
];

const edges = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7],
  [4, 5], [5, 6], [6, 7], [4, 8], [5, 9], [6, 10], [7, 11],
  [8, 9], [9, 10], [10, 11], [1, 4], [2, 5], [3, 6],
];

export default function NetworkBackground() {
  return (
    <svg
      viewBox="0 0 760 460"
      className="absolute inset-0 w-full h-full opacity-70"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <motion.line
          key={`e-${i}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#22D3B8"
          strokeWidth="1"
          strokeOpacity="0.18"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: i * 0.03, ease: "easeOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={`n-${i}`}
          cx={n.x}
          cy={n.y}
          r={i % 3 === 0 ? 4 : 2.5}
          fill={i % 4 === 0 ? "#F5A623" : "#22D3B8"}
          initial={{ opacity: 0.3, scale: 0.8 }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </svg>
  );
}
