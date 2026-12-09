// import React, { useState } from "react";
// import { Eye, EyeOff, ArrowRight, Loader2, Info } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// const Register = () => {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [isGoogleLoading, setIsGoogleLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     organizationName: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     countryCode: "US +1",
//     phoneNumber: "",
//     password: "",
//     referral: "",
//   });

//   const handleChange = (e) => {
//     setFormData((previous) => ({
//       ...previous,
//       [e.target.name]: e.target.value,
//     }));
//     setError("");
//   };

//   const handleGoogleSignup = () => {
//     setIsGoogleLoading(true);
//     setError("");

//     const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";
//     const REDIRECT_URI = `${window.location.origin}/auth/google/callback`;
//     const SCOPE = "openid email profile";

//     const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${encodeURIComponent(
//       REDIRECT_URI
//     )}&response_type=code&scope=${encodeURIComponent(SCOPE)}&access_type=offline&prompt=consent`;

//     setTimeout(() => {
//       window.location.href = googleAuthUrl;
//     }, 500);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!formData.organizationName.trim()) return setError("Organization name is required.");
//     if (!formData.firstName.trim() || !formData.lastName.trim()) return setError("First and last name are required.");
//     if (!formData.email.trim()) return setError("Email is required.");
//     if (!formData.phoneNumber.trim()) return setError("Phone number is required.");
//     if (formData.password.length < 8) return setError("Password must be at least 8 characters.");

//     localStorage.setItem(
//       "JeevaAI_auth",
//       JSON.stringify({
//         isAuthenticated: true,
//         email: formData.email,
//         organization: formData.organizationName,
//       })
//     );

//     navigate("/dashboard", { replace: true });
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.05, delayChildren: 0.1 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 15 },
//     visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 110 } },
//   };

//   const leftSectionVariants = {
//     hidden: { opacity: 0, x: -50 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   const rightSectionVariants = {
//     hidden: { opacity: 0, x: 50 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   // Compact input styling
//   const inputClass =
//     "h-[38px] w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[13px] text-gray-100 outline-none placeholder:text-gray-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400";

//   const labelClass = "mb-1 block text-[12px] font-medium text-gray-300";

//   return (
//     <div className="h-screen w-screen overflow-hidden bg-[#08080a] text-white">
//       <div className="grid h-full grid-cols-1 lg:grid-cols-2">

//         {/* LEFT SECTION */}
//         <motion.section
//           variants={leftSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="relative hidden h-full overflow-hidden px-10 py-8 sm:px-14 lg:flex xl:px-16"
//           style={{
//             backgroundColor: "#10191a",
//             backgroundImage: `
//               radial-gradient(circle at 75% 20%, rgba(25, 75, 73, 0.20), transparent 38%),
//               radial-gradient(circle at 20% 80%, rgba(5, 40, 42, 0.25), transparent 40%)
//             `,
//           }}
//         >
//           <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:4px_4px]" />

//           <div className="relative z-10 flex w-full flex-col">
//             {/* Logo */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="flex items-center gap-3"
//             >
//               <motion.img
//                 whileHover={{ scale: 1.1, rotate: 5 }}
//                 src="/logo.svg"
//                 alt="Jeeva Logo"
//                 className="h-12 w-12 rounded-full object-contain"
//                 onError={(e) => { e.currentTarget.style.display = "none"; }}
//               />
//               <span className="text-2xl font-bold tracking-tight">Jeeva</span>
//             </motion.div>

//             {/* Content */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-20 max-w-[600px] xl:mt-24"
//             >
//               <motion.p
//                 variants={itemVariants}
//                 className="mb-6 text-[15px] font-semibold uppercase tracking-wide text-cyan-400"
//               >
//                 Join the revolution
//               </motion.p>

//               <motion.h1
//                 variants={itemVariants}
//                 className="text-4xl font-bold leading-[1.06] tracking-[-1.5px] text-gray-100 xl:text-[50px]"
//               >
//                 Start building the future
//                 <br />
//                 of voice AI today
//               </motion.h1>

//               <motion.p
//                 variants={itemVariants}
//                 className="mt-7 max-w-[560px] text-[17px] leading-8 text-gray-400"
//               >
//                 Create your organization, invite your team, and deploy intelligent
//                 voice agents in minutes.
//               </motion.p>
//             </motion.div>

//             {/* Statistics */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-auto flex gap-14 pt-10"
//             >
//               {[
//                 { value: "5000+", label: "Leading companies" },
//                 { value: "0ms", label: "Latency overhead" },
//                 { value: "24/7", label: "Expert support" },
//               ].map((stat, index) => (
//                 <motion.div key={index} variants={itemVariants}>
//                   <h3 className="text-3xl font-bold text-gray-100">{stat.value}</h3>
//                   <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </motion.section>

//         {/* RIGHT SECTION */}
//         <motion.section
//           variants={rightSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="flex h-full items-center justify-center overflow-hidden bg-[#08080a] px-6 py-6 sm:px-12 lg:px-16 xl:px-20"
//         >
//           <div className="w-full max-w-[420px]">
//             {/* Mobile Logo */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="mb-4 flex items-center gap-2 lg:hidden"
//             >
//               <img src="/logo.svg" alt="Jeeva Logo" className="h-9 w-9 rounded-full object-contain" />
//               <span className="text-lg font-bold">Jeeva</span>
//             </motion.div>

//             {/* Heading */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mb-4"
//             >
//               <motion.h2
//                 variants={itemVariants}
//                 className="text-[26px] font-bold tracking-[-0.5px] text-gray-100"
//               >
//                 Create an account
//               </motion.h2>
//               <motion.p
//                 variants={itemVariants}
//                 className="mt-1 text-[13px] text-gray-400"
//               >
//                 Enter your details to get started.
//               </motion.p>
//             </motion.div>

//             {/* Google Button */}
//             <motion.button
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               whileHover={{ scale: isGoogleLoading ? 1 : 1.02, backgroundColor: isGoogleLoading ? "#101012" : "#18181b" }}
//               whileTap={{ scale: isGoogleLoading ? 1 : 0.98 }}
//               type="button"
//               disabled={isGoogleLoading}
//               onClick={handleGoogleSignup}
//               className="flex h-9 w-full items-center justify-center gap-2.5 rounded-md border border-[#29292d] bg-[#101012] text-[13px] font-semibold text-gray-200 transition disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               {isGoogleLoading ? (
//                 <>
//                   <Loader2 size={14} className="animate-spin text-cyan-400" />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <svg width="15" height="15" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
//                     <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
//                     <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
//                     <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
//                     <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
//                   </svg>
//                   <span>Sign up with Google</span>
//                 </>
//               )}
//             </motion.button>

//             {/* Divider */}
//             <motion.div
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="my-3 flex items-center gap-3"
//             >
//               <div className="h-px flex-1 bg-[#28282c]" />
//               <span className="text-[12px] text-gray-500">or</span>
//               <div className="h-px flex-1 bg-[#28282c]" />
//             </motion.div>

//             {/* Error */}
//             <AnimatePresence>
//               {error && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0, marginBottom: 0 }}
//                   animate={{ opacity: 1, height: "auto", marginBottom: 10 }}
//                   exit={{ opacity: 0, height: 0, marginBottom: 0 }}
//                   className="overflow-hidden rounded-md border border-red-500/30 bg-red-500/10 p-2 text-[12px] text-red-400"
//                 >
//                   {error}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Form */}
//             <motion.form
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               onSubmit={handleSubmit}
//               className="space-y-2.5"
//             >
//               {/* Organization Name */}
//               <motion.div variants={itemVariants}>
//                 <label htmlFor="organizationName" className={labelClass}>
//                   Organization Name
//                 </label>
//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="organizationName"
//                   name="organizationName"
//                   type="text"
//                   placeholder="Acme Corp"
//                   value={formData.organizationName}
//                   onChange={handleChange}
//                   required
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* First / Last Name */}
//               <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2.5">
//                 <div>
//                   <label htmlFor="firstName" className={labelClass}>First Name</label>
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="firstName"
//                     name="firstName"
//                     type="text"
//                     placeholder="John"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="lastName" className={labelClass}>Last Name</label>
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="lastName"
//                     name="lastName"
//                     type="text"
//                     placeholder="Doe"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                   />
//                 </div>
//               </motion.div>

