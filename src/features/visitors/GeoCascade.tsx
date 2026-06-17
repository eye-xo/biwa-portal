import { useAlliancesByState, useCountries, useStates } from "@/hooks/useAlliances";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";

export interface GeoValue {
  countryId: string;
  stateId: string;
  allianceId: string;
}

/** Cascading Country → State → Alliance selects (PRD §5.5 step 1). */
export function GeoCascade({
  value,
  onChange,
}: {
  value: GeoValue;
  onChange: (next: GeoValue) => void;
}) {
  const { data: countries } = useCountries();
  const { data: states } = useStates(value.countryId || undefined);
  const { data: alliances } = useAlliancesByState(value.stateId || undefined);

  return (
    <div className="space-y-4">
      <Field label="Country" required>
        {(id) => (
          <Select
            id={id}
            value={value.countryId}
            onChange={(e) =>
              onChange({ countryId: e.target.value, stateId: "", allianceId: "" })
            }
          >
            <option value="">Select a country…</option>
            {countries?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field label="State / Region" required>
        {(id) => (
          <Select
            id={id}
            value={value.stateId}
            disabled={!value.countryId}
            onChange={(e) =>
              onChange({ ...value, stateId: e.target.value, allianceId: "" })
            }
          >
            <option value="">Select a state…</option>
            {states?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field label="Alliance" required>
        {(id) => (
          <Select
            id={id}
            value={value.allianceId}
            disabled={!value.stateId}
            onChange={(e) => onChange({ ...value, allianceId: e.target.value })}
          >
            <option value="">Select an Alliance…</option>
            {alliances?.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.meetingLocation}
              </option>
            ))}
          </Select>
        )}
      </Field>
    </div>
  );
}
