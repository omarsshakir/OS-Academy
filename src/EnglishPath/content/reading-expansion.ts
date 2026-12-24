import type { ReadingText } from './types';

/**
 * Six more graded texts, one per level, each built from the words and
 * grammar its level has just gained: the A1 text uses days, colours and the
 * classroom; B2 is a phishing attempt told as a story, so the security words
 * are met in a situation rather than a list; C1 asks the reader to notice a
 * correlation presented as a cause; C1+ is an essay about register at work.
 */
export const EXPANSION_READINGS: ReadingText[] = [
  {
    id: 'a1-first-class',
    level: 'a1',
    title: 'My first English class',
    minutes: 2,
    kind: 'story',
    paragraphs: [
      'My name is Rozhan and I am twenty-four. I am from Duhok, but now I live in Erbil with my aunt and uncle. On Monday I started an English course. The class is on Monday and Wednesday evenings, from six to eight.',
      'The classroom is small, with white walls and a big board. There are twelve students. Most of them are young, but one man is sixty-one. He is a farmer, and he wants to speak English with his grandchildren in Canada.',
      'Our teacher is Mr Daniel. He is tall and he has short grey hair. He is very patient. On the first day he said, "Please open your books at page five," and then, "How do you spell your surname?"',
      'I sat next to a woman called Nisreen. She is a nurse and she speaks four languages. We did an exercise together, and all our answers were correct.',
      'After the class I bought a blue notebook and two pencils. Now I write ten new words in my notebook every day.',
    ],
    glossary: [
      { en: 'aunt and uncle', ar: 'العمّة / الخالة والعمّ / الخال' },
      { en: 'board', ar: 'سبّورة' },
      { en: 'patient', ar: 'صبور', note: 'An adjective here; as a noun, a patient is a person in hospital.' },
      { en: 'grandchildren', ar: 'الأحفاد' },
      { en: 'notebook', ar: 'دفتر' },
    ],
    questions: [
      { q: 'When is the English class?', options: ['Every morning', 'On Monday and Wednesday evenings', 'Only on Monday', 'At the weekend'], answer: 1 },
      { q: 'Why does the farmer want to learn English?', options: ['For his job', 'To travel to London', 'To speak with his grandchildren', 'To read the news'], answer: 2 },
      { q: 'What does Mr Daniel look like?', options: ['Short, with black hair', 'Tall, with short grey hair', 'Young, with a beard', 'Tall, with long hair'], answer: 1 },
      { q: 'What does Rozhan do every day now?', options: ['She calls Nisreen', 'She writes ten new words', 'She reads a book', 'She goes to the library'], answer: 1 },
    ],
  },
  {
    id: 'a2-istanbul-trip',
    level: 'a2',
    title: 'A long day in Istanbul',
    minutes: 3,
    kind: 'story',
    paragraphs: [
      'Last July my brother Ali and I flew from Erbil to Istanbul for a short holiday. Our flight was at 6.30 in the morning, so we got up at three. At the airport we checked in, went through security and waited at gate 4. The flight was full, but we had two window seats.',
      'In Istanbul there was a problem: my suitcase did not arrive. We waited by the belt for forty minutes. In the end a woman at the lost luggage desk took my name and phone number. "We will send it to your hotel this evening," she said. I was not very happy, but she was polite and helpful.',
      'We took the underground into the city and walked to our hotel. At reception the man said, "Good afternoon. Do you have a reservation?" We did — a double room for four nights. The room was small, but it had a beautiful view of the sea.',
      'In the evening we had dinner at a fish restaurant near the hotel. The fish was fresh and the salad was delicious. When we got back, my suitcase was waiting at reception. It was a long day, but it ended well.',
    ],
    glossary: [
      { en: 'check in', ar: 'يسجّل للرحلة' },
      { en: 'gate', ar: 'بوابة' },
      { en: 'lost luggage desk', ar: 'مكتب الأمتعة المفقودة' },
      { en: 'reservation', ar: 'حجز' },
      { en: 'view', ar: 'إطلالة' },
    ],
    questions: [
      { q: 'Why did they get up at three?', options: ['They had an early flight', 'The hotel was far', 'They wanted to see the city', 'Ali was ill'], answer: 0 },
      { q: 'What went wrong in Istanbul?', options: ['The flight was late', "The writer's suitcase did not arrive", 'The hotel had no room', 'They lost their passports'], answer: 1 },
      { q: 'How did they get to the city?', options: ['By taxi', 'By bus', 'By underground', 'On foot'], answer: 2 },
      { q: 'What was good about the room?', options: ['It was very big', 'It was cheap', 'It had a sea view', 'It was near the airport'], answer: 2 },
      { q: 'When did the suitcase come back?', options: ['The next morning', 'That evening', 'After four nights', 'It never came back'], answer: 1 },
    ],
  },
  {
    id: 'b1-first-week',
    level: 'b1',
    title: 'Re: How is university?',
    minutes: 4,
    kind: 'email',
    paragraphs: [
      'Hi Sara, Thanks for your message — sorry I didn\'t reply sooner. The first week has been so busy that I\'ve hardly had time to sleep!',
      'Enrolment was the hardest part. I had to fill in three forms, and the registration office kept sending me to a different building. In the end a student at the information desk showed me where to go. If I had known about the online system, I would have done it all from home.',
      'The lectures are much bigger than our classes at school. In my first one there were about two hundred students, and the lecturer spoke very fast. The seminars are better: there are only fifteen of us, and we actually discuss the reading. Attendance is checked every week, so I can\'t miss them even if I wanted to.',
      'My tutor is called Dr Hewa. She told us that plagiarism is taken very seriously here — if you copy even one paragraph without a reference, you can fail the whole course. She showed us how to cite sources, which was useful, because nobody ever taught us that before.',
      'I\'ve also found a part-time job in the library, two evenings a week. It doesn\'t pay much, but it helps with the tuition fees, and it\'s a quiet place to study after my shift. Write soon and tell me about your new job! Love, Lana',
    ],
    glossary: [
      { en: 'enrolment', ar: 'التسجيل في الجامعة', note: 'American spelling: enrollment.' },
      { en: 'seminar', ar: 'حلقة نقاش' },
      { en: 'attendance', ar: 'الحضور' },
      { en: 'plagiarism', ar: 'الانتحال (السرقة العلمية)' },
      { en: 'tuition fees', ar: 'الرسوم الدراسية' },
    ],
    questions: [
      { q: 'What does Lana say was the hardest part of the week?', options: ['The lectures', 'Enrolment', 'Finding a job', 'Meeting her tutor'], answer: 1 },
      { q: 'Why does she prefer seminars to lectures?', options: ['They are shorter', 'They are optional', 'They are small and she can discuss the reading', 'The lecturer is friendlier'], answer: 2 },
      { q: 'What did Dr Hewa warn the students about?', options: ['Missing lectures', 'Plagiarism', 'Late fees', 'The online system'], answer: 1 },
      { q: 'Why did Lana take the library job?', options: ['To meet people', 'To help pay her fees', 'Her tutor asked her to', 'It pays very well'], answer: 1 },
      { q: '"If I had known about the online system, I would have done it all from home." This means Lana…', options: ['used the online system', 'did not know about the online system', 'prefers working from home', 'will enrol again online'], answer: 1 },
    ],
  },
  {
    id: 'b2-not-the-bank',
    level: 'b2',
    title: "The email that wasn't from the bank",
    minutes: 4,
    kind: 'story',
    paragraphs: [
      'At 8.15 on a Tuesday morning, Dilan, an accountant at a small engineering firm, received an email that appeared to come from the company\'s bank. "Unusual activity has been detected on your account," it said. "To avoid suspension, confirm your details within 24 hours." There was a link, the bank\'s logo, and a reference number that looked convincing.',
      'Dilan nearly clicked. What stopped her was a small detail: the email was addressed "Dear customer", although the bank always used her name. She hovered over the link without clicking it and saw that it led to a site with a slightly misspelt version of the bank\'s address.',
      'Instead of replying, she forwarded the email to the firm\'s IT support and phoned the bank on the number printed on her card. The bank confirmed that it had sent nothing. It was a phishing attack, and the IT team later found that the same email had reached eleven other employees. Two of them had clicked the link; one had entered a password.',
      'Because the company had turned on two-factor authentication the previous spring, the stolen password alone was not enough to get into the account. The IT team reset it within the hour, blocked the fake site at the firewall and sent a warning to all staff.',
      'At the next team meeting, the manager thanked Dilan publicly. "If she hadn\'t reported it so quickly," he said, "we would still be finding out what else was taken." The firm now runs a short security training session every three months — and the attendance list includes everyone, from the director down.',
    ],
    glossary: [
      { en: 'suspension', ar: 'تعليق (إيقاف مؤقت)' },
      { en: 'hover over', ar: 'يمرّر المؤشّر فوق', note: 'Moving the mouse over a link shows where it really goes.' },
      { en: 'misspelt', ar: 'مكتوب بخطأ إملائي', note: 'American: misspelled.' },
      { en: 'phishing attack', ar: 'هجوم تصيّد احتيالي' },
      { en: 'two-factor authentication', ar: 'المصادقة الثنائية' },
    ],
    questions: [
      { q: 'What first made Dilan suspicious?', options: ['The logo was wrong', 'The email did not use her name', 'It arrived at night', 'It asked for money'], answer: 1 },
      { q: 'How did she check whether the email was real?', options: ['She replied to it', 'She clicked the link carefully', 'She phoned the number on her card', 'She asked a colleague'], answer: 2 },
      { q: 'Why was the stolen password not enough for the attackers?', options: ['It had already expired', 'Two-factor authentication was on', 'The bank blocked the account', 'It was the wrong password'], answer: 1 },
      { q: 'What has the firm changed since the attack?', options: ['It has a new bank', 'It no longer uses email', 'It runs regular security training', 'It fired two employees'], answer: 2 },
      { q: 'The manager\'s sentence "If she hadn\'t reported it so quickly, we would still be finding out…" is…', options: ['a first conditional', 'a mixed conditional: past condition, present result', 'a second conditional', 'reported speech'], answer: 1 },
    ],
  },
  {
    id: 'c1-coffee-and-grades',
    level: 'c1',
    title: 'Do coffee drinkers get better grades?',
    minutes: 5,
    kind: 'article',
    paragraphs: [
      'A widely shared report from a university in the region announced last month that students who drink three or more cups of coffee a day achieve higher grades. The headline was irresistible, and within a week cafés near the campus were quoting it on their menus. The report, however, deserves closer scrutiny than it received.',
      'The study surveyed 1,200 students and compared their reported coffee consumption with their marks. The correlation it found is real, and the sample is reasonably large. What the data cannot establish is causation. Students who drink a lot of coffee may simply study longer hours — and it is the hours, not the coffee, that raise their marks. Alternatively, more ambitious students may both work harder and rely on caffeine to do so.',
      'The methodology raises a second concern. Consumption was self-reported, and people are notoriously poor at estimating their own habits. Moreover, the sample was drawn entirely from engineering and medicine, two faculties with heavy workloads and high entry grades. It would be unwise to generalise from them to the student population as a whole.',
      'None of this means the findings are worthless. A robust correlation is a reasonable starting point for further research — ideally a study that follows the same students over time, or one that compares groups who differ only in their caffeine intake. Until then, the most that can be claimed is that coffee and good grades tend to appear together.',
      'The authors themselves were more careful than the headline. In their abstract they acknowledge that "the relationship may be mediated by study time". That sentence did not appear on any café menu.',
    ],
    glossary: [
      { en: 'scrutiny', ar: 'تمحيص / فحص دقيق' },
      { en: 'correlation / causation', ar: 'ارتباط / سببية' },
      { en: 'self-reported', ar: 'مُبلَّغ عنه ذاتيًا (بتقدير المشارك نفسه)' },
      { en: 'generalise', ar: 'يعمّم' },
      { en: 'mediated by', ar: 'يتوسّطه / يتمّ عبر', note: 'A mediating factor explains how one thing is linked to another.' },
    ],
    questions: [
      { q: 'What is the writer\'s main criticism of how the report was used?', options: ['The sample was too small', 'A correlation was presented as a cause', 'The data was invented', 'Coffee is unhealthy'], answer: 1 },
      { q: 'Which is offered as an alternative explanation for the result?', options: ['Coffee improves memory', 'Coffee drinkers study for longer', 'Cafés gave students discounts', 'The marks were reported wrongly'], answer: 1 },
      { q: 'Why does the writer doubt the result applies to all students?', options: ['Only first-year students took part', 'The students all came from two demanding faculties', 'Most students do not drink coffee', 'The survey was online'], answer: 1 },
      { q: 'What kind of study does the writer recommend next?', options: ['A larger survey of the same kind', 'One that follows students over time', 'A survey of café owners', 'None — the question is settled'], answer: 1 },
      { q: 'The final paragraph suggests that…', options: ['the authors overstated their results', 'the authors were cautious but the public message was not', 'cafés misquoted the numbers', 'the abstract was misleading'], answer: 1 },
    ],
  },
  {
    id: 'c1plus-meeting-email',
    level: 'c1plus',
    title: 'The meeting that should have been an email',
    minutes: 6,
    kind: 'essay',
    paragraphs: [
      'Every office has a version of the joke: a colleague emerges from an hour-long meeting, sighs, and observes that it could have been an email. The joke survives because it is, by and large, true — but it is true for a more interesting reason than impatience. Meetings and emails are not two channels for the same message. They are two different registers, and they fail in characteristic ways when the wrong one is chosen.',
      'An email is a document. It can be reread, forwarded and quoted back at its author months later, which is precisely what makes it the right vehicle for decisions, figures and deadlines. Its weakness is tone. Without a face or a voice, a sentence such as "As I said last week, the report is late" acquires an edge the writer may never have intended — and the reader cannot ask.',
      'A meeting, conversely, is good at exactly what email does badly. It carries tone, allows disagreement to be voiced and softened in the same breath, and lets a group reach a consensus that no thread of replies ever quite manages. Its weakness is that it leaves no record unless someone takes minutes, and that it costs the time of everyone in the room, whether or not they have anything to contribute.',
      'The practical conclusion is not that one channel is better. It is that the choice should follow the content. Information that needs to be kept belongs in writing; feelings that need to be managed belong in conversation. The meeting that should have been an email was usually a list of updates read aloud. The email that should have been a meeting was usually a disagreement conducted in increasingly formal paragraphs.',
      'The best teams do both, in that order or the other: a short conversation to settle what is contentious, followed by a short email that records what was agreed. It is unglamorous advice. It is also, to put it mildly, rarely followed.',
    ],
    glossary: [
      { en: 'register', ar: 'المستوى اللغوي (درجة الرسمية)' },
      { en: 'characteristic', ar: 'مميّز / نمطي' },
      { en: 'acquire an edge', ar: 'يكتسب حدّة (نبرة جارحة)' },
      { en: 'consensus', ar: 'إجماع / توافق' },
      { en: 'contentious', ar: 'مثير للخلاف' },
    ],
    questions: [
      { q: 'According to the writer, why does the joke "it could have been an email" survive?', options: ['People dislike their colleagues', 'It is mostly true, because the wrong register was chosen', 'Emails are always better', 'Meetings are too long by law'], answer: 1 },
      { q: 'What is the main weakness of email, in the writer\'s view?', options: ['It is too slow', 'It cannot carry tone', 'It is easily lost', 'It is too informal'], answer: 1 },
      { q: 'What is a meeting good at?', options: ['Keeping a permanent record', 'Handling disagreement and reaching consensus', 'Saving everyone\'s time', 'Sharing figures'], answer: 1 },
      { q: 'What does the writer recommend?', options: ['Replacing meetings with email', 'Replacing email with meetings', 'A short conversation for what is contentious, then an email recording what was agreed', 'Taking minutes at every meeting'], answer: 2 },
      { q: 'The phrase "to put it mildly" in the last line signals that…', options: ['the advice is gentle', 'the writer is understating how rarely it is followed', 'the writer disagrees with the advice', 'the advice is new'], answer: 1 },
    ],
  },
];
