
import Navbar from '../components/Navbar'
import Footer from '../components/footer'

const leaks = [
  {
    title: 'Sales that never get recorded',
    paragraphs: [
      'A customer pays cash, the food or drink is served, and no sale is ever entered. The money goes into a pocket, and the till still “balances” because nothing was ever recorded against it.',
    ],
    fix: 'Make “no slip, no service” a rule. Every order that goes to the kitchen or bar must match a recorded sale. At the end of each shift, compare the number of order slips with the number of recorded sales.',
    pos: 'When every sale appears in a live sales record, you can see what was sold, when, and by which cashier while the shift is still running. And with live ingredient tracking, a missing sale leaves a trail: the physical stock goes down, but the system’s expected stock doesn’t, so a gap shows up at your next count.',
  },
  {
    title: 'Bar pilferage and over-pouring',
    paragraphs: [
      'Bars lose money in quiet ways: generous pours, drinks served “on the house” without approval, bottles sold privately and the cash kept.',
      'Here’s how fast over-pouring adds up (illustrative numbers). A 750 ml bottle gives you 30 tots of 25 ml. If bartenders pour 30 ml instead, the same bottle gives only 25 tots. That’s five tots lost per bottle. If a tot sells at KES 200, that’s KES 1,000 gone from every bottle, and a busy bar opens many bottles a week.',
    ],
    fix: 'Use standard measures (jiggers), open one bottle at a time, and count bottles at the start and end of every shift. Do surprise counts of your fastest-moving spirits.',
    pos: 'If each drink is set up with its ingredients and measures, every sale automatically reduces your stock by the right amount. Your system always knows how much of each bottle should be left, and you compare that with what’s physically on the shelf. The difference is your leak.',
  },
  {
    title: 'Kitchen waste and ingredient mismatch',
    paragraphs: [
      'In the kitchen, losses hide in portion sizes, spoilage, over-ordering, and food that leaves the building without ever being sold.',
      'A simple example (illustrative): you sell 40 plates of chicken stew, and the recipe uses 250 g of chicken per plate. You should have used 10 kg. If your physical count shows 12.5 kg is gone, 2.5 kg is unexplained. It could be waste, over-portioning, or something worse. The point is that you’d never know without comparing the two numbers.',
    ],
    fix: 'Write down standard recipes with portion sizes, keep a waste log (what was thrown away and why), and weigh your highest-cost ingredients at the start and end of the day.',
    pos: 'With live ingredient tracking, stock reduces the moment a sale happens. You don’t wait until month-end to learn that chicken, cooking oil or beef is disappearing faster than you’re selling it. You see the gap while you can still act on it.',
  },
  {
    title: 'Shared logins and shared manager passwords',
    paragraphs: [
      'When the whole team uses one login, or a manager’s PIN is known by half the staff, you lose accountability. If something is wrong, nobody can say who did it, and an honest cashier can be blamed for another person’s actions.',
    ],
    fix: 'One person, one login. Never share manager access, and change any password that others may have seen.',
    pos: 'In QickSale, the admin creates a separate account for every cashier. Sales are recorded against that cashier, so you can see exactly who made which sale. That protects honest staff as much as it protects you.',
  },
  {
    title: 'Former staff who still have access',
    paragraphs: [
      'A waiter leaves on bad terms. Weeks later, their login still works. Even if nobody misuses it, you’re carrying a risk you don’t need.',
    ],
    fix: 'Add “remove access” to your staff exit checklist: keys, uniforms, locker, and system logins, all on their last day.',
    pos: 'Because the admin can create and delete cashier accounts, removing someone takes seconds. When a person leaves, their access leaves with them the same day.',
  },
  {
    title: 'Open tabs and unclosed bills',
    paragraphs: [
      'A bar tab is paid in cash, but the bill is left open. Later, the same tab is “paid” again by someone else, or the order is quietly deleted. This is a classic trick in busy bars and hotel restaurants because no one checks the open bills at close.',
    ],
    fix: 'Don’t let a shift end until every bill is closed or accounted for. The manager reviews open bills before the cashier leaves.',
    pos: 'Live sale records let you check what’s been recorded without waiting for an end-of-day report. You can review a shift before the cashier goes home, not three days later.',
  },
  {
    title: 'Voids, refunds and discounts with no trail',
    paragraphs: [
      'A sale is rung up, then voided after the customer pays. Or a “special discount” is given to a friend and the difference is pocketed. Each one is small, but together they can be large.',
    ],
    fix: 'Keep a void and discount log that a manager signs for every entry. Look for patterns: the same cashier, the same time of night, the same “regulars.” Whatever system you use, insist that voids and discounts are visible to the owner and not just to the person who made them.',
  },
  {
    title: 'Short deliveries at receiving',
    paragraphs: [
      'Suppliers sometimes deliver less than the invoice says, and sometimes a receiving clerk and a driver work together on it. Because the goods go straight to storage, nobody notices until the stock “mysteriously” runs low.',
    ],
    fix: 'Check every delivery against the delivery note with two people present, weigh or count on the spot, and sign only what actually arrived. Keep your stock list up to date, so you always know what you should have.',
    pos: 'Live stock levels give you the “expected” figure to compare against what’s actually in the store. Repeated gaps with the same supplier tell you where to look.',
  },
  {
    title: 'Staff meals and drinks that are never logged',
    paragraphs: [
      'Staff meals are normal and fair. The problem is when they’re untracked, because they distort your stock numbers and make real losses harder to spot.',
    ],
    fix: 'Set a clear staff meal policy, keep a signed staff meal book, and count staff consumption as a known cost rather than an invisible one.',
  },
]

