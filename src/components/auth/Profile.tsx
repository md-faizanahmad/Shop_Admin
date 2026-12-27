import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "react-toastify";
import { useAuth } from "@/hooks/useAuth";
import { Mail, Lock, User, LogOut, Smartphone } from "lucide-react";
import TwoFAStatusCard from "@/components/security/TwoFAStatusCard";

export default function Profile() {
  const { admin, logout } = useAuth();

  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    if (admin) setName(admin.name || "");
  }, [admin]);

  const handleSave = async () => {
    if (!name.trim()) return toast.error("Name is required");

    try {
      setSaving(true);
      await api.put("/v1/admin/update", {
        name: name.trim(),
        password: password.trim() || undefined,
      });
      toast.success("Profile updated");
      setPassword("");
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  // return (
  //   <div className="min-h-screen  py-10 px-4">
  //     <div className="max-w-4xl mx-auto space-y-10">
  //       {/* Header */}
  //       <div>
  //         <h1 className="text-3xl font-bold text-gray-900 ">
  //           Account & Security
  //         </h1>
  //         <p className="text-gray-500  mt-1">
  //           Manage profile, authentication & device settings
  //         </p>
  //       </div>

  //       {/* Profile Card */}
  //       <section className="bg-white  rounded-2xl border border-gray-200  shadow-xl p-8 space-y-6">
  //         <h2 className="text-xl font-semibold text-gray-900 ">
  //           Profile Information
  //         </h2>

  //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  //           {/* Name */}
  //           <div>
  //             <label className="flex items-center gap-2 text-sm font-medium text-gray-700  mb-2">
  //               <User size={14} /> Name
  //             </label>
  //             <input
  //               value={name}
  //               onChange={(e) => setName(e.target.value)}
  //               className="w-full px-4 py-3 rounded-lg border border-gray-300  bg-gray-50  text-gray-900 "
  //             />
  //           </div>

  //           {/* Email */}
  //           <div>
  //             <label className="flex items-center gap-2 text-sm font-medium text-gray-700  mb-2">
  //               <Mail size={14} /> Email
  //             </label>
  //             <div className="w-full px-4 py-3 rounded-lg border bg-gray-100  text-gray-500  cursor-not-allowed">
  //               {admin?.email}
  //             </div>
  //           </div>
  //         </div>

  //         {/* Password */}
  //         <div>
  //           <label className="flex items-center gap-2 text-sm font-medium text-gray-700  mb-2">
  //             <Lock size={14} /> Password
  //           </label>
  //           <input
  //             type="password"
  //             value={password}
  //             onChange={(e) => setPassword(e.target.value)}
  //             placeholder="New password"
  //             className="w-full px-4 py-3 rounded-lg border border-gray-300  bg-gray-50  text-gray-900 "
  //           />
  //         </div>

  //         <button
  //           onClick={handleSave}
  //           disabled={saving}
  //           className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-lg"
  //         >
  //           {saving ? "Saving..." : "Save Changes"}
  //         </button>
  //       </section>

  //       {/* 2FA Status Card */}
  //       <TwoFAStatusCard />

  //       {/* Placeholder for device management */}
  //       <section className="bg-white  rounded-2xl border border-gray-200  shadow-lg p-8">
  //         <div className="flex items-center justify-between">
  //           <span className="text-gray-800  font-medium">Active Sessions</span>
  //           <Smartphone className="text-sky-500" size={22} />
  //         </div>
  //         <p className="text-sm text-gray-500  mt-2">
  //           Coming soon — device login controls.
  //         </p>
  //       </section>

  //       {/* Danger Zone */}
  //       <section className="bg-red-50  border border-red-300  rounded-2xl shadow p-6">
  //         <button
  //           onClick={logout}
  //           className="flex items-center justify-between w-full px-4 py-3 text-red-600 "
  //         >
  //           <span>Logout</span>
  //           <LogOut size={18} />
  //         </button>
  //       </section>
  //     </div>
  //   </div>
  // );

  return (
    <div className="min-h-screen  px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
            Account & Security
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your profile, authentication, and device settings.
          </p>
        </div>

        {/* Profile Information */}
        <section className="space-y-5 border border-gray-200 bg-white p-4 sm:p-6">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-base font-semibold text-gray-900">
              Profile Information
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Update your account details and password.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <User size={15} className="text-gray-400" />
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <Mail size={15} className="text-gray-400" />
                Email
              </label>
              <div className="w-full border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500">
                {admin?.email}
              </div>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Lock size={15} className="text-gray-400" />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter a new password"
              className="w-full border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
            />
          </div>

          {/* Save */}
          <div className="flex justify-end border-t border-gray-100 pt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center justify-center bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </section>

        {/* 2FA Status */}
        <TwoFAStatusCard />

        {/* Active Sessions */}
        <section className="border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Active Sessions
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Coming soon — device login controls.
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center bg-emerald-50 text-emerald-600">
              <Smartphone size={18} />
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="border border-red-200 bg-red-50/50 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-red-700">Logout</h2>
              <p className="mt-1 text-xs text-red-600/80">
                Sign out of your current admin session.
              </p>
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center justify-center gap-2 border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
