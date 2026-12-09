import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ThemeToggle />
    </footer>
  );
}
