import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ index, title, subtitle, status, href }) {
  const Wrapper = href ? 'a' : 'div';
  const linkProps = href
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="h-full"
    >
      <Wrapper
        {...linkProps}
        className="glass-panel glass-panel-hover aspect-video rounded-3xl p-7 md:p-8 group cursor-pointer transition-all duration-500 flex flex-col justify-between h-full"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            PROJECT_00{index + 1}
          </span>
          <div className="flex items-center gap-2">
            {status && (
              <span className="font-mono text-[10px] text-primary uppercase tracking-wider">
                {status}
              </span>
            )}
            <ArrowUpRight
              size={16}
              className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
            />
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-mono mb-1">
            {subtitle}
          </p>
          <h3 className="text-lg md:text-xl font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-500">
            {title}
          </h3>
        </div>
      </Wrapper>
    </motion.div>
  );
}
