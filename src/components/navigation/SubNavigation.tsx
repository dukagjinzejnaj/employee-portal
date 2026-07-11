import { NavLink } from "react-router";
import { NavigationItems } from "@/components/data/NavigationItems";
import type { ProfileInterface } from "@/page-interfaces/ProfileInterface";

interface SubNavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  profile: ProfileInterface;
  onLogout: () => void;
}

function SubNavigation({
  mobileMenuOpen,
  setMobileMenuOpen,
  profile,
  onLogout
}: SubNavigationProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "inline-flex items-center transition-colors",
      isActive
        ? "bg-slate-700 text-primary-content hover:text-primary-content hover:bg-slate-700"
        : "text-base-content hover:bg-slate-700",
    ].join(" ");

  return (
    <nav className="navbar bg-base-300">
      <div className="w-full lg:flex lg:items-center lg:gap-2">   
        
        {/* Mobile Header */}
        <div className="flex items-center">
          <div className="navbar-end items-center max-lg:w-full">
            <div className="lg:hidden">
              <button
                type="button"
                className="btn btn-outline btn-secondary btn-sm btn-square md:mr-6"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Turn on navbar"
              >
                {mobileMenuOpen ? (
                  <span className="icon-[tabler--x] size-4" />
                ) : (
                  <span className="icon-[tabler--menu-2] size-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div
          className={`
            grow basis-full overflow-hidden transition-all duration-300
            max-lg:w-full
            ${
              mobileMenuOpen
                ? "max-h-screen opacity-100"
                : "max-h-0 opacity-0 lg:max-h-none lg:opacity-100"
            }
            lg:flex lg:justify-center
          `}
        >
          <ul className="menu p-0 md:menu-horizontal max-md:mt-2">
            {NavigationItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={navLinkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className={`${item.icon} text-lg`} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-slate-700 pt-4 lg:hidden">
            <ul className="menu p-0 max-md:block md:flex md:flex-row md:items-center md:gap-2">
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img src={profile.avatar} alt={profile.name} />
                  </div>
                </div>

                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-sm opacity-70">Profile</p>
                </div>
              </div>
              <li>
                <NavLink to="/profile" onClick={() => setMobileMenuOpen(false)}>
                  <span className="icon-[tabler--user] text-lg" />
                  <span>Profile settings</span>
                </NavLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  Sign out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default SubNavigation;