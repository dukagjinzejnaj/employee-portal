import type { ReactNode } from "react";
import { Navigate } from "react-router";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";

interface AuthenticatedLayoutProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

function AuthenticatedLayout({
  children,
  title,
  className
}: AuthenticatedLayoutProps) {
  const isAuthenticated =
    localStorage.getItem("employeePortalAuth") === "true";

  if (!isAuthenticated) {
    return (
      <Navigate to="/login" replace/>
    );
  }

  return (
    <>
      <Navbar />

      <main
        className="
          p-6
          pt-40
          lg:pt-45
          justify-self-center
          pb-16
          bg-white
        "
      >
        {title && (
          <h1
            className="
              mb-10
              flex
              items-center
              justify-center
              gap-2
              text-center
              text-4xl
              text-base-300
              font-bold
            "
          >
            {className && (
              <span
                className={`
                  text-4xl
                  text-primary
                  ${className}
                `}
              />
            )}
            <span>{title}</span>
          </h1>
        )}
        {children}
      </main>

      <Footer />
    </>
  );
}

export default AuthenticatedLayout;