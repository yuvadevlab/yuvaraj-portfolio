/**
 * @file contact.ts
 * @description Centralized UI copy and status enums for the standalone Contact page & API.
 */

/** Form submission lifecycle status. */
export enum ContactStatus {
  IDLE = "idle",
  SUBMITTING = "submitting",
  SUCCESS = "success",
  ERROR = "error",
}

/** Subject option values. */
export enum ContactSubject {
  ROLE = "Senior Software & AI Engineer Role",
  COLLAB = "Architecture / Technical Collaboration",
  FREELANCE = "Advisory / Consulting Inquiry",
  OTHER = "General Hello",
}

/** Ordered subject choices rendered in the contact form dropdown. */
export const CONTACT_SUBJECT_OPTIONS: readonly ContactSubject[] = [
  ContactSubject.ROLE,
  ContactSubject.COLLAB,
  ContactSubject.FREELANCE,
  ContactSubject.OTHER,
] as const;

/** Contact page and API copy catalog. */
export const CONTACT_COPY = {
  SEO_TITLE: "Contact — Yuvaraj Pattabi",
  SEO_DESCRIPTION:
    "Reach Yuvaraj Pattabi for Senior Software & AI Engineer roles, technical collaborations, or architecture discussions.",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_CURRENT: "Contact",
  EYEBROW: "GET IN TOUCH",
  HEADING: "Let’s build something resilient.",
  SUBTITLE:
    "Reach out about Senior Software & AI Engineer roles, engineering leadership conversations, or technical collaboration.",
  CHANNELS_EMAIL_LABEL: "Direct email",
  CHANNELS_COPY: "Copy",
  CHANNELS_COPIED: "Copied",
  CHANNELS_COPY_ARIA: "Copy email address",
  CHANNELS_AVAILABILITY_LABEL: "Availability",
  CHANNELS_AVAILABILITY_VALUE: "Open to Senior Software & AI Engineer roles",
  CHANNELS_PROFILES_LABEL: "Profiles",
  CHANNELS_GITHUB: "GitHub (yuvadevlab)",
  CHANNELS_LINKEDIN: "LinkedIn",
  CHANNELS_RESPONSE_NOTE:
    "Messages are delivered directly via Resend REST API — zero database storage.",
  FORM_NAME_LABEL: "Name",
  FORM_NAME_PLACEHOLDER: "Your name",
  FORM_EMAIL_LABEL: "Email",
  FORM_EMAIL_PLACEHOLDER: "you@company.com",
  FORM_SUBJECT_LABEL: "Topic",
  FORM_MESSAGE_LABEL: "Message",
  FORM_MESSAGE_PLACEHOLDER: "Tell me about the role, team, or problem you are working on...",
  FORM_HONEYPOT_LABEL: "Website",
  FORM_SUBMIT: "Send message",
  FORM_SUBMITTING: "Sending...",
  FORM_SUCCESS_TITLE: "Message sent.",
  FORM_SUCCESS_BODY: "Thank you for reaching out — I’ll respond to your email shortly.",
  FORM_SEND_ANOTHER: "Send another message",
  FORM_ERROR_FALLBACK:
    "Unable to send your message right now. Please email yuva.devlab@gmail.com directly.",
  API_INVALID_BODY: "Please check your name, email, and message (at least 10 characters).",
  API_RATE_LIMITED: "Too many messages sent recently. Please wait a minute and try again.",
  API_SEND_FAILED: "Email delivery service returned an error. Please try again later.",
} as const;
