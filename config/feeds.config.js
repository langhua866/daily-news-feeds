// RSSHub routes for the 7 overseas sources.
// Each entry: { id, label, route, category, enabled }
// route is appended to RSSHUB_URL (local container in Actions).
const sources = [
  {
    id: 'reuters',
    label: 'Reuters',
    route: '/reuters/my-news',
    category: 'wire',
    enabled: false,
    note: 'Requires REUTERS_AUTH_TOKEN (Reuters logged-in rt_token). Disabled until token is set.',
  },
  {
    id: 'apnews',
    label: 'AP News',
    route: '/apnews/topics/ap-top-news',
    category: 'wire',
    enabled: true,
  },
  {
    id: 'techcrunch',
    label: 'TechCrunch',
    route: '/techcrunch/news',
    category: 'tech',
    enabled: true,
  },
  {
    id: 'theverge',
    label: 'The Verge',
    route: '/theverge',
    category: 'tech',
    enabled: true,
  },
  {
    id: 'wired',
    label: 'WIRED',
    route: '/wired/tag/artificial-intelligence',
    category: 'tech',
    enabled: true,
  },
  {
    id: 'aljazeera',
    label: 'Al Jazeera',
    route: '/aljazeera/news',
    category: 'world',
    enabled: true,
  },
  {
    id: 'hackernews',
    label: 'Hacker News',
    route: '/hackernews/top',
    category: 'tech',
    enabled: true,
  },
];

module.exports = { sources };

// trigger rebuild after Pages enabled
