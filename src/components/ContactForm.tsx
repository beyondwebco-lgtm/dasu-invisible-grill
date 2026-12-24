"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";

const SERVICE_OPTIONS = [
  "Invisible Grills",
  "Pigeon Control",
  "Mosquito Protection",
  "Other Enquiry",
] as const;

const PROPERTY_TYPES = [
  "Apartment",
  "Independent House",
  "Luxury Villa",
  "Office / Commercial",
  "Other",
] as const;

interface ContactFormProps {
  defaultService?: string;
}

interface FormState {
  fullName: string;
  mobile: string;
  location: string;
  service: string;
  propertyType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm({ defaultService }: ContactFormProps) {
  const initialService =
    defaultService &&
    SERVICE_OPTIONS.some(
      (opt) => opt.toLowerCase() === defaultService.toLowerCase()
    )
      ? SERVICE_OPTIONS.find(
          (opt) => opt.toLowerCase() === defaultService.toLowerCase()
        ) ?? "Invisible Grills"
      : "Invisible Grills";

  const [form, setForm] = useState<FormState>({
    fullName: "",
    mobile: "",
    location: "",
    service: initialService,
    propertyType: "Apartment",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!defaultService) return;
    const match = SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === defaultService.toLowerCase()
    );
    if (match) {
      setForm((prev) => ({ ...prev, service: match }));
    }
  }, [defaultService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const digits = form.mobile.replace(/\D/g, "");
    if (!digits || digits.length < 10 || digits.length > 13) {
      next.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (!form.location.trim()) {
      next.location = "Please enter your location or area in Vijayawada.";
    }
    if (!form.service) {
      next.service = "Please select a required service.";
    }
    if (!form.propertyType) {
      next.propertyType = "Please select your property type.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const lines = [
      `Hello ${SITE_CONFIG.companyName},`,
      ``,
      `I would like to request a quotation with the following details:`,
      `• Full Name: ${form.fullName.trim()}`,
      `• Mobile Number: ${form.mobile.trim()}`,
      `• Location / Area: ${form.location.trim()}`,
      `• Required Service: ${form.service}`,
      `• Property Type: ${form.propertyType}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : "",
    ].filter(Boolean);

    const url = buildWhatsAppEnquiryUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const fieldBase =
    "w-full border bg-white px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9ca3af] transition-colors focus:border-[#0755c9] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#e2e8f0] bg-white p-6 shadow-[0_18px_50px_rgba(8,37,104,0.05)] sm:p-8 lg:p-10"
    >
      <div className="mb-7 border-b border-[#e2e8f0] pb-5">
        <h3 className="font-heading text-[22px] font-bold text-[#082568]">
          Send an Enquiry on WhatsApp
        </h3>
        <p className="mt-1.5 text-[14px] text-[#4b5563]">
          Complete the details below to open a pre-filled WhatsApp message with
          our team in Vijayawada.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Full Name <span className="text-[#ed171f]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${fieldBase} ${
              errors.fullName ? "border-[#ed171f]" : "border-[#cbd5e1]"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-[#ed171f]">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Mobile Number <span className="text-[#ed171f]">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="e.g. +91 98765 43210"
            className={`${fieldBase} ${
              errors.mobile ? "border-[#ed171f]" : "border-[#cbd5e1]"
            }`}
          />
          {errors.mobile && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-[#ed171f]">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="location"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Location / Area <span className="text-[#ed171f]">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Benz Circle, Vijayawada"
            className={`${fieldBase} ${
              errors.location ? "border-[#ed171f]" : "border-[#cbd5e1]"
            }`}
          />
          {errors.location && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-[#ed171f]">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.location}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Required Service <span className="text-[#ed171f]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={`${fieldBase} ${
              errors.service ? "border-[#ed171f]" : "border-[#cbd5e1]"
            }`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="propertyType"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Property Type <span className="text-[#ed171f]">*</span>
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            value={form.propertyType}
            onChange={handleChange}
            className={`${fieldBase} ${
              errors.propertyType ? "border-[#ed171f]" : "border-[#cbd5e1]"
            }`}
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-1.5 block text-[13px] font-semibold text-[#082568]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Share balcony/window count, approximate dimensions, or preferred time to speak..."
            className={`${fieldBase} resize-y border-[#cbd5e1]`}
          />
        </div>
      </div>

      {submittedUrl && (
        <div className="mt-5 flex flex-col gap-2 border border-[#16a34a]/30 bg-[#f0fdf4] p-4 text-[14px] text-[#14532d] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
            <span>
              WhatsApp message prepared. If a new tab did not open automatically,
              use the link.
            </span>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-semibold text-[#15803d] underline underline-offset-4"
          >
            Open WhatsApp
          </a>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#ed171f] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#c81017]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Submit via WhatsApp</span>
        </button>
        <a
          href={SITE_CONFIG.phoneUrl}
          className="inline-flex items-center justify-center gap-2 border border-[#082568] px-6 py-3.5 text-[15px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
        >
          <Phone className="h-4 w-4" />
          <span>Call Now</span>
        </a>
      </div>
    </form>
  );
}
