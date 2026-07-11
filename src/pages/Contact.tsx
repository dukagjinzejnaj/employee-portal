// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

function Contact() {
  return (
    <AuthenticatedLayout title="Contact" className="icon-[tabler--address-book]">
      <section className="mx-auto max-w-2xl">
        <div className="card bg-slate-200">
          <div className="card-body">
            <div className="space-y-4">
              <div>
                <h2 className="card-title text-sm font-semibold text-base-100">Name:</h2>
                <p className="text-sm text-base-100">Dukagjin Zejnaj</p>
              </div>

              <div>
                <h2 className="card-title text-sm font-semibold text-base-100">E-Mail:</h2>
                <a
                  href="mailto:zejnaj.dukagjin@hotmail.com"
                  className="text-sm link link-accent"
                >
                  zejnaj.dukagjin@hotmail.com
                </a>
              </div>

              <div>
                <h2 className="card-title text-sm font-semibold text-base-100">Phone:</h2>
                <a
                  href="tel:+41798553832"
                  className="text-sm link link-accent"
                >
                  +41 79 855 38 32
                </a>
              </div>

              <div>
                <h2 className="card-title text-sm font-semibold text-base-100">Social Media:</h2>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://github.com/dukagjinzejnaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm link link-accent"
                  >
                    <span className="icon-[tabler--brand-github]" />
                    GitHub
                  </a>

                  <a
                    href="https://linkedin.com/in/dukagjinzejnaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm link link-accent"
                  >
                    <span className="icon-[tabler--brand-linkedin]" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}

export default Contact;