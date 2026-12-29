/**
 * @file ContactForm.tsx
 * @description Lovable-matched contact form submitting to POST /api/contact (Resend REST API).
 */

"use client";

import { useState, type SubmitEvent } from "react";
import { Alert, AlertDescription, Input, Label, Textarea } from "@yuva-devlab/ui";
import { ArrowRight, Check } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { HttpHeaderName } from "@/constants/site";
import { CONTACT_COPY, ContactStatus } from "@/lib/ui-copy/contact";

/** Accessible contact form with idle, submitting, success, and error states. */
export function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>(ContactStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(ContactStatus.SUBMITTING);
    setErrorMessage("");

    try {
      const response = await fetch(PortfolioRoute.API_CONTACT, {
        method: "POST",
        headers: { [HttpHeaderName.CONTENT_TYPE]: "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus(ContactStatus.ERROR);
        setErrorMessage(body.error ?? CONTACT_COPY.FORM_ERROR_FALLBACK);
        return;
      }

      setStatus(ContactStatus.SUCCESS);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus(ContactStatus.ERROR);
      setErrorMessage(CONTACT_COPY.FORM_ERROR_FALLBACK);
    }
  };

  if (status === ContactStatus.SUCCESS) {
    return (
      <section className="pf-form-card pf-form-success" role="status">
        <span className="pf-form-success-icon">
          <Check size={22} />
        </span>
        <h2 className="pf-form-heading">{CONTACT_COPY.FORM_SUCCESS_TITLE}</h2>
        <p className="pf-form-privacy">{CONTACT_COPY.FORM_SUCCESS_BODY}</p>
        <button
          type="button"
          className="pf-btn pf-btn-outline"
          onClick={() => setStatus(ContactStatus.IDLE)}
        >
          {CONTACT_COPY.FORM_SEND_ANOTHER}
        </button>
      </section>
    );
  }

  const isSubmitting = status === ContactStatus.SUBMITTING;

  return (
    <section className="pf-form-card" aria-labelledby="contact-form-title">
      <p className="pf-form-eyebrow">{CONTACT_COPY.FORM_EYEBROW}</p>
      <h2 id="contact-form-title" className="pf-form-heading">
        {CONTACT_COPY.FORM_HEADING}
      </h2>

      <form className="pf-form" onSubmit={handleSubmit}>
        <div className="pf-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">{CONTACT_COPY.FORM_HONEYPOT_LABEL}</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="pf-form-row-2">
          <div className="pf-field">
            <Label htmlFor="contact-name" className="pf-label">
              {CONTACT_COPY.FORM_NAME_LABEL}
            </Label>
            <Input
              id="contact-name"
              className="pf-input"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder={CONTACT_COPY.FORM_NAME_PLACEHOLDER}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="pf-field">
            <Label htmlFor="contact-email" className="pf-label">
              {CONTACT_COPY.FORM_EMAIL_LABEL}
            </Label>
            <Input
              id="contact-email"
              className="pf-input"
              type="email"
              required
              maxLength={254}
              placeholder={CONTACT_COPY.FORM_EMAIL_PLACEHOLDER}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>

        <div className="pf-field">
          <Label htmlFor="contact-subject" className="pf-label">
            {CONTACT_COPY.FORM_SUBJECT_LABEL}
          </Label>
          <Input
            id="contact-subject"
            className="pf-input"
            type="text"
            required
            maxLength={160}
            placeholder={CONTACT_COPY.FORM_SUBJECT_PLACEHOLDER}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </div>

        <div className="pf-field">
          <Label htmlFor="contact-message" className="pf-label">
            {CONTACT_COPY.FORM_MESSAGE_LABEL}
          </Label>
          <Textarea
            id="contact-message"
            className="pf-textarea"
            rows={6}
            required
            minLength={10}
            maxLength={8000}
            placeholder={CONTACT_COPY.FORM_MESSAGE_PLACEHOLDER}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>

        {status === ContactStatus.ERROR ? (
          <Alert variant="destructive">
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        ) : null}

        <div className="pf-form-footer">
          <p className="pf-form-privacy">{CONTACT_COPY.FORM_PRIVACY_NOTE}</p>
          <button
            type="submit"
            className="pf-btn pf-btn-primary pf-form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? CONTACT_COPY.FORM_SUBMITTING : CONTACT_COPY.FORM_SUBMIT}
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </section>
  );
}
