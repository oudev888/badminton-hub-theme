import { Outlet, createFileRoute, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
  component: RouteComponent,
});

function RouteComponent() {
  const location = useLocation();
  const { pathname } = location;

  const isMain = pathname === "/main";
  const isAuthForm = pathname === "/login" || pathname === "/signup";

  const containerClasses = isAuthForm
    ? "flex justify-center h-screen px-4 pt-24 pb-6"
    : "flex items-center justify-center px-4";

  return (
    <div
      className={containerClasses}
      style={{ backgroundColor: isMain ? "#584CF4" : "#FFF" }}
    >
      <Outlet />
    </div>
  );
}
