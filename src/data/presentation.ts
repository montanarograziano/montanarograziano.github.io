type Social = {
  label: string;
  link: string;
  packName: string;
};

type Presentation = {
  mail: string;
  socials: Social[];
};

const presentation: Presentation = {
  mail: "graziano.montanaro98@gmail.com",
  socials: [
    {
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/graziano-montanaro/",
      packName: "mdi:linkedin",
    },
    {
      label: "Scholar",
      link: "https://scholar.google.com/citations?user=lpNu0JwAAAAJ",
      packName: "simple-icons:googlescholar",
    },
    {
      label: "GitHub",
      link: "https://github.com/montanarograziano",
      packName: "mdi:github",
    },
  ],
};

export default presentation;
