// Site-wide settings. Edit these, not the components.
export const site = {
  url: 'https://sagarsinghranawat.github.io',
  name: 'Sagarsingh Ranawat',
  altName: 'Sagar Singh Ranawat',
  headline: 'Senior Backend Engineer',
  tagline: 'Java, Spring & event-driven systems',
  availability: 'Open to work · Mumbai / Remote',

  // Email is split so it never appears as plain text in the HTML; it is
  // assembled in the browser (and therefore appears in the generated PDF).
  email: { user: 'leopard07sagar', domain: 'gmail.com' },
  linkedin: 'https://www.linkedin.com/in/sagar-singh-ranawat-in-bab66b83',
  github: 'https://github.com/SagarsinghRanawat',

  // GoatCounter code, e.g. 'sagarsinghranawat' for sagarsinghranawat.goatcounter.com.
  // Leave empty to disable analytics.
  goatcounter: '',

  // Comments on posts, stored as GitHub Discussions in this repo (giscus.app). Turn on Discussions
  // and install the giscus app on the repo, then copy the category ID from giscus.app.
  // Leave categoryId empty to hide comments.
  giscus: {
    repo: 'SagarsinghRanawat/SagarsinghRanawat.github.io',
    repoId: 'R_kgDOWJ9lGQ',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWJ9lGc4DNJRl',
  },
};
