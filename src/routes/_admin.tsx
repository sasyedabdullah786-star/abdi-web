import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isStaff, isSuperAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  if (loading)
    return <div className="container-luxe py-24 text-center text-muted-foreground">Loading…</div>;
  if (!user) return null;
  if (!isStaff) {
    return (
      <div className="container-luxe py-24 text-center">
        <h1 className="font-display text-4xl text-gradient-gold">Staff Only</h1>
        <p className="mt-3 text-muted-foreground">Your account does not have admin privileges.</p>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12">
      <div className="flex gap-2 mb-10 overflow-x-auto whitespace-nowrap [&>*]:shrink-0 border-b border-border/60 pb-4">
        <Link
          to="/admin"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
          activeOptions={{ exact: true }}
        >
          Dashboard
        </Link>
        <Link
          to="/admin/products"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
        >
          Services / Portfolio / Projects
        </Link>
        <Link
          to="/admin/categories"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
        >
          Categories
        </Link>
        <Link
          to="/admin/banners"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
        >
          Banners
        </Link>
        <Link
          to="/admin/orders"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
        >
          Client Inquiries
        </Link>
        <Link
          to="/admin/chat"
          className="px-4 py-2 text-sm rounded-full border border-border hover:border-primary"
          activeProps={{ className: "border-primary text-primary" }}
        >
          Live Chat
        </Link>
        {isSuperAdmin && (
          <>
            <Link
              to="/admin/homepage"
              className="px-4 py-2 text-sm rounded-full border border-primary/40 text-primary hover:bg-primary/10"
              activeProps={{ className: "bg-primary/10" }}
            >
              ✦ Homepage Media
            </Link>
            <Link
              to="/admin/pages"
              className="px-4 py-2 text-sm rounded-full border border-primary/40 text-primary hover:bg-primary/10"
              activeProps={{ className: "bg-primary/10" }}
            >
              ✦ Pages
            </Link>
            <Link
              to="/admin/about"
              className="px-4 py-2 text-sm rounded-full border border-primary/40 text-primary hover:bg-primary/10"
              activeProps={{ className: "bg-primary/10" }}
            >
              ✦ About & Services
            </Link>
            <Link
              to="/admin/site"
              className="px-4 py-2 text-sm rounded-full border border-primary/40 text-primary hover:bg-primary/10"
              activeProps={{ className: "bg-primary/10" }}
            >
              ✦ Site Content
            </Link>
          </>
        )}
      </div>
      <Outlet />
    </div>
  );
}
