"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Copy, CheckCheck, ArrowLeft, FileDown } from "lucide-react";
import Link from "next/link";
import { generateResumeDocx } from "@/lib/generateResume";

const TEMPLATE = `════════════════════════════════════════════════════════
                    CURRICULUM VITAE
════════════════════════════════════════════════════════

PERSONAL INFORMATION
─────────────────────────────────────────────────────────
Full Name          :
Date of Birth      :
Gender             :
Father's / Guardian's Name :
Nationality        : Indian
Religion           :
Marital Status     :
Languages Known    : (e.g. Kannada, Hindi, English)

CONTACT DETAILS
─────────────────────────────────────────────────────────
Mobile Number      :
WhatsApp Number    :
Email Address      :
Permanent Address  :
Current Address    : (if different from above)

CAREER OBJECTIVE
─────────────────────────────────────────────────────────
(Write 2–3 lines describing your goal and what you bring
 to Cosmic Arts Studio. E.g.: "A creative and dedicated
 artist seeking to contribute my animation / teaching
 skills to nurture young talent at Cosmic Arts Studio.")

EDUCATIONAL QUALIFICATIONS
─────────────────────────────────────────────────────────
Qualification | Institution / Board | Year | % / CGPA
─────────────────────────────────────────────────────────
10th (SSLC)   |                     |      |
12th (PUC)    |                     |      |
Diploma / UG  |                     |      |
PG (if any)   |                     |      |
Others        |                     |      |

PROFESSIONAL EXPERIENCE (if any)
─────────────────────────────────────────────────────────
Organisation  :
Designation   :
Duration      : From ________ to ________
Key Duties    :

(Add more entries if needed)

SKILLS & TOOLS
─────────────────────────────────────────────────────────
Art / Technical Skills  :
  (e.g. Sketching, Watercolour, Acrylic, Sculpture,
         2D Animation, Adobe After Effects, etc.)

Software / Digital Tools :
  (e.g. Adobe Photoshop, Illustrator, Procreate, etc.)

Teaching / Soft Skills   :
  (e.g. Classroom Management, Lesson Planning, etc.)

PORTFOLIO / WORK SAMPLES
─────────────────────────────────────────────────────────
Portfolio Link / Google Drive Link :
Instagram / Behance / YouTube      :
(Attach sample works if sending by email)

ACHIEVEMENTS & EXTRA-CURRICULAR
─────────────────────────────────────────────────────────
•
•
•

REFERENCES
─────────────────────────────────────────────────────────
Name           :
Designation    :
Organisation   :
Contact Number :

DECLARATION
─────────────────────────────────────────────────────────
I hereby declare that all the information furnished above
is true and correct to the best of my knowledge and
belief.

Place : _______________
Date  : _______________

Signature : _______________
Name      : _______________

════════════════════════════════════════════════════════`;

const ROLES = [
  { id: "animator",    label: "Motion Animator",  email: "care@cosmicartsstudio.in" },
  { id: "art-teacher", label: "Art Instructor",    email: "care@cosmicartsstudio.in" },
];