//               {/* Email */}
//               <motion.div variants={itemVariants}>
//                 <label htmlFor="email" className={`${labelClass} flex items-center gap-1`}>
//                   Email
//                   <Info size={11} className="text-gray-500" />
//                 </label>
//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="name@company.com"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* Phone Number */}
//               <motion.div variants={itemVariants}>
//                 <label htmlFor="phoneNumber" className={labelClass}>Phone Number</label>
//                 <div className="flex gap-2">
//                   <select
//                     name="countryCode"
//                     value={formData.countryCode}
//                     onChange={handleChange}
//                     className="h-[38px] rounded-md border border-[#29292d] bg-[#101012] px-2.5 text-[13px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
//                   >
//                     <option value="US +1">US +1</option>
//                     <option value="IN +91">IN +91</option>
//                     <option value="UK +44">UK +44</option>
//                     <option value="AU +61">AU +61</option>
//                     <option value="CA +1">CA +1</option>
//                     <option value="DE +49">DE +49</option>
//                     <option value="FR +33">FR +33</option>
//                     <option value="JP +81">JP +81</option>
//                   </select>
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="phoneNumber"
//                     name="phoneNumber"
//                     type="tel"
//                     placeholder="9876543210"
//                     value={formData.phoneNumber}
//                     onChange={handleChange}
//                     required
//                     className={`${inputClass} flex-1`}
//                   />
//                 </div>
//               </motion.div>

