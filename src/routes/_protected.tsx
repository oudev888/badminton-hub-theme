import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { MainLayout } from "@/components/layout/MainLayout";
import { useAuth } from "@/hook/useAuth";

export const Route = createFileRoute("/_protected")({
	// This function runs before the component is rendered
	beforeLoad: ({ context, location }) => {
		// If the user is not authenticated, redirect them to the login page
		if (!context.auth.isAuthenticated) {
			throw redirect({
				to: "/login",
				search: {
					// Use the current location to redirect back after login
					redirect: location.href,
				},
			});
		}
	},
	component: ProtectedLayoutComponent,
});

function ProtectedLayoutComponent() {
	const { user, logout } = useAuth();

	return (
		<MainLayout user={user} onLogout={logout}>
			<Outlet />
		</MainLayout>
	);
}
