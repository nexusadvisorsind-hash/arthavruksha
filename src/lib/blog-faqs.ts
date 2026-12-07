import type { Faq } from "@/components/seo/faq-section";

/**
 * Questions and short answers for blog posts, keyed by post slug.
 * Every answer restates what the post itself says, in 30 to 60 words, so it can be quoted whole.
 * No rates, returns or prices are quoted. Add a slug here and the post shows the questions
 * and the matching FAQPage markup automatically.
 */
export const BLOG_FAQS: Record<string, Faq[]> = {
  "leave-and-license-agreement-pune-explained": [
    { q: "How much is stamp duty on a rent agreement in Pune?", a: "At the time of writing it is 0.25% of the total rent for the period plus a notional amount for the refundable deposit, calculated at 10% a year. For 24 months at Rs 25,000 a month with a Rs 5 lakh deposit, duty is Rs 1,750. Registration is a further flat fee, currently Rs 1,000 in municipal areas such as Pune. Check the official portal for current figures." },
    { q: "Can a rent agreement be registered online in Maharashtra?", a: "Yes. The registration department has an online portal for leave and license agreements. You enter the details of the owner, the tenant and the property, pay the duty and fee online, and confirm with a photograph and thumb impression of each side. Follow the steps on the official site." },
    { q: "What is a leave and license agreement?", a: "It is a written agreement in which the owner allows a person to live in a property for a fixed period in return for rent. In Maharashtra it is the usual way to rent a home. The agreement states the rent, deposit, period and conditions for ending it." },
    { q: "Does a leave and license agreement need to be registered in Maharashtra?", a: "It is normally registered, and stamp duty is payable on it. An unregistered agreement can cause problems in a dispute. Rates and rules are set by the state and change, so check the current position with the registration department before signing." },
    { q: "What should a leave and license agreement include?", a: "Names of both sides, the property address, start date and period, monthly rent and due date, security deposit and when it is returned, who pays maintenance, the notice period, any lock-in, rules on repairs and sub-letting, and a list of fittings handed over." },
  ],
  "how-to-check-rera-registration-maharashtra-gujarat": [
    { q: "Where do I check a MahaRERA number?", a: "On the MahaRERA website, open the Registration menu and choose Registered Projects for a project, or Registered Agents for an agent. Search by name or registration number and compare the record with what you were given." },
    { q: "What does a MahaRERA agent number look like?", a: "In Maharashtra an agent number starts with the letter A followed by digits, and a project number starts with the letter P followed by digits. Projects and agents carry different numbers, so check each one separately." },
    { q: "How do I check a RERA registration number?", a: "Open the official MahaRERA website for Maharashtra or the GujRERA website for Gujarat, use the registered projects search, and compare the number in the brochure with the portal record. If the numbers do not match or no record is found, stop and ask the seller to explain." },
    { q: "What should I compare on the RERA portal?", a: "Check that the promoter and project name match the brochure, that the registration is still valid, and what completion date is stated. Look at the approved layout, the number of units and the progress updates filed. A large gap between the promised and registered completion date is worth a question." },
    { q: "Does a RERA registration mean the property is safe to buy?", a: "No. Registration does not confirm that the title is clear or that the land is free of disputes. Title papers and the encumbrance record are a separate check, and both are worth doing before you pay a booking amount." },
  ],
  "how-to-check-a-property-agent-is-rera-registered": [
    { q: "Must a property agent be RERA registered?", a: "Yes. The Real Estate (Regulation and Development) Act requires agents who help buy or sell in registered projects to register with the state RERA. A registered agent has agreed to follow the rules on honest information and records, and you have a place to complain." },
    { q: "How do I check an agent's RERA registration?", a: "In Maharashtra, search the agent's name or number on the MahaRERA website. In Gujarat, use the GujRERA website. Match the name and number the agent gave you with the record, and check that the registration is current." },
    { q: "Does an agent's registration mean the project is registered?", a: "No. Look up the project on the same website and compare the promoter, completion date and registration number with the brochure. Also ask for brokerage terms in writing, and do not pay a booking amount to an individual's account." },
  ],
  "renting-a-flat-pune-ahmedabad-checklist": [
    { q: "What documents does a tenant need to rent a flat?", a: "A tenant usually shows a government photo ID such as Aadhaar or a passport, a PAN card, current address proof, and proof of income or employment such as a recent salary slip or an employment letter. Owners may also ask for passport-size photographs." },
    { q: "What should the owner show before I pay rent?", a: "Proof of ownership such as the sale deed or allotment letter, the latest property tax receipt, a recent electricity bill, and the society's no-objection letter where the society requires one. A tenant is entitled to ask who owns the flat and see the papers before paying." },
    { q: "What should a rent agreement say?", a: "Names and addresses of both sides, the flat address, monthly rent and due date, the security deposit and how it is returned, the term, lock-in, notice period, who pays maintenance and repairs, how rent can rise, and whether subletting is allowed." },
  ],
  "1-bhk-2-bhk-or-3-bhk-how-to-choose-pune": [
    { q: "How do I choose between 1, 2 and 3 BHK in Pune?", a: "Choose by who will live there, the monthly amount you can comfortably pay and how far you will travel, then compare the actual carpet area. The BHK label alone does not tell you how big the flat really is." },
    { q: "Which BHK size is most asked for in east Pune?", a: "A 2 BHK is the most asked-for size in east Pune areas such as Amanora, Magarpatta, Kharadi and Hadapsar. It suits a small family, a couple who work from home or two sharers, and resale and rental choice is usually widest here." },
    { q: "Why compare carpet area and not just BHK?", a: "Two flats both called 2 BHK can differ a lot in carpet area, layout and floor. Ask for the carpet area, compare it with the built-up and super built-up area quoted, and visit to check room sizes and light." },
  ],
  "sip-vs-lumpsum-how-to-choose": [
    { q: "Is a SIP or a lumpsum better?", a: "Neither guarantees a better result, because mutual fund returns are market-linked. A SIP suits money that arrives monthly, such as a salary, and a lumpsum suits money that arrives at once, such as a bonus. Mutual Fund investments are subject to market risks, read all scheme related documents carefully." },
    { q: "What does a SIP do?", a: "A Systematic Investment Plan invests a fixed amount at a set interval, usually monthly. More units are bought when the price is low and fewer when it is high, which averages the purchase cost, but it does not protect against a falling market or promise a profit." },
    { q: "Where should money needed within three years go?", a: "Money needed in under three years should be in lower-risk funds whichever method is used, while longer goals can take more market risk. Splitting a large amount into a few instalments can reduce the effect of timing." },
  ],
  "how-to-start-a-sip-step-by-step": [
    { q: "How do I start a SIP?", a: "Complete your KYC, decide the goal and the time you have, choose a fund that suits it, set the monthly amount and date, and start. A SIP does not promise any return, because mutual fund values move with markets." },
    { q: "What do I need for mutual fund KYC?", a: "KYC is a one-time identity check. It needs your PAN, an address proof, a photograph and a bank account in your name. Many people complete it online with Aadhaar-based verification." },
    { q: "How much should I start a SIP with?", a: "Start with an amount you can keep paying even in a tight month, and choose a date soon after your salary arrives. You can raise the amount later, and many people increase it every year." },
  ],
  "sip-mistakes-first-time-investors": [
    { q: "What are common SIP mistakes?", a: "Stopping the SIP when the market dips, chasing last year's best-performing fund, not linking the SIP to a goal, ignoring asset allocation as you age, and not accounting for taxes and exit loads. Each is easy to avoid once you know it." },
    { q: "Should I stop my SIP when the market falls?", a: "Unless your goal or income has genuinely changed, staying invested through a dip is usually the better move. A SIP buys more units at lower prices, so stopping misses the time it works hardest. Mutual fund investments are subject to market risks." },
    { q: "How often should I review my SIP?", a: "Once a year is enough. A periodic review lets you shift some allocation toward more stable options as you approach your goal date, which protects what you have already built." },
  ],
  "elss-tax-saving-funds-explained": [
    { q: "What is ELSS and what is its lock-in?", a: "An Equity Linked Savings Scheme is an equity mutual fund with a three-year lock-in. Each instalment is locked in for three years from its own date. It carries market risk and returns are not assured." },
    { q: "Does ELSS save tax under the new tax regime?", a: "Under the old tax regime, investments in ELSS may qualify for a deduction up to a limit. The new tax regime does not allow it. Tax law changes, so check the Income Tax Department website or a tax professional before you decide." },
    { q: "Is a monthly SIP in ELSS better than one payment in March?", a: "Many people invest through a monthly SIP across the year. Each instalment has its own three-year lock-in, and spreading the investment also spreads the entry points. Do not invest money you may need in the next three years." },
  ],
  "regular-plan-vs-direct-plan-mutual-funds": [
    { q: "What is the difference between a regular and a direct plan?", a: "Both invest in the same portfolio. A direct plan has a lower expense ratio because it carries no distributor commission. A regular plan includes a commission, so its expense ratio is higher and its net asset value differs." },
    { q: "Which plan should I choose?", a: "It depends on whether you want to choose and monitor funds yourself or want help with KYC, choosing funds for a goal, paperwork, reviews and staying invested when markets fall. Whether the help is worth the cost is a personal decision." },
    { q: "What should I ask a mutual fund distributor?", a: "How are you paid, and by whom? Is the plan you are suggesting a regular plan? Why this fund for my goal? How often will it be reviewed with me? You are entitled to clear answers." },
  ],
  "how-much-term-insurance-cover-do-you-need": [
    { q: "How much term insurance cover do I need?", a: "Add up what your family would need if your income stopped, then subtract the cover and savings they already have. A multiple of annual income is a common rule of thumb, but only a starting point. Insurance is the subject matter of solicitation." },
    { q: "What is the needs-based method?", a: "List the loans to be cleared, the cost of future goals such as a child's education and the family's living costs for a set period. Add these up and subtract existing cover and liquid savings. It is more work but uses your actual numbers." },
    { q: "When should I review my cover?", a: "A new loan, a child, a marriage or a change in income each changes the figure. Cover that was enough five years ago may not be today." },
  ],
  "term-vs-whole-life-insurance": [
    { q: "What is the difference between term and whole life insurance?", a: "A term plan pays a lump sum to your family if you pass away during the policy term and nothing if you outlive it, so the premium is lower. A whole life or endowment policy adds a savings element and pays out even if you outlive the policy, at a higher premium." },
    { q: "Which should I buy first?", a: "For most people in their working years with dependents, a high-cover term plan is the more efficient start, with investing done separately. Whole life can suit specific estate-planning or guaranteed-payout needs later in life." },
    { q: "How is the right cover chosen?", a: "It starts with your dependents, loans and goals, not with which policy pays an agent more. Insurance is the subject matter of solicitation." },
  ],
  "home-loan-documents-checklist": [
    { q: "What documents are needed for a home loan?", a: "Lenders usually ask for proof of identity and address, proof of income, recent bank statements and the property papers. The exact list differs by lender and by whether you are salaried or self-employed, so confirm it before applying." },
    { q: "What income proof do salaried applicants give?", a: "Recent salary slips, Form 16 and the last six months of bank statements for the salary account. Some lenders also ask for an employment letter." },
    { q: "What property documents does a lender check?", a: "The sale agreement or allotment letter, title documents, the RERA registration number for an under-construction project, the approved plan and, for a resale, the previous chain of ownership papers. The lender's legal and valuation team reviews them." },
  ],
  "loan-against-property-vs-personal-loan": [
    { q: "What is the difference between a loan against property and a personal loan?", a: "A loan against property is secured by a property you own, so amounts can be larger and tenures longer, but the property is at risk if repayments stop. A personal loan is unsecured, usually smaller and shorter." },
    { q: "What should I compare between two loan offers?", a: "Look at the interest rate, processing fees, prepayment charges, tenure and the total amount repaid, not only the monthly instalment. Rates and limits vary by lender, so compare actual offers." },
    { q: "Which fits a short-term need?", a: "For a smaller, short-term need, a personal loan avoids putting a property at risk. For a large amount over a long period, a loan against property may cost less per year, but only if repayment is comfortably affordable." },
  ],
  "how-to-improve-cibil-score-before-home-loan": [
    { q: "How can I improve my credit score before a home loan?", a: "Check your credit report first, fix any errors, pay every EMI and card bill on time, keep card use well below the limit and avoid applying for several loans at once. A score responds to months of behaviour, so start early." },
    { q: "What do I do if my credit report has a mistake?", a: "Raise a dispute with the bureau and with the lender that reported it, and keep the reference number. Corrections take time, so do this early." },
    { q: "Is there a score that guarantees loan approval?", a: "No. A higher score generally helps, but each lender sets its own rules and also looks at income and obligations." },
  ],
  "improve-loan-approval-chances": [
    { q: "Why do loan applications get rejected?", a: "Most rejections come down to a few fixable issues: a low credit score, existing EMIs that take too much of your income, and incomplete or mismatched paperwork." },
    { q: "How much of my income can go to EMIs?", a: "Lenders typically want total EMIs, including the new loan, to stay under about 40 to 50 percent of monthly income. Existing car loan and credit card EMIs count toward that limit." },
    { q: "Should I apply to many lenders at once?", a: "No. Each application triggers a hard inquiry on your credit report, and several in a short window can lower your score. It is better to compare lenders first and apply to the one or two most likely to approve." },
  ],
  "home-loan-balance-transfer-explained": [
    { q: "What is a home loan balance transfer?", a: "It moves your outstanding loan to a new lender, usually to get a lower interest rate or better terms. The new lender pays off the old one and you repay the new lender from then on." },
    { q: "What does a balance transfer cost?", a: "Look for the new lender's processing fee, any prepayment or foreclosure charge from the old lender, legal and valuation charges and any stamp duty on the new loan documents. Add them up before deciding." },
    { q: "When does a balance transfer help?", a: "It tends to help when the rate gap is meaningful, a large part of the tenure remains and the balance is high. Near the end of a loan, most of each EMI already goes to principal, so a switch saves little." },
  ],
  "msme-business-loan-documents-eligibility": [
    { q: "What do lenders look at for a small business loan?", a: "The age of the business, turnover and profit, bank statements, existing loans and repayment record, and the owner's credit record. Some loans are secured against property or equipment, and unsecured loans usually mean stricter checks." },
    { q: "What documents are asked for a business loan?", a: "Identity and address proof of the owner, business registration such as GST registration or a shop licence, bank statements, income tax returns and financial statements, details of existing loans and, for a secured loan, asset papers. The list varies by lender." },
    { q: "What causes delays in business loan approval?", a: "Mismatched names or addresses across documents, missing bank statements and unexplained large transactions. Keep business and personal records consistent and clear overdue amounts first." },
  ],
};
