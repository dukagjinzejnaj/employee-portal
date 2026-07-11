// useEffect and useState from React
import { useEffect, useState } from "react";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interface
import type { JobInterface } from "@/page-interfaces/JobInterface";

// Components
import Modal from "@/components/modals/Modal";
import FormInput from "@/components/formfields/FormInput";
import FormTextarea from "@/components/formfields/FormTextarea";
import CancelButton from "@/components/buttons/CancelButton";
import SendButton from "@/components/buttons/SendButton";
import CreateButton from "@/components/buttons/CreateButton";
import DeleteButton from "@/components/buttons/DeleteButton";
import DownloadButton from "@/components/buttons/DownloadButton";
import styles from "@/components/template-pdf/StylePdf";

// React-pdf renderer
import { Page, Text, Document, PDFDownloadLink } from '@react-pdf/renderer';

function JobsPdf({ job }: { job: JobInterface }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Job advertisement: {job.title}</Text>

        <Text style={styles.meta}>
          Department: {job.department}
          {"\n"}
          Location: {job.location}
        </Text>

        <Text style={styles.text}>
          {job.description}
        </Text>
      </Page>
    </Document>
  );
}

function Jobs() {
  
  // Search filter
  const [jobs, setJobs] = useState<JobInterface[]>([]);
  const [search, setSearch] = useState("");
  
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  // Create job advertisement
  const [selectedJob, setSelectedJob] = useState<JobInterface | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDepartment, setNewDepartment] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [errors, setErrors] = useState({
    title: "",
    department: "",
    location: "",
    description: ""
  });

  function handleCreateJob(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      title: "",
      department: "",
      location: "",
      description: ""
    };

    if (!newTitle.trim()) {
      newErrors.title = "Job title is required.";
    }

    if (!newDepartment.trim()) {
      newErrors.department = "Area is required.";
    }

    if (!newLocation.trim()) {
      newErrors.location = "Place is required.";
    }

    if (!newDescription.trim()) {
      newErrors.description = "Description is required.";
    }

    if (newErrors.title || newErrors.department || newErrors.location || newErrors.description
    ) {
      setErrors(newErrors);
      return;
    }

    setErrors({
      title: "",
      department: "",
      location: "",
      description: ""
    });

    const job: JobInterface = {
      id: Date.now(),
      title: newTitle,
      department: newDepartment,
      location: newLocation,
      description: newDescription
    };

    const updated = [job, ...jobs];

    setJobs(updated);
    setSelectedJob(job);
    closeCreateModal();
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  useEffect(() => {
    const stored = localStorage.getItem("jobs");

    if (stored) {
      const parsed: JobInterface[] = JSON.parse(stored);
      setJobs(parsed);

      if (parsed.length > 0) {
        setSelectedJob(parsed[0]);
      }
    }
  }, []);

  function closeCreateModal() {
    setNewTitle("");
    setNewDepartment("");
    setNewLocation("");
    setNewDescription("");

    setErrors({
      title: "",
      department: "",
      location: "",
      description: ""
    });

    setIsCreateModalOpen(false);
  }

  // Delete job advertisement
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  function handleDeleteJob() {
    if (!selectedJob) return;
    
    const updated = jobs.filter(
      (job) => job.id !== selectedJob.id
    );

    setJobs(updated);

    if (updated.length > 0) {
      setSelectedJob(updated[0]);
    } else {
      setSelectedJob(null);
    }
    setIsDeleteModalOpen(false);
  }

  useEffect(() => {
    if (jobs.length === 0) {
      localStorage.removeItem("jobs");
    } else {
      localStorage.setItem("jobs", JSON.stringify(jobs));
    }
  }, [jobs]);

  return (
    <AuthenticatedLayout title="Jobs" className="icon-[tabler--briefcase]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Left column 1/3 */}
          <div className="card bg-slate-200 text-base-100 lg:col-span-1">
            <div className="card-body">
              
              {/* Success message */}
              {success && (
                <div className="alert alert-success flex items-center gap-4" role="alert">
                  <span className="icon-[tabler--circle-check] shrink-0 size-6"></span>
                  <p>Job advertisement created.</p>
                </div>
              )}
              
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <FormInput
                    id="Search"
                    type="text"
                    label="Search"
                    htmlFor="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <CreateButton onClick={() => setIsCreateModalOpen(true)}>Create job</CreateButton>
              </div>

              <div className="bg-slate-100 rounded mt-5 p-2 space-y-3 max-h-[350px] overflow-y-scroll">
                {filteredJobs.length === 0 ? (
                  <p className="text-sm">No jobs found.</p>
                ) : (
                  filteredJobs.map((job) => (
                    <button
                      key={job.id}
                      onClick={() => setSelectedJob(job)}
                      className={`w-full rounded-lg p-4 text-left duration-300 hover:bg-slate-400 ${
                        selectedJob?.id === job.id
                          ? "bg-slate-400"
                          : "bg-slate-300"
                      }`}
                    >
                      <span className="text-sm font-bold underline">{job.title}</span>
                      <br />
                      <span className="text-sm">{job.department}, {job.location}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right column 2/3 */}
          <div className="card bg-slate-200 text-base-100 lg:col-span-2">
            <div className="card-body">
              <div>
                {selectedJob ? (
                  <div className="flex h-full flex-col">
                    <div className="flex-1 max-h-[350px] overflow-y-scroll">
                      <h2 className="mb-4 text-2xl font-bold">{selectedJob.title}</h2>

                      <div className="mb-4 text-sm">
                        <p><strong>Area:</strong> {selectedJob.department}
                        <br />
                        <strong>Place:</strong> {selectedJob.location}</p>
                      </div>

                      <p className="whitespace-pre-line">{selectedJob.description}</p>
                    </div>

                    <div className="mt-6 mr-2 flex justify-end gap-2">
                      <PDFDownloadLink
                        document={<JobsPdf job={selectedJob} />}
                        fileName={`${selectedJob.title}.pdf`}
                      >
                        {({ loading }) => (
                          <DownloadButton>
                            {loading ? "Generating..." : "Download PDF"}
                          </DownloadButton>
                        )}
                      </PDFDownloadLink>

                      <DeleteButton onClick={() => setIsDeleteModalOpen(true)} className="btn-sm" />
                    </div>
                  </div>
                ) : (
                  <div className="flex h-32 items-center justify-center text-center text-base-100">
                    <span>No jobs available.<br />
                    Create at <strong className="mx-1">„+ Create job“</strong> your job.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal
        open={isCreateModalOpen}
        title="Create job"
        onClose={() => setIsCreateModalOpen(false)}
      >
        <form className="space-y-2" onSubmit={handleCreateJob}>
          <FormInput
            id="JobTitle"
            type="text"
            maxLength={250}
            label="Job title (maximum 250 characters)*"
            htmlFor="JobTitle"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            error={errors.title}
          />

          <FormInput
            id="Area"
            type="text"
            maxLength={250}
            label="Area (maximum 250 characters)*"
            htmlFor="Area"
            value={newDepartment}
            onChange={(e) => setNewDepartment(e.target.value)}
            error={errors.department}
          />

          <FormInput
            id="Place"
            type="text"
            maxLength={250}
            label="Place (maximum 250 characters)*"
            htmlFor="Place"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            error={errors.location}
          />

          <FormTextarea
            id="Description"
            rows={8}
            maxLength={500}
            label="Description (maximum 500 characters)*"
            htmlFor="Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="textarea-bordered max-h-36"
            error={errors.description}
          />

          <div className="flex justify-end gap-2">
            <CancelButton onClick={closeCreateModal}>Cancel</CancelButton>
            <SendButton type="submit">Create</SendButton>
          </div>
        </form>
      </Modal>
      <Modal open={isDeleteModalOpen} title="Create job" onClose={closeCreateModal}>
        <p className="mb-6 text-base-100">Are you sure to delete it?</p>

        <div className="flex justify-end gap-2">
          <CancelButton onClick={() => setIsDeleteModalOpen(false)} />
          <DeleteButton className="btn btn-error" onClick={handleDeleteJob}>Yes, delete it</DeleteButton>
        </div>
      </Modal>
    </AuthenticatedLayout>
  );
}

export default Jobs;