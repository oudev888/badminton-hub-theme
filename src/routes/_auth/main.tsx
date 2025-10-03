import { MultiOAuthButton } from "@/components/auth/MultiOAuthButton";
import { LogoMain } from "@/components/icons";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/main")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <div className="w-full max-w-md">
        {/* logo */}
        <div className="flex justify-center items-center pb-4">
          <LogoMain />
        </div>
        <MultiOAuthButton mode="main" />
      </div>
    </>
  );
}
