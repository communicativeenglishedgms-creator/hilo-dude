export type LessonLevel = 'Beginner' | 'Intermediate' | 'Workplace';

export interface DialogueLine {
  speaker: string;
  text: string;
  note?: string;
}

export interface VocabItem {
  word: string;
  pronunciation: string;
  meaning: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  level: LessonLevel;
  duration: string;
  focus: string;
  summary: string;
  tip: string;
  dialogue: DialogueLine[];
  vocabulary: VocabItem[];
}

export type PhraseCategory = 'Greetings' | 'Small Talk' | 'Meetings' | 'Travel' | 'Requests';

export interface Phrase {
  id: string;
  category: PhraseCategory;
  expression: string;
  stressHint: string;
  meaning: string;
  reply: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSONS: Lesson[] = [
  {
    id: 'confident-introductions',
    number: '01',
    title: 'Introducing Yourself Naturally',
    level: 'Beginner',
    duration: '5 min',
    focus: 'Speaking',
    summary: 'Move beyond textbook greetings and share who you are, what you do, and ask a warm follow-up question.',
    tip: 'Pair a short fact about yourself with an open question. It keeps the conversation effortless and takes the pressure off.',
    dialogue: [
      { speaker: 'Maya', text: "Hi, I don't think we've met yet. I'm Maya.", note: 'Warm opener for events or classes.' },
      { speaker: 'Daniel', text: "Nice to meet you, Maya. I'm Daniel. Are you joining the workshop today?" },
      { speaker: 'Maya', text: "Yes, I am! I work in logistics and I'm trying to get more comfortable presenting in English." },
      { speaker: 'Daniel', text: "That sounds great. What kind of presentations do you usually give?" },
    ],
    vocabulary: [
      { word: 'joining', pronunciation: 'JOY-ning', meaning: 'taking part in an activity or group' },
      { word: 'comfortable', pronunciation: 'KUMF-ter-bul', meaning: 'relaxed and confident doing something' },
      { word: 'usually', pronunciation: 'YOO-zhoo-uh-lee', meaning: 'in most situations; normally' },
    ],
  },
  {
    id: 'ordering-and-requests',
    number: '02',
    title: 'Polite Ordering at a Cafe',
    level: 'Beginner',
    duration: '4 min',
    focus: 'Everyday',
    summary: 'Use polite phrasing like "Could I have" and "I would like" instead of direct commands when ordering food or drinks.',
    tip: 'In English, softening requests with "Could I get..." or "Whenever you have a moment" sounds polite without being overly formal.',
    dialogue: [
      { speaker: 'Barista', text: 'Good morning! What can I get started for you?' },
      { speaker: 'Nora', text: 'Hi, could I please have a medium iced latte with oat milk?' },
      { speaker: 'Barista', text: 'Of course. Anything to eat with that today?' },
      { speaker: 'Nora', text: "I'm good for now, thanks. Could I also grab a glass of water?", note: '"I\'m good for now" is a friendly way to say no thank you.' },
    ],
    vocabulary: [
      { word: 'grab', pronunciation: 'grab', meaning: 'casual way to say get or take quickly' },
      { word: 'for here or to go', pronunciation: 'for HEER or too GOH', meaning: 'eating inside the cafe or taking it away' },
      { word: "I'm good", pronunciation: 'ime GOOD', meaning: 'polite way to decline an extra offer' },
    ],
  },
  {
    id: 'keeping-small-talk-going',
    number: '03',
    title: 'Keeping Small Talk Alive',
    level: 'Intermediate',
    duration: '6 min',
    focus: 'Listening',
    summary: 'React briefly to what the other person says, then ask a natural follow-up to turn short answers into real conversation.',
    tip: 'Use the Answer + Detail + Question rhythm. Avoid giving only "Yes" or "No" when you want to keep talking.',
    dialogue: [
      { speaker: 'Sam', text: 'Did you do anything fun over the weekend?' },
      { speaker: 'Priya', text: 'I tried a new walking trail by the river. It was quieter than I expected.' },
      { speaker: 'Sam', text: 'Oh, nice! Was it a long walk?', note: '"Oh, nice!" shows genuine interest before asking more.' },
      { speaker: 'Priya', text: 'About an hour each way. Have you been over there before?' },
    ],
    vocabulary: [
      { word: 'trail', pronunciation: 'trayl', meaning: 'a path for walking in a park or countryside' },
      { word: 'expected', pronunciation: 'ik-SPEK-tid', meaning: 'thought or believed would happen' },
      { word: 'each way', pronunciation: 'eech WAY', meaning: 'in one direction (going or returning)' },
    ],
  },
  {
    id: 'clarifying-without-stress',
    number: '04',
    title: 'Asking Someone to Repeat or Clarify',
    level: 'Intermediate',
    duration: '5 min',
    focus: 'Comprehension',
    summary: 'Handle fast speakers confidently by asking for slower pacing, examples, or confirmation of key details.',
    tip: 'Repeat back the part you understood before asking about the missing piece. People appreciate the clarity.',
    dialogue: [
      { speaker: 'Ben', text: 'So the delivery window shifts to Thursday morning if the invoice clears by Tuesday.' },
      { speaker: 'Lina', text: 'Sorry, could you slow down just a bit? So the invoice is due Tuesday, right?' },
      { speaker: 'Ben', text: 'Exactly. Once it clears on Tuesday, the team ships Thursday morning.' },
      { speaker: 'Lina', text: 'Got it, thanks for clarifying. I will confirm that with accounting today.', note: '"Thanks for clarifying" keeps the tone collaborative.' },
    ],
    vocabulary: [
      { word: 'window', pronunciation: 'WIN-doh', meaning: 'a scheduled period of time for an action' },
      { word: 'clarify', pronunciation: 'KLAIR-ih-fye', meaning: 'make an idea or instruction clearer' },
      { word: 'confirm', pronunciation: 'kun-FURM', meaning: 'check and state that something is definite' },
    ],
  },
  {
    id: 'sharing-updates-in-meetings',
    number: '05',
    title: 'Giving Clear Status Updates',
    level: 'Workplace',
    duration: '6 min',
    focus: 'Speaking',
    summary: 'Structure a short meeting update in three beats: what is done, what comes next, and where you need input.',
    tip: 'Lead with the headline result first, then offer details only if someone asks. It makes your English sound crisp and senior.',
    dialogue: [
      { speaker: 'Hannah', text: 'Could you give us a quick update on the website launch?' },
      { speaker: 'Omar', text: 'Sure. The main pages are finished and tested on mobile. Next, I am wrapping up the contact form by Friday.' },
      { speaker: 'Hannah', text: 'Great progress. Anything blocking you right now?' },
      { speaker: 'Omar', text: 'Just one item: could we finalize the office address copy before Thursday afternoon?' },
    ],
    vocabulary: [
      { word: 'wrapping up', pronunciation: 'RAP-ing up', meaning: 'finishing the final parts of a task' },
      { word: 'blocking', pronunciation: 'BLOK-ing', meaning: 'stopping progress from moving forward' },
      { word: 'finalize', pronunciation: 'FYE-nuh-lyze', meaning: 'make a final decision or completed version' },
    ],
  },
  {
    id: 'polite-disagreement',
    number: '06',
    title: 'Disagreeing Politely at Work',
    level: 'Workplace',
    duration: '7 min',
    focus: 'Tone',
    summary: 'Express a different opinion calmly by acknowledging the idea first, then sharing your reasoning and a practical option.',
    tip: 'Replace "You are wrong" or "That won\'t work" with "I see your point, though I am wondering about..."',
    dialogue: [
      { speaker: 'Leo', text: 'I think we should launch the full schedule this Monday.' },
      { speaker: 'Grace', text: 'I see the advantage of launching early. My only concern is that two teams have not reviewed the final dates yet.' },
      { speaker: 'Leo', text: 'Fair point. Would Wednesday give everyone enough room?' },
      { speaker: 'Grace', text: 'Wednesday works well. That lets us double-check everything without rushing.' },
    ],
    vocabulary: [
      { word: 'concern', pronunciation: 'kun-SURN', meaning: 'a worry or point that needs careful attention' },
      { word: 'fair point', pronunciation: 'fair POYNT', meaning: 'used to accept that someone made a valid argument' },
      { word: 'without rushing', pronunciation: 'with-OWT RUSH-ing', meaning: 'calmly, with enough time to do good work' },
    ],
  },
];

export const PHRASE_CATEGORIES: PhraseCategory[] = [
  'Greetings',
  'Small Talk',
  'Meetings',
  'Travel',
  'Requests',
];

export const PHRASES: Phrase[] = [
  {
    id: 'g1',
    category: 'Greetings',
    expression: "How has your week been so far?",
    stressHint: 'how has your WEEK been so far?',
    meaning: 'A warm, natural question for mid-week greetings with colleagues or classmates.',
    reply: 'Pretty busy, but going well! How about yours?',
  },
  {
    id: 'g2',
    category: 'Greetings',
    expression: "It is really nice to finally put a face to the name.",
    stressHint: 'finally put a FACE to the NAME.',
    meaning: 'Say this when meeting someone in person after exchanging emails or messages.',
    reply: 'Likewise! Thanks for making time to meet.',
  },
  {
    id: 'g3',
    category: 'Greetings',
    expression: "Long time no see! What have you been up to?",
    stressHint: 'what have you been UP to?',
    meaning: 'Friendly catch-up greeting for someone you have not seen in a while.',
    reply: 'I started a new course last month. It has been exciting!',
  },
  {
    id: 's1',
    category: 'Small Talk',
    expression: "What brought you to this city?",
    stressHint: 'what BROUGHT you to this city?',
    meaning: 'An easy open-ended question to learn someone’s story naturally.',
    reply: 'I moved here for work a couple of years ago.',
  },
  {
    id: 's2',
    category: 'Small Talk',
    expression: "I love the pace of this neighborhood.",
    stressHint: 'I love the PACE of this neighborhood.',
    meaning: 'A simple observation that invites agreement or local recommendations.',
    reply: 'Me too! Have you tried the bakery around the corner?',
  },
  {
    id: 's3',
    category: 'Small Talk',
    expression: "That sounds like a wonderful way to spend a Sunday.",
    stressHint: 'a WON-der-ful way to spend a Sunday.',
    meaning: 'Shows warmth and encourages the speaker to share more details.',
    reply: 'It really is. I try to do it every other week.',
  },
  {
    id: 's4',
    category: 'Small Talk',
    expression: "I had better get going, but it was great talking with you.",
    stressHint: 'I had better get GO-ing...',
    meaning: 'A polite, confident way to wrap up a conversation without sounding abrupt.',
    reply: 'You too! Let us catch up again soon.',
  },
  {
    id: 'm1',
    category: 'Meetings',
    expression: "Just to make sure we are on the same page...",
    stressHint: 'on the SAME page...',
    meaning: 'Introduces a brief summary so everyone shares the same understanding.',
    reply: 'Yes, that matches what we agreed on.',
  },
  {
    id: 'm2',
    category: 'Meetings',
    expression: "Could I jump in with a quick thought?",
    stressHint: 'JUMP in with a quick thought?',
    meaning: 'Polite way to enter a lively group discussion without interrupting rudely.',
    reply: 'Of course, go right ahead.',
  },
  {
    id: 'm3',
    category: 'Meetings',
    expression: "Let us circle back to that after we check the numbers.",
    stressHint: 'CIRCLE back to that...',
    meaning: 'Suggests returning to a topic later when you have better information.',
    reply: 'Sounds good. I will send the sheet before Friday.',
  },
  {
    id: 'm4',
    category: 'Meetings',
    expression: "Would you mind sharing your screen for a second?",
    stressHint: 'sharing your SCREEN for a second?',
    meaning: 'Soft, respectful phrasing for asking a teammate to show their work.',
    reply: 'Not at all—one moment.',
  },
  {
    id: 't1',
    category: 'Travel',
    expression: "Excuse me, does this train stop at Central Station?",
    stressHint: 'stop at CEN-tral Station?',
    meaning: 'Clear question to verify your route before boarding.',
    reply: 'Yes, it is the third stop from here.',
  },
  {
    id: 't2',
    category: 'Travel',
    expression: "Could you recommend a quiet place to eat nearby?",
    stressHint: 'a QUIET place to eat nearby?',
    meaning: 'Useful for getting local suggestions at a hotel desk or station.',
    reply: 'There is a great noodle shop two blocks north.',
  },
  {
    id: 't3',
    category: 'Travel',
    expression: "Is there any chance we could check in a little early?",
    stressHint: 'check in a little EAR-ly?',
    meaning: 'Polite way to ask for flexibility without demanding it.',
    reply: 'Let me check if a room is already ready for you.',
  },
  {
    id: 'r1',
    category: 'Requests',
    expression: "Would it be possible to move our call by thirty minutes?",
    stressHint: 'MOVE our call by thirty minutes?',
    meaning: 'Professional and courteous way to reschedule a meeting.',
    reply: 'Sure, 2:30 works just fine for me.',
  },
  {
    id: 'r2',
    category: 'Requests',
    expression: "Could you spell that last name for me, please?",
    stressHint: 'SPELL that last name for me?',
    meaning: 'Practical phrase to make sure you record names accurately.',
    reply: 'Yes, it is K-A-P-O-O-R.',
  },
  {
    id: 'r3',
    category: 'Requests',
    expression: "When you have a moment, could you take a quick look at this?",
    stressHint: 'take a QUICK look at this?',
    meaning: 'Asks for feedback gently while respecting the other person’s time.',
    reply: 'Happy to. I will read it right after lunch.',
  },
  {
    id: 'r4',
    category: 'Requests',
    expression: "Sorry, I did not quite catch that. Could you repeat it once?",
    stressHint: 'did not quite CATCH that.',
    meaning: 'Natural everyday way to ask someone to repeat something you missed.',
    reply: 'Sure! I said the session starts in Room B.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    scenario: 'At a neighborhood cafe',
    prompt: 'You want to order a tea politely. Which sentence sounds the most natural?',
    options: [
      'Give me a green tea now.',
      'Could I please have a green tea?',
      'I command you to bring green tea.',
      'Green tea is what I demand.',
    ],
    correctIndex: 1,
    explanation: '"Could I please have..." is polite, clear, and the standard way to order in everyday English.',
  },
  {
    id: 'q2',
    scenario: 'During a team meeting',
    prompt: 'A colleague speaks very quickly and you missed the deadline date. What is the best reply?',
    options: [
      'Wait, stop talking so fast.',
      'I have no idea what you mean.',
      'Sorry, could you confirm the deadline date once more?',
      'Forget it, I will guess later.',
    ],
    correctIndex: 2,
    explanation: 'Asking specifically for the detail you missed ("the deadline date") helps the speaker answer quickly and keeps the tone professional.',
  },
  {
    id: 'q3',
    scenario: 'Meeting someone new',
    prompt: 'Which answer follows the Answer + Detail + Question rhythm to keep small talk going?',
    options: [
      'Yes.',
      'I live nearby.',
      'No, I do not know.',
      'I moved here last spring for work. How long have you lived in the area?',
    ],
    correctIndex: 3,
    explanation: 'Sharing a brief detail and returning an easy question makes conversation feel warm and balanced.',
  },
  {
    id: 'q4',
    scenario: 'Polite disagreement',
    prompt: 'You think launching a project on Monday is too rushed. How should you respond?',
    options: [
      'I see your point, though I am worried two teams have not finished reviewing yet.',
      'That is a terrible idea and will not work.',
      'You always ignore the timeline.',
      'No, we cannot do that.',
    ],
    correctIndex: 0,
    explanation: 'Acknowledging the other person’s perspective before naming your concern makes teammates much more open to your suggestion.',
  },
  {
    id: 'q5',
    scenario: 'Leaving a conversation',
    prompt: 'You need to head to your next class after chatting with a friend. Which closing sounds natural?',
    options: [
      'Conversation over. Goodbye.',
      'I had better get going, but it was great talking with you!',
      'Stop speaking now, please.',
      'I am leaving without explaining.',
    ],
    correctIndex: 1,
    explanation: '"I had better get going" signals that you need to leave while still showing you enjoyed the conversation.',
  },
  {
    id: 'q6',
    scenario: 'Rescheduling a call',
    prompt: 'You need to shift a phone call from 2:00 PM to 2:30 PM. What is the clearest request?',
    options: [
      'Call me whenever later.',
      'Would it be possible to move our call by thirty minutes to 2:30?',
      'Change the time immediately.',
      'I might not answer at 2:00.',
    ],
    correctIndex: 1,
    explanation: 'Giving both polite framing and a concrete proposed time saves back-and-forth messages.',
  },
  {
    id: 'q7',
    scenario: 'Confirming understanding',
    prompt: 'What does the workplace phrase "on the same page" mean?',
    options: [
      'Reading the exact same physical book',
      'Sitting next to each other at a desk',
      'Having the same understanding and agreement',
      'Printing a document on one sheet',
    ],
    correctIndex: 2,
    explanation: '"On the same page" is an everyday idiom meaning everyone understands the plan the same way.',
  },
  {
    id: 'q8',
    scenario: 'At a coffee shop',
    prompt: 'The barista asks, "Anything else today?" You do not need anything more. What is a polite, natural response?',
    options: [
      'Nothing, go away.',
      "I'm good for now, thank you!",
      'No more words.',
      'Stop asking questions.',
    ],
    correctIndex: 1,
    explanation: '"I\'m good for now, thank you" is friendly, concise, and widely used in casual English.',
  },
];
