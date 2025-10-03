import { useNavigate } from "@tanstack/react-router";

export const MainLayout = ({
	children,
	user,
	onLogout,
}: {
	children: React.ReactNode;
	user: any;
	onLogout: () => void;
}) => {
	const navigate = useNavigate();

	const handleLogout = () => {
		onLogout();
		navigate({ to: "/login" });
	};

	return (
		<div className="flex flex-col h-screen bg-gray-100">
			<header className="bg-white shadow-md p-4 flex justify-between items-center">
				<h1 className="text-2xl font-bold text-gray-800">My App</h1>
				<div>
					<span className="text-gray-600 mr-4">Hello, {user?.email}</span>
					<button
						type="button"
						onClick={handleLogout}
						className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
					>
						Logout
					</button>
				</div>
			</header>
			<main className="flex-grow p-8">{children}</main>
		</div>
	);
};