//               {/* Password */}
//               <motion.div variants={itemVariants}>
//                 <label htmlFor="password" className={labelClass}>Password</label>
//                 <div className="relative">
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="••••••••"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                     minLength={8}
//                     className={`${inputClass} pr-10`}
//                   />
//                   <motion.button
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.9 }}
//                     type="button"
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     onClick={() => setShowPassword((previous) => !previous)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300"
//                   >
//                     {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
//                   </motion.button>
//                 </div>
//               </motion.div>

//               {/* Referral */}
//               <motion.div variants={itemVariants}>
//                 <label htmlFor="referral" className={labelClass}>
//                   How did you hear about us?
//                 </label>
//                 <select
//                   id="referral"
//                   name="referral"
//                   value={formData.referral}
//                   onChange={handleChange}
//                   className="h-[38px] w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[13px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
//                 >
//                   <option value="">Select an option</option>
//                   <option value="google">Google Search</option>
//                   <option value="linkedin">LinkedIn</option>
//                   <option value="twitter">Twitter / X</option>
//                   <option value="friend">Friend / Colleague</option>
//                   <option value="event">Conference / Event</option>
//                   <option value="blog">Blog / Article</option>
//                   <option value="other">Other</option>
//                 </select>
//               </motion.div>

//               {/* Submit */}
//               <motion.button
//                 variants={itemVariants}
//                 whileHover={{ scale: 1.02, backgroundColor: "#45d5f1" }}
//                 whileTap={{ scale: 0.98 }}
//                 type="submit"
//                 className="group flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#25c7e8] text-[14px] font-semibold text-[#061015] transition"
//               >
//                 Create account
//                 <motion.span className="transition-transform group-hover:translate-x-1">
//                   <ArrowRight size={16} />
//                 </motion.span>
//               </motion.button>
//             </motion.form>

//             {/* Sign in link */}
//             <motion.p
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-4 text-center text-[12.5px] text-gray-400"
//             >
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-semibold text-gray-200 transition hover:text-cyan-400"
//               >
//                 Sign in
//               </Link>
//             </motion.p>
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// };

// export default Register;


// import React, { useState } from "react";
// import axios from "axios";
// import {
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Loader2,
//   Info,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import config from "../../config/Config";

// // =========================================================
// // API Error Handler
// // =========================================================
// const getApiError = (error) => {
//   const data = error?.response?.data;

//   if (Array.isArray(data?.detail)) {
//     return data.detail
//       .map((item) => {
//         const field = item?.loc?.filter(
//           (part) => part !== "body"
//         ).join(".");

//         return field
//           ? `${field}: ${item?.msg || "Invalid value"}`
//           : item?.msg;
//       })
//       .filter(Boolean)
//       .join(", ");
//   }

//   if (typeof data?.detail === "string") {
//     return data.detail;
//   }

//   if (typeof data?.message === "string") {
//     return data.message;
//   }

//   if (typeof data?.error === "string") {
//     return data.error;
//   }

//   if (error?.code === "ERR_NETWORK") {
//     return "Cannot connect to the server. Check that the backend is running and the API URL is correct.";
//   }

//   return error?.message || "Unable to register. Please try again.";
// };

// // =========================================================
// // Referral Enum Mapping - Exact Backend Values
// // =========================================================
// const referralMap = {
//   google: "google_search",
//   social: "social_media",
//   linkedin: "linkedin",
//   friend: "friend_or_colleague",
//   blog: "blog_or_article",
//   event: "event_or_webinar",
//   other: "other",
// };

// const Register = () => {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [isGoogleLoading, setIsGoogleLoading] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     organizationName: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     countryCode: "IN +91",
//     phoneNumber: "",
//     password: "",
//     referral: "",
//   });

//   // =========================================================
//   // Input Handler
//   // =========================================================
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setError("");
//   };

//   // =========================================================
//   // Google Signup
//   // Google OAuth is not configured yet.
//   // =========================================================
//   const handleGoogleSignup = () => {
//     setError(
//       "Google signup is not configured yet. Please register using the form."
//     );
//   };

//   // =========================================================
//   // Registration API
//   // POST /api/v1/auth/register
//   // =========================================================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     const organizationName = formData.organizationName.trim();
//     const firstName = formData.firstName.trim();
//     const lastName = formData.lastName.trim();
//     const email = formData.email.trim().toLowerCase();
//     const phoneNumber = formData.phoneNumber.trim();
//     const password = formData.password;

//     // STEP 1: Frontend Validation

//     if (!organizationName) {
//       setError("Organization name is required.");
//       return;
//     }

//     if (organizationName.length > 255) {
//       setError("Organization name cannot exceed 255 characters.");
//       return;
//     }

//     if (!firstName || !lastName) {
//       setError("First and last name are required.");
//       return;
//     }

//     if (firstName.length > 100 || lastName.length > 100) {
//       setError("First and last name cannot exceed 100 characters.");
//       return;
//     }

//     if (!email) {
//       setError("Email is required.");
//       return;
//     }

//     if (phoneNumber.length === 0) {
//       setError("Phone number is required.");
//       return;
//     }

//     // Backend accepts spaces, dashes and parentheses,
//     // but stores digits only.
//     const cleanPhoneNumber = phoneNumber.replace(/[\s\-()]/g, "");

//     if (!/^\d{6,15}$/.test(cleanPhoneNumber)) {
//       setError("Phone number must contain 6 to 15 digits.");
//       return;
//     }

//     if (password.length < 8 || password.length > 72) {
//       setError("Password must contain 8 to 72 characters.");
//       return;
//     }

//     // STEP 2: Extract Country Code

//     const phoneCountryCode = formData.countryCode
//       .trim()
//       .split(/\s+/)
//       .pop();

//     if (!/^\+\d{1,4}$/.test(phoneCountryCode)) {
//       setError("Please select a valid country code.");
//       return;
//     }

//     // STEP 3: Referral Validation

//     const referralSource = formData.referral
//       ? referralMap[formData.referral]
//       : null;

//     if (formData.referral && !referralSource) {
//       setError("Please select a valid referral source.");
//       return;
//     }

//     // STEP 4: Exact Backend Payload

//     const payload = {
//       organization_name: organizationName,
//       first_name: firstName,
//       last_name: lastName,
//       email,
//       phone_country_code: phoneCountryCode,
//       phone_number: cleanPhoneNumber,
//       password,
//       referral_source: referralSource,
//     };

//     try {
//       setIsLoading(true);

//       console.log("Registration payload:", {
//         ...payload,
//         password: "********",
//       });

//       // STEP 5: Call Registration API

//       const response = await axios.post(
//         `${config.BASE_URL}/auth/register`,
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//         }
//       );

//       console.log("Registration successful:", response.data);

//       // STEP 6: Clear Previous Authentication

//       localStorage.removeItem("JeevaAI_auth");
//       localStorage.removeItem("access_token");
//       localStorage.removeItem("refresh_token");
//       localStorage.removeItem("JeevaAI_user");

//       // STEP 7: Redirect to Login

//       navigate("/login", {
//         replace: true,
//         state: {
//           registered: true,
//           email,
//         },
//       });
//     } catch (error) {
//       console.error("Registration error:", error);

//       setError(getApiError(error));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // =========================================================
//   // Animation Variants
//   // =========================================================
//   const containerVariants = {
//     hidden: {
//       opacity: 0,
//     },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.05,
//         delayChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       y: 15,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         type: "spring",
//         stiffness: 110,
//       },
//     },
//   };

//   const leftSectionVariants = {
//     hidden: {
//       opacity: 0,
//       x: -50,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const rightSectionVariants = {
//     hidden: {
//       opacity: 0,
//       x: 50,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   // =========================================================
//   // Input Styling
//   // =========================================================
//   const inputClass =
//     "h-[38px] w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[13px] text-gray-100 outline-none placeholder:text-gray-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400";

//   const labelClass =
//     "mb-1 block text-[12px] font-medium text-gray-300";

//   // =========================================================
//   // UI
//   // =========================================================
//   return (
//     <div className="h-screen w-screen overflow-hidden bg-[#08080a] text-white">
//       <div className="grid h-full grid-cols-1 lg:grid-cols-2">

//         {/* LEFT SECTION */}
//         <motion.section
//           variants={leftSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="relative hidden h-full overflow-hidden px-10 py-8 sm:px-14 lg:flex xl:px-16"
//           style={{
//             backgroundColor: "#10191a",
//             backgroundImage: `
//               radial-gradient(
//                 circle at 75% 20%,
//                 rgba(25, 75, 73, 0.20),
//                 transparent 38%
//               ),
//               radial-gradient(
//                 circle at 20% 80%,
//                 rgba(5, 40, 42, 0.25),
//                 transparent 40%
//               )
//             `,
//           }}
//         >
//           <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:4px_4px]" />

//           <div className="relative z-10 flex w-full flex-col">

//             {/* Logo */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="flex items-center gap-3"
//             >
//               <motion.img
//                 whileHover={{ scale: 1.1, rotate: 5 }}
//                 src="/logo.svg"
//                 alt="Jeeva Logo"
//                 className="h-12 w-12 rounded-full object-contain"
//                 onError={(e) => {
//                   e.currentTarget.style.display = "none";
//                 }}
//               />

//               <span className="text-2xl font-bold tracking-tight">
//                 Jeeva
//               </span>
//             </motion.div>

//             {/* Content */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-20 max-w-[600px] xl:mt-24"
//             >
//               <motion.p
//                 variants={itemVariants}
//                 className="mb-6 text-[15px] font-semibold uppercase tracking-wide text-cyan-400"
//               >
//                 Join the revolution
//               </motion.p>

//               <motion.h1
//                 variants={itemVariants}
//                 className="text-4xl font-bold leading-[1.06] tracking-[-1.5px] text-gray-100 xl:text-[50px]"
//               >
//                 Start building the future
//                 <br />
//                 of voice AI today
//               </motion.h1>

//               <motion.p
//                 variants={itemVariants}
//                 className="mt-7 max-w-[560px] text-[17px] leading-8 text-gray-400"
//               >
//                 Create your organization, invite your team, and deploy
//                 intelligent voice agents in minutes.
//               </motion.p>
//             </motion.div>

//             {/* Statistics */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-auto flex gap-14 pt-10"
//             >
//               {[
//                 { value: "5000+", label: "Leading companies" },
//                 { value: "0ms", label: "Latency overhead" },
//                 { value: "24/7", label: "Expert support" },
//               ].map((stat, index) => (
//                 <motion.div key={index} variants={itemVariants}>
//                   <h3 className="text-3xl font-bold text-gray-100">
//                     {stat.value}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-500">
//                     {stat.label}
//                   </p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </motion.section>

//         {/* RIGHT SECTION */}
//         <motion.section
//           variants={rightSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="flex h-full items-center justify-center overflow-hidden bg-[#08080a] px-6 py-6 sm:px-12 lg:px-16 xl:px-20"
//         >
//           <div className="w-full max-w-[420px]">

//             {/* Mobile Logo */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="mb-4 flex items-center gap-2 lg:hidden"
//             >
//               <img
//                 src="/logo.svg"
//                 alt="Jeeva Logo"
//                 className="h-9 w-9 rounded-full object-contain"
//               />

//               <span className="text-lg font-bold">Jeeva</span>
//             </motion.div>

//             {/* Heading */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mb-4"
//             >
//               <motion.h2
//                 variants={itemVariants}
//                 className="text-[26px] font-bold tracking-[-0.5px] text-gray-100"
//               >
//                 Create an account
//               </motion.h2>

//               <motion.p
//                 variants={itemVariants}
//                 className="mt-1 text-[13px] text-gray-400"
//               >
//                 Enter your details to get started.
//               </motion.p>
//             </motion.div>

//             {/* Google Signup */}
//             <motion.button
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               whileHover={{
//                 scale: 1.02,
//                 backgroundColor: "#18181b",
//               }}
//               whileTap={{ scale: 0.98 }}
//               type="button"
//               disabled={isGoogleLoading || isLoading}
//               onClick={handleGoogleSignup}
//               className="flex h-9 w-full items-center justify-center gap-2.5 rounded-md border border-[#29292d] bg-[#101012] text-[13px] font-semibold text-gray-200 transition disabled:cursor-not-allowed disabled:opacity-70"
//             >
//               {isGoogleLoading ? (
//                 <>
//                   <Loader2
//                     size={14}
//                     className="animate-spin text-cyan-400"
//                   />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <svg
//                     width="15"
//                     height="15"
//                     viewBox="0 0 48 48"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       fill="#FFC107"
//                       d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
//                     />
//                     <path
//                       fill="#FF3D00"
//                       d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
//                     />
//                     <path
//                       fill="#4CAF50"
//                       d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
//                     />
//                     <path
//                       fill="#1976D2"
//                       d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
//                     />
//                   </svg>
//                   <span>Sign up with Google</span>
//                 </>
//               )}
//             </motion.button>

//             {/* Divider */}
//             <motion.div
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="my-3 flex items-center gap-3"
//             >
//               <div className="h-px flex-1 bg-[#28282c]" />
//               <span className="text-[12px] text-gray-500">or</span>
//               <div className="h-px flex-1 bg-[#28282c]" />
//             </motion.div>

//             {/* Error */}
//             <AnimatePresence>
//               {error && (
//                 <motion.div
//                   initial={{
//                     opacity: 0,
//                     height: 0,
//                     marginBottom: 0,
//                   }}
//                   animate={{
//                     opacity: 1,
//                     height: "auto",
//                     marginBottom: 10,
//                   }}
//                   exit={{
//                     opacity: 0,
//                     height: 0,
//                     marginBottom: 0,
//                   }}
//                   className="overflow-hidden rounded-md border border-red-500/30 bg-red-500/10 p-2 text-[12px] text-red-400"
//                 >
//                   {error}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Registration Form */}
//             <motion.form
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               onSubmit={handleSubmit}
//               className="space-y-2.5"
//             >

//               {/* Organization Name */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="organizationName"
//                   className={labelClass}
//                 >
//                   Organization Name
//                 </label>

//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="organizationName"
//                   name="organizationName"
//                   type="text"
//                   placeholder="Acme Corp"
//                   value={formData.organizationName}
//                   onChange={handleChange}
//                   required
//                   maxLength={255}
//                   disabled={isLoading}
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* First / Last Name */}
//               <motion.div
//                 variants={itemVariants}
//                 className="grid grid-cols-2 gap-2.5"
//               >
//                 <div>
//                   <label
//                     htmlFor="firstName"
//                     className={labelClass}
//                   >
//                     First Name
//                   </label>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="firstName"
//                     name="firstName"
//                     type="text"
//                     placeholder="John"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                     maxLength={100}
//                     disabled={isLoading}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="lastName"
//                     className={labelClass}
//                   >
//                     Last Name
//                   </label>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="lastName"
//                     name="lastName"
//                     type="text"
//                     placeholder="Doe"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                     maxLength={100}
//                     disabled={isLoading}
//                     className={inputClass}
//                   />
//                 </div>
//               </motion.div>

//               {/* Email */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="email"
//                   className={`${labelClass} flex items-center gap-1`}
//                 >
//                   Email
//                   <Info size={11} className="text-gray-500" />
//                 </label>

//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="name@company.com"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   disabled={isLoading}
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* Phone Number */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="phoneNumber"
//                   className={labelClass}
//                 >
//                   Phone Number
//                 </label>

//                 <div className="flex gap-2">
//                   <select
//                     name="countryCode"
//                     value={formData.countryCode}
//                     onChange={handleChange}
//                     disabled={isLoading}
//                     className="h-[38px] rounded-md border border-[#29292d] bg-[#101012] px-2.5 text-[13px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
//                   >
//                     <option value="US +1">US +1</option>
//                     <option value="IN +91">IN +91</option>
//                     <option value="UK +44">UK +44</option>
//                     <option value="AU +61">AU +61</option>
//                     <option value="CA +1">CA +1</option>
//                     <option value="DE +49">DE +49</option>
//                     <option value="FR +33">FR +33</option>
//                     <option value="JP +81">JP +81</option>
//                   </select>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="phoneNumber"
//                     name="phoneNumber"
//                     type="tel"
//                     placeholder="9876543210"
//                     value={formData.phoneNumber}
//                     onChange={handleChange}
//                     required
//                     disabled={isLoading}
//                     className={`${inputClass} flex-1`}
//                   />
//                 </div>
//               </motion.div>

//               {/* Password */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="password"
//                   className={labelClass}
//                 >
//                   Password
//                 </label>

//                 <div className="relative">
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="••••••••"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                     minLength={8}
//                     maxLength={72}
//                     disabled={isLoading}
//                     className={`${inputClass} pr-10`}
//                   />

//                   <motion.button
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.9 }}
//                     type="button"
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
//                     }
//                     onClick={() =>
//                       setShowPassword((previous) => !previous)
//                     }
//                     disabled={isLoading}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300 disabled:cursor-not-allowed"
//                   >
//                     {showPassword ? (
//                       <EyeOff size={15} />
//                     ) : (
//                       <Eye size={15} />
//                     )}
//                   </motion.button>
//                 </div>
//               </motion.div>