function ApplyContent() {
  const params          = useSearchParams();
  const initialRole     = ROLES.find(r => r.id === params.get("role")) ?? ROLES[0];
  const [copied, setCopied]     = useState(false);
  const [role,   setRole]       = useState(initialRole);
  const [downloading, setDownloading] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(TEMPLATE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await generateResumeDocx(role.label);
    } finally {
      setDownloading(false);
    }
  };

  const mailBody = encodeURIComponent(
    `Hi,\n\nPlease find my resume attached for the ${role.label} position.\n\n[Paste your filled resume here or attach the .docx file]\n\nThank you,\n[Your Name]`
  );
  const mailLink = `mailto:${role.email}?subject=${encodeURIComponent(`Application for ${role.label} — Cosmic Arts Studio`)}&body=${mailBody}`;

  return (
    <main className="min-h-screen bg-[#0a0a1a] pt-20 pb-32">
      {/* Ambient glows */}
      <div className="fixed top-1/4 left-0 w-[400px] h-[400px] bg-gold/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-1/4 right-0 w-[300px] h-[300px] bg-purple-700/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            href="/#hiring"
            className="inline-flex items-center gap-2 text-white/40 hover:text-gold text-sm transition-colors"
          >
            <ArrowLeft size={14} /> Back to Hiring
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-block text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            Application Format
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Resume Format
          </h1>
          <p className="mt-3 text-white/50 text-sm sm:text-base max-w-xl">
            Download the Word (.docx) format, fill in your details, and email it to us.
            We will get back to you within 3–5 working days.
          </p>
        </motion.div>

        {/* Role selector */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <p className="w-full text-white/40 text-xs uppercase tracking-widest font-medium mb-1">
            Applying for:
          </p>
          {ROLES.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                role.id === r.id
                  ? "bg-gold text-[#0a0a1a] shadow-lg shadow-gold/30"
                  : "bg-white/5 border border-white/10 text-white/60 hover:border-gold/30 hover:text-gold"
              }`}
            >
              {r.label}
            </button>
          ))}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-3 mb-6"
        >
          {/* Word download — primary */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 bg-[#2B579A] hover:bg-[#1e3f74] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-blue-900/40 hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-60"
          >
            <FileDown size={16} />
            {downloading ? "Generating..." : "Download Word (.docx)"}
          </button>

          {/* Copy text — secondary */}
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-gold/40 text-white/80 hover:text-gold text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200"
          >
            {copied ? <CheckCheck size={15} className="text-green-400" /> : <Copy size={15} />}
            {copied ? "Copied!" : "Copy Text Format"}
          </button>

          {/* Send email */}
          <a
            href={mailLink}
            id="apply-send-email"
            className="inline-flex items-center gap-2 bg-gold text-[#0a0a1a] font-bold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-gold/30 hover:shadow-gold/50 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            📧 Send Application
          </a>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mb-6 bg-gold/5 border border-gold/15 rounded-xl px-5 py-4"
        >
          <p className="text-gold/80 text-xs font-semibold uppercase tracking-wider mb-2">📌 How to Apply</p>
          <ul className="text-white/50 text-xs space-y-1.5 list-none">
            <li>1️⃣  Click <span className="text-white/70 font-medium">Download Word (.docx)</span> — the format opens in Microsoft Word</li>
            <li>2️⃣  Fill in all your details neatly — leave blank fields as &quot;N/A&quot;</li>
            <li>3️⃣  Save the file as: <span className="text-white/70 font-medium">YourName_Resume.docx</span></li>
            <li>4️⃣  Attach your portfolio link or Google Drive folder with sample works</li>
            <li>5️⃣  Click <span className="text-white/70 font-medium">Send Application</span> to email it to us</li>
            <li>✅  Subject line: <span className="text-white/70 font-medium">Application for {role.label} — [Your Name]</span></li>
            <li>✅  Response time: 3–5 working days</li>
          </ul>
        </motion.div>

        {/* Preview card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-white/[0.02]">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <span className="text-white/20 text-[11px] font-mono">
              Cosmic_Arts_Studio_Resume_Format.docx — Preview
            </span>
            <button
              onClick={handleCopy}
              className="text-white/30 hover:text-gold text-[11px] transition-colors"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          <pre className="text-white/70 text-[11px] sm:text-xs leading-relaxed font-mono p-5 sm:p-8 overflow-x-auto whitespace-pre-wrap">
            {TEMPLATE}
          </pre>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-white/25 text-xs mt-8"
        >
          Cosmic Arts Studio · Narmiogaru House, Narimogaru, Darbe, Puttur — 574 203
        </motion.p>
      </div>
    </main>
  );
}

export default function ApplyPage() {
  return (
    <Suspense>
      <ApplyContent />
    </Suspense>
  );
}
