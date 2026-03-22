import { TopBar } from "@/components/layout/TopBar";
import { CreateAccountForm } from "@/components/accounts/CreateAccountForm";

export default function NewAccountPage() {
  return (
    <div>
      <TopBar title="New Account" />
      <div className="p-8">
        <p className="text-gray-500 mb-6 text-sm">Create a new financial account linked to your profile.</p>
        <div className="bg-white rounded-xl border p-6">
          <CreateAccountForm />
        </div>
      </div>
    </div>
  );
}
