import { profile } from '../data';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {year} {profile.name}
        </p>
        <p className="text-sm text-muted">Software Engineer · {profile.location}</p>
        <div className="flex gap-5 text-sm font-medium">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-teal transition-colors">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-teal transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
