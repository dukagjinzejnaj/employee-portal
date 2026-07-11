import type { ReactNode } from "react";
import Icon from "@/assets/icon.ico";

interface LoginLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

function LoginLayout({
  title,
  subtitle,
  children
}: LoginLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-100 p-4">
      <div className="card w-full max-w-md bg-slate-200 shadow-xl">
        <div className="card-body">
          <div className="mb-6 text-center">
            <img src={Icon} alt="Icon" className="mx-auto w-[32px]" />
            <h1 className="text-3xl font-bold text-base-300">{title}</h1>

            {subtitle && (
              <p className="mt-2 text-base-100">{subtitle}</p>
            )}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

export default LoginLayout;