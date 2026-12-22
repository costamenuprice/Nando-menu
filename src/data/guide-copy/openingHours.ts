import type { CategoryCopy } from '../category-copy';
import { HOURS_STATS as S, fmt12, branches, andList } from '../opening-hours';

// Opening hours guide copy (owner request 2026-12-18). Every figure is read from the branch
// hours data through HOURS_STATS, so nothing here is typed in by hand. Holiday hours are
// not in the data: Nando's sets them branch by branch, so the copy only says to check.
const mon = S.day('mon');
const wed = S.day('wed');
const thu = S.day('thu');
const fri = S.day('fri');
const sat = S.day('sat');
const sun = S.day('sun');

const most = S.commonOpenShare > 0.5 ? 'Most' : 'Many';
const open = fmt12(S.commonOpen);
const weekdayClose = S.weekdayCloses.map(fmt12).join(' or ');
const weekdayRange = S.weekdayCloses.length > 1
  ? `between ${fmt12(S.weekdayCloses[0])} and ${fmt12(S.weekdayCloses[S.weekdayCloses.length - 1])}`
  : `at ${fmt12(S.weekdayCloses[0])}`;
const midweekSame = wed.close === thu.close && thu.close === fri.close;
const lateLinks = andList(S.lateSample.map((l) => `[${l.branch.replace(/^Nandos /, '')}](/locations/${l.slug}/)`));
const early = S.earlyOpeners;
const earlyLine = early.length === 0
  ? 'No branch in our guide opens before 11am on any day of the week.'
  : early.length === 1
    ? `${early[0].branch} is the only branch in our guide to open before 11am.`
    : `${early.length} branches in our guide open before 11am on at least one day.`;
const gaps = S.gapBranches.length;
const gapLine = gaps === 0
  ? 'Every branch in our guide has listed hours for all seven days.'
  : `${branches(gaps)} in our guide ${gaps === 1 ? 'has' : 'have'} no listed hours for some days.`;
const breakfastName = S.breakfast ? S.breakfast.branch.replace(/ Airside$/, '') : 'Gatwick South Terminal';

