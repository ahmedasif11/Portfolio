import { FaFolder } from "react-icons/fa";

interface ProjectPlaceholderProps {
  title: string;
}

export default function ProjectPlaceholder({ title }: ProjectPlaceholderProps) {
  return (
    <div className="w-full h-full min-h-[200px] bg-gradient-to-br from-[var(--background)] to-[var(--background-elevated)] flex items-center justify-center border-b border-[var(--border)]">
      <div className="text-center p-6">
        <FaFolder className="text-5xl sm:text-6xl text-[var(--foreground-muted)]/30 mx-auto mb-3" />
        <p className="text-[var(--foreground-muted)]/60 text-sm font-medium">{title}</p>
      </div>
    </div>
  );
}
