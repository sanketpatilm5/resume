import { SocialIcons } from "./SocialIcons";

export function HeroLinks() {
  return (
    <aside className="hero-links" aria-label="Social links">
      <SocialIcons className="social-icons hero-social-icons" showEmail />
    </aside>
  );
}
