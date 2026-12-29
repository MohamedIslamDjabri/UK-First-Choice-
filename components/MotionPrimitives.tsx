'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'down':
      return { x: 0, y: -distance };
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  direction?: RevealDirection;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.52,
  y = 18,
  direction = 'up',
}: FadeInProps) {
  const offset = getOffset(direction, y);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  direction?: RevealDirection;
}

export function HeroReveal({
  children,
  className,
  delay = 0,
  duration = 0.58,
  y = 18,
  direction = 'up',
}: HeroRevealProps) {
  const offset = getOffset(direction, y);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AccentRuleProps {
  className?: string;
  delay?: number;
  mode?: 'mount' | 'inView';
}

export function AccentRule({
  className,
  delay = 0.12,
  mode = 'inView',
}: AccentRuleProps) {
  const sharedClass = cn('block h-[3px] w-14 bg-bright-orange origin-left rounded-full', className);

  if (mode === 'mount') {
    return (
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.4 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay, ease: ARCHITECTURAL_EASE }}
        className={sharedClass}
      />
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: ARCHITECTURAL_EASE }}
      className={sharedClass}
    />
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.04,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  direction?: RevealDirection;
}

export function StaggerItem({
  children,
  className,
  y = 18,
  duration = 0.5,
  direction = 'up',
}: StaggerItemProps) {
  const offset = getOffset(direction, y);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration, ease: ARCHITECTURAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  mode?: 'mount' | 'inView';
}

export function ImageReveal({
  children,
  className,
  delay = 0.08,
  mode = 'inView',
}: ImageRevealProps) {
  if (mode === 'mount') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 1.035 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
        className={cn('overflow-hidden', className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.68, delay, ease: ARCHITECTURAL_EASE }}
      className={cn('overflow-hidden', className)}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className,
  offset = 18,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.035, 1.06]);

  return (
    <div ref={containerRef} className={cn('relative overflow-hidden', className)}>
      <motion.div
        style={{ y, scale }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
