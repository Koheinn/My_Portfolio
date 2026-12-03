import { useState } from 'react';
import { motion } from 'framer-motion';
import { architectureNodes, architectureEdges } from '../data';

export default function Ecosystem() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section id="architecture" className="section-shell border-y border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl mb-14"
        >
          <p className="section-label mb-3">Systems</p>
          <h2 className="text-4xl md:text-5xl text-ink mb-4">Product architecture</h2>
          <p className="text-lg text-muted">
            How I structure modern apps — clients, APIs, data, and deployable infrastructure. Hover a node to trace the flow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="panel p-4 md:p-8 overflow-x-auto"
        >
          <div className="relative min-w-[860px] h-[520px] md:h-[560px]">
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {architectureEdges.map((edge, idx) => {
                const sourceNode = architectureNodes.find((n) => n.id === edge.source);
                const targetNode = architectureNodes.find((n) => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;
                const isActive = hoveredNode === edge.source || hoveredNode === edge.target;
                return (
                  <line
                    key={idx}
                    x1={`${sourceNode.x}%`}
                    y1={`${sourceNode.y}%`}
                    x2={`${targetNode.x}%`}
                    y2={`${targetNode.y}%`}
                    stroke={isActive ? '#0F766E' : '#D8DCE3'}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>

            {architectureNodes.map((node) => (
              <motion.button
                type="button"
                key={node.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <span
                  className={`block px-3.5 py-2 text-sm font-medium border transition-all duration-300 whitespace-nowrap ${
                    hoveredNode === node.id
                      ? 'bg-teal text-paper border-teal shadow-lift'
                      : 'bg-paper text-ink border-line hover:border-teal/50'
                  }`}
                >
                  {node.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
