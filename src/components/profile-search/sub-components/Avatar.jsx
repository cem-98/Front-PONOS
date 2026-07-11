import { avatarColors } from "../data/constants";

export default function Avatar({ name, index, size = "md" }) {
  const { bg, text } = avatarColors[index % avatarColors.length];
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const sizeClass =
    size === "lg"
      ? "w-16 h-16 rounded-2xl text-xl"
      : "w-12 h-12 rounded-xl text-base";

  return (
    <div
      className={`shrink-0 flex items-center justify-center font-bold ${sizeClass} ${bg} ${text}`}
    >
      {initials}
    </div>
  );
}