//               {/* Referral */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="referral"
//                   className={labelClass}
//                 >
//                   How did you hear about us?
//                 </label>

//                 <select
//                   id="referral"
//                   name="referral"
//                   value={formData.referral}
//                   onChange={handleChange}
//                   disabled={isLoading}
//                   className="h-[38px] w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[13px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
//                 >
//                   <option value="">Select an option</option>
//                   <option value="google">Google Search</option>
//                   <option value="social">Social Media</option>
//                   <option value="linkedin">LinkedIn</option>
//                   <option value="friend">Friend / Colleague</option>
//                   <option value="blog">Blog / Article</option>
//                   <option value="event">Event / Webinar</option>
//                   <option value="other">Other</option>
//                 </select>
//               </motion.div>

//               {/* Submit */}
//               <motion.button
//                 variants={itemVariants}
//                 whileHover={{
//                   scale: isLoading ? 1 : 1.02,
//                   backgroundColor: "#45d5f1",
//                 }}
//                 whileTap={{
//                   scale: isLoading ? 1 : 0.98,
//                 }}
//                 type="submit"
//                 disabled={isLoading}
//                 className="group flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#25c7e8] text-[14px] font-semibold text-[#061015] transition disabled:cursor-not-allowed disabled:opacity-70"
//               >
//                 {isLoading ? (
//                   <>
//                     <Loader2 size={16} className="animate-spin" />
//                     <span>Creating account...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Create account</span>
//                     <motion.span className="transition-transform group-hover:translate-x-1">
//                       <ArrowRight size={16} />
//                     </motion.span>
//                   </>
//                 )}
//               </motion.button>
//             </motion.form>

//             {/* Sign In Link */}
//             <motion.p
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-4 text-center text-[12.5px] text-gray-400"
//             >
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-semibold text-gray-200 transition hover:text-cyan-400"
//               >
//                 Sign in
//               </Link>
//             </motion.p>
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// };

// export default Register;



// import React, { useState } from "react";
// import axios from "axios";
// import {
//   Eye,
//   EyeOff,
//   ArrowRight,
//   ArrowLeft,
//   Loader2,
//   Info,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import config from "../../config/Config";

// // =========================================================
// // API Error Handler
// // =========================================================
// const getApiError = (error) => {
//   const data = error?.response?.data;

//   if (Array.isArray(data?.detail)) {
//     return data.detail
//       .map((item) => {
//         const field = item?.loc?.filter(
//           (part) => part !== "body"
//         ).join(".");

//         return field
//           ? `${field}: ${item?.msg || "Invalid value"}`
//           : item?.msg;
//       })
//       .filter(Boolean)
//       .join(", ");
//   }

//   if (typeof data?.detail === "string") {
//     return data.detail;
//   }

//   if (typeof data?.message === "string") {
//     return data.message;
//   }

//   if (typeof data?.error === "string") {
//     return data.error;
//   }

//   if (error?.code === "ERR_NETWORK") {
//     return "Cannot connect to the server. Check that the backend is running and the API URL is correct.";
//   }

//   return error?.message || "Unable to register. Please try again.";
// };

// // =========================================================
// // Referral Enum Mapping - Exact Backend Values
// // =========================================================
// const referralMap = {
//   google: "google_search",
//   social: "social_media",
//   linkedin: "linkedin",
//   friend: "friend_or_colleague",
//   blog: "blog_or_article",
//   event: "event_or_webinar",
//   other: "other",
// };

// const Register = () => {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [isGoogleLoading, setIsGoogleLoading] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     organizationName: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     countryCode: "IN +91",
//     phoneNumber: "",
//     password: "",
//     referral: "",
//   });

//   // =========================================================
//   // Input Handler
//   // =========================================================
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setError("");
//   };

//   // =========================================================
//   // Google Signup
//   // Google OAuth is not configured yet.
//   // =========================================================
//   const handleGoogleSignup = () => {
//     setError(
//       "Google signup is not configured yet. Please register using the form."
//     );
//   };

//   // =========================================================
//   // Registration API
//   // POST /api/v1/auth/register
//   // =========================================================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     const organizationName = formData.organizationName.trim();
//     const firstName = formData.firstName.trim();
//     const lastName = formData.lastName.trim();
//     const email = formData.email.trim().toLowerCase();
//     const phoneNumber = formData.phoneNumber.trim();
//     const password = formData.password;

//     // STEP 1: Frontend Validation

//     if (!organizationName) {
//       setError("Organization name is required.");
//       return;
//     }

//     if (organizationName.length > 255) {
//       setError("Organization name cannot exceed 255 characters.");
//       return;
//     }

//     if (!firstName || !lastName) {
//       setError("First and last name are required.");
//       return;
//     }

//     if (firstName.length > 100 || lastName.length > 100) {
//       setError("First and last name cannot exceed 100 characters.");
//       return;
//     }

//     if (!email) {
//       setError("Email is required.");
//       return;
//     }

//     if (phoneNumber.length === 0) {
//       setError("Phone number is required.");
//       return;
//     }

//     // Backend accepts spaces, dashes and parentheses,
//     // but stores digits only.
//     const cleanPhoneNumber = phoneNumber.replace(/[\s\-()]/g, "");

//     if (!/^\d{6,15}$/.test(cleanPhoneNumber)) {
//       setError("Phone number must contain 6 to 15 digits.");
//       return;
//     }

//     if (password.length < 8 || password.length > 72) {
//       setError("Password must contain 8 to 72 characters.");
//       return;
//     }

//     // STEP 2: Extract Country Code

//     const phoneCountryCode = formData.countryCode
//       .trim()
//       .split(/\s+/)
//       .pop();

//     if (!/^\+\d{1,4}$/.test(phoneCountryCode)) {
//       setError("Please select a valid country code.");
//       return;
//     }

//     // STEP 3: Referral Validation

//     const referralSource = formData.referral
//       ? referralMap[formData.referral]
//       : null;

//     if (formData.referral && !referralSource) {
//       setError("Please select a valid referral source.");
//       return;
//     }

//     // STEP 4: Exact Backend Payload

