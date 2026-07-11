// useEffect and useState
import { useEffect, useState } from "react";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interface
import type { ProfileInterface } from "@/page-interfaces/ProfileInterface";

// Components
import FormInput from "@/components/formfields/FormInput";
import SendButton from "@/components/buttons/SendButton";

// Keys for storing profile data
const STORAGE_KEY = "profile-settings";

// Default profile
const defaultProfile: ProfileInterface = {
  name: "Max Muster",
  avatar: "https://picsum.photos/id/237/200/300",
}

function Profile() {
  const [profile, setProfile] = useState<ProfileInterface>(defaultProfile);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEY);

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  // Change name
  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setProfile((prev) => ({
      ...prev,
      name: e.target.value,
    }));
  }

  // Change file
  const [fileName, setFileName] = useState("No file selected.");

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((prev) => ({
        ...prev,
        avatar: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  }

  // Save changes
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(profile)
    );

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  return (
    <AuthenticatedLayout title="Profile settings" className="icon-[tabler--settings]">
      <section className="mx-auto max-w-2xl">
        <div className="card bg-slate-200">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Success message */}
              {success && (
                <div className="alert alert-success flex items-center gap-4" role="alert">
                  <span className="icon-[tabler--circle-check] shrink-0 size-6"></span>
                  <p>Profile successfully saved.</p>
                </div>
              )}

              {/* Profile image */}
              <div className="flex flex-col items-center gap-4">
                <div className="avatar">
                  <div className="w-32 rounded-full ring-4 ring-primary ring-offset-2">
                    <img src={profile.avatar} alt="Profilbild"/>
                  </div>
                </div>

                <div className="w-full">
                  <div className="flex items-center gap-4">
                    <label htmlFor="profileImage" className="btn btn-accent">Choose image</label>

                    <span className="text-sm text-slate-500">{fileName}</span>

                    <input
                      id="profileImage"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </div>
                </div>
              </div>

              {/* Profile name */}
              <FormInput
                id="DisplayName"
                label="Display name"
                htmlFor="DisplayName"
                type="text"
                value={profile.name}
                onChange={handleNameChange}
                placeholder="Name eingeben"
              />

              <div className="flex justify-end">
                <SendButton type="submit">Save</SendButton>
              </div>
            </form>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}

export default Profile;