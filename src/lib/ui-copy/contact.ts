/**
 * @file contact.ts
 * @description Centralized UI copy and status enums for the standalone Contact page & API.
 */

import { PROFILE_LINKS } from "@/constants/profile";

/** Form submission lifecycle status. */
export enum ContactStatus {
  IDLE = "idle",
  SUBMITTING = "submitting",
  SUCCESS = "success",
  ERROR = "error",
}

/** Contact page and API copy catalog matching Lovable's editorial design. */
export const CONTACT_COPY = {
  SEO_TITLE: "Contact — Yuvaraj Pattabi",
  SEO_DESCRIPTION:
    "Reach Yuvaraj Pattabi for senior software & AI engineering roles, full-stack platforms, or architecture discussions.",
  BREADCRUMB_CURRENT: "contact",
  EYEBROW: "Contact · start a conversation",
  HEADING_LINE_ONE: "Have a system",
  HEADING_LINE_TWO: "worth building?",
  SUBTITLE: "Tell me what you’re working on, what needs to change, or what role you’re hiring for.",
  CHANNELS_ARIA: "Direct contact",
  CHANNELS_EMAIL_LABEL: "EMAIL",
  CHANNELS_COPY: "Copy email",
  CHANNELS_COPIED: "Copied",
  CHANNELS_COPY_ARIA: "Copy email address",
  CHANNELS_GITHUB_LABEL: "GITHUB",
  CHANNELS_GITHUB_VALUE: "github.com/yuvadevlab",
  CHANNELS_LINKEDIN_LABEL: "LINKEDIN",
  CHANNELS_LINKEDIN_VALUE: "LinkedIn profile",
  CHANNELS_AVAILABILITY_TITLE: "Open to senior engineering roles",
  CHANNELS_AVAILABILITY_SUB:
    "Software engineering, full-stack platforms, AI systems, and infrastructure.",
  FORM_EYEBROW: "Send a note",
  FORM_HEADING: "What’s on your mind?",
  FORM_NAME_LABEL: "Name",
  FORM_NAME_PLACEHOLDER: "Your name",
  FORM_EMAIL_LABEL: "Email",
  FORM_EMAIL_PLACEHOLDER: "you@example.com",
  FORM_SUBJECT_LABEL: "Subject / role",
  FORM_SUBJECT_PLACEHOLDER: "Role, project, or question",
  FORM_MESSAGE_LABEL: "Message",
  FORM_MESSAGE_PLACEHOLDER: "A little context helps me give you a useful reply.",
  FORM_HONEYPOT_LABEL: "Website",
  FORM_PRIVACY_NOTE: "Your message is stored privately so it can be followed up.",
  FORM_SUBMIT: "Send message",
  FORM_SUBMITTING: "Sending...",
  FORM_SUCCESS_TITLE: "Message sent.",
  FORM_SUCCESS_BODY: "Thank you for reaching out — I’ll respond to your email shortly.",
  FORM_SEND_ANOTHER: "Send another message",
  FORM_ERROR_FALLBACK: `Unable to send your message right now. Please email ${PROFILE_LINKS.EMAIL} directly.`,
  API_INVALID_BODY: "Please check your name, email, and message (at least 10 characters).",
  API_RATE_LIMITED: "Too many messages sent recently. Please wait a minute and try again.",
  API_SEND_FAILED: "Email delivery service returned an error. Please try again later.",
} as const;
