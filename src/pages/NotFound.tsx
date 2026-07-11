import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-100 p-4">
      <div className="hero-content text-center">
        <div className="max-w-6xl">
          <div className="badge badge-error badge-lg mb-3">404</div>

          <h1 className="text-4xl font-bold">Page not found</h1>

          <p className="py-6 text-white">
            Sorry, the page you are looking for doesn't exist or may have been
            moved. Please check the URL or return to the login.
          </p>

          <div className="flex justify-center gap-3">
            <Link
              to="/login"
              className="btn btn-neutral"
            >
              Go to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}