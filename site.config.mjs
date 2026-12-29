// The one place for the address, the store link and the price.
export const SITE = "https://getswiftbill.app";
export const APP_NAME = "Migraine Tracker - MigraCue"; // the name on this site (founder, 29 Dec 2026)
export const APP_ID = "6762401552";
export const STORE = `https://apps.apple.com/us/app/id${APP_ID}`;
export const PRICE = "Free for 5 days, then $7.99 a month or $59.99 a year.";
export const MAIL = "support@getswiftbill.app";
export const PRIVACY = "https://sheboftek.github.io/migrainepal/privacy.html";
export const TERMS = "https://sheboftek.github.io/migrainepal/terms.html";
export const PUBLISHED = "2026-12-29";
export const HUBS = {
  weather: { name: "Weather", title: "Weather and migraine", h1: "Weather and migraine", desc: "Barometric pressure, storms, heat and altitude: what studies really found about weather and migraine, and how to check it against your own days.", intro: "Half the internet swears by the barometer, the other half calls it a myth. The studies sit in between. These guides show what is known, what isn't, and how to find out if your head reacts to weather.", pillar: "barometric-pressure-migraine" },
  triggers: { name: "Triggers", title: "Migraine triggers", h1: "Migraine triggers", desc: "Food, sleep, stress, hormones, light and more: which migraine triggers have real evidence behind them, and how to test yours without giving up everything.", intro: "Most trigger lists are long enough to ban life itself. Start here to find the two or three that matter for you, and to let the innocent ones go.", pillar: "migraine-triggers-list" },
  diary: { name: "Diary", title: "Migraine diary", h1: "Keeping a migraine diary", desc: "How to keep a migraine diary that a doctor can use: what to write down, a free printable, a worked example, logs for VA claims and choosing an app.", intro: "A diary only helps if you can keep it on the bad days too. These guides cut it down to what is worth writing, on paper or on a phone.", pillar: "how-to-keep-a-migraine-diary" },
  symptoms: { name: "Symptoms", title: "Migraine symptoms", h1: "Migraine symptoms and phases", desc: "What happens before, during and after a migraine attack, how long it lasts, how it differs from other headaches, and which signs need an emergency room.", intro: "An attack starts before the pain and ends after it. Knowing the order helps you act early, and helps you spot the few signs that are not migraine.", pillar: "migraine-phases" },
  relief: { name: "Relief", title: "Migraine relief", h1: "Getting through it, and getting help", desc: "What to do during a migraine, how to judge your medicine, how to prepare a doctor's visit, and your rights at work in the US: FMLA and the ADA.", intro: "What to do in the first ten minutes, how to tell whether a medicine works, and how to get a doctor, a boss or HR on your side.", pillar: "what-to-do-during-a-migraine" },
};
export const PRINTS = [
  ["migraine-diary", "Migraine diary", "A month grid and a sheet for attack notes.", "/diary/migraine-diary-printable/", 2],
  ["migraine-log", "Attack log", "For a VA claim, FMLA papers or a specialist.", "/diary/migraine-log-for-va-claim/", 2],
  ["migraine-triggers", "Trigger check", "Count hits and misses for your suspects.", "/triggers/migraine-triggers-list/", 1],
  ["migraine-action-plan", "Action plan", "Written on a good day, for the bad one.", "/relief/migraine-action-plan/", 1],
  ["doctor-visit", "Doctor visit page", "Three months on one page, with questions.", "/relief/migraine-doctor-appointment/", 1],
];
export const CTA = {
  slide: ["Save an attack with one slide", "Slide right and the migraine is saved. The screen goes dark and still so you can rest. Details can wait until tomorrow.", "The MigraCue home screen with a slider: left for a clear day, right for a migraine"],
  pressure: ["See the pressure for the hours ahead", "MigraCue shows when the pressure falls and when it settles where you are, next to your own migraine days.", "The pressure view in MigraCue: a curve that drops from 1009 to 1003 hPa by 6 PM"],
  triggers: ["Let your own days name the suspects", "MigraCue counts the triggers that show up most in your diary, by time of day, weekday and air pressure too.", "The Insights screen in MigraCue with stress, poor sleep and weather as top triggers"],
  doctor: ["One page your doctor will read", "Migraine days, medicines, what helped and your own questions, ready to print or send.", "The one-page migraine summary from MigraCue with a day-by-day calendar"],
  voice: ["Too sore to type? Just say it", "Say what happened in one sentence. MigraCue fills in the time, place, symptoms and medicine. You check it, then save.", "MigraCue shows what it heard: migraine, started 8 AM, severe, left temple"],
  rest: ["Save it, then put the phone down", "One slide saves the attack and turns the screen dark and still. Your relief plan is right there if you need it.", "The dark resting screen in MigraCue: Saved. You can rest now."],
  import: ["Bring your old diary with you", "MigraCue reads the CSV export of Migraine Buddy and other diary files, and shows what it found before anything is added.", "The import screen in MigraCue: 472 migraines found"],
  where: ["Tap where it hurts", "One short question at a time, and you can stop at any point. The attack is already saved.", "The head in MigraCue with a red spot on the left temple"],
  sleep: ["See your nights next to your migraine days", "If you allow it, MigraCue reads your sleep from Apple Health and shows what your diary has to say about short nights.", "A note in MigraCue: short sleep links to severity"],
  medicine: ["Did it help? Answer with one tap", "After a medicine MigraCue asks: better, same or worse. Over time you see which one works, and how often.", "MigraCue asks how a medicine worked: better, same or worse"],
};
