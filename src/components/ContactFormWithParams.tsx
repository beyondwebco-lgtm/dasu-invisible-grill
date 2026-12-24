"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? undefined;
  return <ContactForm defaultService={service} />;
}

export function ContactFormWithParams() {
  return (
    <Suspense fallback={<ContactForm />}>
      <ContactFormInner />
    </Suspense>
  );
}
