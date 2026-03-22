import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-2xl font-bold text-blue-600">PayFlow</span>
          <h1 className="mt-2 text-xl font-semibold text-gray-900">Create your account</h1>
          <p className="text-gray-500 text-sm mt-1">Start managing your finances today</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
