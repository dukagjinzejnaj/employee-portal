// useEffect and useState from React
import { useEffect, useState } from "react";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interfaces
import type { AbsenceFormData } from "@/page-interfaces/AbsenceFormDataInterface";
import type { AbsenceEntry } from "@/page-interfaces/AbsenceFormDataInterface";
import type { FormErrors } from "@/page-interfaces/AbsenceFormDataInterface";

// Components
import Modal from "@/components/modals/Modal";
import SendButton from "@/components/buttons/SendButton";
import DeleteButton from "@/components/buttons/DeleteButton";
import FormInput from "@/components/formfields/FormInput";
import FormSelect from "@/components/formfields/FormSelect";
import CancelButton from "@/components/buttons/CancelButton";

function Absence() {
  const [formData, setFormData] = useState<AbsenceFormData>({
    type: "",
    startDate: "",
    endDate: ""
  });

  // Validate form
  const [errors, setErrors] = useState<FormErrors>({});
  
  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.type) {
      newErrors.type = "Please select type of absence";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Start date is necessary";
    }

    if (!formData.endDate) {
      newErrors.endDate = "End date is necessary";
    }

    if (
      formData.startDate && formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      newErrors.endDate = "End date should not be before start date";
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
      [e.target.name]: e.target.value,
    }));
  }

  // Create absence
  const [absences, setAbsences] = useState<AbsenceEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) return;

    const newAbsence: AbsenceEntry = {
      id: Date.now(),
      createdAt: new Date().toLocaleString("de-CH"),
      ...formData,
    };

    setAbsences((prev) => [newAbsence, ...prev,]);

    setFormData({
      type: "",
      startDate: "",
      endDate: "",
    });

    setErrors({});
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  useEffect(() => {
    const saved = localStorage.getItem("absences");

    if (saved) {
      setAbsences(
        JSON.parse(saved)
      );
    }
    setLoaded(true);
  }, []);

  // Delete absence
  function deleteAbsence() {
    if (absenceToDelete === null) return;

    setAbsences((prev) =>
      prev.filter(
        (absence) =>
          absence.id !== absenceToDelete
      )
    );

    setAbsenceToDelete(null);
    setIsDeleteModalOpen(false);
  }

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [absenceToDelete, setAbsenceToDelete] = useState<number | null>(null);

  useEffect(() => {
    if (!loaded) return;

    if (absences.length === 0) {
      localStorage.removeItem("absences");
    } else {
      localStorage.setItem(
        "absences",
        JSON.stringify(absences)
      );
    }
  }, [absences, loaded]);

  return (
    <AuthenticatedLayout title="Absence" className="icon-[tabler--calendar-off]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

          {/* Form left */}
          <div className="card bg-slate-200 lg:col-span-1">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Success message */}
                {success && (
                  <div className="alert alert-success flex items-center gap-4" role="alert">
                    <span className="icon-[tabler--circle-check] shrink-0 size-6" />
                    <p>Absence created.</p>
                  </div>
                )}

                <FormSelect
                  id="TypeOfAbsence"
                  label="Type of absence*"
                  htmlFor="TypeOfAbsence"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  error={errors.type}
                  options={[
                    {value: "", label: "Please select"},
                    {value: "Holidays", label: "Holidays"},
                    {value: "Sick", label: "Sick"},
                    {value: "Accident", label: "Accident"},
                    {value: "Education", label: "Education"},
                    {value: "Unpayed", label: "Unpayed"},
                    {value: "Others", label: "Others"}
                  ]}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput
                    id="FromDate"
                    label="From*"
                    htmlFor="FromDate"
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    error={errors.startDate}
                  />

                  <FormInput
                    id="ToDate"
                    label="To*"
                    htmlFor="ToDate"
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    error={errors.endDate}
                  />
                </div>

                <SendButton className="w-full" type="submit">Create absence</SendButton>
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
                      <th>Type</th>
                      <th>From</th>
                      <th>To</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    {absences.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center">No absences available.</td>
                      </tr>
                    ) : (
                      absences.map((absence) => (
                        <tr key={absence.id}>
                          <td>{absence.type}</td>
                          <td>{absence.startDate}</td>
                          <td>{absence.endDate}</td>
                          <td>
                            <button onClick={() => { setAbsenceToDelete(absence.id); setIsDeleteModalOpen(true); }}
                              className="btn btn-circle btn-text text-base-100 btn-sm"
                              aria-label="Action button">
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
        title="Delete absence"
        onClose={() => {
          setIsDeleteModalOpen(false);
          setAbsenceToDelete(null);
        }}
      >
        <p className="mb-6 text-slate-600">Are you sure to delete it?</p>

        <div className="flex justify-end gap-2">
          <CancelButton onClick={() => { setIsDeleteModalOpen(false); setAbsenceToDelete(null); }}>Cancel</CancelButton>
          <DeleteButton className="btn btn-error" onClick={deleteAbsence}>Yes, delete it</DeleteButton>
        </div>
      </Modal>
    </AuthenticatedLayout>
  );
}

export default Absence;