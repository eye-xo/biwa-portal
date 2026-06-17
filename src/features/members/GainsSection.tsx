import type { GainsProfile } from "@/types";
import { Card } from "@/components/ui/Card";

const ROWS: { key: keyof GainsProfile; label: string }[] = [
  { key: "goals", label: "Goals" },
  { key: "accomplishments", label: "Accomplishments" },
  { key: "interests", label: "Interests" },
  { key: "networks", label: "Networks" },
  { key: "skills", label: "Skills" },
];

export function GainsSection({ gains }: { gains: GainsProfile }) {
  return (
    <Card as="section" className="p-card-sm">
      <h2 className="font-display text-h3 text-ink">GAINS Profile</h2>
      <dl className="mt-4 divide-y divide-line">
        {ROWS.map(({ key, label }) => (
          <div key={key} className="grid grid-cols-3 gap-3 py-3 first:pt-0 last:pb-0">
            <dt className="text-small font-semibold text-body-mute">{label}</dt>
            <dd className="col-span-2 flex flex-wrap gap-1.5">
              {gains[key].length ? (
                gains[key].map((item) => (
                  <span
                    key={item}
                    className="rounded-input bg-ivory-2 px-2 py-0.5 text-small text-body-2"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-small text-body-mute">—</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
