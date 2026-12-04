import { motion, useReducedMotion } from "framer-motion";
import type { Theme } from "../hooks/useTheme";

type TextRevealProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  theme?: Theme;
};

export function TextReveal({
  text,
  as: Tag = "h2",
  className,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        className="text-reveal"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.045, delayChildren: 0.05 },
          },
        }}
      >
        {words.map((word, index) => (
          <span className="text-reveal-word" key={`${word}-${index}`}>
            <motion.span
              className="text-reveal-inner"
              variants={{
                hidden: { y: "110%", opacity: 0, filter: "blur(8px)" },
                show: {
                  y: "0%",
                  opacity: 1,
                  filter: "blur(0px)",
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
