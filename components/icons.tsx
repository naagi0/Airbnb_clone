import {
  Trees, Fan, KeyRound, Utensils, Wifi, Briefcase, Car, Waves, Bath,
  PawPrint, Camera, ShieldOff, LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  trees: Trees, fan: Fan, key: KeyRound, utensils: Utensils, wifi: Wifi,
  briefcase: Briefcase, car: Car, waves: Waves, bath: Bath, "paw-print": PawPrint,
  camera: Camera, "shield-off": ShieldOff,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = iconMap[name] ?? Wifi;
  return <Cmp className={className} strokeWidth={1.5} />;
}
