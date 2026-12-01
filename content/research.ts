export type ResearchPublication = {
  slug: string;
  title: string;
  author: string;
  year: number;
  sourceUrl: `https://${string}`;
  category: string;
  summary: string;
  methodology: string;
  limitations: string;
};

// Add an entry only after verifying the original publication and its metadata.
export const publications: readonly ResearchPublication[] = [
  {
    slug: "pew-religious-landscape-study",
    title: "Decline of Christianity in the U.S. Has Slowed, May Have Leveled Off",
    author: "Gregory A. Smith and colleagues, Pew Research Center",
    year: 2025,
    sourceUrl: "https://www.pewresearch.org/religion/2025/02/26/decline-of-christianity-in-the-us-has-slowed-may-have-leveled-off/",
    category: "Religious affiliation and attendance",
    summary:
      "The 2023–24 Religious Landscape Study describes U.S. adults’ religious affiliation, beliefs, practices, and congregational involvement.",
    methodology:
      "A national cross-sectional survey used address-based sampling. Adults could respond online, by mail, or by phone in English or Spanish.",
    limitations:
      "The survey describes population patterns and cannot isolate the effects of a specific church practice. The switch from phone interviews to mainly online and paper responses limits comparisons with earlier waves, including for attendance.",
  },
  {
    slug: "lifeway-young-adult-church-attendance",
    title: "Church Dropouts: Reasons Young Adults Stay or Go between Ages 18–22",
    author: "Lifeway Research",
    year: 2019,
    sourceUrl: "https://research.lifeway.com/wp-content/uploads/2019/01/Young-Adult-Church-Dropout-Report-2017.pdf",
    category: "Church retention",
    summary:
      "The report examines young adults’ recollections of church attendance and their reported reasons for staying, leaving, or returning.",
    methodology:
      "A 2017 online panel survey screened U.S. adults ages 23–30 for regular Protestant church attendance in high school.",
    limitations:
      "The sample excludes people without that attendance history. Respondents recalled past experiences, and their reported reasons cannot establish causal effects.",
  },
];