//     const payload = {
//       organization_name: organizationName,
//       first_name: firstName,
//       last_name: lastName,
//       email,
//       phone_country_code: phoneCountryCode,
//       phone_number: cleanPhoneNumber,
//       password,
//       referral_source: referralSource,
//     };

//     try {
//       setIsLoading(true);

//       console.log("Registration payload:", {
//         ...payload,
//         password: "********",
//       });

//       // STEP 5: Call Registration API

//       const response = await axios.post(
//         `${config.BASE_URL}/auth/register`,
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//         }
//       );

//       console.log("Registration successful:", response.data);

//       // STEP 6: Clear Previous Authentication

//       localStorage.removeItem("JeevaAI_auth");
//       localStorage.removeItem("access_token");
//       localStorage.removeItem("refresh_token");
//       localStorage.removeItem("JeevaAI_user");

//       // STEP 7: Redirect to Login

//       navigate("/login", {
//         replace: true,
//         state: {
//           registered: true,
//           email,
//         },
//       });
//     } catch (error) {
//       console.error("Registration error:", error);

//       setError(getApiError(error));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // =========================================================
//   // Animation Variants
//   // =========================================================
//   const containerVariants = {
//     hidden: {
//       opacity: 0,
//     },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.05,
//         delayChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       y: 15,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         type: "spring",
//         stiffness: 110,
//       },
//     },
//   };

//   const leftSectionVariants = {
//     hidden: {
//       opacity: 0,
//       x: -50,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const rightSectionVariants = {
//     hidden: {
//       opacity: 0,
//       x: 50,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   // =========================================================
//   // Input Styling
//   // =========================================================
//   const inputClass =
//     "h-8 w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[12.5px] text-gray-100 outline-none placeholder:text-gray-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400";

//   const labelClass =
//     "mb-0.5 block text-[11.5px] font-medium text-gray-300";

//   // =========================================================
//   // UI
//   // =========================================================
//   return (
//     <div className="h-screen w-screen overflow-hidden bg-[#08080a] text-white">
//       <div className="grid h-full grid-cols-1 lg:grid-cols-2">

//         {/* LEFT SECTION */}
//         <motion.section
//           variants={leftSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="relative hidden h-full overflow-hidden px-10 py-8 sm:px-14 lg:flex xl:px-16"
//           style={{
//             backgroundColor: "#10191a",
//             backgroundImage: `
//               radial-gradient(
//                 circle at 75% 20%,
//                 rgba(25, 75, 73, 0.20),
//                 transparent 38%
//               ),
//               radial-gradient(
//                 circle at 20% 80%,
//                 rgba(5, 40, 42, 0.25),
//                 transparent 40%
//               )
//             `,
//           }}
//         >
//           <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:4px_4px]" />

//           <div className="relative z-10 flex w-full flex-col">

//             {/* Logo (click → Home page) */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="w-fit"
//             >
//               <Link
//                 to="/"
//                 aria-label="Go to home page"
//                 className="flex items-center gap-3"
//               >
//                 <motion.img
//                   whileHover={{ scale: 1.1, rotate: 5 }}
//                   src="/logo.svg"
//                   alt="Jeeva Logo"
//                   className="h-12 w-12 rounded-full object-contain"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                   }}
//                 />

//                 <span className="text-2xl font-bold tracking-tight">
//                   JeevaAI
//                 </span>
//               </Link>
//             </motion.div>

//             {/* Content */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-20 max-w-[600px] xl:mt-24"
//             >
//               <motion.p
//                 variants={itemVariants}
//                 className="mb-6 text-[15px] font-semibold uppercase tracking-wide text-cyan-400"
//               >
//                 Join the revolution
//               </motion.p>

//               <motion.h1
//                 variants={itemVariants}
//                 className="text-4xl font-bold leading-[1.06] tracking-[-1.5px] text-gray-100 xl:text-[50px]"
//               >
//                 Start building the future
//                 <br />
//                 of voice AI today
//               </motion.h1>

//               <motion.p
//                 variants={itemVariants}
//                 className="mt-7 max-w-[560px] text-[17px] leading-8 text-gray-400"
//               >
//                 Create your organization, invite your team, and deploy
//                 intelligent voice agents in minutes.
//               </motion.p>
//             </motion.div>

//             {/* Statistics */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-auto flex gap-14 pt-10"
//             >
//               {[
//                 { value: "5000+", label: "Leading companies" },
//                 { value: "0ms", label: "Latency overhead" },
//                 { value: "24/7", label: "Expert support" },
//               ].map((stat, index) => (
//                 <motion.div key={index} variants={itemVariants}>
//                   <h3 className="text-3xl font-bold text-gray-100">
//                     {stat.value}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-500">
//                     {stat.label}
//                   </p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </motion.section>

//         {/* RIGHT SECTION */}
//         <motion.section
//           variants={rightSectionVariants}
//           initial="hidden"
//           animate="visible"
//           className="flex h-full overflow-y-auto bg-[#08080a] px-6 py-4 sm:px-12 lg:px-16 xl:px-20"
//         >
//           <div className="m-auto w-full max-w-[420px]">

//             {/* Mobile Logo (click → Home page) */}
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.6 }}
//               className="mb-3 w-fit lg:hidden"
//             >
//               <Link
//                 to="/"
//                 aria-label="Go to home page"
//                 className="flex items-center gap-2"
//               >
//                 <img
//                   src="/logo.svg"
//                   alt="Jeeva Logo"
//                   className="h-9 w-9 rounded-full object-contain"
//                 />

//                 <span className="text-2xl font-bold tracking-tight">
//                   JeevaAI
//                 </span>
//               </Link>
//             </motion.div>

//             {/* Heading */}
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="mb-2.5"
//             >
//               <motion.h2
//                 variants={itemVariants}
//                 className="text-[22px] font-bold tracking-[-0.5px] text-gray-100"
//               >
//                 Create an account
//               </motion.h2>

//               <motion.p
//                 variants={itemVariants}
//                 className="mt-0.5 text-[12px] text-gray-400"
//               >
//                 Enter your details to get started.
//               </motion.p>
//             </motion.div>

