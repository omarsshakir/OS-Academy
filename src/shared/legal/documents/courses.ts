import { type LegalDocument } from '../types';

/**
 * Course & Enrollment Policy — what holding a course means.
 *
 * The distinction this document exists to make clear: what you buy is an
 * enrolment, and what you study is a course. One enrolment can open several
 * courses, and it does on the technology side. Everything else here follows
 * from that — which courses exist, how access is checked, how it is granted,
 * withdrawn and restored, and what happens to progress in between.
 */
export const courses: LegalDocument = {
  slug: 'courses',
  title: 'Course & Enrollment Policy',
  shortTitle: 'Course & Enrollment',
  description: 'How enrolment works, what a course opens, and how progress and access are handled.',
  intro:
    'This policy explains what it means to hold a course at OS Academy: how you come to hold one, what '
    + 'it gives you, how your progress is kept, and what happens if access is withdrawn or restored. '
    + 'What a course costs and how it is paid for is in the Payments & Refund Policy; what its '
    + 'examinations involve is in the Examination Policy.',
  sections: [
    {
      id: 'courses',
      heading: '1. The courses',
      blocks: [
        { kind: 'text', text:
          'Each course is its own course. It has its own curriculum, its own dashboard, its own progress and '
          + 'its own place in the navigation, and it is named the same way everywhere in the academy.' },
        { kind: 'facts', lead: 'Technology', rows: [
          ['Python Programming Basics', 'The Python curriculum, its Concept Clarity library, and the Concept Fusion '
            + 'practice track, which is part of this course rather than a course of its own.'],
          ['Artificial Intelligence', 'Its own curriculum and Concept Clarity library.'],
          ['Cybersecurity', 'Its own curriculum and Concept Clarity library.'],
          ['Data Analysis', 'Its own curriculum and Concept Clarity library.'],
          ['Application Development', 'Its own curriculum and Concept Clarity library.'],
          ['User Interface Development', 'Its own curriculum and Concept Clarity library.'],
        ] },
        { kind: 'facts', lead: 'Languages', rows: [
          ['Learn English', 'A1 to C1+, with lessons, vocabulary, grammar, exercises and graded examinations.'],
          ['Learn Turkish', 'A1 to C1+, with lessons, vocabulary, grammar, exercises and graded examinations.'],
          ['Learn Kurdish', 'Sorani Kurdish for Arabic speakers, with the alphabet, vocabulary, grammar, '
            + 'numbers, listening and exercises, and graded examinations.'],
        ] },
        { kind: 'text', text:
          'Courses marked as coming soon on the catalogue are announcements, not products. They cannot be '
          + 'bought, and nothing on this page applies to them until they open.' },
      ],
    },
    {
      id: 'enrolments',
      heading: '2. Enrolments, and what each one opens',
      blocks: [
        { kind: 'text', text:
          'You buy an enrolment; an enrolment opens one or more courses. On the technology side one enrolment '
          + 'opens all six technology courses together. Each language course is sold on its own.' },
        { kind: 'facts', rows: [
          ['Technology', 'One enrolment opens Python Programming Basics, Artificial Intelligence, Cybersecurity, '
            + 'Data Analysis, Application Development and User Interface Development.'],
          ['English', 'One enrolment opens the English course.'],
          ['Turkish', 'One enrolment opens the Turkish course.'],
          ['Kurdish', 'One enrolment opens the Kurdish course.'],
        ] },
        { kind: 'text', text:
          'What an enrolment opens is shown on the course page and again at checkout, before you pay. Holding '
          + 'a language course does not open any other course, and holding the technology enrolment does not '
          + 'open a language course.' },
        { kind: 'note', title: 'An entitlement is not a course', text:
          'That one enrolment opens six technology courses is a fact about billing. It does not make them one '
          + 'course: each has its own identity, curriculum, dashboard and progress, and is studied '
          + 'independently of the others.' },
      ],
    },
    {
      id: 'account',
      heading: '3. Enrolment is attached to your account',
      blocks: [
        { kind: 'text', text:
          'One OS Academy account holds every course you are enrolled in, whichever course you bought first. '
          + 'You sign in once, and the courses you hold are the ones that open.' },
        { kind: 'text', text:
          'Access is checked by the server on every request — every page, every lesson file and every call the '
          + 'course makes. An account that does not hold a course is refused its material, and no setting in '
          + 'your browser changes that.' },
        { kind: 'text', text:
          'Enrolment is personal and is not transferable between accounts. You may sign in from as many of '
          + 'your own devices as you like; sharing your credentials so that other people can use a course is '
          + 'not permitted under the Terms of Service.' },
      ],
    },
    {
      id: 'granting',
      heading: '4. How you come to hold a course',
      blocks: [
        { kind: 'facts', rows: [
          ['By purchase', 'You pay for the enrolment and it is activated once the payment has been verified. '
            + 'The Payments & Refund Policy describes that process.'],
          ['By administrative grant', 'An administrator gives an account a course directly — for example for a '
            + 'learner who paid another way, for a member of staff, or to correct a mistake. Every grant '
            + 'records who made it, when, and the reason given.'],
        ] },
        { kind: 'text', text:
          'Both kinds are the same enrolment once they exist: they open the same material and behave the same '
          + 'way. Your account page shows which courses you hold and how each one was obtained.' },
      ],
    },
    {
      id: 'progress',
      heading: '5. Progress',
      blocks: [
        { kind: 'text', text:
          'Your progress is saved to your account, separately for each learning area, and it follows you '
          + 'between devices: sign in elsewhere and the same account continues where it left off. Progress is '
          + 'also kept in the browser you are using, so a lesson continues to work if the connection drops, '
          + 'and is synchronised back when it returns.' },
        { kind: 'list', items: [
          'Each course keeps its own progress. Completing lessons in one does not affect another.',
          'Examination results are kept separately from lesson progress, as a record of each attempt.',
          'You can reset the progress of one learning area from Settings, without touching the others. That '
            + 'clears it in your browser and in your account, and cannot be undone.',
          'An administrator can reset the Exam Hall results of an account. This clears the papers and answers '
            + 'and nothing else: enrolments, lesson progress and the account itself are untouched, and the '
            + 'action is recorded.',
        ] },
      ],
    },
    {
      id: 'withdrawal',
      heading: '6. Withdrawal and restoration of access',
      blocks: [
        { kind: 'list', lead: 'An enrolment can be withdrawn:', items: [
          'Where the purchase that paid for it is refunded or reversed.',
          'Where the Terms of Service have been seriously or repeatedly breached.',
          'Where it was granted in error, or was made against the wrong account.',
        ] },
        { kind: 'text', text:
          'Withdrawal closes the course material to that account. It does not delete anything: progress and '
          + 'examination results stay exactly as they were, and if the enrolment is restored the account finds '
          + 'its work where it left it. Withdrawals and restorations are both recorded, with the reason.' },
        { kind: 'text', text:
          'If you believe access was withdrawn in error, write from the address your account is registered to '
          + 'and an administrator will check the record.' },
      ],
    },
    {
      id: 'availability',
      heading: '7. Availability and changes to courses',
      blocks: [
        { kind: 'text', text:
          'We aim to keep the academy available and its courses working, but it is an online service: '
          + 'maintenance, faults and interruptions outside our control can make it briefly unavailable. Brief '
          + 'interruptions do not extend or shorten anything you hold.' },
        { kind: 'text', text:
          'Course material is revised over time — lessons corrected and expanded, sections reordered, parts '
          + 'renamed, exercises replaced. Revisions are intended to preserve the progress already made; where '
          + 'a change to the structure of a course cannot preserve it exactly, we will say so on the course.' },
        { kind: 'text', text:
          'If a course were withdrawn from sale entirely, the learners already holding it would keep their '
          + 'access to the material as it stands, and would be told what was happening.' },
      ],
    },
    {
      id: 'contact',
      heading: '8. Questions about enrolment',
      blocks: [
        { kind: 'text', text:
          'For anything about a course you hold, or one you expected to hold and do not, write to '
          + '{{contactEmail|us}} from the address your account is registered to, and say which course it '
          + 'concerns.' },
      ],
    },
  ],
};
