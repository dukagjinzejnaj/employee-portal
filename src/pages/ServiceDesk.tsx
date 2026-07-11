// useEffect and useState
import { useEffect, useState } from "react";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interfaces
import type { TicketFormData } from "@/page-interfaces/TicketFormDataInterface";
import type { Ticket } from "@/page-interfaces/TicketFormDataInterface";
import type { FormErrors } from "@/page-interfaces/TicketFormDataInterface";

// Components
import SendButton from "@/components/buttons/SendButton";
import DeleteButton from "@/components/buttons/DeleteButton";
import FormInput from "@/components/formfields/FormInput";
import FormSelect from "@/components/formfields/FormSelect";
import Modal from "@/components/modals/Modal";
import CancelButton from "@/components/buttons/CancelButton";

function ServiceDesk() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [formData, setFormData] =
    useState<TicketFormData>({
      subject: "",
      category: "",
      priority: ""
    });

    useEffect(() => {
      const savedTickets = localStorage.getItem("tickets");

      if (savedTickets) {
        setTickets(
          JSON.parse(savedTickets)
        );
      }
    setLoaded(true);
  }, []);

  // Validate form
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.category) {
      newErrors.category = "Select category";
    }

    if (!formData.priority) {
      newErrors.priority = "Select priority";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  }

  // Form input change
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  }

  const [success, setSuccess] = useState(false);

  // Create ticket
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) return;

    const newTicket: Ticket = {
      id: Date.now(),
      createdAt:
        new Date()
        .toLocaleString("en-GB"),
      ...formData,
    }

    setTickets((prev) => [newTicket, ...prev,]);

    setFormData({
      subject: "",
      category: "",
      priority: ""
    });

    setErrors({});
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  // Delete ticket
  function deleteTicket() {
    if (ticketToDelete === null) return;

    setTickets((prev) =>
      prev.filter(
        (ticket) => ticket.id !== ticketToDelete
      )
    );

    setTicketToDelete(null);
    setIsDeleteModalOpen(false);
  }

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState<number | null>(null);

  useEffect(() => {
    if (!loaded) return;

    if (tickets.length === 0) {
      localStorage.removeItem("tickets");
    } else {
      localStorage.setItem(
        "tickets",
        JSON.stringify(tickets)
      );
    }
  }, [tickets, loaded]);

  return (
    <AuthenticatedLayout title="Service Desk" className="icon-[tabler--lifebuoy]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Form left */}
          <div className="card bg-slate-200 lg:col-span-1">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {success && (
                  <div className="alert alert-success flex items-center gap-4" role="alert">
                    <span className="icon-[tabler--circle-check] shrink-0 size-6"></span>
                    <p><span>Ticket successfully created.</span></p>
                  </div>
                )}

                <FormInput
                  id="Subject"
                  label="Subject*"
                  htmlFor="Subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  error={errors.subject}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <FormSelect
                    id="Category"
                    label="Category*"
                    htmlFor="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    error={errors.category}
                    options={[
                      {value: "", label: "Please select"},
                      {value: "Hardware", label: "Hardware"},
                      {value: "Software", label: "Software"},
                      {value: "Network", label: "Network"},
                      {value: "Others", label: "Others"},
                    ]}
                  />

                  <FormSelect
                    id="Priority"
                    label="Priority*"
                    htmlFor="Priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    error={errors.priority}
                    options={[
                      {value: "", label: "Please select"},
                      {value: "Low", label: "Low"},
                      {value: "Medium", label: "Medium"},
                      {value: "High", label: "High"},
                    ]}
                  />
                </div>
                <SendButton className="w-full" type="submit">Create ticket</SendButton>
              </form>
            </div>
          </div>

          {/* Table right */}
          <div className="card bg-slate-200 text-base-100 lg:col-span-2">
            <div className="card-body">
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead className="text-base-100">
                    <tr>
                      <th>ID</th>
                      <th>Subject</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Created</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    {tickets.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center">No tickets available.</td>
                      </tr>
                    ) : (
                      tickets.map(
                        (ticket) => (
                        <tr key={ticket.id}>
                          <td>{ticket.id}</td>
                          <td>{ticket.subject}</td>
                          <td>{ticket.category}</td>
                          <td>
                            <span
                              className={`
                                badge
                                ${
                                  ticket.priority === "High" ? "badge-error"
                                  :
                                  ticket.priority === "Medium" ? "badge-warning"
                                  :
                                  "badge-success"
                                }
                              `}
                            >
                              {ticket.priority}
                            </span>
                          </td>
                          <td>{ticket.createdAt}</td>
                          <td>
                            <button onClick={() => { setTicketToDelete(ticket.id); setIsDeleteModalOpen(true); }}
                              className=" btn btn-circle btn-text text-base-100 btn-text btn-sm"
                              aria-label="Action button"
                            >
                              <span className="icon-[tabler--trash] size-5" />
                            </button>
                          </td>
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
      
      <Modal
        open={isDeleteModalOpen}
        title="Delete ticket"
        onClose={() => {
          setIsDeleteModalOpen(false);
          setTicketToDelete(null);
        }}
      >
        <p className="mb-6 text-slate-600">Are you sure to delete it?</p>

        <div className="flex justify-end gap-2">
          <CancelButton onClick={() => {setIsDeleteModalOpen(false); setTicketToDelete(null); }} />
          <DeleteButton className="btn btn-error" onClick={deleteTicket}>Yes, delete it</DeleteButton>
        </div>
      </Modal>
    </AuthenticatedLayout>
  );
}

export default ServiceDesk;