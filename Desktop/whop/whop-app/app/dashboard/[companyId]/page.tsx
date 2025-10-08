import { whopSdk } from "@/lib/whop-sdk";
import { headers } from "next/headers";
import ScientificCalculator from "@/components/ScientificCalculator";

export default async function DashboardPage({
	params,
}: {
	params: Promise<{ companyId: string }>;
}) {
	// The headers contains the user token
	const headersList = await headers();

	// The companyId is a path param
	const { companyId } = await params;

	// The user token is in the headers
	const { userId } = await whopSdk.verifyUserToken(headersList);

	const result = await whopSdk.access.checkIfUserHasAccessToCompany({
		userId,
		companyId,
	});

	const user = await whopSdk.users.getUser({ userId });
	const company = await whopSdk.companies.getCompany({ companyId });

	// Either: 'admin' | 'no_access';
	// 'admin' means the user is an admin of the company, such as an owner or moderator
	// 'no_access' means the user is not an authorized member of the company
	const { accessLevel } = result;

	if (!result.hasAccess) {
		return (
			<div className="flex justify-center items-center h-screen px-8">
				<h1 className="text-xl text-center">
					Hi <strong>{user.name}</strong>, you do not have access to this company.
					<br /><br />
					Please contact the administrator for access.
				</h1>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
			<div className="max-w-4xl mx-auto">
				<div className="mb-6 text-center">
					<h2 className="text-2xl font-bold text-white mb-2">
						Welcome, <span className="text-blue-400">{user.name}</span>!
					</h2>
					<p className="text-gray-400 text-sm">
						Company: <span className="text-purple-400">{company.title}</span> • Access Level: <span className="text-green-400">{accessLevel}</span>
					</p>
				</div>
				<ScientificCalculator />
			</div>
		</div>
	);
}
