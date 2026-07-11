// useEffect and useState from React
import { useEffect, useState } from "react";

// Link from React Router
import { Link } from "react-router";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interfaces
import type { AbsenceEntry } from "@/page-interfaces/DashboardDataInterface";
import type { Ticket } from "@/page-interfaces/DashboardDataInterface";
import type { NewsPost } from "@/page-interfaces/DashboardDataInterface";
import type { Job } from "@/page-interfaces/DashboardDataInterface";

function Dashboard() {
  const [absences, setAbsences] = useState<AbsenceEntry[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [newsPosts, setNewsPosts] = useState<NewsPost[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);

  // It fetches the data from localStorage
  useEffect(() => {
    const savedAbsences = localStorage.getItem("absences");
    const savedTickets = localStorage.getItem("tickets");
    const savedNews = localStorage.getItem("newsPosts");
    const savedJobs = localStorage.getItem("jobs");

    if (savedAbsences) {
      setAbsences(JSON.parse(savedAbsences));
    }

    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    }

    if (savedNews) {
      setNewsPosts(JSON.parse(savedNews));
    }

    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  return (
    <AuthenticatedLayout title="Dashboard" className="icon-[tabler--layout-dashboard]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          
          {/* Jobs */}
          <div className="card bg-slate-200">
            <div className="card-body">
              <h2 className="card-title text-base-100">
                <Link
                  to="/jobs"
                  className="text-primary hover:text-accent duration-300 hover:duration-300">
                    Jobs
                </Link>
              </h2>

              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="text-base-100">
                    <tr>
                      <th>Job</th>
                      <th>Area</th>
                      <th>Place</th>
                    </tr>
                  </thead>

                  <tbody>
                    {jobs.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center text-base-100">No jobs available.</td>
                      </tr>
                    ) : (
                      // It only shows maximum 3 datasets from localStorage
                      jobs.slice(0, 3).map((job) => (
                        <tr key={job.id} className="text-base-100">
                          <td>{job.title}</td>
                          <td>{job.department}</td>
                          <td>{job.location}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          {/* News */}
          <div className="card bg-slate-200">
            <div className="card-body">
              <h2 className="card-title text-base-100">
                <Link
                  to="/news"
                  className="text-primary hover:text-accent duration-300 hover:duration-300">
                    News
                  </Link>
              </h2>

              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="text-base-100">
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {newsPosts.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center text-base-100">No news available.</td>
                      </tr>
                    ) : (
                      // It only shows maximum 3 datasets from localStorage
                      newsPosts.slice(0, 3).map((news) => (
                        <tr key={news.id} className="text-base-100">
                          <td>{news.title}</td>
                          <td>{news.author}</td>
                          <td>{news.publishedAt}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Service Desk Tickets */}
          <div className="card bg-slate-200">
            <div className="card-body">
              <h2 className="card-title text-base-100">
                <Link
                  to="/service-desk"
                  className="text-primary hover:text-accent duration-300 hover:duration-300">
                    Service Desk Tickets
                  </Link>
              </h2>

              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="text-base-100">
                    <tr>
                      <th>Subject</th>
                      <th>Category</th>
                      <th>Priority</th>
                    </tr>
                  </thead>

                  <tbody>
                    {tickets.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center text-base-100">No tickets available.</td>
                      </tr>
                    ) : (
                      // It only shows maximum 3 datasets from localStorage
                      tickets.slice(0, 3).map((ticket) => (
                        <tr key={ticket.id} className="text-base-100">
                          <td>{ticket.subject}</td>
                          <td>{ticket.category}</td>
                          <td>
                            <span
                              className={`badge ${
                                ticket.priority === "Hoch"
                                  ? "badge-error"
                                  : ticket.priority === "Mittel"
                                  ? "badge-warning"
                                  : "badge-success"
                              }`}
                            >
                              {ticket.priority}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Absences */}
          <div className="card bg-slate-200">
            <div className="card-body">
              <h2 className="card-title text-base-100">
                <Link
                  to="/absence"
                  className="text-primary hover:text-accent duration-300 hover:duration-300">
                    Absences
                  </Link>
              </h2>

              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="text-base-100">
                    <tr>
                      <th>Type</th>
                      <th>From</th>
                      <th>To</th>
                    </tr>
                  </thead>

                  <tbody>
                    {absences.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center text-base-100">No absences available.</td>
                      </tr>
                    ) : (
                      // It only shows maximum 3 datasets from localStorage
                      absences.slice(0, 3).map((absence) => (
                        <tr key={absence.id} className="text-base-100">
                          <td>{absence.type}</td>
                          <td>{absence.startDate}</td>
                          <td>{absence.endDate}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}

export default Dashboard;