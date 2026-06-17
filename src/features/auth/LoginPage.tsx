import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useAlliances } from "@/hooks/useAlliances";
import { useMembers } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { SkeletonList } from "@/components/ui/Skeleton";
import { Brand } from "@/components/layout/Brand";
import { Eyebrow } from "@/components/shared/Eyebrow";

/** Mock auth — pick a seed member to sign in as (PRD §5.1). */
export function LoginPage() {
  const currentUserId = useAppStore((s) => s.currentUserId);
  const signIn = useAppStore((s) => s.signIn);
  const navigate = useNavigate();
  const { data: members, isLoading } = useMembers();
  const { data: alliances } = useAlliances();
  const [query, setQuery] = useState("");

  const allianceName = useMemo(() => {
    const map = new Map(alliances?.map((a) => [a.id, a.name]));
    return (id: string) => map.get(id) ?? "";
  }, [alliances]);

  if (currentUserId) return <Navigate to="/" replace />;

  const filtered = members?.filter((m) =>
    `${m.name} ${m.classification} ${m.company}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  function handlePick(id: string) {
    signIn(id);
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-6 py-10">
        <div className="mb-8">
          <Brand className="mb-8" />
          <Eyebrow>Member Portal · Demo</Eyebrow>
          <h1 className="mt-3 font-display text-h1 leading-tight text-cream">
            Sign in as a <span className="italic text-gold">member</span>
          </h1>
          <p className="mt-3 text-body text-mist">
            This is a demo build on sample data. Pick any member below to explore
            the portal from their seat.
          </p>
        </div>

        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members…"
            className="border-line-ink bg-ink-2 pl-9 text-cream placeholder:text-mist focus-visible:border-gold"
            aria-label="Search members"
          />
        </div>

        <div className="flex-1 space-y-2">
          {isLoading && <SkeletonList rows={5} />}
          {filtered?.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handlePick(m.id)}
              className="group flex w-full items-center gap-3 rounded-card border border-line-ink bg-ink-2 p-3 text-left transition-colors hover:border-gold"
            >
              <Avatar name={m.name} src={m.avatarUrl} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-small font-semibold text-cream">
                  {m.name}
                </p>
                <p className="truncate text-small text-mist">
                  {m.classification} · {allianceName(m.allianceId)}
                </p>
              </div>
              {m.role === "leadership" && <Badge tone="gold">Leadership</Badge>}
              <ArrowRight className="size-4 shrink-0 text-mist transition-colors group-hover:text-gold" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
