export function TopBar({ title }: { title: string }) {
  return (
    <header className="h-16 border-b bg-white flex items-center px-8">
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    </header>
  );
}