//             {/* Google Signup */}
//             <motion.button
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               whileHover={{
//                 scale: 1.02,
//                 backgroundColor: "#18181b",
//               }}
//               whileTap={{ scale: 0.98 }}
//               type="button"
//               disabled={isGoogleLoading || isLoading}
//               onClick={handleGoogleSignup}
//               className="flex h-8 w-full items-center justify-center gap-2.5 rounded-md border border-[#29292d] bg-[#101012] text-[13px] font-semibold text-gray-200 transition disabled:cursor-not-allowed disabled:opacity-70"
//             >
//               {isGoogleLoading ? (
//                 <>
//                   <Loader2
//                     size={14}
//                     className="animate-spin text-cyan-400"
//                   />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <svg
//                     width="15"
//                     height="15"
//                     viewBox="0 0 48 48"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       fill="#FFC107"
//                       d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
//                     />
//                     <path
//                       fill="#FF3D00"
//                       d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
//                     />
//                     <path
//                       fill="#4CAF50"
//                       d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
//                     />
//                     <path
//                       fill="#1976D2"
//                       d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
//                     />
//                   </svg>
//                   <span>Sign up with Google</span>
//                 </>
//               )}
//             </motion.button>

//             {/* Divider */}
//             <motion.div
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="my-2 flex items-center gap-3"
//             >
//               <div className="h-px flex-1 bg-[#28282c]" />
//               <span className="text-[12px] text-gray-500">or</span>
//               <div className="h-px flex-1 bg-[#28282c]" />
//             </motion.div>

//             {/* Error */}
//             <AnimatePresence>
//               {error && (
//                 <motion.div
//                   initial={{
//                     opacity: 0,
//                     height: 0,
//                     marginBottom: 0,
//                   }}
//                   animate={{
//                     opacity: 1,
//                     height: "auto",
//                     marginBottom: 10,
//                   }}
//                   exit={{
//                     opacity: 0,
//                     height: 0,
//                     marginBottom: 0,
//                   }}
//                   className="overflow-hidden rounded-md border border-red-500/30 bg-red-500/10 p-2 text-[12px] text-red-400"
//                 >
//                   {error}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Registration Form */}
//             <motion.form
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               onSubmit={handleSubmit}
//               className="space-y-1.5"
//             >

//               {/* Organization Name */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="organizationName"
//                   className={labelClass}
//                 >
//                   Organization Name
//                 </label>

//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="organizationName"
//                   name="organizationName"
//                   type="text"
//                   placeholder="Acme Corp"
//                   value={formData.organizationName}
//                   onChange={handleChange}
//                   required
//                   maxLength={255}
//                   disabled={isLoading}
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* First / Last Name */}
//               <motion.div
//                 variants={itemVariants}
//                 className="grid grid-cols-2 gap-2"
//               >
//                 <div>
//                   <label
//                     htmlFor="firstName"
//                     className={labelClass}
//                   >
//                     First Name
//                   </label>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="firstName"
//                     name="firstName"
//                     type="text"
//                     placeholder="John"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                     maxLength={100}
//                     disabled={isLoading}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="lastName"
//                     className={labelClass}
//                   >
//                     Last Name
//                   </label>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="lastName"
//                     name="lastName"
//                     type="text"
//                     placeholder="Doe"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                     maxLength={100}
//                     disabled={isLoading}
//                     className={inputClass}
//                   />
//                 </div>
//               </motion.div>

//               {/* Email */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="email"
//                   className={`${labelClass} flex items-center gap-1`}
//                 >
//                   Email
//                   <Info size={11} className="text-gray-500" />
//                 </label>

//                 <motion.input
//                   whileFocus={{ scale: 1.01 }}
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="name@company.com"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   disabled={isLoading}
//                   className={inputClass}
//                 />
//               </motion.div>

//               {/* Phone Number */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="phoneNumber"
//                   className={labelClass}
//                 >
//                   Phone Number
//                 </label>

//                 <div className="flex gap-2">
//                   <select
//                     name="countryCode"
//                     value={formData.countryCode}
//                     onChange={handleChange}
//                     disabled={isLoading}
//                     className="h-8 rounded-md border border-[#29292d] bg-[#101012] px-2 text-[12.5px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
//                   >
//                     <option value="US +1">US +1</option>
//                     <option value="IN +91">IN +91</option>
//                     <option value="UK +44">UK +44</option>
//                     <option value="AU +61">AU +61</option>
//                     <option value="CA +1">CA +1</option>
//                     <option value="DE +49">DE +49</option>
//                     <option value="FR +33">FR +33</option>
//                     <option value="JP +81">JP +81</option>
//                   </select>

//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="phoneNumber"
//                     name="phoneNumber"
//                     type="tel"
//                     placeholder="9876543210"
//                     value={formData.phoneNumber}
//                     onChange={handleChange}
//                     required
//                     disabled={isLoading}
//                     className={`${inputClass} flex-1`}
//                   />
//                 </div>
//               </motion.div>

//               {/* Password */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="password"
//                   className={labelClass}
//                 >
//                   Password
//                 </label>

//                 <div className="relative">
//                   <motion.input
//                     whileFocus={{ scale: 1.01 }}
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="••••••••"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                     minLength={8}
//                     maxLength={72}
//                     disabled={isLoading}
//                     className={`${inputClass} pr-10`}
//                   />

//                   <motion.button
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.9 }}
//                     type="button"
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
//                     }
//                     onClick={() =>
//                       setShowPassword((previous) => !previous)
//                     }
//                     disabled={isLoading}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300 disabled:cursor-not-allowed"
//                   >
//                     {showPassword ? (
//                       <EyeOff size={15} />
//                     ) : (
//                       <Eye size={15} />
//                     )}
//                   </motion.button>
//                 </div>
//               </motion.div>

//               {/* Referral */}
//               <motion.div variants={itemVariants}>
//                 <label
//                   htmlFor="referral"
//                   className={labelClass}
//                 >
//                   How did you hear about us?
//                 </label>

//                 <select
//                   id="referral"
//                   name="referral"
//                   value={formData.referral}
//                   onChange={handleChange}
//                   disabled={isLoading}
//                   className="h-8 w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[12.5px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
//                 >
//                   <option value="">Select an option</option>
//                   <option value="google">Google Search</option>
//                   <option value="social">Social Media</option>
//                   <option value="linkedin">LinkedIn</option>
//                   <option value="friend">Friend / Colleague</option>
//                   <option value="blog">Blog / Article</option>
//                   <option value="event">Event / Webinar</option>
//                   <option value="other">Other</option>
//                 </select>
//               </motion.div>

//               {/* Submit */}
//               <motion.button
//                 variants={itemVariants}
//                 whileHover={{
//                   scale: isLoading ? 1 : 1.02,
//                   backgroundColor: "#45d5f1",
//                 }}
//                 whileTap={{
//                   scale: isLoading ? 1 : 0.98,
//                 }}
//                 type="submit"
//                 disabled={isLoading}
//                 className="group flex h-9 w-full items-center justify-center gap-2 rounded-md bg-[#25c7e8] text-[13px] font-semibold text-[#061015] transition disabled:cursor-not-allowed disabled:opacity-70"
//               >
//                 {isLoading ? (
//                   <>
//                     <Loader2 size={16} className="animate-spin" />
//                     <span>Creating account...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Create account</span>
//                     <motion.span className="transition-transform group-hover:translate-x-1">
//                       <ArrowRight size={16} />
//                     </motion.span>
//                   </>
//                 )}
//               </motion.button>
//             </motion.form>

//             {/* Sign In Link */}
//             <motion.p
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-3 text-center text-[12px] text-gray-400"
//             >
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-semibold text-gray-200 transition hover:text-cyan-400"
//               >
//                 Sign in
//               </Link>
//             </motion.p>

//             {/* Back To Home */}
//             <motion.div
//               variants={itemVariants}
//               initial="hidden"
//               animate="visible"
//               className="mt-1.5 text-center"
//             >
//               <Link
//                 to="/"
//                 className="group inline-flex items-center gap-1.5 text-[12px] text-gray-400 transition hover:text-cyan-400"
//               >
//                 <ArrowLeft
//                   size={14}
//                   className="transition-transform group-hover:-translate-x-1"
//                 />
//                 Back To Home
//               </Link>
//             </motion.div>
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// };

// export default Register;

import React, { useId, useState } from "react";
import axios from "axios";
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Info,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import config from "../../config/Config";
import LOGO_DROP from '../../assets/water-drop.png';
import LOGO_TREE from '../../assets/JeevaTree.png';

// =========================================================
// Animated logo: water drop <-> tree, title on a half circle
// - rests as a drop (floating)
// - turns into the tree on hover / focus, or while `tree` is true (signing in)
// =========================================================
const CSS = `
.jlogo{position:relative;display:inline-block;flex-shrink:0;line-height:0}
.jlogo-arc{position:absolute;top:0;left:0;width:100%;height:50%;overflow:visible;pointer-events:none}
.jlogo-title{font-family:"DM Sans","Segoe UI",system-ui,sans-serif;font-weight:700;font-size:15px;letter-spacing:7px;
  filter:drop-shadow(0 0 6px rgba(0,229,255,.45));animation:jlogo-title-glow 4s ease-in-out infinite}
.jlogo-orb{position:absolute;display:block;filter:drop-shadow(0 0 14px rgba(0,229,255,.35))}
.jlogo-ring{position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(0,229,255,.28);
  box-shadow:0 0 24px rgba(0,229,255,.18),inset 0 0 24px rgba(0,229,255,.10);pointer-events:none;
  transition:border-color .8s ease,box-shadow .8s ease}
.jlogo-orb.is-tree .jlogo-ring{border-color:rgba(0,229,255,.6);box-shadow:0 0 34px rgba(0,229,255,.35),inset 0 0 28px rgba(0,229,255,.18)}
.jlogo-layer{position:absolute;inset:0;display:block;will-change:transform,opacity,filter;
  transition:transform 1.3s cubic-bezier(.65,0,.35,1),opacity .9s ease,filter 1.1s ease}
.jlogo-art{display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.jlogo-art--drop{animation:jlogo-float 4.5s ease-in-out infinite}
.jlogo-art--tree{transform-origin:50% 90%;animation:jlogo-sway 5s ease-in-out infinite}
.jlogo-orb.is-drop .jlogo-layer--drop{opacity:1;transform:rotate(0) scale(1);filter:blur(0)}
.jlogo-orb.is-drop .jlogo-layer--tree{opacity:0;transform:rotate(-200deg) scale(.25);filter:blur(8px)}
.jlogo-orb.is-tree .jlogo-layer--drop{opacity:0;transform:rotate(540deg) scale(.2);filter:blur(8px)}
.jlogo-orb.is-tree .jlogo-layer--tree{opacity:1;transform:rotate(0) scale(1.12);filter:blur(0)}
.jlogo-swirl{position:absolute;inset:-4px;border-radius:50%;pointer-events:none;opacity:0;
  background:conic-gradient(from 0deg,rgba(0,229,255,0) 0deg,rgba(0,229,255,.6) 80deg,rgba(0,229,255,0) 180deg,rgba(120,200,255,.5) 260deg,rgba(0,229,255,0) 360deg);
  -webkit-mask:radial-gradient(circle,transparent 58%,#000 62%,#000 76%,transparent 80%);
  mask:radial-gradient(circle,transparent 58%,#000 62%,#000 76%,transparent 80%);
  animation:jlogo-burst 1.3s ease-out}
.jlogo-orb.is-drop .jlogo-swirl{animation-name:jlogo-burst-back}
@keyframes jlogo-burst{0%{opacity:0;transform:rotate(0) scale(.6)}30%{opacity:1}100%{opacity:0;transform:rotate(360deg) scale(1.25)}}
@keyframes jlogo-burst-back{0%{opacity:0;transform:rotate(0) scale(1.25)}30%{opacity:1}100%{opacity:0;transform:rotate(-360deg) scale(.6)}}
@keyframes jlogo-float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.03)}}
@keyframes jlogo-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
@keyframes jlogo-title-glow{0%,100%{opacity:.85}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){
  .jlogo-layer{transition-duration:.01s}
  .jlogo-art,.jlogo-swirl,.jlogo-title{animation:none}
}
`;

