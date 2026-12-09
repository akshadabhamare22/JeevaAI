// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { Building2, Save, Loader2 } from "lucide-react";

// import organizationApi from "./api/organizationApi";
// import settingsApi from "./api/settingsApi";

// const inputClass = `
//   h-[46px] w-full
//   rounded-lg
//   border border-white/[0.08]
//   bg-[#171719]
//   px-3
//   text-sm
//   outline-none
//   placeholder:text-zinc-600
//   focus:border-cyan-400/60
//   disabled:cursor-not-allowed
//   disabled:opacity-60
// `;

// const labelClass =
//   "mb-2 block text-[12px] font-semibold text-zinc-400";

// export default function Organization() {
//   const [org, setOrg] = useState(null);
//   const [role, setRole] = useState("user");

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   const [loading, setLoading] = useState(true);
//   const [loadError, setLoadError] = useState("");
//   const [saving, setSaving] = useState(false);

//   const fillForm = (data) => {
//     setOrg(data);
//     setName(data.name || "");
//     setEmail(data.email || "");
//     setPhone(data.phone || "");
//   };

//   // =========================================================
//   // LOAD ORGANIZATION
//   // =========================================================

//   useEffect(() => {
//     let cancelled = false;

//     const load = async () => {
//       try {
//         const [orgData, profile] = await Promise.all([
//           organizationApi.getOrganization(),
//           settingsApi.getProfile(),
//         ]);

//         if (cancelled) return;

//         fillForm(orgData);
//         setRole(profile.role);
//       } catch (error) {
//         if (!cancelled) setLoadError(error.message);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     load();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const canEdit = role === "admin" || role === "superadmin";

//   // =========================================================
//   // SAVE ORGANIZATION SETTINGS
//   // =========================================================

//   const handleSaveOrganization = async (event) => {
//     event.preventDefault();

//     if (!name.trim()) {
//       toast.error("Organization name is required.");
//       return;
//     }

//     if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
//       toast.error("Please enter a valid contact email.");
//       return;
//     }

//     setSaving(true);

//     try {
//       const updated = await organizationApi.updateOrganization({
//         name: name.trim(),
//         email: email.trim() || null,
//         phone: phone.trim() || null,
//       });

//       fillForm(updated);
//       toast.success("Changes saved successfully!");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-[300px] items-center justify-center text-zinc-500">
//         <Loader2 size={22} className="animate-spin" />
//       </div>
//     );
//   }

//   if (loadError || !org) {
//     return (
//       <div className="mx-auto max-w-[800px] px-7 py-10">
//         <div className="rounded-xl border border-red-500/30 bg-red-500/[0.05] p-5 text-[14px] text-red-400">
//           {loadError || "Unable to load your organization."}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-[800px] px-7 py-10">

//       {/* Header */}
//       <div className="mb-7">
//         <h2 className="text-[26px] font-bold tracking-tight">
//           Organization
//         </h2>

//         <p className="mt-1 text-[14px] text-zinc-500">
//           Manage your organization settings and contact details.
//         </p>
//       </div>

//       {/* =================================================
//           YOUR ORGANIZATION
//       ================================================= */}

//       <div
//         className="
//           mb-6 rounded-xl
//           border border-white/[0.08]
//           bg-[#0d0d10]
//           p-6
//         "
//       >
//         <div className="mb-5">
//           <div className="flex items-center gap-2">
//             <Building2 size={18} className="text-cyan-400" />

//             <h3 className="text-[17px] font-bold">
//               Your Organization
//             </h3>
//           </div>

//           <p className="mt-1 text-[12px] text-zinc-500">
//             The organization you are currently working in.
//           </p>
//         </div>

//         <div
//           className="
//             relative flex w-[240px]
//             items-center justify-between
//             rounded-xl
//             border border-cyan-400/60
//             bg-cyan-400/[0.06]
//             px-4 py-4
//           "
//         >
//           <span
//             className="
//               absolute left-0 top-0
//               h-full w-[3px]
//               rounded-l-xl
//               bg-cyan-400
//             "
//           />

//           <div className="min-w-0">
//             <p className="truncate text-[15px] font-bold">
//               {org.name}
//             </p>

//             <p className="mt-1 text-[12px] uppercase text-zinc-400">
//               {role}
//             </p>
//           </div>

//           <span className="text-cyan-400">✓</span>
//         </div>
//       </div>

//       {/* =================================================
//           ORGANIZATION DETAILS
//       ================================================= */}

