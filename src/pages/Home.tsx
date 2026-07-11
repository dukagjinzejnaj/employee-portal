// Link from React Router
import { Link } from "react-router";

// Items of the Page cards
import { PageCardItems } from "@/components/data/PageCardItems";

function Home() {
  return (
    <section className="mx-auto max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-10">
        {PageCardItems.map((card, index) => (
          <div key={index} className="card bg-slate-200 text-base-100">
            <div className="card-body">
              
              <span className={`${card.icon} text-3xl text-primary`} />
              <h2 className="card-title text-md mb-0 text-base-100">{card.title}</h2>
              <p className="text-sm mb-2">{card.text}</p>

              <div className="card-actions">
                <Link
                  to={card.link}
                  className="
                    btn
                    btn-accent
                    focus:border-accent
                    focus:ring-2
                    focus:ring-accent
                    focus:outline-none
                    "
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Home;