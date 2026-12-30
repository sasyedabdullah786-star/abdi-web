import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_admin")({
  component: AdminLayout,
});

const TABS = [
  ["/admin", "Dashboard"],
  ["/admin/orders", "Client Inquiries"],
  ["/admin/chat", "Live Chat"],
  ["/admin/products", "Services"],
  ["/admin/categories", "Categories"],
] as const;

const SUPER_TABS = [
  ["/admin/pages", "Pages"],
  ["/admin/about", "About & Services text"],
  ["/admin/site", "Site Content"],
] as const;

function AdminLayout() {
  const { user, isStaff, isSuperAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  if (loading) return <div className="container-luxe py-24 text-center text-muted-foreground">Loading…</div>;
  if (!user) return null;
  if (!isStaff) {
    return (
      <div className="container-luxe py-24 text-center">
        <h1 className="text-4xl">Staff only</h1>
        <p className="mt-3 text-muted-foreground">Your account does not have admin access.</p>
      </div>
    );
  }

  return (
    <div className="container-luxe py-8">
      <nav className="flex gap-2 mb-8 overflow-x-auto whitespace-nowrap [&>*]:shrink-0 border-b border-border pb-4">
        {[...TABS, ...(isSuperAdmin ? SUPER_TABS : [])].map(([to, label]) => (
          <Link key={to} to={to} className="min-h-11 inline-flex items-center px-4 text-sm rounded-full border border-border" activeProps={{ className: "border-primary text-primary" }} activeOptions={{ exact: true }}>
            {label}
          </Link>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}
