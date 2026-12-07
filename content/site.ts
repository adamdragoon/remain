export const site = {
  name: "Remain",
  wordmark: "remain.",
  domain: "remain.church",
  origin: "https://remain.church",
  tagline: "Fruit that remains.",
  supportingMessage: "Every soul matters. Every saint has a purpose.",
  guidingPrinciple: "Strengthen the vision we have inherited.",
  author: "Adam Dragoon",
  initiative: "Remain Research Initiative",
  description:
    "Remain helps local churches reach souls, establish converts, make disciples, and prepare workers for church planting and world evangelism.",
  scripture: {
    lead: "I chose you and appointed you that you should go and bear fruit, and",
    emphasis: "that your fruit should remain",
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
  { label: "Framework", href: "/method" },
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
      "Tell us how your church reaches people, follows up after they visit or respond to the Gospel, and helps new believers get established. The study also asks how you invite and equip people to serve.",
    eligibility: "Adults aged 18 or older who are familiar with their congregation’s practices and authorized to speak on its behalf. Please submit one response per congregation.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfynGE4WnQ4SgkBdrhp0QAkKdKT1J1hKUr56BF6G5HQ5MiYVw/viewform",
  },
  {
    id: "RR-002",
    title: "The Discipleship Journey",
    audience: "Individuals with church experience",
    description:
      "Tell us what happened after you first visited a church. The study asks about follow-up, friendships, spiritual growth, opportunities to serve, and relationships across generations.",
    eligibility: "Adults aged 18 or older who have visited a Christian church, whether or not they currently attend.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd5pFePT7zPAHF7rwrIr8qfB_4a9DGA0N4ZjRmFqnfDXhUxOg/viewform",
  },
  {
    id: "RR-006",
    title: "The Untapped Church",
    audience: "Established churchgoers",
    description:
      "Tell us what helps you take part in ministry. The study asks about personal invitations, willingness and opportunity to serve, learning across generations, and what makes responsibilities meaningful or difficult to sustain.",
    eligibility: "Adults aged 18 or older who currently attend a Christian congregation at least monthly as circumstances permit and have done so for at least one year.",
    recruitment: "approved",
    publicUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfjZ1grYJLgIOapp_2CxeKR_h1jsfO0t60p40d4dgEHYg-8fw/viewform",
  },
];

export function participationUrl(survey: Survey): string | null {
  return isProductionDeployment && survey.recruitment === "approved" ? survey.publicUrl : null;
}
