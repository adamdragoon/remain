export const site = {
  name: "Remain",
  wordmark: "remain.",
  domain: "remain.church",
  origin: "https://remain.church",
  tagline: "Fruit that remains.",
  supportingMessage: "Every soul matters. Every saint has a purpose.",
  platform: "Church Discipleship & Mobilization Platform",
  initiative: "Remain Research Initiative",
  description:
    "Remain studies how local churches reach people, follow up, build relationships across generations, and equip believers for ministry.",
  scripture: {
    lead: "I chose you and appointed you that you should go and bear fruit, and that",
    emphasis: "your fruit should remain",
    reference: "John 15:16",
    translation: "NKJV, excerpt",
    copyright:
      "Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.",
  },
  equippingScripture: "Ephesians 4:11–12",
} as const;

export const isProductionDeployment = process.env.VERCEL_ENV === "production";

export const navigation = [
  { label: "Research", href: "/research" },
  { label: "The Method", href: "/method" },
  { label: "About", href: "/about" },
  { label: "Participate", href: "/participate" },
] as const;

export const footerNavigation = [
  { label: "Research transparency", href: "/privacy" },
] as const;

type Survey = {
  id: string;
  title: string;
  audience: string;
  description: string;
  eligibility: string;
  recruitment: "closed" | "approved";
  publicUrl: `https://${string}` | null;
};

export const surveys: readonly Survey[] = [
  {
    id: "RR-001",
    title: "The State of Church Follow-Up",
    audience: "Pastors and church leaders",
    description:
      "How do churches follow up with visitors and new believers? This survey examines outreach, follow-up, discipleship, and retention, along with how churches invite and equip people to serve.",
    eligibility: "Adults aged 18 or older who are familiar with their congregation’s practices and authorized to speak on its behalf. Please submit one response per congregation.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfynGE4WnQ4SgkBdrhp0QAkKdKT1J1hKUr56BF6G5HQ5MiYVw/viewform",
  },
  {
    id: "RR-002",
    title: "The Discipleship Journey",
    audience: "Individuals with church experience",
    description:
      "How do people experience church over time? This survey explores follow-up, belonging, spiritual growth, and whether people find opportunities to serve and build relationships across generations.",
    eligibility: "Adults aged 18 or older who have visited a Christian church, whether or not they currently attend.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd5pFePT7zPAHF7rwrIr8qfB_4a9DGA0N4ZjRmFqnfDXhUxOg/viewform",
  },
  {
    id: "RR-006",
    title: "The Untapped Church",
    audience: "Established churchgoers",
    description:
      "What helps people serve in ways they can sustain? This study explores unused ministry capacity, personal invitations, reciprocal mentoring across generations, satisfaction with serving, and overextension.",
    eligibility: "Adults aged 18 or older who currently attend a Christian congregation at least monthly as circumstances permit and have done so for at least one year.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfjZ1grYJLgIOapp_2CxeKR_h1jsfO0t60p40d4dgEHYg-8fw/viewform",
  },
];

export function participationUrl(survey: Survey): string | null {
  return isProductionDeployment && survey.recruitment === "approved" ? survey.publicUrl : null;
}