export const OPENING_HOURS_COPY: CategoryCopy = {
  intro: [
    `Need Nando's opening hours before you head out in the UK? This page shows normal weekly times for ${S.total} Nando's branches in our guide. ${most} branches open at ${open} and close at ${weekdayClose} on weekdays.`,
    `Sunday times vary more than weekday times, so check the day you plan to visit. Use the finder below to see the hours for any branch and day. Times come from Nando's own branch listings, last checked on ${S.checkedOn}.`,
  ],
  guideTitle: "Nando's Opening Hours UK Explained",
  guideIntro: `Each section below answers a common question about Nando's opening times in the UK. Every figure comes from the weekly hours of the ${S.total} branches in our guide. Holiday times are not included, because each branch sets its own.`,
  rows: [
    {
      h: "What Time Does Nando's Open in the UK?",
      img: 'half-chicken',
      p: [
        `${most} Nando's branches in our guide open at ${open} on a normal day. On a Monday, ${mon.openCount} branches open at ${fmt12(mon.open)} and ${mon.openNextCount} open at ${fmt12(mon.openNext)}. ${earlyLine}`,
        `On Saturdays, ${S.satNoon} branches open at 12pm instead of their weekday time. Times can change during refurbishment or holidays, so check before an early visit. The hours finder above shows the opening time for each branch and day.`,
      ],
    },
    {
      h: "What Time Does Nando's Close on Weekdays?",
      img: 'grilled-chicken-wrap',
      p: [
        `On a Monday, ${mon.closeCount} of the ${S.total} branches close at ${fmt12(mon.close)}. On a Wednesday, the most common closing time is ${fmt12(wed.close)}, used by ${wed.closeCount} branches. On Thursdays and Fridays, ${thu.lateCount} and ${fri.lateCount} branches stay open until 11pm or later.`,
        `On a Monday, ${mon.earlyCloseCount} branches close before ${fmt12(mon.close)}, so late diners should check first. Our data shows closing times only, not last order times. Call the branch if you plan to arrive close to closing time.`,
      ],
    },
    {
      h: "Is Nando's Open Later on Fridays and Saturdays?",
      img: '10-chicken-wings',
      p: [
        `On a Friday, ${fri.closeCount} branches close at ${fmt12(fri.close)} in our data. Another ${fri.lateCount} branches stay open until 11pm or later on Friday nights. Thursday is similar, with ${thu.lateCount} branches open until 11pm or later.`,
        `On a Saturday, the most common closing time drops back to ${fmt12(sat.close)}. Only ${sat.lateCount} branches stay open until 11pm or later on a Saturday. Plan a late Saturday meal around your own branch times, not Friday times.`,
      ],
    },
    {
      h: "What Are Nando's Sunday Opening Hours?",
      img: 'whole-chicken',
      p: [
        `Sunday closing times range from ${fmt12(S.sunMinClose)} to ${fmt12(S.sunMaxClose)} across the branches in our guide. ${sun.closeCount} branches close at ${fmt12(sun.close)}, the most common Sunday time. But ${S.sunEarly} branches close at 6pm or earlier on a Sunday.`,
        `${S.sunSameOpen} of ${S.total} branches open at the same time on Sunday as on Monday. Always check the Sunday time for your branch before planning an evening meal.`,
      ],
    },
    {
      h: "Which Nando's Branches Stay Open Until 11pm?",
      img: 'sunset-burger',
      p: [
        `${S.lateCount} branches in our guide close at 11pm or later on at least one day. No branch in our list stays open past ${fmt12(S.latestClose)} on any night. Late branches in our guide include ${lateLinks}.`,
        `${S.lateSomeNights} of the ${S.lateCount} late branches stay open until 11pm only on some nights. Use the 11pm filter in the hours finder to see every late branch. Then open the branch page to see which nights it stays open late.`,
      ],
    },
    {
      h: "Does Any Nando's Open Early for Breakfast?",
      img: 'one-pastel-de-nata',
      p: [
        `Our site lists one branch with a breakfast menu, at ${breakfastName} airside. It opens at ${fmt12(S.breakfastOpen)} and needs a boarding pass, as it sits airside. See our [breakfast menu](/breakfast-menu/) for the dishes and prices on that menu.`,
        `Away from airports, the earliest opening time in our guide is ${fmt12(S.earliestOpen)}. ${earlyLine} Every other branch opens at 11am or later on each day of the week.`,
      ],
    },
    {
      h: "Are Nando's Hours Different on Bank Holidays and Christmas?",
      img: 'four-pastel-de-natas',
      p: [
        "Nando's sets bank holiday, Christmas and New Year times branch by branch. Its website asks diners to check each restaurant page for festive opening times. We do not list holiday hours, because they change every year.",
        'The weekly times on this page are normal hours, not holiday hours. Check the official branch page or call the branch before a bank holiday visit. Each [branch page](/locations/) on our site lists the phone number for that branch.',
      ],
    },
    {
      h: "How Do You Check the Hours for Your Local Nando's?",
      img: 'peri-salted-chips',
      p: [
        'Search for your town, branch name or postcode in the hours finder above. Pick a day to see the opening and closing time for every match. Each branch name links to its own page with the full week and directions.',
        `${gapLine} For those days the finder says check the branch, rather than guessing a time. The [branch finder](/locations/) also has a map and search by town or postcode.`,
      ],
    },
  ],
  tipsTitle: "Six Tips for Checking Nando's Opening Times",
  tipsIntro: 'These tips help you arrive while your branch is open and avoid a wasted trip. They work for eating in at the branch and for collection orders.',
  tips: [
    { h: 'Check the Day You Visit', p: 'Hours change by day at many branches, especially on Saturday and Sunday. Use the day picker in the finder for the exact day you plan to go.' },
    { h: 'Plan Sunday Evenings Early', p: `${S.sunEarly} branches in our guide close at 6pm or earlier on a Sunday. Check your branch before planning a Sunday evening meal out.` },
    { h: 'Allow Time Before Closing', p: 'Our data shows closing times, not last order times for the kitchen. Arrive well before closing if you want a relaxed meal.' },
    { h: 'Check Holiday Times', p: 'Bank holiday and Christmas times are set by each branch. Check the official branch page before you travel on those days.' },
    { h: 'Order Ahead for Collection', p: "Choose your branch in the Nando's app before you order for collection. Read our [takeaway guide](/nandos-takeaway-menu/) for collection prices and ordering tips." },
    { h: 'Call If in Doubt', p: "Each branch page lists a phone number from Nando's own listing. A quick call can confirm the hours during refurbishment or local events." },
  ],
  faqs: [
    {
      question: "What time does Nando's open?",
      answer: `${most} Nando's branches in our guide open at ${open}, and many open at ${fmt12(mon.openNext)}. On Saturdays, ${S.satNoon} branches open later at 12pm instead of their weekday time. Check your branch in the hours finder for the exact time.`,
    },
    {
      question: "What time does Nando's close?",
      answer: `On a Monday, ${mon.closeCount} branches in our guide close at ${fmt12(mon.close)}. ${midweekSame ? 'From Wednesday to Friday' : 'On a Friday'}, the most common closing time is ${fmt12(fri.close)}. ${S.lateCount} branches stay open until 11pm or later on some nights.`,
    },
    {
      question: "What are Nando's lunch and dinner times?",
      answer: `Lunch starts when your branch opens, at ${open} at most branches. Dinner runs until closing, usually ${weekdayClose} on weekdays. We found no separate lunch or dinner menu at Nando's UK branches.`,
    },
    {
      question: "Is Nando's open on Sundays?",
      answer: `Yes, ${sun.count} of the ${S.total} branches in our guide list Sunday hours. Many close earlier, with ${S.sunEarly} closing at 6pm or before. Check the Sunday time for your branch before you go.`,
    },
    {
      question: "Is Nando's open on Christmas Day and bank holidays?",
      answer: "Nando's sets holiday hours branch by branch, so there is no single UK rule. Its website asks diners to check each restaurant page for festive times. Call your branch before a bank holiday or Christmas visit.",
    },
    {
      question: "Does Nando's serve breakfast?",
      answer: `Our site lists one branch with a breakfast menu, at ${breakfastName} airside. Other branches in our guide open from ${fmt12(S.earliestOpen)} at the earliest. See our [breakfast menu](/breakfast-menu/) for the dishes and prices at that branch.`,
    },
  ],
  conclusion: `Nando's opening hours in the UK follow a clear weekly pattern with local changes. ${most} branches open at ${open} and close ${weekdayRange} on weekdays. Sunday and holiday times vary more, so check your own branch first. Browse the full [menu with prices](/) to plan your order before you visit.`,
};
