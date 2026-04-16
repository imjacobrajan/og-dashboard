// Mock campaign data for FoodieClub — Week 1 Report
// Baseline: scraped before campaign launch (Apr 2, 2025)
// Current: 1 week into campaign (Apr 9, 2025)

export const campaignMeta = {
  client: "FoodieClub",
  campaignStart: "April 2, 2025",
  reportDate: "April 9, 2025",
  week: 1,
  totalPostsPlanned: 4,
  postsLive: 1,
  postsScheduled: 3,
};

export const sentimentData = {
  before: {
    positive: 12,
    neutral: 28,
    negative: 60,
  },
  after: {
    positive: 34,
    neutral: 38,
    negative: 28,
  },
};

export const targetThreads = [
  {
    title: '"Is FoodieClub legit? 50% off seems too good to be true"',
    subreddit: "r/sanfrancisco",
    beforeSentiment: "Negative",
    afterSentiment: "Mixed → Positive",
    topCommentFlipped: true,
    ourCommentsPresent: 3,
    status: "Engaged",
  },
  {
    title: '"Has anyone actually saved money with FoodieClub?"',
    subreddit: "r/frugal",
    beforeSentiment: "Negative",
    afterSentiment: "Mixed",
    topCommentFlipped: false,
    ourCommentsPresent: 2,
    status: "Engaged",
  },
  {
    title: '"Restaurant discount apps — what\'s the catch?"',
    subreddit: "r/bayarea",
    beforeSentiment: "Skeptical",
    afterSentiment: "Neutral",
    topCommentFlipped: false,
    ourCommentsPresent: 1,
    status: "Monitoring",
  },
];

export const postPerformance = {
  title: "I've been using FoodieClub for 3 months — here's my honest breakdown",
  subreddit: "r/sanfrancisco",
  postedDate: "April 3, 2025",
  upvotes: 187,
  comments: 43,
  upvoteRatio: 89,
  googleRanking: {
    query: '"foodieclub reddit"',
    position: 8,
    page: 1,
    trend: "up",
    previousPosition: null, // didn't rank before
  },
};

export const serpTracker = [
  {
    query: "foodieclub reddit",
    beforePosition: "Not ranking",
    currentPosition: "#8 (Page 1)",
    trend: "new",
  },
  {
    query: "is foodieclub legit",
    beforePosition: "#14 (Page 2)",
    currentPosition: "#9 (Page 1)",
    trend: "up",
  },
  {
    query: "foodieclub review",
    beforePosition: "#18 (Page 2)",
    currentPosition: "#12 (Page 2)",
    trend: "up",
  },
  {
    query: "best restaurant discount app",
    beforePosition: "Not ranking",
    currentPosition: "Not ranking",
    trend: "flat",
  },
];

export const shareOfVoice = {
  before: {
    skeptical: 72,
    neutral: 20,
    positive: 8,
  },
  after: {
    skeptical: 38,
    neutral: 30,
    positive: 32,
  },
};

export const upcomingPosts = [
  {
    title: "SF restaurant deals roundup — apps that actually work",
    subreddit: "r/sanfrancisco",
    targetDate: "Week of Apr 14",
    angle: "Comparison post — positions FoodieClub alongside known apps",
  },
  {
    title: "How restaurants do off-hour discounts (and how to find them)",
    subreddit: "r/frugal",
    targetDate: "Week of Apr 21",
    angle: "Educational — explains the off-hours model, naturally references FoodieClub",
  },
  {
    title: "Date night in SF for under $50 — tried it with discount apps",
    subreddit: "r/bayarea",
    targetDate: "Week of Apr 28",
    angle: "Personal experience — relatable use case with real savings breakdown",
  },
];
