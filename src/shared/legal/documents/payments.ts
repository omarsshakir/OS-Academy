import { FACTS, type LegalDocument } from '../types';

/**
 * Payments & Refund Policy.
 *
 * The payment half is fully determined by the implementation and is stated
 * exactly: one token, one network, an amount that identifies the purchase, a
 * fixed window, server-side verification, and a named reason for every way a
 * payment can fail to match.
 *
 * The refund half is not. What the academy refunds, and within what period, is
 * a commercial decision its owner has not made, so section 9 states the
 * mechanics that are true (a refund is recorded by an administrator and paid
 * by hand; the application holds no key that can move funds) and marks the
 * terms themselves as outstanding. Inventing "14 days, no questions asked"
 * here would be inventing a promise the academy never made.
 */
export const payments: LegalDocument = {
  slug: 'payments',
  title: 'Payments & Refund Policy',
  shortTitle: 'Payments & Refunds',
  description: 'How courses are paid for, how payments are verified, and how refunds are handled.',
  intro:
    'This policy explains what you pay, how you pay it, how the academy confirms that a payment arrived, '
    + 'and what happens when something about a payment is not as expected. Payment is in '
    + `${FACTS.paymentToken} on the ${FACTS.paymentNetwork} network; there is no card payment at OS `
    + 'Academy, and no card details are ever collected.',
  sections: [
    {
      id: 'pricing',
      heading: '1. Price',
      blocks: [
        { kind: 'text', text:
          'Each enrolment has a single price, set by the academy and quoted in US dollars. The price is shown '
          + 'on the course page and again at checkout, and what the checkout shows is the price that applies: '
          + 'it is taken from the server and copied onto your purchase when the purchase is created, so a '
          + 'later change to a price never changes a checkout already made.' },
        { kind: 'text', text:
          'A purchase is a one-off payment for the enrolment, not a subscription. Nothing recurs and nothing '
          + 'is charged again automatically. What an enrolment opens is set out in the Course & Enrollment '
          + 'Policy.' },
        { kind: 'text', text:
          'Prices are exclusive of any tax you may owe where you live, and of the network fee charged by the '
          + 'blockchain for sending a payment. The network fee is charged by the network, not by OS Academy, '
          + 'and the academy receives none of it.' },
      ],
    },
    {
      id: 'how-to-pay',
      heading: '2. How payment works',
      blocks: [
        { kind: 'text', text:
          'When you start a checkout, the academy shows you two things: the exact amount to send, and the '
          + 'address to send it to. The amount is the price plus a small identifier below one unit — for '
          + 'example a price of 300 with an identifier making it 300.174. That fractional part is what '
          + 'identifies the payment as yours, so it must be sent exactly.' },
        { kind: 'facts', rows: [
          ['Token', `${FACTS.paymentToken}, and only ${FACTS.paymentToken}.`],
          ['Network', `${FACTS.paymentNetwork}, and only ${FACTS.paymentNetwork}.`],
          ['Address', 'The receiving address shown on your checkout page, and only that address.'],
          ['Amount', 'Exactly the amount shown, to the last decimal place.'],
          ['Window', `${FACTS.paymentWindowHours} hours from the time the checkout is created.`],
        ] },
        { kind: 'note', title: 'The amount is the identifier', text:
          'There is no reference field, no memo and no invoice number to quote. The amount is how your '
          + 'payment is recognised. If your wallet or exchange deducts its fee from the amount you send, what '
          + 'arrives is not the amount shown, and it will not match — send it so that the exact amount '
          + 'arrives.' },
      ],
    },
    {
      id: 'verification',
      heading: '3. How a payment is verified',
      blocks: [
        { kind: 'text', text:
          'Verification is done by the academy’s server, against the account that receives payments. Your '
          + 'browser is never asked or trusted to confirm that you paid, and there is nothing you can do in '
          + 'the page to make a course open.' },
        { kind: 'list', lead: 'A payment is matched to your purchase when all of these hold:', items: [
          `The token is ${FACTS.paymentToken}.`,
          `The network is ${FACTS.paymentNetwork}.`,
          'It arrived at the receiving address shown on your checkout.',
          'The amount is exactly the amount your checkout asked for.',
          'It arrived inside the payment window, while the checkout was still open.',
          'The transaction is visible to the receiving account and has reached the state that account treats '
            + 'as final.',
        ] },
        { kind: 'text', text:
          'You do not have to keep the page open. Checking happens on the server and continues whether you are '
          + 'watching or not; your enrolment activates when the payment is verified, and the purchase appears '
          + 'in your profile either way.' },
      ],
    },
    {
      id: 'status',
      heading: '4. The status of a purchase',
      blocks: [
        { kind: 'facts', rows: [
          ['Waiting for payment', 'The checkout is open and nothing has arrived yet.'],
          ['Payment detected', 'A payment matching this checkout has been seen and is being confirmed.'],
          ['Confirming', 'The payment is being confirmed on the network.'],
          ['Confirmed', 'The payment is final and the enrolment is active. The course is open.'],
          ['Under review', 'Something about the payment needs a person to look at it. Section 6 lists the '
            + 'reasons, and none of them loses your money.'],
          ['Expired', 'The payment window closed with nothing received. Nothing was charged; start a new '
            + 'checkout if you still want the course.'],
          ['Cancelled or failed', 'The checkout was cancelled, or could not be completed. Nothing was charged.'],
          ['Refunded', 'A refund has been recorded against the purchase. See section 9.'],
        ] },
        { kind: 'text', text:
          'Your profile shows every purchase your account has made and the status of each one.' },
      ],
    },
    {
      id: 'activation',
      heading: '5. When the course opens',
      blocks: [
        { kind: 'text', text:
          'The enrolment is activated as soon as the payment is verified — normally within minutes of it '
          + 'becoming final on the network, without any action from you. If the course has not opened once '
          + 'your purchase shows as confirmed, sign out and back in; if it still has not, write to us with the '
          + 'purchase reference shown on the page.' },
        { kind: 'text', text:
          'Your email address must be confirmed before an enrolment activates. If you have not followed the '
          + 'verification link yet, the checkout page will say so and can send it again.' },
      ],
    },
    {
      id: 'problems',
      heading: '6. When a payment does not match',
      blocks: [
        { kind: 'text', text:
          'A payment that cannot be matched automatically is never discarded and never silently rejected. It '
          + 'is recorded, the reason is recorded with it, and it is put in front of an administrator to '
          + 'resolve. These are the reasons that exist:' },
        { kind: 'facts', rows: [
          ['Wrong amount — too little', 'Less arrived than the checkout asked for, often because a fee was '
            + 'deducted on the way.'],
          ['Wrong amount — too much', 'More arrived than the checkout asked for.'],
          ['Unrecognised amount', 'The amount matches no open checkout. The record notes the checkouts it came '
            + 'closest to, so a near miss can be identified.'],
          ['Wrong token', `Something other than ${FACTS.paymentToken} was sent to the payment address.`],
          ['Wrong network', `The right amount arrived on a network other than ${FACTS.paymentNetwork}.`],
          ['Wrong address', 'The right amount went to a different address of the receiving account than the '
            + 'one the checkout gave.'],
          ['Internal transfer', 'The payment was sent inside the exchange rather than on the blockchain, so it '
            + 'carries no receiving address that can be verified.'],
          ['Late', 'The payment arrived after the checkout’s window had closed.'],
          ['Duplicate', 'A second payment arrived for a checkout that is already paid.'],
          ['Checkout no longer payable', 'The checkout had already expired, been cancelled or been refunded '
            + 'when the payment arrived.'],
        ] },
        { kind: 'text', text:
          'If your payment is in review, write from the address your account is registered to and include the '
          + 'purchase reference and the transaction identifier. An administrator can match a payment to a '
          + 'purchase by hand once it is clear what happened, and does so where the evidence supports it.' },
        { kind: 'text', text:
          'An administrator can also cancel a checkout that is no longer wanted, and record an amount as '
          + 'returned. Every one of these actions is recorded with the reason and the person who took it.' },
      ],
    },
    {
      id: 'irreversible',
      heading: '7. What a payment cannot do',
      blocks: [
        { kind: 'text', text:
          'A blockchain payment cannot be recalled by the sender or reversed by the recipient. There is no '
          + 'chargeback and no dispute mechanism in the network itself. This is a property of paying this way, '
          + 'and it applies to mistakes as much as to correct payments.' },
        { kind: 'list', lead: 'So, before you send:', items: [
          'Check the address character for character against the checkout page.',
          `Check the network is ${FACTS.paymentNetwork}. An amount sent on another network cannot be recovered `
            + 'by OS Academy.',
          `Check the token is ${FACTS.paymentToken}.`,
          'Check the amount, including every decimal place.',
        ] },
        { kind: 'text', text:
          'An amount sent to an address that is not the academy’s, or on a network the academy does not '
          + 'accept, is outside its reach entirely: it never arrives at the receiving account, and nothing in '
          + 'the academy can see it or return it.' },
      ],
    },
    {
      id: 'late-duplicate',
      heading: '8. Late and duplicate payments',
      blocks: [
        { kind: 'text', text:
          'A payment that arrives after the window has closed is not lost. It is recorded against the checkout '
          + 'it was meant for and reviewed; in the ordinary case — the right amount, the right address, simply '
          + 'late — an administrator can apply it to the purchase and open the course.' },
        { kind: 'text', text:
          'If you pay twice for the same checkout, the second payment is recorded as a duplicate. Write to us '
          + 'and we will either apply it to another purchase you want or record it for return under section 9. '
          + 'You will not be given the same course twice.' },
      ],
    },
    {
      id: 'refunds',
      heading: '9. Refunds',
      blocks: [
        { kind: 'text', text:
          'A refund is always handled by a person. The academy’s software can record that a refund has '
          + 'been requested, approved and paid, but it cannot move money: it holds no key, no withdrawal '
          + 'permission and no ability to send funds anywhere. The transfer itself is made by hand from the '
          + 'academy’s own account.' },
        { kind: 'list', lead: 'What that means in practice:', items: [
          'Ask by writing from the address your account is registered to. Give the purchase reference, and the '
            + 'address the refund should be sent to.',
          'A refund is returned in the same token and on the same network it was paid in. Sending it costs a '
            + 'network fee, which is deducted from the amount returned.',
          'A refund is not instant. It is made manually, and the time it takes depends on when it is approved '
            + 'and processed.',
          'Refunding a purchase normally ends the enrolment it paid for, and the course closes. Your progress '
            + 'and results are kept, so a later purchase finds your work where you left it.',
          'The address you give must be one you control on the right network. A refund sent to an address you '
            + 'gave incorrectly cannot be recovered.',
        ] },
        { kind: 'note', title: 'The refund terms themselves are still to be set', text:
          'When a purchase qualifies for a refund, and within what period, is a commercial decision that has '
          + 'not been made yet. It is stated as {{refundTerms}}. Until it is settled, requests are considered '
          + 'individually and on their merits; nothing on this page should be read as a guarantee of a refund '
          + 'in any particular case, and nothing on it restricts a right to a refund you may have under the '
          + 'law that applies to you.' },
      ],
    },
    {
      id: 'review',
      heading: '10. Administrative review',
      blocks: [
        { kind: 'text', text:
          'Every payment, review, refund and change of status is recorded, with who did it, when and why. If '
          + 'you disagree with how a payment or a refund was handled, ask for it to be reviewed: the record is '
          + 'there to be checked against, and it is kept whether or not it favours the academy.' },
      ],
    },
    {
      id: 'contact',
      heading: '11. Contact',
      blocks: [
        { kind: 'text', text:
          'Payments for OS Academy are received by {{legalEntity}}. For anything about a payment or a refund, '
          + 'write to {{contactEmail}} from the address your account is registered to, with the purchase '
          + 'reference.' },
        { kind: 'text', text:
          'Do not send a private key, a seed phrase or a wallet password to anyone, including to OS Academy: '
          + 'they are never needed, and no one here will ever ask you for one.' },
      ],
    },
  ],
};