//       <form
//         onSubmit={handleSaveOrganization}
//         className="
//           rounded-xl
//           border border-white/[0.08]
//           bg-[#0d0d10]
//           p-6
//         "
//       >
//         <div className="mb-5 flex items-center gap-4">

//           <div
//             className="
//               flex h-[60px] w-[60px]
//               items-center justify-center
//               rounded-xl
//               bg-cyan-400
//               text-[#061218]
//             "
//           >
//             <Building2 size={30} />
//           </div>

//           <div className="min-w-0">
//             <h3 className="truncate text-[20px] font-bold">
//               {org.name}
//             </h3>

//             <p className="mt-1 text-[11px] text-zinc-500">
//               # {org.id}
//             </p>
//           </div>

//         </div>

//         <div className="mb-6 h-px bg-white/[0.07]" />

//         {!canEdit && (
//           <p className="mb-4 rounded-lg border border-amber-500/20 bg-amber-500/[0.05] px-3 py-2 text-[12px] text-amber-400">
//             Only organization admins can edit these details.
//           </p>
//         )}

//         {/* Organization Name */}
//         <div>
//           <label className={labelClass}>Organization Name</label>

//           <input
//             value={name}
//             maxLength={255}
//             disabled={!canEdit}
//             onChange={(e) => setName(e.target.value)}
//             className={inputClass}
//           />
//         </div>

//         {/* Contact email + phone */}
//         <div className="mt-4 grid grid-cols-2 gap-4">

//           <div>
//             <label className={labelClass}>Contact Email</label>

//             <input
//               type="email"
//               value={email}
//               disabled={!canEdit}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="contact@company.com"
//               className={inputClass}
//             />
//           </div>

//           <div>
//             <label className={labelClass}>Phone</label>

//             <input
//               value={phone}
//               maxLength={50}
//               disabled={!canEdit}
//               onChange={(e) => setPhone(e.target.value)}
//               placeholder="+91 98765 43210"
//               className={inputClass}
//             />
//           </div>

//         </div>

//         {/* Save Changes */}
//         {canEdit && (
//           <button
//             type="submit"
//             disabled={saving}
//             className="
//               mt-5 flex items-center gap-2
//               rounded-lg
//               bg-cyan-400
//               px-5 py-3
//               text-sm
//               font-semibold
//               text-[#041015]
//               transition
//               hover:bg-cyan-300
//               disabled:cursor-not-allowed
//               disabled:opacity-60
//             "
//           >
//             {saving ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <Save size={16} />
//             )}
//             {saving ? "Saving..." : "Save Changes"}
//           </button>
//         )}

//         <div className="my-6 h-px bg-white/[0.07]" />

//         {/* Stats */}
//         <div className="grid grid-cols-3 gap-4">

//           <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
//             <p className="text-xs text-zinc-500">Credits</p>

//             <p className="mt-1 font-bold">
//               {Number(org.credit_balance).toLocaleString("en-IN", {
//                 maximumFractionDigits: 2,
//               })}
//             </p>
//           </div>

//           <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
//             <p className="text-xs text-zinc-500">Plan</p>

//             <p className="mt-1 font-bold capitalize">{org.plan}</p>
//           </div>

//           <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
//             <p className="text-xs text-zinc-500">Max Concurrency</p>

//             <p className="mt-1 font-bold">{org.max_concurrent_calls}</p>
//           </div>

//         </div>
//       </form>
//     </div>
//   );
// }




import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Building2, Save, Loader2 } from "lucide-react";

import organizationApi from "./api/organizationApi";
import settingsApi from "./api/settingsApi";

const inputClass = `
  h-[46px] w-full
  rounded-lg
  border border-white/[0.08]
  bg-[#171719]
  px-3
  text-sm
  outline-none
  placeholder:text-zinc-600
  focus:border-cyan-400/60
  disabled:cursor-not-allowed
  disabled:opacity-60
`;

const labelClass =
  "mb-2 block text-[12px] font-semibold text-zinc-400";