const dailyChecks = [
  'Cash vs sales, per cashier. Count each drawer and compare it with that cashier’s recorded sales. Note the difference.',
  'Open bills. Are all bills for the day closed? Anything left open needs an explanation.',
  'Voids, refunds and discounts. Review the day’s entries. Does each one have a reason and a manager’s signature?',
  'Spot-check 3 to 5 high-value items. Pick spirits, meat or other expensive stock. Compare expected stock with the physical count.',
  'Deliveries. Did every delivery today match its delivery note?',
  'Access. Does anyone still have a login who shouldn’t? Is anyone using someone else’s?',
  'Write down variances. Even small ones. After two or three weeks, patterns appear: the same shift, the same item, the same person.',
]

const POSQuestions = [
  'Is the sales record live, or do I only see it after the day closes?',
  'Does it track ingredients, not just products, and does stock reduce automatically with each sale?',
  'Does every staff member get their own account, and can I remove one instantly?',
  'Can I see what’s happening without being on site?',
  'How are voids and discounts recorded, and who can see them?',
  'What happens when the internet is slow or drops? Ask for a clear answer.',
  'What support do I get, and is it local and responsive?',
]

const faqs = [
  {
    question: 'How do I know if a cashier is stealing?',
    answer: 'Don’t decide from one shortage. Look for patterns across several weeks: the same person, shift or item. Gather records first, talk to the person, and follow a fair disciplinary process. Get advice from a lawyer or HR professional before taking action.',
  },
  {
    question: 'What is stock variance?',
    answer: 'It’s the difference between the stock your records say you should have and the stock you actually count. A small variance is normal. A large or repeated one needs investigating.',
  },
  {
    question: 'Can a small restaurant benefit from a POS?',
    answer: 'Yes. Smaller businesses often feel losses more, because the margin for error is smaller. The main benefit is knowing your numbers while there’s still time to act on them.',
  },
]

