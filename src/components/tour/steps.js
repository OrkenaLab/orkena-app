// Guided tour. Each step says what a thing is and why it matters. `route` is the page the step lives on.
export const TOUR_STEPS = [
  {
    route: "/setup", target: "body", placement: "top",
    title: "Welcome to Orkena",
    content: "A 1-minute tour. You'll see how your playlist becomes a daily plan, and where everything lives. You can skip any time and replay it from the sidebar.",
  },
  {
    route: "/setup", target: '[data-tour="playlist"]',
    title: "1. Bring your playlist",
    content: "Paste any public YouTube playlist. We read every video's title and length, so the plan is built from what you actually want to learn, not a generic list.",
  },
  {
    route: "/setup", target: '[data-tour="pace"]',
    title: "2. Choose your pace",
    content: "Pick how many days you want to finish in: 120, 150, 180 or 200. Short videos are grouped and long ones split so every day fits. Spare days become revision.",
  },
  {
    route: "/setup", target: '[data-tour="topics"]', placement: "top",
    title: "3. Fill the gaps",
    content: "No playlist teaches everything. We check your videos against core DSA topics and add the missing ones from algomaster.io. Tap any topic to add or remove it.",
  },
  {
    route: "/setup", target: '[data-tour="startdate"]',
    title: "4. Set your start date",
    content: "Your calendar is counted from this day. Past dates can't be picked, so you always start from today or later.",
  },
  {
    route: "/setup", target: '[data-tour="backup"]',
    title: "Your data stays with you",
    content: "There's no account. Progress is saved in this browser. Export a backup to move to another device or keep a copy.",
  },
  {
    route: "/dashboard", target: '[data-tour="nav"]', placement: "right",
    title: "Four places, one flow",
    content: "Dashboard for today, Calendar for the month view, All days for the full list, and Setup for your playlist and pace. Each has its own link you can bookmark.",
  },
  {
    route: "/dashboard", target: '[data-tour="today"]',
    title: "Today's task",
    content: "This is the one thing to do today: watch the video, then mark it complete. Finishing a day triggers a little celebration.",
  },
  {
    route: "/dashboard", target: '[data-tour="stats"]',
    title: "Stay honest with yourself",
    content: "Your streak counts the days in a row you ticked something off, and the other tile shows whether you're ahead or behind the calendar. Consistency matters more than speed, and these keep you accountable.",
  },
  {
    route: "/dashboard", target: '[data-tour="glance"]',
    title: "The whole journey",
    content: "Every square is a day. Filled ones are done, and the outlined one is today. Click any square to open that day.",
  },
  {
    route: "/calendar", target: '[data-tour="calendar"]',
    title: "Calendar view",
    content: "See the month, colour-coded by playlist, gap-fill and revision days. Past days are locked, because you can't change yesterday, only today.",
  },
  {
    route: "/calendar", target: '[data-tour="detail"]', placement: "left",
    title: "Day details",
    content: "Pick a day to see its videos, open the lesson and mark it done. The selected day is in the URL, so you can share or bookmark it.",
  },
  {
    route: "/all-days", target: '[data-tour="filters"]',
    title: "Filter your plan",
    content: "Show everything, just today, what's left, or what's done. Jump to today scrolls you straight to where you are.",
  },
  {
    route: "/all-days", target: '[data-tour="rows"]',
    title: "Tick days off here too",
    content: "Every day is a row grouped by week with its own progress. Tick the circle to complete it, or open the lesson with the play button.",
  },
  {
    route: "/dashboard", target: "body", placement: "top",
    title: "You're all set",
    content: "Start in Setup with your playlist, then come back here each day. You can replay this tour any time from the sidebar.",
  },
];
