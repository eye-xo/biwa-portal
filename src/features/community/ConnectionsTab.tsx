import { UserCheck, UserPlus } from "lucide-react";
import {
  useConnectionRequests,
  useConnections,
  useResolveRequest,
} from "@/hooks/useCommunity";
import { useMemberLookup } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";

export function ConnectionsTab() {
  const requests = useConnectionRequests();
  const connections = useConnections();
  const resolve = useResolveRequest();
  const lookup = useMemberLookup();
  const toast = useToast();

  function act(id: string, status: "accepted" | "ignored" | "rejected") {
    resolve.mutate(
      { id, status },
      {
        onSuccess: () =>
          toast.success(
            status === "accepted" ? "Connected" : "Request dismissed",
          ),
      },
    );
  }

  if (requests.isLoading || connections.isLoading)
    return <SkeletonList rows={4} />;

  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-3 font-display text-h4 text-ink">
          Requests
          {requests.data?.length ? ` (${requests.data.length})` : ""}
        </h3>
        {!requests.data?.length ? (
          <p className="text-body text-body-mute">No pending requests.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {requests.data.map((r) => {
              const m = lookup(r.fromMemberId);
              return (
                <Card key={r.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                  <Avatar name={m?.name ?? "?"} src={m?.avatarUrl} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="text-small font-semibold text-ink">{m?.name}</p>
                    {r.message && (
                      <p className="text-small text-body-mute">{r.message}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => act(r.id, "accepted")}>
                      Accept
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => act(r.id, "ignored")}>
                      Ignore
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-3 font-display text-h4 text-ink">My Connections</h3>
        {!connections.data?.length ? (
          <EmptyState icon={UserPlus} title="No connections yet" />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {connections.data.map((c) => {
              const m = lookup(c.connectedMemberId);
              return (
                <Card key={c.id} className="flex items-center gap-3 p-4">
                  <Avatar name={m?.name ?? "?"} src={m?.avatarUrl} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-small font-semibold text-ink">
                      {m?.name}
                    </p>
                    <p className="truncate text-small text-body-mute">
                      {m?.classification}
                    </p>
                  </div>
                  <UserCheck className="size-4 text-success" aria-hidden="true" />
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
