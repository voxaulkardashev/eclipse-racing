import Image from "next/image";
import Link from "next/link";
import { adTiers, sponsors } from "@/lib/site";

type Tier = (typeof adTiers)[number];

/** Every slot in a tier, taken ones first, then the ones still for sale. */
function slotsFor(t: Tier) {
  const taken = sponsors.filter((s) => s.level === t.level);
  return Array.from({ length: Math.max(t.slots, taken.length) }, (_, i) => taken[i]);
}

/** The advert pages of the programme. `compact` is the cover's short preview. */
export default function Adverts({ tiers = adTiers, compact = false }: { tiers?: readonly Tier[]; compact?: boolean }) {
  return (
    <div className="ads">
      {tiers.flatMap((t) =>
        slotsFor(t).map((s, i) =>
          s ? (
            <div className={`ad ad--${t.span} ad--taken`} key={`${t.level}-${i}`}>
              <span className="ad__meta">{t.level}</span>
              {s.logo ? (
                <Image className="ad__logo" src={s.logo} alt={s.name} sizes="(max-width: 860px) 80vw, 40vw" />
              ) : (
                <span className="ad__title">{s.name}</span>
              )}
            </div>
          ) : (
            <div className={`ad ad--${t.span}`} key={`${t.level}-${i}`}>
              <span className="ad__meta">{compact ? `${t.level} · ${t.size}` : t.size}</span>
              <span className="ad__title">{t.span === "eighth" ? "Available" : "This space is available"}</span>
              {compact ? (
                <Link href="/sponsors/" className="ad__meta">
                  Advertising rates
                </Link>
              ) : (
                <span className="ad__meta">{t.level}</span>
              )}
            </div>
          ),
        ),
      )}
    </div>
  );
}
