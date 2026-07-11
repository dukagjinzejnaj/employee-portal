import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import SubNavigation from "@/components/navigation/SubNavigation";
import type { ProfileInterface } from "@/page-interfaces/ProfileInterface";
import Icon from "@/assets/icon.ico";

// Keys for authentication and storing profile data
const AUTH_KEY = "employeePortalAuth";
const STORAGE_KEY = "profile-settings";

// Default profile
const defaultProfile: ProfileInterface = {
  name: "Max Muster",
  avatar: "https://picsum.photos/id/237/200/300"
}

function Navbar() {
  
  // Display profile image and name
  const [profile, setProfile] = useState<ProfileInterface>(defaultProfile);

  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEY);
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  // Dropdown menu for opening and closing
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  const navigate = useNavigate();

  // Logout from the app
  function handleLogout() {
    (document.activeElement as HTMLElement)?.blur();
    localStorage.removeItem(AUTH_KEY);
    navigate("/login");
  }

  return (
    <header className="fixed z-50 flex w-screen flex-col bg-base-100">
      
      {/* Main navbar */}
      <nav className="navbar min-h-16 bg-slate-200">
        <div className="flex flex-1 items-center">
          <Link
            className="link link-accent inline-flex items-center gap-2 text-xl font-bold text-base-100 no-underline duration-300 hover:duration-300"
            to="/"
          >
            <img src={Icon} alt="Icon" className="w-[25px]" />
            <span className="whitespace-nowrap">Employee Portal</span>
          </Link>
        </div>

        <div className="navbar-end flex items-center gap-4">
          <div ref={dropdownRef} className="relative hidden lg:inline-flex">
            <button
              type="button"
              className="dropdown-toggle flex items-center"
              onClick={() => setIsOpen((c) => !c)}
            >
              <div className="avatar">
                <div className="size-9.5 rounded-full">
                  <img src={profile.avatar} alt={profile.name} />
                </div>
              </div>
            </button>

            <ul
              className={`
                dropdown-menu absolute right-0 mt-10 min-w-60 overflow-hidden rounded-lg bg-slate-300 shadow-lg transition-all duration-200 origin-top-right ${
                isOpen
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              <li className="dropdown-header flex items-center gap-2 px-4 py-3 text-base-100">
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img src={profile.avatar} alt={profile.name} />
                  </div>
                </div>

                <div>
                  <span className="font-semibold">User: {profile.name}</span>
                  <br />
                  <span className="text-sm text-slate-600">Profile</span>
                </div>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="dropdown-item block px-6 py-2 text-base-100 hover:bg-slate-300"
                >
                  Profile settings
                </Link>
              </li>

              <li className="dropdown-footer p-6">
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="btn btn-error btn-block"
                >
                  Sign out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Sub navigation */}
      <SubNavigation
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        profile={profile}
        onLogout={handleLogout}
      />
    </header>
  );
}

export default Navbar;