export default function Organization() {
  const [org, setOrg] = useState(null);
  const [role, setRole] = useState("user");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);

  const fillForm = (data) => {
    setOrg(data);
    setName(data.name || "");
    setEmail(data.email || "");
    setPhone(data.phone || "");
  };

  // =========================================================
  // LOAD ORGANIZATION
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [orgData, profile] = await Promise.all([
          organizationApi.getOrganization(),
          settingsApi.getProfile(),
        ]);

        if (cancelled) return;

        fillForm(orgData);
        setRole(profile.role);
      } catch (error) {
        if (!cancelled) setLoadError(error.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const canEdit = role === "admin" || role === "superadmin";

  // =========================================================
  // SAVE ORGANIZATION SETTINGS
  // =========================================================

  const handleSaveOrganization = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      toast.error("Organization name is required.");
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid contact email.");
      return;
    }

    setSaving(true);

    try {
      const updated = await organizationApi.updateOrganization({
        name: name.trim(),
        email: email.trim() || null,
        phone: phone.trim() || null,
      });

      fillForm(updated);
      toast.success("Changes saved successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-zinc-500">
        <Loader2 size={22} className="animate-spin" />
      </div>
    );
  }

  if (loadError || !org) {
    return (
      <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10">
        <div className="rounded-xl border border-red-500/30 bg-red-500/[0.05] p-5 text-[14px] text-red-400">
          {loadError || "Unable to load your organization."}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10">

      {/* Header */}
      <div className="mb-7">
        <h2 className="text-[22px] font-bold tracking-tight sm:text-[26px]">
          Organization
        </h2>

        <p className="mt-1 text-[14px] text-zinc-500">
          Manage your organization settings and contact details.
        </p>
      </div>

      {/* =================================================
          YOUR ORGANIZATION
      ================================================= */}

      <div
        className="
          mb-6 rounded-xl
          border border-white/[0.08]
          bg-[#0d0d10] p-4 sm:p-6
        "
      >
        <div className="mb-5">
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-cyan-400" />

            <h3 className="text-[17px] font-bold">
              Your Organization
            </h3>
          </div>

          <p className="mt-1 text-[12px] text-zinc-500">
            The organization you are currently working in.
          </p>
        </div>

        <div
          className="
            relative flex w-full sm:w-[240px]
            items-center justify-between
            rounded-xl
            border border-cyan-400/60
            bg-cyan-400/[0.06]
            px-4 py-4
          "
        >
          <span
            className="
              absolute left-0 top-0
              h-full w-[3px]
              rounded-l-xl
              bg-cyan-400
            "
          />

          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold">
              {org.name}
            </p>

            <p className="mt-1 text-[12px] uppercase text-zinc-400">
              {role}
            </p>
          </div>

          <span className="text-cyan-400">✓</span>
        </div>
      </div>

      {/* =================================================
          ORGANIZATION DETAILS
      ================================================= */}

      <form
        onSubmit={handleSaveOrganization}
        className="
          rounded-xl
          border border-white/[0.08]
          bg-[#0d0d10] p-4 sm:p-6
        "
      >
        <div className="mb-5 flex items-center gap-4">

          <div
            className="
              flex h-[60px] w-[60px] shrink-0 items-center justify-center
              rounded-xl
              bg-cyan-400
              text-[#061218]
            "
          >
            <Building2 size={30} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[20px] font-bold">
              {org.name}
            </h3>

            <p className="mt-1 break-all text-[11px] text-zinc-500"> # {org.id}
            </p>
          </div>

        </div>

        <div className="mb-6 h-px bg-white/[0.07]" />

        {!canEdit && (
          <p className="mb-4 rounded-lg border border-amber-500/20 bg-amber-500/[0.05] px-3 py-2 text-[12px] text-amber-400">
            Only organization admins can edit these details.
          </p>
        )}

        {/* Organization Name */}
        <div>
          <label className={labelClass}>Organization Name</label>

          <input
            value={name}
            maxLength={255}
            disabled={!canEdit}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Contact email + phone */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div>
            <label className={labelClass}>Contact Email</label>

            <input
              type="email"
              value={email}
              disabled={!canEdit}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@company.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Phone</label>

            <input
              value={phone}
              maxLength={50}
              disabled={!canEdit}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>

        </div>

        {/* Save Changes */}
        {canEdit && (
          <button
            type="submit"
            disabled={saving}
            className="
              mt-5 flex w-full items-center justify-center gap-2 sm:w-auto
              rounded-lg
              bg-cyan-400
              px-5 py-3
              text-sm
              font-semibold
              text-[#041015]
              transition
              hover:bg-cyan-300
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {saving ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        )}

        <div className="my-6 h-px bg-white/[0.07]" />

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
            <p className="text-xs text-zinc-500">Credits</p>

            <p className="mt-1 font-bold">
              {Number(org.credit_balance).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
            <p className="text-xs text-zinc-500">Plan</p>

            <p className="mt-1 font-bold capitalize">{org.plan}</p>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-[#171719] p-4">
            <p className="text-xs text-zinc-500">Max Concurrency</p>

            <p className="mt-1 font-bold">{org.max_concurrent_calls}</p>
          </div>

        </div>
      </form>
    </div>
  );
}