const HowHotelsLooseMoney = () => (
  <>
    <Navbar />
    <main className="bg-[#FCF1D0] px-5 py-10 text-black sm:px-8 sm:py-16">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#22396F]/10 bg-white shadow-sm">
        <header className="bg-[#22396F] px-6 py-10 text-[#FCF1D0] sm:px-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FCF1D0]/70">
            Restaurant operations guide
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            How hotels and restaurants in Kenya lose money without noticing
          </h1>
          <p className="mt-4 text-lg font-medium text-[#FCF1D0]/85">
            9 common leaks and a 10-minute daily check
          </p>
          <p className="mt-6 border-t border-[#FCF1D0]/20 pt-5 text-sm text-[#FCF1D0]/75">
            By the QickSale team <span aria-hidden="true">·</span> Cloud POS for hotels and restaurants in Kenya
          </p>
        </header>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <div className="space-y-5 text-base leading-8 text-black/70">
            <p>
              Most owners don’t lose money in one big, dramatic moment. They lose it in small amounts, every shift: a drink poured a little generously, a plate that was never rung up, a delivery that arrived a few kilos short. By the end of the month the numbers just feel “a bit off,” and because nothing looks wrong on any single day, nothing gets fixed.
            </p>
            <p>
              This guide walks through nine places where hotels, restaurants and bars commonly leak money, what you can do about each one today (even with just a notebook), and how a live POS makes the same checks faster. At the end there’s a one-page, 10-minute daily check you can print and use tomorrow.
            </p>
            <p className="rounded-2xl border border-[#22396F]/10 bg-[#FCF1D0]/60 p-5 text-sm leading-7">
              <strong className="text-[#22396F]">A quick note:</strong> This isn’t about assuming your staff are thieves. Most employees are honest, and good controls protect them too. When the system is clear, honest people are never blamed for mistakes they didn’t make.
            </p>
          </div>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-[#22396F] sm:text-3xl">
              Why small leaks stay hidden
            </h2>
            <p className="mt-3 leading-7 text-black/70">Three things let leaks survive for months:</p>
            <ul className="mt-5 space-y-3">
              {[
                ['Delay', 'If you only reconcile weekly or monthly, a shortage of a few hundred shillings a day is easy to explain away as a “counting error.”'],
                ['No single source of truth', 'Cash is in the drawer, orders are on a pad, and stock is in someone’s head. Nothing can be compared with anything else.'],
                ['Shared access', 'When several people use one login or one set of keys, you can’t tell who did what.'],
              ].map(([title, description]) => (
                <li key={title} className="rounded-xl bg-[#FCF1D0]/55 p-4 leading-7 text-black/70">
                  <strong className="text-[#22396F]">{title}.</strong> {description}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-7 text-black/70">
              The cure for all three is the same: record every sale as it happens, track stock against sales, and give every person their own access. Now, the leaks.
            </p>
          </section>

          <section className="mt-12 space-y-5" aria-label="Nine common money leaks">
            {leaks.map((leak, index) => (
              <section
                key={leak.title}
                className="rounded-2xl border border-[#22396F]/10 p-5 sm:p-7"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22396F]/60">
                  Leak {index + 1}
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-[#22396F] sm:text-2xl">
                  {leak.title}
                </h2>
                <div className="mt-4 space-y-4 leading-7 text-black/70">
                  {leak.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <div className="mt-5 space-y-4 text-sm leading-7">
                  <p className="text-black/70">
                    <strong className="text-[#22396F]">Try this:</strong> {leak.fix}
                  </p>
                  {leak.pos && (
                    <p className="rounded-xl bg-[#FCF1D0]/60 p-4 text-black/70">
                      <strong className="text-[#22396F]">How a live POS helps:</strong> {leak.pos}
                    </p>
                  )}
                </div>
              </section>
            ))}
          </section>

          <section className="mt-14 rounded-2xl bg-[#FCF1D0]/70 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22396F]/65">
              A practical routine
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#22396F] sm:text-3xl">
              The 10-minute daily check
            </h2>
            <p className="mt-3 leading-7 text-black/70">
              You don’t need to do everything at once. Do these seven things at the end of each day, and you’ll catch most problems while they’re still small.
            </p>
            <ol className="mt-6 space-y-3">
              {dailyChecks.map((check, index) => (
                <li key={check} className="flex gap-3 rounded-xl bg-white p-4 text-sm leading-6 text-black/70">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#22396F] text-xs font-bold text-[#FCF1D0]">
                    {index + 1}
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 font-semibold leading-7 text-[#22396F]">
              One difference is a mistake. The same difference, week after week, is a pattern.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-[#22396F] sm:text-3xl">
              Do you need a POS to do this?
            </h2>
            <p className="mt-4 leading-8 text-black/70">
              No. Everything above can start with a notebook, a weighing scale and some discipline. But paper has limits: it’s slow, it’s easy to fill in later, and it falls apart once you have more than one till, shift or outlet. A live system does the matching for you, so your 10 minutes goes into acting on the numbers instead of collecting them.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-[#22396F] sm:text-3xl">
              What to look for in a hotel or restaurant POS
            </h2>
            <p className="mt-3 leading-7 text-black/70">Whichever system you choose, ask these questions:</p>
            <ul className="mt-5 space-y-3">
              {POSQuestions.map((question) => (
                <li key={question} className="flex gap-3 text-sm leading-6 text-black/70">
                  <span aria-hidden="true" className="font-bold text-[#22396F]">•</span>
                  {question}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-[#22396F] sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-5 divide-y divide-[#22396F]/10">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="font-semibold text-[#22396F]">{faq.question}</h3>
                  <p className="mt-2 leading-7 text-black/70">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-2xl bg-[#22396F] p-6 text-[#FCF1D0] sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight">See it in action</h2>
            <p className="mt-3 text-sm leading-7 text-[#FCF1D0]/80">
              QickSale is a cloud POS built for hotels and restaurants in Kenya, with live sale tracking, live ingredient tracking that reduces stock as sales happen, live sale records, and separate cashier accounts that the admin can create or remove. If you’d like to see how it would work in your business, book a free demo or call us on{' '}
              <a className="font-semibold text-white underline underline-offset-4" href="tel:0182433826">
                0182433826
              </a>.
            </p>
            <a
              href="/#contact"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#FCF1D0] px-5 py-3 text-sm font-semibold text-[#22396F] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF1D0]"
            >
              Book a free demo
            </a>
          </section>

          <p className="mt-6 text-xs leading-6 text-black/50">
            The numbers in the examples above are illustrations to explain how the maths works, not statistics about any specific business.
          </p>
        </div>
      </article>
    </main>
    <Footer />
  </>
)

export default HowHotelsLooseMoney