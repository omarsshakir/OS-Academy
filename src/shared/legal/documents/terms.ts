import { FACTS, type LegalDocument } from '../types';

/**
 * Terms of Service — the agreement between a learner and OS Academy.
 *
 * Scope discipline: this document states the rules of using the academy and
 * points elsewhere for detail. Enrolment is in the Course & Enrollment Policy,
 * money is in the Payments & Refund Policy, examinations are in the
 * Examination Policy, account security is in the Account & Security Policy,
 * and information is in the Privacy Policy. Nothing is explained twice, so
 * nothing can drift out of agreement with itself.
 */
export const terms: LegalDocument = {
  slug: 'terms',
  title: 'Terms of Service',
  shortTitle: 'Terms of Service',
  description: 'The rules and conditions that govern the use of OS Academy.',
  intro:
    'These terms set out what OS Academy provides, what we ask of you in return, and what each of us '
    + 'is responsible for. They are written to be read by the people who use the academy rather than '
    + 'only by lawyers. Where a subject has a policy of its own — enrolment, payments, examinations, '
    + 'account security, personal information — this document says so and links to it.',
  sections: [
    {
      id: 'acceptance',
      heading: '1. Acceptance of these terms',
      blocks: [
        { kind: 'text', text:
          'By creating an OS Academy account, enrolling in a course, or otherwise using the academy, you '
          + 'agree to these terms and to the Privacy Policy. If you do not agree with them, please do not '
          + 'create an account or enrol.' },
        { kind: 'text', text:
          'When you create an account yourself, the sign-up page asks you to confirm that you accept these '
          + 'terms and the Privacy Policy, and we record the date and time you did so. If an administrator '
          + 'created your account on your behalf, these terms apply from the first time you sign in.' },
        { kind: 'text', text:
          'You must be able to enter into an agreement in your own country to hold an account. If you are '
          + 'using OS Academy on behalf of an organisation, you confirm you are permitted to accept these '
          + 'terms for it.' },
      ],
    },
    {
      id: 'services',
      heading: '2. What OS Academy provides',
      blocks: [
        { kind: 'text', text:
          'OS Academy is an online learning platform. It provides structured educational courses, the '
          + 'practice environments that go with them, assessments, and a record of your progress.' },
        { kind: 'list', lead: 'The technology courses are:', items: [
          'Python Programming — including its Concept Clarity library and its Concept Fusion practice track.',
          'Artificial Intelligence.',
          'Cybersecurity.',
          'Data Analysis.',
          'Application Development.',
          'User Interface Development.',
        ] },
        { kind: 'list', lead: 'The language courses are:', items: [
          'English, from A1 to C1+.',
          'Turkish, from A1 to C1+.',
          'Kurdish (Sorani), for Arabic speakers.',
        ] },
        { kind: 'list', lead: 'Alongside the course material, the academy provides:', items: [
          'Interactive lessons that step through working programs line by line, with an exercise at each step.',
          'A Python environment that runs in your browser, used by the debugging exercises and the Exam Hall.',
          'Reference libraries and concept explanations you can read in any order.',
          'Vocabulary, pronunciation and practice exercises on the language courses.',
          'Graded examinations on the English, Turkish and Kurdish courses, and Exam Hall papers on the technology courses.',
          'An AI tutor on the technology lesson pages, which answers questions about the lesson in front of you.',
          'Progress that is saved to your account, so the same account continues where it left off on another device.',
          'An account that holds every course you are enrolled in.',
        ] },
        { kind: 'text', text:
          'Courses are bought individually. What one enrolment opens is described in the Course & Enrollment '
          + 'Policy; it is not the case that every course is included in every purchase.' },
      ],
    },
    {
      id: 'accounts',
      heading: '3. Your account',
      blocks: [
        { kind: 'text', text:
          'One OS Academy account holds everything you do here: the courses you are enrolled in, your '
          + 'progress, and your examination results. You need an account to enrol in a course and to open '
          + 'course material.' },
        { kind: 'list', items: [
          'Give accurate information when you register, and keep your email address up to date — it is how '
            + 'we reach you about your account, and how you recover it.',
          'Confirm your email address using the link we send you. Until an address is confirmed, we cannot '
            + 'be sure it belongs to you.',
          'Choose a password that you do not use anywhere else, and keep it to yourself.',
          'You are responsible for what happens under your account. If you believe someone else has access '
            + 'to it, change your password immediately and tell us.',
          'An account is for one person. Course material is licensed to you personally, and sharing an '
            + "account's credentials so that others can use a course you paid for is not permitted.",
        ] },
        { kind: 'text', text:
          'If you forget your password, you can reset it yourself from the sign-in page: we email you a '
          + `single-use link that is valid for ${FACTS.resetMinutes} minutes. Administrators cannot see your `
          + 'password — not your current one and not a past one. This is a property of how passwords are '
          + 'stored, not a policy choice, and it is explained in the Account & Security Policy.' },
        { kind: 'text', text:
          'An account can be deactivated, either at your request or for the reasons set out in section 9. A '
          + 'deactivated account cannot sign in. Deactivation is reversible; deletion is not.' },
      ],
    },
    {
      id: 'course-access',
      heading: '4. Course access',
      blocks: [
        { kind: 'text', text:
          'Access to a course is attached to your OS Academy account, and to that course. Being enrolled in '
          + 'one course does not open another. The server checks your enrolment on every page, every lesson '
          + 'file and every request the course makes — access is not something the browser decides.' },
        { kind: 'list', lead: 'You can come to hold a course in two ways:', items: [
          'By paying for it. Your enrolment is activated once the payment has been verified.',
          'By an administrator granting it to you, which is recorded with the reason it was granted.',
        ] },
        { kind: 'text', text:
          'One enrolment may open more than one course where the academy sells them together. Which courses '
          + 'an enrolment opens is shown on the course page and at checkout before you pay, and is set out in '
          + 'the Course & Enrollment Policy.' },
        { kind: 'text', text:
          'Access can be withdrawn: if a purchase is refunded or reversed, or in the circumstances described '
          + 'in section 9. Withdrawn access can be restored, and restoring it returns the progress and results '
          + 'already saved to your account — they are not deleted when access ends.' },
      ],
    },
    {
      id: 'educational-content',
      heading: '5. Educational content',
      blocks: [
        { kind: 'text', text:
          'Course material is provided for learning. It is prepared carefully and revised as subjects move '
          + 'on, but it is educational material rather than professional advice, and you should not rely on '
          + 'it as the sole basis for a decision with legal, financial, medical or safety consequences.' },
        { kind: 'text', text:
          'Courses change. Lessons are corrected, expanded, reordered and occasionally replaced; a course may '
          + 'be reorganised, and its parts may be renamed. We aim for changes to improve a course for the '
          + 'people taking it, and to preserve the progress you have already made.' },
        { kind: 'text', text:
          'OS Academy does not guarantee any particular outcome. Completing a course, or passing an '
          + 'examination, does not promise employment, a qualification recognised by any authority, a '
          + 'professional certification, academic credit or a financial result. An examination result records '
          + 'how you did on that paper; it is not a licence or an accreditation.' },
      ],
    },
    {
      id: 'cybersecurity',
      heading: '6. Cybersecurity material',
      blocks: [
        { kind: 'text', text:
          'The Cybersecurity course, and the security exercises elsewhere in the academy, teach how attacks '
          + 'work because that is how defences are understood. The material is provided for lawful education.' },
        { kind: 'list', lead: 'When you study this material:', items: [
          'Practise only on the environments the academy provides, on systems you own, or on systems whose '
            + 'owner has explicitly authorised you to test them.',
          'Obtain that authorisation in advance and in a form you can show. Permission to use a system is not '
            + 'permission to test it.',
          'Comply with the laws that apply to you. Computer-misuse law differs between countries, and it is '
            + 'your responsibility to know what applies where you are.',
        ] },
        { kind: 'text', text:
          'OS Academy does not authorise, and these terms do not permit, unauthorised access to any system, '
          + 'the exploitation or disruption of services you do not own, the theft or cracking of credentials '
          + 'belonging to other people, or any other unlawful activity. Teaching a technique is not an '
          + 'invitation to use it against someone.' },
      ],
    },
    {
      id: 'intellectual-property',
      heading: '7. Intellectual property',
      blocks: [
        { kind: 'text', text:
          'The OS Academy name and logo, the interface and the software behind it, and the original course '
          + 'material — lesson text, exercises, examination questions, explanations and the illustrations and '
          + 'diagrams prepared for the academy — belong to OS Academy or are used by it with permission.' },
        { kind: 'list', lead: 'Enrolling in a course gives you a personal, non-transferable right to use its '
          + 'material for your own learning, for as long as you hold the course. It does not give you the right to:', items: [
          'Republish, upload or otherwise distribute course material, in whole or in substantial part.',
          'Sell, resell, license, rent or share access to a course.',
          'Systematically copy or extract the material, including by automated means.',
          'Remove notices of ownership from anything you are given.',
        ] },
        { kind: 'text', text:
          'You may keep copies for your own study, quote short extracts with attribution, and use the code '
          + 'you write during exercises however you like, including in your own projects.' },
        { kind: 'text', text:
          'Some material is third-party work — open-source libraries, standard reference documentation, '
          + 'language corpora and similar sources — used under its own licence and credited where it appears. '
          + 'OS Academy claims no ownership of it, and your use of it is governed by that licence rather than '
          + 'by this section.' },
      ],
    },
    {
      id: 'acceptable-use',
      heading: '8. Acceptable use',
      blocks: [
        { kind: 'list', lead: 'When using OS Academy, do not:', items: [
          'Access, or try to access, an account, course or administrative function that is not yours.',
          'Attempt to bypass sign-in, enrolment checks or any other access control.',
          'Exploit a weakness in the platform for gain or damage. If you find one, please report it instead — '
            + 'see the Account & Security Policy.',
          'Interfere with the availability of the service for other learners, including by overloading it.',
          'Use the API in ways that go beyond normal use of the courses, such as automated scraping or '
            + 'systematic bulk requests.',
          'Try to obtain personal information about other learners.',
          'Make a payment fraudulently, or claim a payment you did not make.',
          'Manipulate course access, progress, or examination results by any means other than doing the work.',
          'Distribute course material, examination questions or answers.',
          'Upload or submit content that is unlawful, or that infringes someone else’s rights.',
        ] },
        { kind: 'text', text:
          'Ordinary learning is never a violation of this section. Making mistakes, retrying an exercise, '
          + 'running the tools a course teaches inside the environments it provides, and asking the tutor '
          + 'awkward questions are all expected.' },
      ],
    },
    {
      id: 'suspension',
      heading: '9. Suspension and termination',
      blocks: [
        { kind: 'text', text:
          'Access to OS Academy, or to a particular course, may be restricted, suspended or ended where there '
          + 'is a serious or repeated breach of these terms — in particular the acceptable-use rules in '
          + 'section 8, the cybersecurity conditions in section 6, or fraudulent payment.' },
        { kind: 'list', lead: 'Where this happens:', items: [
          'You will be told what the reason is, unless telling you would itself be unlawful or would '
            + 'compromise an investigation.',
          'The action taken will be proportionate. A first, minor or apparently accidental breach is normally '
            + 'met with a warning rather than the loss of a course.',
          'You may reply, and ask us to reconsider. Every administrative action of this kind is recorded, '
            + 'including who took it and why, so a decision can be reviewed against what actually happened.',
          'Your saved progress and results are retained while an account is suspended, so restoring access '
            + 'restores your work.',
        ] },
        { kind: 'text', text:
          'An account is not closed arbitrarily or without explanation. You may close your own account at any '
          + 'time; what happens to your information then is described in the Privacy Policy.' },
      ],
    },
    {
      id: 'changes-to-services',
      heading: '10. Changes to the academy',
      blocks: [
        { kind: 'text', text:
          'OS Academy develops. Courses are added, revised and reorganised; features are introduced, changed '
          + 'and sometimes withdrawn; the interface and the technical infrastructure behind it change as the '
          + 'platform is maintained.' },
        { kind: 'text', text:
          'Where a change would materially reduce what a course you have paid for provides, we will aim to '
          + 'tell the learners holding that course before it takes effect. Routine improvement, correction and '
          + 'reorganisation of material is expected and is not such a change.' },
      ],
    },
    {
      id: 'changes-to-terms',
      heading: '11. Changes to these terms',
      blocks: [
        { kind: 'text', text:
          'These terms may be updated. When they are, the new version is published in the Legal Center with a '
          + 'new version number and a new effective date, which are shown at the top and bottom of every '
          + 'policy page. The dates and the version tell you which text you are reading.' },
        { kind: 'text', text:
          'Material changes — those that affect what you agreed to, what you pay, or what you may do here — '
          + 'will be announced to account holders by email or in the application before they take effect. '
          + 'Continuing to use OS Academy after an update takes effect means you accept the updated terms.' },
      ],
    },
    {
      id: 'liability',
      heading: '12. Liability',
      blocks: [
        { kind: 'text', text:
          'OS Academy is provided as it is. We work to keep it available, accurate and secure, but we do not '
          + 'warrant that it will be uninterrupted, that every piece of material is free of error, or that it '
          + 'will meet a particular purpose you have in mind.' },
        { kind: 'text', text:
          'Nothing in these terms limits liability that cannot be limited under the law that applies to you — '
          + 'including liability for fraud, or for death or personal injury caused by negligence.' },
        { kind: 'note', title: 'To be completed before launch', text:
          'The limits of liability that apply to a purchase, and the governing law and jurisdiction under '
          + 'section 13, depend on where OS Academy is established and where its learners are. They are '
          + 'stated as {{governingLaw}} and must be reviewed by a qualified adviser before the academy takes '
          + 'payments from the public.' },
      ],
    },
    {
      id: 'governing-law',
      heading: '13. Governing law',
      blocks: [
        { kind: 'text', text:
          'These terms, and any dispute arising from them or from your use of OS Academy, are governed by '
          + '{{governingLaw}}.' },
      ],
    },
    {
      id: 'contact',
      heading: '14. Contact',
      blocks: [
        { kind: 'text', text:
          'OS Academy is operated by {{legalEntity}}. Questions about these terms, and any notice you need to '
          + 'give under them, can be sent to {{contactEmail}}.' },
        { kind: 'text', text:
          'For a question about your own account — a payment that has not been matched, access that has not '
          + 'opened, an examination interrupted by a technical fault — write from the address the account is '
          + 'registered to, and say which course it concerns. That is enough for an administrator to find the '
          + 'record and answer.' },
      ],
    },
  ],
};
