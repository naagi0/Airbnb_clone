import Image from "next/image";
import { listing, nearby } from "@/data/property";

export default function NearbySection() {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">More stays nearby</h3>
      <div className="grid grid-cols-3 gap-4">
        {nearby.map((n) => (
          <div key={n.title}>
            <div className="relative h-48 rounded-xl overflow-hidden mb-2">
              <Image src={n.src} alt={n.title} fill sizes="30vw" className="object-cover" />
            </div>
            <p className="text-sm font-medium truncate">{n.title}</p>
            <p className="text-sm text-textMuted">
              {listing.currency}{n.price.toLocaleString("en-IN")} · ★ {n.rating}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
