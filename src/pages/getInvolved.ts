import { renderInquiryForm } from '../components/InquiryForm.ts';
import { BANK_DONATION_INFO, CONTACT_INFO } from '../config/site.ts';
import { HOMEPAGE_MEDIA } from '../data/programs.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon } from '../lib/icons.ts';
import { renderPageHero } from './shared.ts';

export function renderGetInvolvedHubPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Take Action',
      title: 'Get Involved With CHAF',
      lead: 'Support free cleft lip and palate care through direct donations, medical volunteering, community fundraising, or foundation membership.',
      breadcrumbs: [{ label: 'Get Involved' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--3">
          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('volunteer_activism', { size: 22 })}</div>
              <span class="eyebrow">Direct Giving</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Donate</h2>
              <p>Contribute via direct bank transfer in Dhaka or coordinate an overseas donation with our team.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--primary btn--sm" href="/donate/">Donation Details</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('stethoscope', { size: 22 })}</div>
              <span class="eyebrow">Medical &amp; Allied Health</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Volunteer or Intern</h2>
              <p>Physicians, surgeons, nurses, speech therapists, and nutritionists welcome for clinical rotations (2-week minimum).</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--primary btn--sm" href="/volunteer-or-intern/">Apply to Volunteer</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('campaign', { size: 22 })}</div>
              <span class="eyebrow">Community Action</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Fundraise</h2>
              <p>Host a school drive, sporting challenge, or crowdfunding campaign with proceeds dedicated to patient care.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--secondary btn--sm" href="/fundraise/">Start Fundraising</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('groups', { size: 22 })}</div>
              <span class="eyebrow">Foundation Governance</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Membership</h2>
              <p>Join as a General Member, Life Member, Patron, or Volunteer Member to support CHAF’s mission long term.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--secondary btn--sm" href="/membership/">View Membership Tiers</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('work', { size: 22 })}</div>
              <span class="eyebrow">Careers</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Job Opportunity</h2>
              <p>Check current employment announcements and submit a general expression of interest to our Dhaka office.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--secondary btn--sm" href="/job-opportunity/">View Openings</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function renderDonatePage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Support Free Healthcare',
      title: 'Donate to Child Health Awareness Foundation',
      lead: 'Every contribution—large or small—directly sustains free cleft lip and palate surgeries, medicines, nutritional supplements, and maternal-child care across Bangladesh.',
      breadcrumbs: [{ label: 'Get Involved', href: '/get-involved/' }, { label: 'Donate' }],
    })}

    <section class="section">
      <div class="container">
        <div class="split" style="align-items: start;">
          <div class="split__body">
            <div class="media-frame">
              <img
                src="${escapeHtml(HOMEPAGE_MEDIA.childCarePhoto)}"
                alt="Child supported through CHAF free cleft care program"
              />
            </div>

            <div class="callout">
              <h2 class="heading-with-icon">${renderIcon('account_balance', { size: 24 })}<span>Direct Bank Deposit Details</span></h2>
              <p><strong>Account Name:</strong> ${escapeHtml(BANK_DONATION_INFO.accountName)}</p>
              <p><strong>Bank:</strong> ${escapeHtml(BANK_DONATION_INFO.bankName)}</p>
              <p><strong>Branch:</strong> ${escapeHtml(BANK_DONATION_INFO.branch)}</p>
              <p><strong>Account Number:</strong> <code>${escapeHtml(BANK_DONATION_INFO.accountNumber)}</code></p>
              <p>${escapeHtml(BANK_DONATION_INFO.overseasNote)}</p>
            </div>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'donate',
              heading: 'Donor & Overseas Wire Inquiry',
              lead: 'Planning a contribution from abroad or sponsoring surgical care? Reach our finance team before initiating a transfer.',
              submitLabel: 'Submit Donor Inquiry',
              idPrefix: 'donate-form',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFundraisePage(): string {
  const ideas = [
    'Organize a giving circle with friends focused on maternal and child health.',
    'Launch a dedicated peer-to-peer crowdfunding campaign.',
    'Dedicate a charity run, tournament, or sporting event.',
    'Host a student fundraiser on your school or university campus (eligible for community service hours).',
    'Organize a benefit dinner, concert, or community gathering with proceeds directed to CHAF.',
    'Set up a CHAF educational booth or awareness table at local events.',
  ];

  return `
    ${renderPageHero({
      eyebrow: 'Community Fundraising',
      title: 'Fundraise for CHAF',
      lead: 'There is no age requirement, financial minimum, or fixed commitment—only a willingness to rally your community around healthier mothers and children.',
      breadcrumbs: [{ label: 'Get Involved', href: '/get-involved/' }, { label: 'Fundraise' }],
    })}

    <section class="section">
      <div class="container">
        <div class="split" style="align-items: start;">
          <div class="split__body">
            <h2>Ways to Fundraise</h2>
            <p>
              Whether you are a student earning community service hours or an organization rallying
              supporters, your grassroots campaign helps fund surgeries, nutrition, and speech therapy.
            </p>
            <ul class="check-list">
              ${ideas
                .map(
                  (idea) => `
                    <li>
                      <span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span>
                      <span>${escapeHtml(idea)}</span>
                    </li>
                  `,
                )
                .join('')}
            </ul>
            <div class="callout callout--neutral">
              <h3>Dhaka Fundraising Desk</h3>
              <p>${escapeHtml(CONTACT_INFO.streetAddress)}, ${escapeHtml(CONTACT_INFO.city)}-${escapeHtml(CONTACT_INFO.postalCode)}</p>
              <p><a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a> &middot; <a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a></p>
            </div>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'donate',
              heading: 'Share Your Fundraising Idea',
              lead: 'Tell us about your planned event or campus drive and our team will help you get started.',
              submitLabel: 'Send Fundraising Plan',
              idPrefix: 'fundraise-form',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderVolunteerPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Medical & Allied Health Fellowship',
      title: 'Volunteer or Intern With CHAF',
      lead: 'CHAF welcomes qualified pediatric surgeons, plastic surgeons, nurses, speech-language therapists, nutritionists, and allied health specialists to join our care teams in Bangladesh.',
      breadcrumbs: [
        { label: 'Get Involved', href: '/get-involved/' },
        { label: 'Volunteer or Intern' },
      ],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2" style="margin-block-end: 3rem;">
          <article class="card">
            <span class="eyebrow">Requirements</span>
            <div class="card__body">
              <h2 class="card__title">Eligibility &amp; Documentation</h2>
              <ul class="check-list">
                <li><span class="check-list__mark" aria-hidden="true">1</span><span>Minimum commitment of 2 weeks.</span></li>
                <li><span class="check-list__mark" aria-hidden="true">2</span><span>Qualified physician or licensed allied health specialist (speech therapist, nutritionist, nurse, physical/occupational therapist).</span></li>
                <li><span class="check-list__mark" aria-hidden="true">3</span><span>English proficiency (volunteers arrange their own accommodation and local transport).</span></li>
                <li><span class="check-list__mark" aria-hidden="true">4</span><span>Required application documents: Curriculum Vitae, degree/specialization certificates, home-country registration certificate, and two passport photographs.</span></li>
              </ul>
            </div>
            <div class="card__footer"></div>
          </article>

          <article class="card">
            <span class="eyebrow">Schedule &amp; Certification</span>
            <div class="card__body">
              <h2 class="card__title">Program Details</h2>
              <ul class="check-list">
                <li><span class="check-list__mark" aria-hidden="true">1</span><span>Standard office hours run 9:00 AM – 5:00 PM, with flexible scheduling to allow time for regional travel.</span></li>
                <li><span class="check-list__mark" aria-hidden="true">2</span><span>Visiting physicians and nurses may participate in evening and night cleft surgery sessions and post-operative follow-ups.</span></li>
                <li><span class="check-list__mark" aria-hidden="true">3</span><span>Upon completion, volunteers receive an official Certificate and Letter Confirming Participation.</span></li>
              </ul>
            </div>
            <div class="card__footer"></div>
          </article>
        </div>

        <div class="split" style="align-items: start;">
          <div class="split__body">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-list">
              <details class="faq-item" open>
                <summary>Which specialists is CHAF seeking?</summary>
                <p>CHAF continually welcomes pediatric surgeons, plastic surgeons, nurses, speech-language therapists, physical and occupational therapists, and clinical nutritionists dedicated to cleft care.</p>
              </details>
              <details class="faq-item">
                <summary>What is the climate like in Bangladesh?</summary>
                <p>Bangladesh has a tropical monsoon climate featuring a warm, rainy monsoon summer and a dry, mild winter season.</p>
              </details>
              <details class="faq-item">
                <summary>Can I qualify if I do not speak Bangla?</summary>
                <p>Yes. Head-office staff communicate fluently in English. For clinical fieldwork, CHAF can arrange translator services on request (interns cover translator, food, and accommodation expenses).</p>
              </details>
            </div>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'volunteer',
              heading: 'Volunteer & Internship Application Inquiry',
              lead: 'Introduce your clinical background and preferred dates below—our Dhaka team will follow up with document submission instructions.',
              submitLabel: 'Submit Volunteer Inquiry',
              idPrefix: 'volunteer-form',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderMembershipPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Foundation Membership',
      title: 'Membership & Governance',
      lead: 'Become part of Child Health Awareness Foundation’s permanent community of citizens, patrons, and dedicated volunteers.',
      breadcrumbs: [{ label: 'Get Involved', href: '/get-involved/' }, { label: 'Membership' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2" style="margin-block-end: 3rem;">
          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('groups', { size: 22 })}</div>
              <span class="eyebrow">BDT 100 / Month</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">General Members</h2>
              <p>Open to citizens of Bangladesh admitted by the Executive Committee (including founding signatories). General Members hold one vote each, provided subscription dues are current within a two-year window.</p>
            </div>
            <div class="card__footer"></div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('workspace_premium', { size: 22 })}</div>
              <span class="eyebrow">BDT 10,000 Minimum</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Life Members</h2>
              <p>Individuals committed to CHAF’s constitution and humanitarian objectives who make a minimum one-time contribution of BDT 10,000.</p>
            </div>
            <div class="card__footer"></div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('handshake', { size: 22 })}</div>
              <span class="eyebrow">Distinguished Supporters</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Patrons</h2>
              <p>Eminent individuals, associations, or partner institutions invited by the Executive Committee to champion CHAF’s mission (non-voting).</p>
            </div>
            <div class="card__footer"></div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('volunteer_activism', { size: 22 })}</div>
              <span class="eyebrow">No Admission Fee</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Volunteer Members</h2>
              <p>Committed individuals admitted by the Executive Committee to support outreach and operations without an admission fee (non-voting).</p>
            </div>
            <div class="card__footer"></div>
          </article>
        </div>

        <div class="split" style="align-items: start;">
          <div class="split__body">
            <h2>Transparency &amp; Fund Stewardship</h2>
            <p>
              CHAF maintains an official member register open for inspection during working hours
              (9:30 AM – 4:30 PM) at the Dhaka head office upon formal notice.
            </p>
            <p>
              Reserves not required for immediate operational liabilities are prudently held in
              government savings securities, bonds, or bank deposits at the discretion of the
              Executive Committee, and designated funds are strictly restricted to their stated
              purpose.
            </p>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'membership',
              heading: 'Apply for CHAF Membership',
              lead: 'Select your preferred membership tier and submit your details for Executive Committee review.',
              submitLabel: 'Submit Membership Application',
              idPrefix: 'membership-form',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderJobOpportunityPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Careers at CHAF',
      title: 'Job Opportunities',
      lead: 'Explore staff openings or clinical volunteering pathways with Child Health Awareness Foundation in Dhaka.',
      breadcrumbs: [
        { label: 'Get Involved', href: '/get-involved/' },
        { label: 'Job Opportunity' },
      ],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="callout" style="margin-block-end: 2.5rem;">
          <h2>Current Openings Notice</h2>
          <p>
            We do not have any open staff job postings at this time. Please check back for future
            announcements—we appreciate your interest in serving mothers and children with CHAF.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary btn--sm" href="/volunteer-or-intern/">Explore Clinical Volunteering</a>
            <a class="btn btn--secondary btn--sm" href="/contact-us/">Contact Dhaka Office</a>
          </div>
        </div>

        ${renderInquiryForm({
          preset: 'contact',
          heading: 'Submit a General Expression of Interest',
          lead: 'If you would like our team to keep your background on file for upcoming clinical or administrative roles, send us a note below.',
          submitLabel: 'Send Inquiry',
          idPrefix: 'jobs-inquiry',
        })}
      </div>
    </section>
  `;
}
