import { FACTS, type LegalDocument } from '../types';

/**
 * Examination Policy.
 *
 * Every number here comes from FACTS, which mirrors backend/app/config.py: the
 * paper size, the bank it is drawn from, the time limit, the pass mark and the
 * grace period are settings rather than constants, and this document quotes
 * them rather than restating them.
 *
 * The rules in section 6 are not aspirations either — each one is a refusal
 * the examination router actually makes (backend/app/routers/exams.py), which
 * is why they can be stated as flatly as they are.
 */
export const exams: LegalDocument = {
  slug: 'exams',
  title: 'Examination Policy',
  shortTitle: 'Examination Policy',
  description: 'How examinations are set, timed, marked and recorded, and what integrity requires.',
  intro:
    'OS Academy sets graded examinations on the language courses, and Exam Hall papers on the technology '
    + 'courses. This policy describes how a paper is drawn, how long you have, how it is marked, what '
    + 'happens if something goes wrong during an attempt, and what is expected of you while you sit one.',
  sections: [
    {
      id: 'eligibility',
      heading: '1. Who can sit an examination',
      blocks: [
        { kind: 'text', text:
          'Examinations are part of the course they belong to. You can sit one if your account holds that '
          + 'course; the server checks the enrolment on every request an examination makes, in the same way it '
          + 'checks access to a lesson.' },
        { kind: 'text', text:
          'You choose the level you sit. There is no prerequisite to clear first and no order you must follow, '
          + 'because the point of the examination is to tell you where you are.' },
      ],
    },
    {
      id: 'papers',
      heading: '2. How a paper is set',
      blocks: [
        { kind: 'facts', lead: 'Language examinations — English, Turkish and Kurdish', rows: [
          ['Levels', 'A1, A2, B1, B2, C1 and C1+.'],
          ['Questions', `${FACTS.examQuestions} for each attempt.`],
          ['Drawn from', `A bank of about ${FACTS.examBank} questions for that course and that level.`],
          ['Time limit', `${FACTS.examMinutes} minutes.`],
          ['Pass mark', `${FACTS.examPassMark}%.`],
        ] },
        { kind: 'facts', lead: 'Exam Hall — the technology courses', rows: [
          ['Questions', `${FACTS.examHallQuestions} for each paper.`],
          ['Composition', 'Mixed across beginner, intermediate and advanced difficulty.'],
        ] },
        { kind: 'text', text:
          'Papers are drawn at random, on the server, at the moment you start. Two learners sitting the same '
          + 'level get different questions, and so do two attempts by the same learner. Which questions you '
          + 'were given is recorded with the attempt, so a result can always be checked against the paper that '
          + 'produced it.' },
      ],
    },
    {
      id: 'timing',
      heading: '3. Timing',
      blocks: [
        { kind: 'text', text:
          'The clock starts when the paper is drawn and runs on the server. It does not pause, and it is not '
          + 'affected by closing the page, reloading it or losing your connection — if you come back before '
          + 'the time is up, you return to the same paper with the time that remains.' },
        { kind: 'text', text:
          `A submission arriving up to ${FACTS.examGraceSeconds} seconds after the deadline is still accepted. `
          + 'That allowance exists to cover a slow final request, not to extend the examination.' },
        { kind: 'text', text:
          'If the time runs out before you submit, the attempt is closed and marked on the answers you gave in '
          + 'time. Unanswered questions are marked wrong. The attempt is recorded as expired, and the result '
          + 'is real.' },
      ],
    },
    {
      id: 'attempts',
      heading: '4. Attempts',
      blocks: [
        { kind: 'list', items: [
          'You can have one attempt in progress at a time, across all levels of a course. Asking to start '
            + 'another while one is live returns the live one — you cannot abandon a paper you dislike and '
            + 'draw a fresh one.',
          'Once an attempt is finished you may sit another. OS Academy does not limit how many times you may '
            + 'sit an examination; the academy limits only how rapidly attempts can be started, to protect the '
            + 'service.',
          'Each attempt is recorded separately. A later attempt does not erase an earlier one, and your '
            + 'history shows all of them.',
          'The level is fixed when the paper is drawn and cannot be changed during the attempt.',
        ] },
      ],
    },
    {
      id: 'marking',
      heading: '5. Answers, marking and results',
      blocks: [
        { kind: 'text', text:
          'Answers are saved as you give them, one by one, on the server. You can change an answer while the '
          + 'attempt is open; the last answer you give to a question is the one that is marked.' },
        { kind: 'text', text:
          'Marking is automatic and immediate on submission. Each question carries equal weight; your score is '
          + 'the number answered correctly, and your percentage is that score out of the questions on the '
          + `paper. ${FACTS.examPassMark}% or above is a pass on the language examinations.` },
        { kind: 'text', text:
          'Submitting is final. Submitting the same attempt twice returns the result already recorded rather '
          + 'than marking it again, so a retry after a dropped connection gets you your result and never a '
          + 'second, different one.' },
        { kind: 'text', text:
          'Your result is kept with your account: the level, the score, the percentage, whether it passed, and '
          + 'when the attempt started and finished. It is visible to you and to administrators of the academy. '
          + 'OS Academy does not publish results, does not rank learners against each other, and does not '
          + 'share a result with anyone else.' },
        { kind: 'text', text:
          'A result records performance on one paper on one day. It is not a certification, a qualification or '
          + 'an accreditation, and it is not recognised by any external authority.' },
      ],
    },
    {
      id: 'integrity',
      heading: '6. Integrity',
      blocks: [
        { kind: 'text', text:
          'An examination is only worth sitting if the result means something. What follows is what that '
          + 'requires of you.' },
        { kind: 'list', lead: 'While sitting an examination, do not:', items: [
          'Have someone else sit it for you, or sit one for someone else.',
          'Share questions, answers or screenshots with other learners, during or after an attempt.',
          'Try to obtain the question bank, the answer key or the explanations by any means other than sitting '
            + 'the examination.',
          'Interfere with the examination page, its requests or its timing, or attempt to answer or submit an '
            + 'attempt that is not yours.',
          'Use a tool that answers the questions for you. The AI tutor is there to help you learn from a '
            + 'lesson, not to sit an examination on your behalf.',
        ] },
        { kind: 'text', text:
          'Reference material is a matter for the examination itself: where a paper is meant to be sat closed '
          + 'book, the course says so. Where it does not, using your own notes is your own business.' },
        { kind: 'text', text:
          'The software enforces the mechanical part of this. A paper is drawn on the server; answers, timing '
          + 'and marking all happen on the server; an attempt that is not yours is refused; and an answer to a '
          + 'question that is not on your paper, or an option that does not exist, is rejected. Nothing in the '
          + 'browser decides a result.' },
      ],
    },
    {
      id: 'misconduct',
      heading: '7. Misconduct',
      blocks: [
        { kind: 'text', text:
          'Where there is evidence that an attempt was not the learner’s own work, or that the questions '
          + 'were obtained improperly, the result may be cancelled and the attempt recorded as void. Serious '
          + 'or repeated cases may also lead to action under the Terms of Service.' },
        { kind: 'text', text:
          'You will be told what the concern is and given the chance to answer it before a result is cancelled, '
          + 'unless that is impossible. Any such decision is recorded, with its reason, and can be reviewed.' },
      ],
    },
    {
      id: 'interruptions',
      heading: '8. Technical interruptions',
      blocks: [
        { kind: 'text', text:
          'An examination survives an ordinary interruption. Because the paper, the answers and the clock all '
          + 'live on the server, closing the page or losing your connection does not end the attempt: return '
          + 'to it and you find the same paper, your saved answers and the time remaining.' },
        { kind: 'text', text:
          'What it does not do is stop the clock. If you lose enough time to a failure of your own connection '
          + 'or device, the attempt may expire while you are away, and it will be marked on what you had '
          + 'answered.' },
        { kind: 'text', text:
          'If an attempt was lost or spoiled by a fault of the academy’s — the service unavailable, an '
          + 'error in the page, a paper that failed to load — tell us within a few days, with the course, the '
          + 'level and roughly when it happened. An administrator can check the record of the attempt and, '
          + 'where the fault was ours, clear the affected result so it can be sat again.' },
      ],
    },
    {
      id: 'resets',
      heading: '9. Clearing results',
      blocks: [
        { kind: 'text', text:
          'An administrator can clear the Exam Hall results held for an account — for example to let a learner '
          + 'start over, or after a technical fault. Clearing removes the papers and answers and nothing else: '
          + 'the account keeps its enrolments, its lesson progress and its language examination history, and '
          + 'the action is recorded with the administrator who took it.' },
        { kind: 'text', text:
          'This is not done casually or without reason, and it is not a way to remove a result somebody was '
          + 'unhappy with.' },
      ],
    },
    {
      id: 'changes',
      heading: '10. Changes to examinations',
      blocks: [
        { kind: 'text', text:
          'Question banks are corrected and extended over time, and a question found to be wrong or ambiguous '
          + 'is fixed or withdrawn. Results already recorded are not re-marked when a bank changes: a result '
          + 'is of the paper that was actually sat.' },
        { kind: 'text', text:
          'The paper size, the time limit and the pass mark are settings of the academy. If they are changed, '
          + 'the change applies to attempts started afterwards, and the values on this page are updated with '
          + 'it. Each attempt records the pass mark it was set under.' },
      ],
    },
    {
      id: 'contact',
      heading: '11. Contact',
      blocks: [
        { kind: 'text', text:
          'For a question about an examination or a result, write to {{contactEmail|us}} from the address '
          + 'your '
          + 'account is registered to, giving the course, the level and when you sat it.' },
      ],
    },
  ],
};
