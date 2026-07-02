import { LanguageProvider } from "./LanguageProvider";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Sidebar />
        <main className="lg:pl-72">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </LanguageProvider>
  );
}
