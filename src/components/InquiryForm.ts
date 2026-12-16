import type { FormPreset } from '../lib/forms.ts';
import { escapeHtml } from '../lib/html.ts';

interface InquiryFormOptions {
  readonly preset: FormPreset;
  readonly heading?: string;
  readonly lead?: string;
  readonly submitLabel?: string;
  readonly idPrefix?: string;
}

const PRESET_TOPICS: Record<FormPreset, { label: string; options: readonly string[] } | null> = {
  contact: {
    label: 'How Can We Help?',
    options: [
      'Patient Referral / Free Cleft Surgery Inquiry',
      'General Question',
      'Hospital or NGO Partnership',
      'Media / Goodwill Inquiries',
    ],
  },
  volunteer: {
    label: 'Clinical Specialty or Role',
    options: [
      'Pediatric / Plastic Surgeon',
      'Speech-Language Therapist',
      'Clinical Nutritionist',
      'Nurse / Perioperative Care',
      'Physical / Occupational Therapist',
      'Medical Intern / Translator Support',
    ],
  },
  donate: {
    label: 'Contribution Focus',
    options: [
      'Overseas Donor Wire Coordination',
      'Sponsor Free Cleft Surgeries',
      'Community Fundraising Campaign',
      'Corporate or Institutional Grant',
    ],
  },
  membership: null,
};

export function renderInquiryForm(options: InquiryFormOptions): string {
  const {
    preset,
    heading = 'Send Us a Message',
    lead = 'Complete the form below and our Dhaka coordination team will respond promptly.',
    submitLabel = 'Send Message',
    idPrefix = `chaf-${preset}`,
  } = options;

  const topicConfig = PRESET_TOPICS[preset];
  const membershipRadios =
    preset === 'membership'
      ? `
        <fieldset class="radio-fieldset">
          <legend>Preferred Membership Category <span class="field__required" aria-hidden="true">*</span></legend>
          <label class="radio-option">
            <input type="radio" name="membershipTier" value="General Member (BDT 100/month)" checked />
            <span><strong>General Member</strong> — BDT 100/month (voting member, citizens of Bangladesh)</span>
          </label>
          <label class="radio-option">
            <input type="radio" name="membershipTier" value="Life Member (BDT 10,000 minimum)" />
            <span><strong>Life Member</strong> — Minimum contribution of BDT 10,000</span>
          </label>
          <label class="radio-option">
            <input type="radio" name="membershipTier" value="Patron" />
            <span><strong>Patron</strong> — Distinguished individual or institutional supporter</span>
          </label>
          <label class="radio-option">
            <input type="radio" name="membershipTier" value="Volunteer Member (No Admission Fee)" />
            <span><strong>Volunteer Member</strong> — Committed active supporter (no admission fee)</span>
          </label>
        </fieldset>
      `
      : '';

  const topicSelect = topicConfig
    ? `
      <div class="field">
        <label class="field__label" for="${idPrefix}-topic">${escapeHtml(topicConfig.label)}</label>
        <select class="field__control" id="${idPrefix}-topic" name="topic">
          ${topicConfig.options
            .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
            .join('')}
        </select>
      </div>
    `
    : '';

  const messageLabel =
    preset === 'volunteer'
      ? 'Qualifications, Availability & Background'
      : preset === 'donate'
        ? 'Donation or Fundraising Details'
        : preset === 'membership'
          ? 'Why You Would Like to Join CHAF'
          : 'Message';

  return `
    <div class="form-card">
      <div style="display: grid; gap: 0.5rem;">
        <h2 id="${idPrefix}-heading">${escapeHtml(heading)}</h2>
        <p style="color: var(--color-text-muted);">${escapeHtml(lead)}</p>
      </div>

      <form
        class="form-grid"
        data-chaf-form="${escapeHtml(preset)}"
        aria-labelledby="${idPrefix}-heading"
        novalidate
      >
        <div class="visually-hidden" aria-hidden="true">
          <label for="${idPrefix}-website">Leave this field empty</label>
          <input type="text" id="${idPrefix}-website" name="website_url" tabindex="-1" autocomplete="off" />
        </div>

        <div class="form-row">
          <div class="field">
            <label class="field__label" for="${idPrefix}-name">
              Full Name <span class="field__required" aria-hidden="true">*</span>
            </label>
            <input
              class="field__control"
              type="text"
              id="${idPrefix}-name"
              name="fullName"
              autocomplete="name"
              required
              aria-describedby="${idPrefix}-name-error"
              placeholder="Dr. Ayesha Rahman"
            />
            <span class="field__error" id="${idPrefix}-name-error" aria-live="polite"></span>
          </div>

          <div class="field">
            <label class="field__label" for="${idPrefix}-email">
              Email Address <span class="field__required" aria-hidden="true">*</span>
            </label>
            <input
              class="field__control"
              type="email"
              id="${idPrefix}-email"
              name="email"
              autocomplete="email"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              required
              aria-describedby="${idPrefix}-email-error"
              placeholder="name@example.com"
            />
            <span class="field__error" id="${idPrefix}-email-error" aria-live="polite"></span>
          </div>
        </div>

        <div class="form-row">
          <div class="field">
            <label class="field__label" for="${idPrefix}-phone">Phone / WhatsApp Number</label>
            <input
              class="field__control"
              type="tel"
              id="${idPrefix}-phone"
              name="phone"
              autocomplete="tel"
              placeholder="+880 1XXX-XXXXXX"
            />
          </div>
          ${topicSelect}
        </div>

        ${membershipRadios}

        <div class="field">
          <label class="field__label" for="${idPrefix}-message">
            ${escapeHtml(messageLabel)} <span class="field__required" aria-hidden="true">*</span>
          </label>
          <textarea
            class="field__control"
            id="${idPrefix}-message"
            name="message"
            required
            aria-describedby="${idPrefix}-message-error"
            placeholder="Share patient details, questions, or how you would like to connect..."
          ></textarea>
          <span class="field__error" id="${idPrefix}-message-error" aria-live="polite"></span>
        </div>

        <div class="form-status" data-form-status role="status" aria-live="polite" hidden></div>

        <div>
          <button class="btn btn--primary" type="submit">${escapeHtml(submitLabel)}</button>
        </div>
      </form>
    </div>
  `;
}
