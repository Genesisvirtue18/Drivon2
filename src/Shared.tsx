import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`relative z-50 flex items-center gap-3 ${light ? "text-white" : "text-[#111]"}`}
      aria-label="DriveOn Trafikskola, startsida"
    >
      <img
        src="https://driveontrafikskola.com/images/logo1.png"
        alt=""
        aria-hidden="true"
        className={`h-9 w-auto object-contain ${light ? "brightness-0 invert" : "brightness-0"}`}
      />
    </Link>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 34,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