function JeevaAnimatedLogo({ size = 140, tree = false, title = "JEEVA AI" }) {
  const uid = useId().replace(/:/g, "");
  const arcId = `jl-arc-${uid}`;
  const gradId = `jl-grad-${uid}`;
  const [hover, setHover] = useState(false);

  const isTree = tree || hover;
  const orb = Math.round(size * 0.62);
  const orbTop = Math.round(size * 0.5 - orb / 2);
  const orbLeft = Math.round((size - orb) / 2);

  return (
    <span
      className="jlogo"
      style={{ width: size, height: Math.round(size * 0.82) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <style>{CSS}</style>

      {/* half-circle title */}
      <svg className="jlogo-arc" viewBox="0 0 200 100" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7de9ff" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#00e5ff" />
          </linearGradient>
        </defs>
        <path id={arcId} d="M 26 100 A 74 74 0 0 1 174 100" fill="none" />
        <text className="jlogo-title" fill={`url(#${gradId})`}>
          <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
            {title}
          </textPath>
        </text>
      </svg>

      {/* water drop <-> tree */}
      <span
        className={`jlogo-orb ${isTree ? "is-tree" : "is-drop"}`}
        style={{ width: orb, height: orb, top: orbTop, left: orbLeft }}
        aria-hidden="true"
      >
        <span className="jlogo-ring" />
        <span className="jlogo-swirl" />
        <span className="jlogo-layer jlogo-layer--drop">
          <img src={LOGO_DROP} alt="" className="jlogo-art jlogo-art--drop" />
        </span>
        <span className="jlogo-layer jlogo-layer--tree">
          <img src={LOGO_TREE} alt="" className="jlogo-art jlogo-art--tree" />
        </span>
      </span>
    </span>
  );
}

// =========================================================
// API Error Handler
// =========================================================
const getApiError = (error) => {
  const data = error && error.response ? error.response.data : undefined;
  const detail = data ? data.detail : undefined;

  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const loc = item && Array.isArray(item.loc) ? item.loc : [];
        const field = loc.filter((part) => part !== "body").join(".");
        const msg = item ? item.msg : undefined;

        return field
          ? `${field}: ${msg || "Invalid value"}`
          : msg;
      })
      .filter(Boolean)
      .join(", ");
  }

  if (typeof detail === "string") {
    return detail;
  }

  if (data && typeof data.message === "string") {
    return data.message;
  }

  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (error && error.code === "ERR_NETWORK") {
    return "Cannot connect to the server. Check that the backend is running and the API URL is correct.";
  }

  return (error && error.message) || "Unable to register. Please try again.";
};

