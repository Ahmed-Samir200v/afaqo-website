"use client";

import { useState, Suspense, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./Contact.module.css";

interface FormData {
  name: string;
  email: string;
  company: string;
  serviceType: string;
  message: string;
  timeline: string;
}

/**
 * Optional HTTPS form endpoint (JSON POST), set at build time. The site is a static export, so there
 * is no server of our own. Without it the form hands the brief to the visitor's email client.
 */
const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
const CONTACT_EMAIL = "info@afaqo.tech";
const SUBMIT_TIMEOUT_MS = 15000;

type SubmitStatus = "idle" | "sending" | "sent" | "failed" | "handed-off";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  serviceType: "Extended Reality (AR/VR/MR)",
  message: "",
  timeline: "1–3 Months",
};

function getInitialFormData(searchParams: ReturnType<typeof useSearchParams>): FormData {
  const rawService = searchParams.get("service");
  const rawCapability = searchParams.get("capability");

  let matchedService = initialForm.serviceType;
  if (rawService) {
    const s = rawService.toLowerCase();
    // Training is checked first: "simulxr" contains "xr".
    if (/simul|training/.test(s)) {
      matchedService = "SIMULXR Industrial Simulation & Training";
    } else if (/\b(extended reality|xr|vr|ar|mr)\b/.test(s)) {
      matchedService = "Extended Reality (AR/VR/MR)";
    } else if (s.includes("interactive 3d") && !s.includes("replica")) {
      matchedService = "Interactive 3D Solutions";
    } else if (/digital environment|replica/.test(s)) {
      matchedService = "Digital Environments & Replicas";
    } else if (/production|optimization/.test(s)) {
      matchedService = "3D Content Production & Optimization";
    }
  }

  let initialMsg = initialForm.message;
  if (rawCapability) {
    initialMsg = `Inquiry context: ${rawCapability}${rawService ? ` — ${rawService}` : ""}\n\n`;
  }

  return {
    ...initialForm,
    serviceType: matchedService,
    message: initialMsg,
  };
}

function buildBriefText(data: FormData): string {
  return [
    `Name: ${data.name.trim()}`,
    `Work Email: ${data.email.trim()}`,
    `Company / Organization: ${data.company.trim() || "Not specified"}`,
    `Capability / Focus Area: ${data.serviceType}`,
    `Target Timeline: ${data.timeline}`,
    "",
    "Project Brief & Objectives:",
    data.message.trim(),
  ].join("\n");
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<FormData>(() => getInitialFormData(searchParams));
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [website, setWebsite] = useState("");

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    const email = formData.email.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please provide a brief overview of your project objectives.";
    }
    setErrors(nextErrors);
    const firstInvalid = (["name", "email", "message"] as const).find((field) => nextErrors[field]);
    if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
    return Object.keys(nextErrors).length === 0;
  };

  const openEmailClient = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${formData.serviceType} — ${formData.name.trim()}`);
    const body = encodeURIComponent(buildBriefText(formData));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;

    if (!CONTACT_ENDPOINT) {
      openEmailClient();
      setStatus("handed-off");
      return;
    }

    // Honeypot: people never see this field. Drop the request without claiming it was sent.
    if (website) return;

    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          serviceType: formData.serviceType,
          timeline: formData.timeline,
          message: formData.message.trim(),
        }),
        signal: controller.signal,
      });
      // Success is shown only when the endpoint confirms it.
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    } finally {
      clearTimeout(timeout);
    }
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(formData));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form className={styles.inquiryForm} noValidate onSubmit={handleSubmit}>
      {!CONTACT_ENDPOINT && (
        <p className={styles.statusNoticeText}>
          Your brief opens as a ready-to-send email in your own email app. You can also write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.inlineLink}>{CONTACT_EMAIL}</a>.
        </p>
      )}

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-name" className={styles.label}>
            Your Name <span className={styles.requiredMark} aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={styles.input}
            placeholder="e.g. Sarah Jenkins"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {errors.name && (
            <span id="contact-name-error" role="alert" className={styles.fieldError}>
              {errors.name}
            </span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-email" className={styles.label}>
            Work Email <span className={styles.requiredMark} aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={styles.input}
            placeholder="sarah@company.com"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && (
            <span id="contact-email-error" role="alert" className={styles.fieldError}>
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-company" className={styles.label}>
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="organization"
            type="text"
            autoComplete="organization"
            className={styles.input}
            placeholder="e.g. Industrial Automation Corp"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-service" className={styles.label}>
            Capability or Focus Area
          </label>
          <select
            id="contact-service"
            name="serviceType"
            className={styles.select}
            value={formData.serviceType}
            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
          >
            <option value="Extended Reality (AR/VR/MR)">Extended Reality (AR/VR/MR)</option>
            <option value="Interactive 3D Solutions">Interactive 3D Solutions</option>
            <option value="Digital Environments & Replicas">Digital Environments & Replicas</option>
            <option value="SIMULXR Industrial Simulation & Training">SIMULXR Industrial Simulation & Training</option>
            <option value="3D Content Production & Optimization">3D Content Production & Optimization</option>
            <option value="General Inquiry / Technical Consultation">General Inquiry / Technical Consultation</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="contact-timeline" className={styles.label}>
          Target Timeline
        </label>
        <select
          id="contact-timeline"
          name="timeline"
          className={styles.select}
          value={formData.timeline}
          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
        >
          <option value="Immediate / Under 1 Month">Immediate / Under 1 Month</option>
          <option value="1–3 Months">1–3 Months</option>
          <option value="3–6 Months">3–6 Months</option>
          <option value="Exploratory / Planning Stage">Exploratory / Planning Stage</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="contact-message" className={styles.label}>
          Project Brief & Objectives <span className={styles.requiredMark} aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          rows={4}
          className={styles.textarea}
          placeholder="Describe your project goals, operational requirements, hardware target, or spatial concept..."
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
        />
        {errors.message && (
          <span id="contact-message-error" role="alert" className={styles.fieldError}>
            {errors.message}
          </span>
        )}
      </div>

      {CONTACT_ENDPOINT && (
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
      )}

      <div className={styles.actionRow}>
        <button type="submit" className={styles.submitBtn} disabled={status === "sending"}>
          {!CONTACT_ENDPOINT
            ? "Email Your Project Brief"
            : status === "sending" ? "Sending…" : "Send Project Brief"}
        </button>
        <button type="button" onClick={handleCopyBrief} className={styles.secondaryBtn}>
          {copied ? "Brief Copied" : "Copy Brief"}
        </button>
      </div>

      <div role="status" className={styles.submitStatus}>
        {status === "sent" && <p>Your project brief was sent. Thank you.</p>}
        {status === "failed" && (
          <p>
            Your brief could not be sent and nothing was submitted. Try again, or{" "}
            <button type="button" onClick={openEmailClient} className={styles.inlineLink}>send it by email</button>.
          </p>
        )}
        {status === "handed-off" && (
          <p>
            Your email app should now be open with the brief. Press send there to reach us. If nothing opened,
            copy the brief and email it to {CONTACT_EMAIL}.
          </p>
        )}
      </div>

      <p className={styles.privacyCopy}>
        AFAQO treats all technical requirements, facility schematics, and project specifications with professional confidentiality.
      </p>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={<div className={styles.inquiryForm}>Loading inquiry form...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
