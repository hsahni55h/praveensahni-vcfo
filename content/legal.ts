/**
 * DRAFT legal text. Placeholder wording only: must be reviewed by Praveen
 * (and, where needed, a legal adviser) before the site goes live.
 */
export type LegalPage = {
  slug: "privacy" | "terms" | "disclaimer";
  title: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
};

export const legalPages: Record<LegalPage["slug"], LegalPage> = {
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    intro: "How information you share through this website is handled.",
    sections: [
      {
        heading: "What we collect",
        body: "Only what you choose to send us, such as your name, contact details and a message about your enquiry.",
      },
      {
        heading: "How we use it",
        body: "To reply to your enquiry and, if you become a client, to deliver the work you have asked for. We do not sell or share your details for marketing.",
      },
      {
        heading: "Your choices",
        body: "You can ask us to see, correct or delete the information we hold about you at any time.",
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of use",
    intro: "The terms that apply when you use this website.",
    sections: [
      {
        heading: "Use of this website",
        body: "This website provides general information about the practice and its services. It does not create a professional relationship.",
      },
      {
        heading: "Engagements",
        body: "Any professional work is carried out under a separate engagement letter that sets out the scope, fees and responsibilities.",
      },
      {
        heading: "Changes",
        body: "These terms may be updated from time to time. The version on this page applies.",
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    intro: "Please read this before relying on anything on this website.",
    sections: [
      {
        heading: "General information only",
        body: "The content on this website is for general information and is not professional advice. Please consult us about your specific situation before acting.",
      },
      {
        heading: "No solicitation",
        body: "This website is meant to provide information to visitors who seek it, in line with the guidelines of the Institute of Chartered Accountants of India. It is not intended to solicit work or advertise.",
      },
      {
        heading: "External links",
        body: "Links to government portals and other websites are provided for convenience. We are not responsible for their content.",
      },
    ],
  },
};

export const legalDraftNotice =
  "Draft: this text is a placeholder and will be reviewed before the website goes live.";