// =========================================================
// Referral Enum Mapping - Exact Backend Values
// =========================================================
const referralMap = {
  google: "google_search",
  social: "social_media",
  linkedin: "linkedin",
  friend: "friend_or_colleague",
  blog: "blog_or_article",
  event: "event_or_webinar",
  other: "other",
};

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    organizationName: "",
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "IN +91",
    phoneNumber: "",
    password: "",
    referral: "",
  });

  // =========================================================
  // Input Handler
  // =========================================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // =========================================================
  // Google Signup
  // Google OAuth is not configured yet.
  // =========================================================
  const handleGoogleSignup = () => {
    setError(
      "Google signup is not configured yet. Please register using the form."
    );
  };

  // =========================================================
  // Registration API
  // POST /api/v1/auth/register
  // =========================================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const organizationName = formData.organizationName.trim();
    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim().toLowerCase();
    const phoneNumber = formData.phoneNumber.trim();
    const password = formData.password;

    // STEP 1: Frontend Validation

    if (!organizationName) {
      setError("Organization name is required.");
      return;
    }

    if (organizationName.length > 255) {
      setError("Organization name cannot exceed 255 characters.");
      return;
    }

    if (!firstName || !lastName) {
      setError("First and last name are required.");
      return;
    }

    if (firstName.length > 100 || lastName.length > 100) {
      setError("First and last name cannot exceed 100 characters.");
      return;
    }

    if (!email) {
      setError("Email is required.");
      return;
    }

    if (phoneNumber.length === 0) {
      setError("Phone number is required.");
      return;
    }

    // Backend accepts spaces, dashes and parentheses,
    // but stores digits only.
    const cleanPhoneNumber = phoneNumber.replace(/[\s\-()]/g, "");

    if (!/^\d{6,15}$/.test(cleanPhoneNumber)) {
      setError("Phone number must contain 6 to 15 digits.");
      return;
    }

    if (password.length < 8 || password.length > 72) {
      setError("Password must contain 8 to 72 characters.");
      return;
    }

    // STEP 2: Extract Country Code

    const phoneCountryCode = formData.countryCode
      .trim()
      .split(/\s+/)
      .pop();

    if (!/^\+\d{1,4}$/.test(phoneCountryCode)) {
      setError("Please select a valid country code.");
      return;
    }

    // STEP 3: Referral Validation

    const referralSource = formData.referral
      ? referralMap[formData.referral]
      : null;

    if (formData.referral && !referralSource) {
      setError("Please select a valid referral source.");
      return;
    }

    // STEP 4: Exact Backend Payload

    const payload = {
      organization_name: organizationName,
      first_name: firstName,
      last_name: lastName,
      email,
      phone_country_code: phoneCountryCode,
      phone_number: cleanPhoneNumber,
      password,
      referral_source: referralSource,
    };

    try {
      setIsLoading(true);

      console.log("Registration payload:", {
        ...payload,
        password: "********",
      });

      // STEP 5: Call Registration API

      const response = await axios.post(
        `${config.BASE_URL}/auth/register`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      console.log("Registration successful:", response.data);

      // STEP 6: Clear Previous Authentication

      localStorage.removeItem("JeevaAI_auth");
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("JeevaAI_user");

      // STEP 7: Redirect to Login

      navigate("/login", {
        replace: true,
        state: {
          registered: true,
          email,
        },
      });
    } catch (err) {
      console.error("Registration error:", err);

      setError(getApiError(err));
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // Animation Variants
  // =========================================================
  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 15,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 110,
      },
    },
  };

  const leftSectionVariants = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const rightSectionVariants = {
    hidden: {
      opacity: 0,
      x: 50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  // =========================================================
  // Input Styling
  // =========================================================
  const inputClass =
    "h-8 w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[12.5px] text-gray-100 outline-none placeholder:text-gray-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400";

  const labelClass =
    "mb-0.5 block text-[11.5px] font-medium text-gray-300";

  // =========================================================
  // UI
  // =========================================================
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#08080a] text-white">
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">

        {/* LEFT SECTION */}
        <motion.section
          variants={leftSectionVariants}
          initial="hidden"
          animate="visible"
          className="relative hidden h-full overflow-hidden px-10 py-8 sm:px-14 lg:flex xl:px-16"
          style={{
            backgroundColor: "#10191a",
            backgroundImage: `
              radial-gradient(
                circle at 75% 20%,
                rgba(25, 75, 73, 0.20),
                transparent 38%
              ),
              radial-gradient(
                circle at 20% 80%,
                rgba(5, 40, 42, 0.25),
                transparent 40%
              )
            `,
          }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:4px_4px]" />

          <div className="relative z-10 flex w-full flex-col">

            {/* Logo: water drop <-> tree, title on the half circle (click → Home page) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-fit"
            >
              <Link
                to="/"
                aria-label="JeevaAI - Go to home page"
                className="block w-fit"
              >
                <JeevaAnimatedLogo size={170} tree={isLoading} />
              </Link>
            </motion.div>

            {/* Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mt-10 max-w-[600px] xl:mt-12"
            >
              <motion.p
                variants={itemVariants}
                className="mb-6 text-[15px] font-semibold uppercase tracking-wide text-cyan-400"
              >
                Join the revolution
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="text-4xl font-bold leading-[1.06] tracking-[-1.5px] text-gray-100 xl:text-[50px]"
              >
                Start building the future
                <br />
                of voice AI today
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-7 max-w-[560px] text-[17px] leading-8 text-gray-400"
              >
                Create your organization, invite your team, and deploy
                intelligent voice agents in minutes.
              </motion.p>
            </motion.div>

            {/* Statistics */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mt-auto flex gap-14 pt-10"
            >
              {[
                { value: "5000+", label: "Leading companies" },
                { value: "0ms", label: "Latency overhead" },
                { value: "24/7", label: "Expert support" },
              ].map((stat, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <h3 className="text-3xl font-bold text-gray-100">
                    {stat.value}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* RIGHT SECTION */}
        <motion.section
          variants={rightSectionVariants}
          initial="hidden"
          animate="visible"
          className="flex h-full overflow-y-auto bg-[#08080a] px-6 py-4 sm:px-12 lg:px-16 xl:px-20"
        >
          <div className="m-auto w-full max-w-[420px]">

            {/* Mobile Logo (click → Home page) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-1 w-fit lg:hidden"
            >
              <Link
                to="/"
                aria-label="JeevaAI - Go to home page"
                className="block w-fit"
              >
                <JeevaAnimatedLogo size={110} tree={isLoading} />
              </Link>
            </motion.div>

            {/* Heading */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mb-2.5"
            >
              <motion.h2
                variants={itemVariants}
                className="text-[22px] font-bold tracking-[-0.5px] text-gray-100"
              >
                Create an account
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="mt-0.5 text-[12px] text-gray-400"
              >
                Enter your details to get started.
              </motion.p>
            </motion.div>

            {/* Google Signup */}
            <motion.button
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{
                scale: 1.02,
                backgroundColor: "#18181b",
              }}
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={isGoogleLoading || isLoading}
              onClick={handleGoogleSignup}
              className="flex h-8 w-full items-center justify-center gap-2.5 rounded-md border border-[#29292d] bg-[#101012] text-[13px] font-semibold text-gray-200 transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGoogleLoading ? (
                <>
                  <Loader2
                    size={14}
                    className="animate-spin text-cyan-400"
                  />
                  <span>Redirecting...</span>
                </>
              ) : (
                <>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 48 48"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill="#FFC107"
                      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                    />
                    <path
                      fill="#FF3D00"
                      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
                    />
                    <path
                      fill="#4CAF50"
                      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
                    />
                    <path
                      fill="#1976D2"
                      d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
                    />
                  </svg>
                  <span>Sign up with Google</span>
                </>
              )}
            </motion.button>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="my-2 flex items-center gap-3"
            >
              <div className="h-px flex-1 bg-[#28282c]" />
              <span className="text-[12px] text-gray-500">or</span>
              <div className="h-px flex-1 bg-[#28282c]" />
            </motion.div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0,
                    marginBottom: 0,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                    marginBottom: 10,
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    marginBottom: 0,
                  }}
                  className="overflow-hidden rounded-md border border-red-500/30 bg-red-500/10 p-2 text-[12px] text-red-400"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Registration Form */}
            <motion.form
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              onSubmit={handleSubmit}
              className="space-y-1.5"
            >

              {/* Organization Name */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="organizationName"
                  className={labelClass}
                >
                  Organization Name
                </label>

                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  id="organizationName"
                  name="organizationName"
                  type="text"
                  placeholder="Acme Corp"
                  value={formData.organizationName}
                  onChange={handleChange}
                  required
                  maxLength={255}
                  disabled={isLoading}
                  className={inputClass}
                />
              </motion.div>

              {/* First / Last Name */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-2 gap-2"
              >
                <div>
                  <label
                    htmlFor="firstName"
                    className={labelClass}
                  >
                    First Name
                  </label>

                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    disabled={isLoading}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className={labelClass}
                  >
                    Last Name
                  </label>

                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    disabled={isLoading}
                    className={inputClass}
                  />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="email"
                  className={`${labelClass} flex items-center gap-1`}
                >
                  Email
                  <Info size={11} className="text-gray-500" />
                </label>

                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className={inputClass}
                />
              </motion.div>

              {/* Phone Number */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="phoneNumber"
                  className={labelClass}
                >
                  Phone Number
                </label>

                <div className="flex gap-2">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="h-8 rounded-md border border-[#29292d] bg-[#101012] px-2 text-[12.5px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <option value="US +1">US +1</option>
                    <option value="IN +91">IN +91</option>
                    <option value="UK +44">UK +44</option>
                    <option value="AU +61">AU +61</option>
                    <option value="CA +1">CA +1</option>
                    <option value="DE +49">DE +49</option>
                    <option value="FR +33">FR +33</option>
                    <option value="JP +81">JP +81</option>
                  </select>

                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    placeholder="9876543210"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className={`${inputClass} flex-1`}
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="password"
                  className={labelClass}
                >
                  Password
                </label>

                <div className="relative">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    maxLength={72}
                    disabled={isLoading}
                    className={`${inputClass} pr-10`}
                  />

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    disabled={isLoading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300 disabled:cursor-not-allowed"
                  >
                    {showPassword ? (
                      <EyeOff size={15} />
                    ) : (
                      <Eye size={15} />
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* Referral */}
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="referral"
                  className={labelClass}
                >
                  How did you hear about us?
                </label>

                <select
                  id="referral"
                  name="referral"
                  value={formData.referral}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="h-8 w-full rounded-md border border-[#29292d] bg-[#101012] px-3 text-[12.5px] text-gray-100 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <option value="">Select an option</option>
                  <option value="google">Google Search</option>
                  <option value="social">Social Media</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="friend">Friend / Colleague</option>
                  <option value="blog">Blog / Article</option>
                  <option value="event">Event / Webinar</option>
                  <option value="other">Other</option>
                </select>
              </motion.div>

              {/* Submit */}
              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: isLoading ? 1 : 1.02,
                  backgroundColor: "#45d5f1",
                }}
                whileTap={{
                  scale: isLoading ? 1 : 0.98,
                }}
                type="submit"
                disabled={isLoading}
                className="group flex h-9 w-full items-center justify-center gap-2 rounded-md bg-[#25c7e8] text-[13px] font-semibold text-[#061015] transition disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create account</span>
                    <motion.span className="transition-transform group-hover:translate-x-1">
                      <ArrowRight size={16} />
                    </motion.span>
                  </>
                )}
              </motion.button>
            </motion.form>

            {/* Sign In Link */}
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mt-3 text-center text-[12px] text-gray-400"
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-gray-200 transition hover:text-cyan-400"
              >
                Sign in
              </Link>
            </motion.p>

            {/* Back To Home */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mt-1.5 text-center"
            >
              <Link
                to="/"
                className="group inline-flex items-center gap-1.5 text-[12px] text-gray-400 transition hover:text-cyan-400"
              >
                <ArrowLeft
                  size={14}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Back To Home
              </Link>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Register;