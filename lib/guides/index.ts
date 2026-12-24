// ─── Types ────────────────────────────────────────────────────────────────────

export type Device = "oura" | "whoop" | "garmin" | "cross-device";
export type Intent =
  | "pain-point"
  | "informational"
  | "decision-making"
  | "actionable"
  | "comparison";
export type Priority = "high" | "medium";

export interface GuideSection {
  heading: string;
  /** Paragraphs separated by \n\n. Lines beginning with a digit+period are rendered as numbered list items. */
  body: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface RelatedTool {
  href: string;
  label: string;
  description: string;
}

export interface Guide {
  slug: string;
  device: Device;
  intent: Intent;
  priority: Priority;
  /** Short title shown on cards and breadcrumbs */
  title: string;
  /** Full SEO title for <title> tag */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt: string; // ISO date
  updatedAt?: string; // ISO date
  /** 1-2 paragraph hook rendered above the first section */
  intro: string;
  sections: GuideSection[];
  faq?: GuideFaq[];
  relatedTool?: RelatedTool;
  /** Slugs of other guides to surface at the bottom */
  relatedGuides?: string[];
}

// ─── Device metadata ──────────────────────────────────────────────────────────

export const deviceMeta: Record<
  Device,
  { label: string; color: string; bg: string; border: string }
> = {
  oura: {
    label: "Oura Ring",
    color: "text-cyan-300",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  whoop: {
    label: "Whoop",
    color: "text-emerald-300",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  garmin: {
    label: "Garmin",
    color: "text-violet-300",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
  "cross-device": {
    label: "All Devices",
    color: "text-amber-300",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
};

// ─── Guide data ───────────────────────────────────────────────────────────────

export const guides: Guide[] = [
  // ── GUIDE 1 ──────────────────────────────────────────────────────────────
  {
    slug: "why-is-my-oura-readiness-score-low",
    device: "oura",
    intent: "pain-point",
    priority: "high",
    title: "Why Is My Oura Readiness Score Low?",
    metaTitle: "Why Is My Oura Readiness Score Low? (7 Most Common Causes)",
    metaDescription:
      "A low Oura readiness score can feel confusing after a full night of sleep. This plain-English guide covers the 7 most common causes and exactly what to do about each one.",
    keywords: [
      "why is my oura readiness score low",
      "oura readiness score low",
      "low oura readiness score causes",
      "oura readiness score explained",
    ],
    publishedAt: "2026-03-01",
    updatedAt: "2026-12-09",
    intro:
      "You went to bed at a reasonable hour, got a full night of sleep, and woke up expecting a solid readiness score — only to find it sitting in the 50s or 60s. This happens to almost every Oura user at some point, and it is almost always explainable once you know what the algorithm is actually weighing.\n\nA low Oura readiness score is not simply a reflection of how many hours you slept. It is a composite signal built from multiple physiological inputs, and any one of them can pull the score down significantly — even when everything else looks fine. This guide walks through the most common reasons your readiness score drops, what each one means for your body, and how to tell whether you are dealing with something you can fix today or a pattern that needs a longer-term response.",
    sections: [
      {
        heading: "What Oura's Readiness Score Is Actually Built From",
        body: "Most people assume readiness equals sleep. That is only partly true. Oura's Readiness Score looks at your sleep, your body signals, and your overnight recovery together, and compares them with your own averages.\n\nIn December 2026, Oura updated how Readiness is shown. On Gen3 or newer rings with an active Oura membership, the Readiness screen now groups ten contributors into three areas: Recovery, Sleep, and Body Balance. Oura says Previous Day Activity, Activity Balance, and Sleep Balance are no longer used as Readiness contributors. If you have a Gen2 or older ring, you will still see the older one-score view with different contributors, so parts of this guide will not match your app. The same goes if you are looking at a date from before the update, your app is out of date, or the update has not reached your account yet.\n\nRecovery: HRV balance, resting heart rate, and time in recovery state (the contributor Oura used to call Recovery index). HRV balance compares your average HRV from the past few weeks with your longer-term baseline, giving more weight to the past several days. Resting heart rate compares your lowest heart rate from last night with your long-term average. Time in recovery state measures how much of your sleep comes after your heart rate reaches its lowest point of the night.\n\nSleep: total sleep, restorative sleep, time awake, and sleep fragmentation. Total sleep is the time you actually spend asleep, compared with your baseline. Restorative sleep is time in deep sleep and REM sleep, compared with typical amounts for your age. Time awake is how long you were awake during the night, and sleep fragmentation is how often your sleep was interrupted. A long night that was broken up can still pull this group down.\n\nBody Balance: body temperature, respiratory rate, and nighttime breathing. Oura describes these as overnight readings that look for signs of extra strain on your body. Body temperature is compared with your own long-term nighttime average, and Oura says that when it moves beyond your personal average, your Readiness Score goes down. A steady respiratory rate is a good sign for recovery, and a higher or lower rate than usual may mean your body is under extra strain, for example from a hard workout, a warm room, or higher altitude.\n\nWhat about hard workouts? In Oura's words, \"Activity is no longer a direct contributor, because a hard workout doesn't automatically mean you're less recovered.\" Yesterday's session does not count against you directly. It can still show up the next morning if it changes your overnight HRV, resting heart rate, sleep, body temperature, or breathing. Movement still counts toward Oura's separate Activity Score.\n\nSome contributors need data before they appear. Oura says sleep fragmentation and respiratory rate need 14 nights of data in the last 90 days, and HRV balance needs about two weeks. Your Readiness Score is still calculated on day one from the contributors that are available, and Oura says it can take up to two weeks for the app to learn your average for each contributor.",
      },
      {
        heading: "The 7 Most Common Reasons for a Low Score",
        body: "1. Hard training that showed up overnight. Under Oura's updated Readiness Score, yesterday's workout does not count directly. A tough session can still lower your score if it changes your overnight HRV, resting heart rate, sleep, body temperature, or breathing, so a lower score the morning after a hard day can make sense, but it is not automatic. If you see the older Readiness view (a Gen2 or older ring, or a date from before the update), the app still shows Previous Day Activity and Activity Balance there.\n\n2. Alcohol. Even a small amount meaningfully disrupts HRV and sleep architecture. Oura's temperature and resting heart rate sensors frequently detect alcohol's downstream effects even if you felt fine the next morning.\n\n3. Elevated body temperature. This can come from illness, ovulation, environmental heat, or late-night eating. Oura cannot distinguish between these causes, so any thermal stress registers as a readiness drag.\n\n4. Short or late sleep. The Total sleep contributor compares the time you actually spend asleep with your own baseline. Oura says late nights, early starts, travel, shift work, and caregiving can lower it. If your total sleep looks normal but your readiness is still low, check the other Sleep contributors in the app: restorative sleep, time awake, and sleep fragmentation.\n\n5. A run of short or broken nights. Several nights of less sleep than usual can keep Total sleep below your baseline, and your HRV and resting heart rate may reflect it too. Oura's updated Readiness Score no longer includes a separate Sleep Balance contributor, so look at the Sleep and Recovery groups in the app rather than looking for a single \"sleep debt\" number.\n\n6. High life stress. Emotional and psychological stress raise cortisol, which suppresses HRV. Oura does not know you had a difficult week at work, but your HRV does.\n\n7. Illness onset. A falling readiness score paired with elevated body temperature and elevated resting heart rate is often the first measurable signal that you are getting sick — sometimes 24 to 36 hours before you feel it.",
      },
      {
        heading: "When a Low Score Is Normal vs. When to Pay Attention",
        body: "A single low score following a hard workout, a late night, or a stressful day is entirely expected and should not alarm you. The score is working correctly.\n\nThe pattern to watch for is consecutive low scores without an obvious cause. Three or more days below 65 with normal sleep and no hard training suggests something systemic — overtraining, chronic stress, early illness, or a lifestyle factor that is accumulating quietly.\n\nIf your readiness score trends downward over one to two weeks, treat that as a real signal rather than a calibration quirk. The algorithm is designed to detect these multi-day patterns, and when it flags them persistently, it is usually right.",
      },
      {
        heading: "What to Do When Your Score Is Low",
        body: "The most effective immediate response depends on which contributors are dragging the score down. If HRV is the main culprit after a hard training day, the answer is lighter activity and prioritizing tonight's sleep. If body temperature is elevated, treat it as a potential illness signal and reduce all stressors. If resting heart rate is elevated without obvious cause, hydration and alcohol avoidance are often the fastest levers.\n\nFor the training decision specifically — whether to go hard, go easy, or skip entirely — a score below 60 generally favors easy movement over hard training. Between 60 and 69 is a judgment call based on your training context. Above 70, most contributors suggest your body is ready for normal output.\n\nYour Oura app's Readiness screen is the best place to start. Tap Recovery, Sleep, and Body Balance to see which contributors are rated Fair or Pay Attention. Oura rates scores and their contributors from 0 to 100: 85–100 is Optimal, 70–84 is Good, 60–69 is Fair, and 0–59 is Pay Attention. Those are the contributors to look at first, rather than treating it as a vague \"bad night\" that needs a generic response. If your app still shows one flat score with an older contributor list, see the note above about ring generation and the update.",
      },
    ],
    faq: [
      {
        question: "Does Oura readiness update throughout the day?",
        answer:
          "No. Your readiness score is calculated once overnight and reflects the previous night's data. It does not update in real time during the day.",
      },
      {
        question:
          "Can stress alone lower my readiness score even if I slept fine?",
        answer:
          "Yes. High psychological stress suppresses HRV independently of sleep duration or efficiency. If your HRV was lower than your average despite a full night of sleep, stress is a likely explanation.",
      },
      {
        question:
          "How many days does it usually take to recover a low readiness score?",
        answer:
          "There is no set number of days. Scores move from night to night, and Oura says some variation in your Readiness Score is a good thing. Instead of focusing on a single reading, Oura suggests looking for patterns over time. To see what is moving, check the Recovery, Sleep, and Body Balance groups in the Oura app and follow them across several nights.",
      },
      {
        question: "Should I exercise when my Oura readiness is low?",
        answer:
          "It depends on how low. Below 60 generally favors easy movement or rest. Between 60 and 69, consider reducing intensity rather than skipping entirely. Use the Readiness Interpreter tool to get a specific recommendation based on your score and context.",
      },
      {
        question: "Why is my respiratory rate or nighttime breathing affecting my Oura readiness?",
        answer:
          "In Oura's updated Readiness view for Gen3 and newer rings, respiratory rate and nighttime breathing sit in Body Balance, one of three contributor groups alongside Recovery and Sleep. Respiratory rate is your average breaths per minute during the previous night. Oura says a steady rate is a good sign for recovery, and a higher or lower than usual rate may mean your body is experiencing extra strain, so compare changes with your own baseline. Oura names a hard workout, a warm room, higher altitude, or illness as examples of what can shift it. Nighttime breathing shows suspected breathing disturbances during sleep as bars on a timeline, labeled Steady, Mostly steady, Varied, or Highly varied. Oura suggests watching that trend over time instead of focusing on one night. Check Body Balance over several days rather than chasing one reading, and consider context like room temperature or a late, hard workout. If a pattern concerns you, talk to a doctor. Oura notes the ring is not a medical device.",
      },
      {
        question: "What does Oura's Sleep Debt mean, and does it affect my Readiness?",
        answer:
          "Sleep Debt is an Oura app feature that, in Oura's words, \"shows how much sleep you've missed over the past two weeks, based on your personal sleep need estimation.\" It counts all your sleep, including naps, and gives more weight to recent days. Oura shows it in hours and minutes as None (0 hours), Low (under 2 hours), Moderate (2–5 hours), or High (over 5 hours). It is for Gen3 or later rings with an active membership.\n\nDoes it affect Readiness? Oura’s pages don’t say clearly. Sleep Debt isn’t named among the ten contributors in the Recovery, Sleep, and Body Balance groups. So treat Sleep Debt as a separate sleep measure, not as a Readiness contributor.\n\nTwo practical takeaways. First, look at Sleep Debt over several days and compare it with the Sleep group in your Readiness breakdown. Second, if it builds up, Oura suggests going to bed a little earlier and keeping a steady wake-up time, or fitting in short naps when that isn’t realistic: \"You don’t need to make up for everything at once.\"",
      },
      {
        question: "Do naps count toward my Oura scores?",
        answer:
          "Yes. Oura says naps are accounted for \"in Sleep and Readiness Scores,\" but that doesn't mean a nap will raise either one. Oura says your Sleep Score \"may be impacted (positively or negatively) depending on the quality of rest and timing of your nap.\" For Gen3 and later rings, Oura says the only Sleep and Readiness contributors that naps don't affect are Latency (part of the Sleep Score) and Time in Recovery State (part of the Readiness Score).\n\nOura counts sleep as a nap when it lasts between 15 minutes and three hours and includes at least one sleep stage. Longer sleep is treated as your longest sleep period. A nap recorded after 6 PM won't update your scores until the next morning. Naps can't be adjusted by hand, but you can delete one recorded inaccurately. Oura also often won't detect a nap within four hours of the end of your main sleep.\n\nOura says the best time to nap is usually in the early afternoon, and its deep sleep guidance notes that long naps can reduce deep sleep. Treat that as a tip, not a rule. One nap is one day of data. If short nights keep adding up, look at the Sleep and Recovery groups over several days instead of expecting a nap to fix your score.",
      },
    ],
    relatedTool: {
      href: "/tools/readiness-interpreter",
      label: "Readiness Score Interpreter",
      description:
        "Enter your score and context for a plain-English explanation and specific action plan. No sign-up required.",
    },
    relatedGuides: [
      "oura-readiness-score-60-meaning",
      "should-i-workout-with-low-oura-readiness",
      "oura-body-temperature-explained",
    ],
  },

  // ── GUIDE 2 ──────────────────────────────────────────────────────────────
  {
    slug: "oura-readiness-score-60-meaning",
    device: "oura",
    intent: "informational",
    priority: "high",
    title: "Oura Readiness Score 60: What It Means",
    metaTitle: "Oura Readiness Score 60: What It Means & What to Do Today",
    metaDescription:
      "A readiness score of 60 is the bottom of Oura's 'Fair' range (60-69). This guide explains which contributors are likely pulling it down and how to make the right training and recovery decisions.",
    keywords: [
      "oura readiness score 60 meaning",
      "oura readiness score 60",
      "oura score 60 what does it mean",
      "oura readiness 60 should i workout",
    ],
    publishedAt: "2026-03-03",
    updatedAt: "2026-12-09",
    intro:
      "A readiness score of 60 is the lowest score in the range Oura labels Fair (60–69). Oura labels 0–59 Pay Attention, so a 60 sits just above that line. It does not mean your body is broken or that you need to spend the day horizontal. It means your overnight signals, compared with your own baselines, are not at their best, and Oura says scores below 70 may be a sign that you could benefit from prioritizing rest and recovery in the areas the app points to.\n\nThe practical difference between a 60 and a 70 is meaningful but often misunderstood. This guide explains what a score of 60 tells you, which contributors could be pulling it to that level, and how to make sensible training and lifestyle decisions at this specific score.",
    sections: [
      {
        heading: "What Oura's Score of 60 Actually Means",
        body: "Oura scores Readiness from 0 to 100. Its labels are 85–100 Optimal, 70–84 Good, 60–69 Fair, and 0–59 Pay Attention, so a 60 is the bottom of Fair. Oura says scores below 70 may be a sign that you could benefit from prioritizing rest and recovery in the areas the app points to. Oura's support pages do not say how much each contributor counts toward the total, so it is not possible to say from the outside which single contributor \"caused\" a 60.\n\nThe Recovery, Sleep, and Body Balance contributor groups described below are part of the updated Readiness view. That view is for Gen3 or newer rings with an active Oura membership. If you have a Gen2 or older ring, or you are looking at a date from before the update, your app shows an older view with different contributors, so parts of this guide will not match what you see.\n\nA 60 is not a stop sign, but it is a reason to look at what your breakdown shows. Many everyday tasks are still manageable, but hard efforts may feel harder than on a higher-readiness day. Use how you actually feel alongside the score.\n\nThe key distinction is between a 60 driven by a single contributor slightly below average versus a 60 driven by multiple contributors rated Pay Attention in the app. The first situation calls for modest adjustments. The second warrants more careful attention.",
      },
      {
        heading: "Which Contributors Could Be Pulling Your Score to 60",
        body: "In the updated Readiness view, Oura groups ten contributors into three areas. Recovery covers HRV balance, resting heart rate, and time in recovery state. Sleep covers total sleep, restorative sleep, time awake, and sleep fragmentation. Body Balance covers body temperature, respiratory rate, and nighttime breathing. Oura does not say which of these most often lands someone at 60, so this guide does not rank them.\n\nTwo examples from Oura's own pages. HRV balance compares your average HRV from the past few weeks with your longer-term baseline, and gives more weight to recent days. For resting heart rate, Oura says the contributor may decline if your resting heart rate is 3–5 BPM higher, or 10–15 BPM lower, than your usual average. Oura also lists late-night meals, caffeine, alcohol, and exercise before bedtime among the things that can raise resting heart rate.\n\nWhen you see a 60, open the Readiness screen in your Oura app, tap Recovery, Sleep, and Body Balance, and look for contributors rated Fair or Pay Attention before doing anything else. That shows where to look for context tonight, instead of defaulting to a generic plan to \"sleep more.\" If your app still shows one flat score with an older contributor list, see the note above about ring generation and the update.",
      },
      {
        heading: "What to Do About Training When Your Readiness Is 60",
        body: "A score of 60 does not automatically mean rest. For experienced athletes, a 60 is a signal to manage load — not a stop sign. The right response depends on what tomorrow and the rest of your week look like.\n\nIf today is a planned easy day anyway, proceed as normal. If you had a hard session planned, consider scaling the intensity down one level: threshold work becomes tempo, tempo becomes a steady aerobic effort. The volume can stay the same, but the intensity ceiling matters.\n\nWhere a score of 60 is most important to respect is when you are already in a high-stress training block or dealing with accumulated fatigue. In that context, pushing through on a 60 day extends your recovery debt rather than building fitness. The compound effect of several 60-day hard efforts in a row without a full recovery day is what produces overreaching.\n\nFor non-athletes, a 60 is simply a useful prompt to be more intentional about today's demands. Avoid adding unnecessary stressors when you do not have to.",
      },
      {
        heading: "How to Get Back to 70+ After a Score of 60",
        body: "The fastest path from a 60 back to 70-plus is usually one well-executed night. Prioritize sleep timing above total hours — getting to bed within your normal 30-minute window matters more than sleeping an extra hour at an irregular time. Avoid alcohol completely that evening, eat your last meal at least two to three hours before bed, and keep the room cool and dark.\n\nIf your 60 was driven by HRV suppression from training, a short walk or light stretching during the day can support parasympathetic recovery better than complete sedentary rest. Staying well hydrated throughout the day is a supporting factor that consistently gets underrated in recovery discussions.\n\nMost people who score 60 after a hard day or a slightly late night will return to 70 or above the next morning with no special intervention beyond protecting that night's sleep.",
      },
    ],
    faq: [
      {
        question: "Is a readiness score of 60 normal?",
        answer:
          "It can be. Scores vary from night to night, and Oura says some variation is a good thing because it shows you are challenging your body in healthy ways. A 60 is the bottom of Oura's Fair range (60-69), just above Pay Attention (0-59). Oura suggests looking for patterns over time rather than focusing on a single reading.",
      },
      {
        question: "Should I skip the gym if my Oura score is 60?",
        answer:
          "Not necessarily. A score of 60 favors reduced intensity rather than full rest for most people. Easy to moderate training is generally fine. Use the Readiness Interpreter for a plain-English explanation based on the score and context you enter.",
      },
      {
        question: "Does a readiness score of 60 mean I am getting sick?",
        answer:
          "Not by itself. Illness typically shows as a dropping score paired with elevated body temperature. A 60 driven only by HRV or resting heart rate is more likely training or lifestyle-related.",
      },
      {
        question: "What is the difference between a readiness score of 60 and 65?",
        answer:
          "Both fall in Oura's Fair range (60-69). Oura's support pages do not say what separates a 60 from a 65, so the most useful comparison is your own breakdown. Open Recovery, Sleep, and Body Balance in the Oura app and see which contributors differ between the two days. One score is one data point, so look for the pattern across several days.",
      },
    ],
    relatedTool: {
      href: "/tools/readiness-interpreter",
      label: "Readiness Score Interpreter",
      description:
        "Enter your score of 60 (or any score) to get a plain-English breakdown and specific action plan for today.",
    },
    relatedGuides: [
      "why-is-my-oura-readiness-score-low",
      "should-i-workout-with-low-oura-readiness",
      "oura-body-temperature-explained",
    ],
  },

  // ── GUIDE 3 ──────────────────────────────────────────────────────────────
  {
    slug: "should-i-workout-with-low-oura-readiness",
    device: "oura",
    intent: "decision-making",
    priority: "high",
    title: "Should I Work Out With a Low Oura Readiness Score?",
    metaTitle:
      "Should You Work Out With a Low Oura Readiness Score? A Clear Guide",
    metaDescription:
      "The answer is not always rest — and it is not always train. This guide gives you a practical decision framework for working out at any readiness score, without ignoring the data or over-reacting to it.",
    keywords: [
      "should i workout with low oura readiness",
      "oura readiness score low workout",
      "low readiness score what to do",
      "oura readiness score exercise decision",
    ],
    publishedAt: "2026-03-05",
    updatedAt: "2026-12-09",
    intro:
      "This is the question every wearable user wrestles with at some point. You have a training session scheduled, your Oura score is lower than you would like, and you are not sure whether pushing through is sensible or counterproductive. The honest answer is: it depends on how low, why it is low, and what you have planned.\n\nThis guide gives you a practical decision framework — not a blanket 'always rest when low' rule, which is too simplistic for anyone who trains seriously, and not a 'ignore the score and train anyway' dismissal, which misses the entire point of wearing the device.",
    sections: [
      {
        heading: "What 'Low' Actually Means: Below 60 vs. 60-69",
        body: "Oura does not set a workout cutoff for \"low,\" but it does label its scores: 85–100 Optimal, 70–84 Good, 60–69 Fair, and 0–59 Pay Attention. Oura also says scores below 70 may be a sign that you could benefit from prioritizing rest and recovery in the areas the app points to. This guide uses 60 and 70 as practical cut points. They line up with Oura's labels, but they are TrackSmart's educational rule of thumb, not an Oura rule. Below 60 is a good reason to modify the plan. Between 60 and 69 is a judgment zone that depends heavily on context. At 70 and above, normal training is generally reasonable, adjusted to how you feel.\n\nThe distinction matters because responding the same way to a score of 55 and a score of 68 is like driving the same speed on a foggy night and a clear afternoon. A 55 might mean several contributors are pulling the score down at once, for example HRV balance, resting heart rate, and body temperature. A 68 might mean just one contributor is lower than usual and the rest look fine. These are illustrative examples, not typical values.\n\nBefore deciding anything, open the Readiness screen in your Oura app and look at the Recovery, Sleep, and Body Balance groups. A 63 driven only by a lower HRV balance is a very different situation from a 63 where body temperature, resting heart rate, and sleep contributors are all down at once. If you have a Gen2 or older ring, your app shows an older contributor list, but the same idea applies: look at which contributors are low before you decide.",
      },
      {
        heading: "When Training Through a Low Score Makes Sense",
        body: "There are specific situations where training despite a lower readiness score is the right call:\n\nYou are in a competitive or periodization-specific phase where missing a session has outsized consequences for your training block. One disrupted workout during peak prep is often more costly than the recovery risk of a modified effort on a 62 day.\n\nYou have been consistently in the 60-68 range for two or more weeks with no clear cause and no symptoms. At some point the data is reflecting your new normal, not a recovery deficit — especially if you feel functionally fine and performance has not dropped.\n\nThe score dropped for a known, benign reason — a late night out, a single drink at dinner, or a time zone shift — and you feel genuinely good subjectively. Your subjective state and your readiness score together give better information than either one alone. If they agree that you feel off, take that seriously. If your body says yes and only the number says no, context matters.\n\nYou have a lower-intensity session planned. Easy aerobic work, mobility, or light lifting is unlikely to dig your recovery hole deeper even on a 60-day, and maintaining the habit has value.",
      },
      {
        heading: "When a Low Score Is a Real Reason to Hold Back",
        body: "Rest is the right call when the score has been trending down across multiple consecutive days. A single 58 after a hard weekend is noise. Four consecutive days in the 55-62 range is a pattern, and training harder into that pattern will worsen it, not resolve it.\n\nAlso hold back when the score is low and your body temperature is elevated, which can signal early illness. Training when your immune system is already under stress is one of the fastest ways to turn a mild bug into a two-week setback.\n\nFinally, consider holding back when a hard session seems to have left a mark on your overnight numbers. Under Oura's updated Readiness Score, yesterday's workout does not count directly. It shows up only if it changed your HRV, resting heart rate, sleep, body temperature, or breathing. If Thursday's tempo run is followed by a low Friday score, check the Recovery and Sleep groups in the app. If they point back to Thursday, another hard session on Friday is more likely to add strain than to help, so an easier day is a reasonable choice. This is an educational rule of thumb, not medical advice.",
      },
      {
        heading: "Modified Training Options for Low-Readiness Days",
        body: "Rather than a binary train-or-rest decision, low-readiness days often call for a modified approach.\n\nDrop intensity by one zone. If you planned threshold intervals, do a steady aerobic effort instead. If you planned a long run, cut it to 60 percent of planned distance at an easy pace. You protect the training habit without adding to the recovery deficit.\n\nShift the type of work. Heavy strength training is harder to recover from than bodyweight movement or mobility work. Swapping a barbell session for 30 minutes of stretching and breathing work maintains your daily rhythm without the recovery cost.\n\nShorten the session. Half the volume at the planned intensity is often better than abandoning training entirely. It keeps your training consistency intact and does not push the recovery debt too far. Twenty minutes of focused work beats zero minutes and beats 60 minutes of going through the motions on a depleted day.",
      },
    ],
    faq: [
      {
        question: "What Oura readiness score is too low to work out?",
        answer:
          "Oura does not set a workout cutoff, but it does label its scores: 85-100 Optimal, 70-84 Good, 60-69 Fair, and 0-59 Pay Attention. Oura also says scores below 70 may be a sign you could benefit from prioritizing rest and recovery in the areas the app points to. As a TrackSmart rule of thumb, not an Oura rule: below 60, favor easy movement or rest. Between 60 and 69, modify the session. At 70 and above, proceed with training adjusted to how you feel on the day.",
      },
      {
        question: "Does a hard workout still lower my readiness?",
        answer:
          "Not directly, if your Oura app shows the updated Readiness view. Oura says Previous Day Activity and Activity Balance are no longer used as Readiness contributors, and that a hard workout doesn't automatically mean you're less recovered. A hard session can still show up the next morning if it changes your overnight HRV, resting heart rate, sleep, body temperature, or breathing. In the app, tap Recovery, Sleep, and Body Balance to see which contributors moved. The updated view is for Gen3 or newer rings with an active membership. If you still see one flat score with an older contributor list, you may have a Gen2 or older ring, an out-of-date app, a date from before the update, or the update may not have reached your account yet. This is general education, not medical advice.",
      },
      {
        question: "Can I build fitness on low-readiness days?",
        answer:
          "Very limited fitness adaptation occurs on deeply fatigued days because your body's recovery systems are already occupied with existing stress. Easy aerobic work on low-readiness days supports maintenance rather than meaningful development.",
      },
      {
        question: "Does working out on a low readiness day make things worse?",
        answer:
          "High-intensity training on an already-low readiness day typically extends recovery debt. Low-to-moderate intensity work generally does not make recovery meaningfully worse and can sometimes support it through improved circulation.",
      },
      {
        question: "Should I cancel my workout if my readiness dropped overnight?",
        answer:
          "Not automatically. Check why it dropped. In the Oura app, open Recovery, Sleep, and Body Balance and see which contributors are lower. One slightly lower contributor is very different from several rated Pay Attention. Use the score as an input to your decision, not as an automatic veto.",
      },
    ],
    relatedTool: {
      href: "/tools/readiness-interpreter",
      label: "Readiness Score Interpreter",
      description:
        "Enter your score and today's context — training load, sleep, stress — to get a specific training recommendation.",
    },
    relatedGuides: [
      "why-is-my-oura-readiness-score-low",
      "oura-readiness-score-60-meaning",
      "oura-body-temperature-explained",
    ],
  },

  // ── GUIDE 4 ──────────────────────────────────────────────────────────────
  {
    slug: "whoop-recovery-red-should-i-train",
    device: "whoop",
    intent: "decision-making",
    priority: "high",
    title: "Whoop Recovery in the Red: Should You Train or Rest?",
    metaTitle:
      "Whoop Recovery in the Red: Should You Train or Rest? A Clear Guide",
    metaDescription:
      "Seeing red in your Whoop app does not always mean rest. This guide explains what red recovery actually represents and how to make the right training decision based on your specific score and context.",
    keywords: [
      "whoop recovery red should i train",
      "whoop recovery red meaning",
      "whoop red recovery workout or rest",
      "whoop recovery score red what to do",
    ],
    publishedAt: "2026-03-07",
    intro:
      "Seeing red in your Whoop app creates an immediate question: is this a hard stop, or is it a signal to dial things back? The answer depends on something Whoop itself does not always make clear — there is a significant difference between barely-red and deeply-red recovery, and your response to each should look different.\n\nThis guide walks through what Whoop's red recovery actually means, how to interpret it based on your individual numbers, and a practical framework for deciding whether to train, modify, or rest.",
    sections: [
      {
        heading: "What Whoop's Red Recovery Actually Represents",
        body: "Whoop displays recovery in three color zones: red (0-33%), yellow (34-66%), and green (67-100%). Red means your body's physiological readiness — as measured primarily by HRV, resting heart rate, and sleep performance — falls in the lowest third relative to your personal baseline.\n\nThe critical thing to understand is that Whoop's thresholds are personalized, not universal. A red score of 30% for someone with a high HRV baseline might reflect more physiological stress than a red score of 25% for someone with a naturally lower baseline. The color is relative to your own norms.\n\nRed also does not mean something is medically wrong. It means your nervous system is signaling that it needs more recovery time before it can perform at a high level. That is useful information — not an alarm.",
      },
      {
        heading: "Barely Red vs. Deeply Red: Why the Specific Number Matters",
        body: "A recovery of 28-33% sits at the high end of red and behaves more like a low-yellow than a deep-red. At this level, you are meaningfully suppressed but not at the floor. Light to moderate training is often reasonable, especially if it was already scheduled and you feel functionally alert.\n\nA recovery of 15% or lower is a different situation. At deep red, your HRV was likely significantly below baseline, your resting heart rate was elevated, and your sleep performance was poor. Training hard at this level is not building fitness — you are adding load to a system that is already struggling to process what it has received.\n\nWhoop shows you HRV, resting heart rate, and sleep performance as the three main contributors to your recovery score. Check those specific numbers, not just the color, before deciding how to respond. A 22% recovery driven primarily by one bad night looks different in practice than a 22% driven by HRV suppression, elevated RHR, and fragmented sleep simultaneously.",
      },
      {
        heading: "How to Think About Training on Red Days",
        body: "For recreational athletes and people primarily training for general health, red days are almost always a signal to reduce intensity or take an easy day. The marginal benefit of a hard session on a red day is low, and the recovery cost is higher than usual.\n\nFor competitive athletes with rigid training schedules, a high-red score (25-33%) does not necessarily mean canceling a planned session. It means executing it carefully — avoiding going deeper into effort than the session strictly demands, and prioritizing sleep and nutrition aggressively afterward.\n\nA useful real-world check: if you train on a red day and feel noticeably worse the next morning — lower recovery, heavier legs, a declining HRV trend — your body confirmed the signal was real. If you train on a high-red day and recover normally the next morning, the signal may have been a one-time trigger that has since cleared.",
      },
      {
        heading: "How to Use Red Days Strategically Rather Than Dreading Them",
        body: "The most useful reframe of a red recovery day is that your body is currently prioritizing recovery over performance. That process is productive — this is when adaptations from previous training are being consolidated. Interrupting it with another hard session delays that consolidation.\n\nStrategic use of red days includes easy active recovery work such as light walking or swimming, skill practice that does not require high physiological output, a genuine nutrition focus — this is a good day to eat well and hydrate aggressively — and sleep extension if your schedule allows.\n\nAthletes who consistently protect red days often report that their green-day performance improves over time. This happens because they are allowing full adaptation cycles to complete rather than compressing them, which is a smarter long-term approach than grinding through every day regardless of recovery state.",
      },
    ],
    faq: [
      {
        question: "Can I go to the gym if my Whoop recovery is red?",
        answer:
          "Yes, but adjust your plan. A warm-up and moderate effort is generally fine. Hard intervals, max lifts, or long threshold sessions are the things to avoid or postpone to a green or yellow day.",
      },
      {
        question: "Is Whoop red recovery always accurate?",
        answer:
          "Whoop's accuracy is highest when it is tracking a consistent pattern. Red can occasionally be a false signal after one unusual night — travel, time zones, or a single late night — without representing true physiological fatigue. Context and how you subjectively feel both matter.",
      },
      {
        question: "Does a red recovery mean I am overtrained?",
        answer:
          "One red day does not indicate overtraining. Multiple consecutive red days with a declining trend over weeks is a more meaningful signal. Single red days are common and expected in any active lifestyle.",
      },
      {
        question: "What is the best workout for a red recovery day?",
        answer:
          "Zone 2 aerobic work (conversational pace), yoga, swimming, or walking are the best options. These support blood flow and nervous system recovery without adding meaningful load. Keep sessions shorter than usual.",
      },
    ],
    relatedTool: {
      href: "/tools/hrv-optimizer",
      label: "HRV Optimizer",
      description:
        "Enter your Whoop recovery score and HRV to get a plain-English action plan for training, strain, and recovery.",
    },
    relatedGuides: [
      "why-is-my-whoop-recovery-always-red",
      "whoop-hrv-low-what-does-it-mean",
    ],
  },

  // ── GUIDE 5 ──────────────────────────────────────────────────────────────
  {
    slug: "why-is-my-whoop-recovery-always-red",
    device: "whoop",
    intent: "pain-point",
    priority: "high",
    title: "Why Is Your Whoop Recovery Always Red?",
    metaTitle:
      "Why Is Your Whoop Recovery Always Red? 8 Likely Reasons Explained",
    metaDescription:
      "Explore possible reasons for repeated red Whoop recovery scores and the limits of wearable interpretation. Educational information, not a diagnosis or treatment plan.",
    keywords: [
      "why is my whoop recovery always red",
      "whoop recovery chronically red",
      "whoop always red recovery causes",
      "whoop recovery stuck in red",
    ],
    publishedAt: "2026-03-10",
    intro:
      "An occasional red recovery day is normal — even expected for people who train seriously. But if your Whoop score has been in the red zone consistently for a week or more, something systemic is going on. No amount of morning routines or supplements will resolve it without identifying the actual underlying cause.\n\nChronic red recovery is one of the most common complaints in Whoop communities, and it is almost always driven by one or more of a predictable set of factors. This guide covers the eight most likely reasons your recovery stays red, how to tell which one applies to you, and a practical approach to breaking the pattern.",
    sections: [
      {
        heading: "One Red Day vs. Always Red: A Critical Distinction",
        body: "A single red day is a data point. A week or more of consecutive red days is a pattern — and patterns in Whoop data are almost always meaningful.\n\nThe difference matters because the response is different. One red day after a hard weekend calls for one good recovery night and easy movement the next day. Chronic red recovery calls for identifying and removing the underlying stressor, which a single good night cannot undo.\n\nIf your recovery has been consistently in the red for more than five days, your body is telling you something is out of balance. The Whoop score is reflecting accumulated physiological debt, not a series of independent bad nights. Each day you do not address the root cause, the debt grows slightly larger.",
      },
      {
        heading: "8 Reasons Your Whoop Recovery Is Chronically Low",
        body: "1. Training load is too high relative to recovery capacity. This is the most common cause for active people. If you are training hard most days without adequate easy days or deload weeks, your body accumulates debt faster than it can repay it. Consistent strain scores above 14-16 without green recovery days is a reliable signal.\n\n2. Sleep debt accumulation. Consistently sleeping even 30 to 45 minutes less than your body needs creates a cumulative deficit that suppresses HRV over time. Seven days of slightly short sleep looks very different in Whoop data than one short night.\n\n3. High life stress outside of training. Work pressure, relationship conflict, financial anxiety, and major life transitions all elevate cortisol and suppress HRV. Whoop cannot distinguish training stress from life stress — it measures the physiological outcome either way.\n\n4. Regular alcohol use. Even moderate, consistent alcohol consumption significantly disrupts HRV and sleep architecture. If you drink regularly and your recovery is chronically low, alcohol is very likely a major contributor worth testing by removing for two weeks.\n\n5. Poor sleep quality despite adequate hours. Eight hours of fragmented or unrestorative sleep does not provide the same HRV recovery as seven hours of consolidated, high-quality sleep. If your Whoop sleep performance score is low even when total hours look fine, quality is the issue.\n\n6. Illness or ongoing infection. An immune response — even a mild or subclinical one — consistently suppresses HRV. If you are fighting something, your recovery will stay red until your body clears it. A dropping recovery combined with other symptoms is a meaningful signal.\n\n7. Nutritional deficits. Chronic under-eating, insufficient protein, or low micronutrient status — especially magnesium and zinc — impairs the nervous system's ability to recover properly between sessions.\n\n8. Environmental stressors. A sleep environment that is too warm, too bright, or too noisy; altitude changes; significant time zone disruption; or seasonal health changes all register as recovery-suppressing inputs that Whoop cannot explain but can detect.",
      },
      {
        heading: "When Chronic Red Recovery Warrants More Attention",
        body: "Most cases of chronic red recovery resolve when the underlying stressor is identified and reduced. If yours does not meaningfully improve after two weeks of genuine recovery focus — addressing sleep, alcohol, training load, and stress — it is worth considering other causes.\n\nConsistently suppressed HRV alongside symptoms like persistent fatigue, difficulty concentrating, disrupted mood, or frequent illness can indicate overtraining syndrome, thyroid dysfunction, iron deficiency anemia, or other conditions that benefit from clinical evaluation.\n\nWhoop data is a useful starting point for a conversation with a doctor. Thirty days of recovery trends provide real physiological context about your autonomic nervous system function that can be worth sharing at an appointment.",
      },
      {
        heading: "A 5-Day Recovery Reset to Break Chronic Red",
        body: "If your recovery has been red for a week or more, a structured reset often breaks the pattern within five to seven days:\n\nDays 1-2: Eliminate all hard training. Replace it with walking, easy stretching, or gentle swimming. No alcohol. Target sleep time: your normal bedtime plus 30 to 45 minutes of extra time in bed, not necessarily extra sleep — just more opportunity.\n\nDays 3-5: Reintroduce easy aerobic movement only — zone 2 effort, 30 to 45 minutes maximum. Maintain no alcohol and prioritized sleep timing. Eat well and include adequate protein at every meal.\n\nBy day five to seven, most people with lifestyle-driven chronic red will see a meaningful improvement in recovery scores and HRV trend. If you do not, the stressor is still present. At that point, systematically removing one variable at a time — starting with training load, then alcohol, then sleep environment — will help you isolate the specific cause.",
      },
    ],
    faq: [
      {
        question: "Is it normal for Whoop recovery to be red for a week?",
        answer:
          "It can happen during intense training blocks or illness, but it is not ideal. More than seven to ten consecutive red days without a clear cause warrants a change in approach — either to training load, sleep, or lifestyle factors.",
      },
      {
        question: "Will taking a week off training fix chronic red recovery?",
        answer:
          "Often yes, if training load is the primary driver. But if the cause is sleep debt, alcohol use, or high life stress, addressing those specifically matters more than training rest alone.",
      },
      {
        question: "Does Whoop recovery reset after one good night of sleep?",
        answer:
          "Yes, for occasional dips triggered by a single event. HRV and recovery can rebound substantially after one genuinely good night. Chronic suppression typically requires multiple good nights to clear, because the underlying debt is larger.",
      },
      {
        question:
          "My Whoop recovery has been red for two weeks. Should I see a doctor?",
        answer:
          "If two weeks of genuine recovery focus — reduced training, improved sleep, no alcohol — does not produce meaningful improvement, and especially if you have symptoms like fatigue or mood changes, a clinical conversation is reasonable. Bring your Whoop data as supporting context.",
      },
    ],
    relatedTool: {
      href: "/tools/hrv-optimizer",
      label: "HRV Optimizer",
      description:
        "Enter your Whoop recovery score and HRV trend to get specific guidance on training load, recovery priorities, and next steps.",
    },
    relatedGuides: [
      "whoop-recovery-red-should-i-train",
      "why-is-my-oura-readiness-score-low",
    ],
  },

  // ── GUIDE 6 ──────────────────────────────────────────────────────────────
  {
    slug: "oura-body-temperature-explained",
    device: "oura",
    intent: "informational",
    priority: "medium",
    title: "What Does Oura's Body Temperature Reading Mean?",
    metaTitle:
      "What Does Oura's Body Temperature Reading Mean? (+/- Explained)",
    metaDescription:
      "Oura shows body temperature as a +/- change from your own baseline, not a thermometer reading. Here's what the number means, why it shifts, and what to check.",
    keywords: [
      "oura body temperature",
      "oura temperature deviation",
      "what does oura body temperature mean",
      "oura temperature baseline",
      "oura skin temperature",
      "body temperature readiness contributor",
    ],
    publishedAt: "2026-12-24",
    intro:
      "If you open Oura's Readiness screen and see Body Temperature showing something like +0.4 or -0.3, it is easy to read that as a thermometer result. It isn't one. Oura shows body temperature as a change from your own usual nighttime temperature, written as a plus or minus value around 0.0.\n\nThat makes it useful context, but easy to overread after one unusual night. This guide explains what the +/- reading measures, why it shifts, and what to check.",
    sections: [
      {
        heading: "What the +/- number actually measures",
        body: "In the Oura app, body temperature is \"the measure of changes in your average nighttime temperature, as compared to your normal baseline temperature.\" Oura works out that baseline during your first couple of weeks of wear and adjusts it as needed.\n\nIn Oura's words, \"The closer the reading is to 0.0, the closer your current skin temperature is to your long-term average.\" A plus or minus value means last night was above or below your usual.\n\nOura measures during sleep because daytime temperature is affected by eating, drinking, exercising, and other external factors. The Daily view shows the average of the previous night's readings, so the number is about last night, not how you feel right now.",
      },
      {
        heading: "Skin temperature is not the same as a thermometer reading",
        body: "Oura says it measures average body temperature from the skin, \"which is not the same as basal, or core body temperature.\" So a +/- value is not a body temperature in degrees. It should not be compared with a thermometer reading or with anyone else's number. It only tells you how last night compared with your own usual nights.",
      },
      {
        heading: "Where Body Temperature fits in Readiness",
        body: "On Gen3 or newer rings with an active Oura membership, Oura's updated Readiness view groups ten contributors into three areas: Recovery, Sleep, and Body Balance. Body Balance covers overnight readings of body temperature, respiratory rate, and nighttime breathing. Oura describes this group as looking for signs of extra strain on your body.\n\nThe Body Temperature contributor \"compares the change in your previous night's body temperature to your average, long-term nighttime body temperature.\" Oura says daily fluctuations are typical, \"but when they extend beyond your personal average, you'll see a decrease in your Readiness Score.\"\n\nOura says body temperature \"can only lower your Readiness Score, not boost it.\" A night outside your normal range, above or below 0.0, makes the Body temperature contributor show \"Pay attention.\"",
      },
      {
        heading: "Why the reading can shift",
        body: "A reading away from 0.0 does not point to one cause. Oura names several contexts, without saying which applies to you:\n\n1. Cool surroundings. For readings lower than your average, Oura points to changes in your internal regulatory system, which can come from low peripheral blood flow, cool environmental temperatures, or the follicular phase of the menstrual cycle.\n2. Menstrual cycle phase. Oura mentions the follicular phase for lower readings and the luteal phase for significant changes.\n3. Physical activity. Oura says temperature can be used to look at strain and recovery during physical activity.\n4. Pregnancy. Oura's contributors page lists a change in pregnancy status among the things that can go with significant changes in average body temperature.\n5. Illness or other physiological strain. Oura includes these in its list too. The reading does not tell you which item on the list applies, so it is context to look at alongside how you feel, not a conclusion.\n6. A new or replacement ring. Oura says the temperature baseline may take some time to be re-established after switching rings, because of slight hardware differences.\n\nContext matters. A cold bedroom or a new ring can explain an otherwise puzzling reading.",
      },
      {
        heading: "One unusual night vs. a pattern",
        body: "Oura's advice is to look for patterns over time instead of focusing on a single reading.\n\nThe Daily view shows last night's average. The Trend view shows a weighted average over a three-day window, with more recent days counting more. If the trend stays near 0.0, one off night usually matters less. If it sits away from 0.0 for several days, that is worth a closer look, with context.\n\nIllustrative example, not a typical value: one +0.5, then readings back near 0.0, differs from a trend above baseline for most of a week.",
      },
      {
        heading: "A modest plan for what to check",
        body: "You do not need to react to one reading:\n\n1. Look at the trend. In the app, go to the menu, then Trends, then Readiness, then Body temperature, and see whether recent nights sit near 0.0.\n2. Check the rest of Body Balance. See whether respiratory rate or nighttime breathing also look different, or whether temperature is the only one.\n3. Note the context, such as room temperature, cycle timing, a hard workout, or a new ring.\n4. Adjust modestly if you want to, for example with a more comfortable bedroom temperature or an easier day after a hard session.\n5. If a pattern worries you or you feel unwell, talk to a qualified clinician. Oura says the ring \"is not a medical device and is not intended to diagnose, treat, cure, monitor, or prevent medical conditions or illnesses.\"",
      },
      {
        heading: "Put your Readiness Score in context",
        body: "If a temperature shift came with a lower Readiness Score, the free Readiness Score Interpreter can help you read the score itself. Enter your Oura score and optional context such as high training load or poor sleep to get a plain-English explanation and an action plan for today. It does not read your temperature data, so use the steps above for the temperature trend.\n\nEducational note: This guide is for educational purposes only and is not medical advice, diagnosis, or treatment. Use your own judgment, and consult a qualified clinician with any health concerns.",
      },
    ],
    faq: [
      {
        question:
          "Why does Oura show my body temperature as +0.3 or -0.2 instead of degrees?",
        answer:
          "Oura shows changes in your skin temperature as fluctuations above or below your personal baseline, not as a thermometer reading. The closer the reading is to 0.0, the closer last night's skin temperature is to your long-term average.",
      },
      {
        question:
          "Is Oura's body temperature the same as my core body temperature?",
        answer:
          "No. Oura says it measures average body temperature from the skin, which is not the same as basal, or core body temperature. Treat the +/- value as a comparison with your own usual nights.",
      },
      {
        question:
          "Can a good body temperature reading raise my Readiness Score?",
        answer:
          "No. Oura says body temperature can only lower your Readiness Score, not boost it. When it goes outside your normal range, above or below 0.0, the contributor shows \"Pay attention.\"",
      },
      {
        question:
          "What does a lower-than-usual body temperature reading mean?",
        answer:
          "Oura says readings lower than your average are likely due to changes in your internal regulatory system, which can come from low peripheral blood flow, cool environmental temperatures, or the follicular phase of the menstrual cycle. A below-baseline reading can also show \"Pay attention.\" Look at the trend over several nights and note the context.",
      },
      {
        question:
          "Why is my body temperature reading off after switching to a new ring?",
        answer:
          "Oura says that after you start using a new or replacement ring, it may take some time for your temperature baseline to be re-established, because of slight hardware differences between rings. Your data should gradually return to your typical baseline. Oura suggests contacting its support team if readings still seem off after a few weeks.",
      },
      {
        question:
          "Should I worry about one unusual body temperature reading?",
        answer:
          "Usually one night is not enough to judge. Oura says daily fluctuations are typical and suggests looking for patterns over time. Check the Trend view, look at the rest of Body Balance, and note any context. If a pattern worries you or you feel unwell, talk to a qualified clinician.",
      },
    ],
    relatedTool: {
      href: "/tools/readiness-interpreter",
      label: "Readiness Score Interpreter",
      description:
        "Enter your Readiness Score and a little context to get a plain-English explanation and an action plan for today. No sign-up required.",
    },
    relatedGuides: [
      "why-is-my-oura-readiness-score-low",
      "oura-readiness-score-60-meaning",
      "should-i-workout-with-low-oura-readiness",
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getAllSlugs(): string[] {
  return guides.map((g) => g.slug);
}

export function getRelatedGuides(slugs: string[]): Guide[] {
  return slugs
    .map((s) => getGuide(s))
    .filter((g): g is Guide => g !== undefined);
}
