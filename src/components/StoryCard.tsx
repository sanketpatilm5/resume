import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type StoryCardProps = {
  chapter: string;
  story: string;
  meta: readonly string[];
  title: string;
  blurb: string;
  tags: readonly string[];
  org: string;
  index: number;
};

export function StoryCard({
  chapter,
  story,
  meta,
  title,
  blurb,
  tags,
  org,
  index,
}: StoryCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"],
  });

  const fromLeft = index % 2 === 0;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [fromLeft ? -56 : 56, 0],
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [fromLeft ? -2.5 : 2.5, 0],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    reduce ? [1, 1, 1] : [0, 0.7, 1],
  );
  const storyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, 0]);

  return (
    <motion.article
      ref={ref}
      className="story-card"
      style={{ x, rotate, opacity }}
    >
      <motion.p className="story-kicker" style={{ y: storyY, opacity }}>
        <span className="story-chapter">Chapter {chapter}</span>
        <span className="story-line">{story}</span>
      </motion.p>
      <div className="work-card story-card-body">
        <div className="work-meta">
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <h3>{title}</h3>
        <p>{blurb}</p>
        <div className="tag-row">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="work-org">{org}</p>
      </div>
    </motion.article>
  );
}
