// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Team members
import { TeamMembers } from "@/components/data/TeamMembers";

function Team() {
  return (
    <AuthenticatedLayout title="Team" className="icon-[tabler--users]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {TeamMembers.map((member) => (
            <div key={member.email} className="card bg-slate-200">
              <div className="card-body text-base-100">
                <h2 className="card-title text-md text-base-100">{member.name}</h2>
                <h3 className="card-title text-sm font-bold text-primary">{member.role}</h3>

                <div className="divider my-1"></div>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-bold block">Department:</span>{" "}
                    {member.department}
                  </p>

                  <p className="break-all">
                    <span className="font-bold block">E-Mail:</span>{" "}
                    {member.email}
                  </p>

                  <p>
                    <span className="font-bold block">Phone:</span>{" "}
                    {member.phone}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AuthenticatedLayout>
  );
}

export default Team;