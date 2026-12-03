import { cn } from "@/lib/utils";

type RosetteProps = {
  className?: string;
};

const center = 200;
const rayCount = 16;

const star = Array.from({ length: rayCount }, (_, index) => {
  const radius = index % 2 === 0 ? 180 : 82;
  const angle = (Math.PI / rayCount) * index - Math.PI / 2;
  return `${center + radius * Math.cos(angle)},${center + radius * Math.sin(angle)}`;
}).join(" ");

const rays = Array.from({ length: 8 }, (_, index) => {
  const angle = (Math.PI / 4) * index;
  const x = center + 180 * Math.cos(angle);
  const y = center + 180 * Math.sin(angle);
  return `M200 200L${x} ${y}`;
}).join(" ");

export default function Rosette({ className }: RosetteProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("origin-center", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx={center} cy={center} r="180" opacity="0.6" />
      <circle cx={center} cy={center} r="132" opacity="0.4" />
      <circle cx={center} cy={center} r="84" opacity="0.3" />
      <path d={rays} opacity="0.35" />
      <polygon points={star} opacity="0.55" />
    </svg>
  );
}
