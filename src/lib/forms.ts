import { CONTACT_INFO } from '../config/site.ts';
import { escapeHtml } from './html.ts';

export type FormPreset = 'contact' | 'volunteer' | 'donate' | 'membership';

export interface WordPressFormSubmission {
  readonly formType: FormPreset;
  readonly fullName: string;
  readonly email: string;
  readonly phone?: string;
  readonly topic?: string;
  readonly membershipTier?: string;
  readonly message: string;
  readonly pageUrl: string;
  readonly submittedAt: string;
}

export function getFormEndpoint(): string {
  return (
    import.meta.env.PUBLIC_WORDPRESS_FORM_ENDPOINT ||
    'https://wp.bd-chaf.com/wp-json/chaf/v1/contact'
  );
}

export function buildMailtoFallback(payload: WordPressFormSubmission): string {
  const subjectMap: Record<FormPreset, string> = {
    contact: 'CHAF Website Inquiry',
    volunteer: 'CHAF Volunteer / Clinical Internship Inquiry',
    donate: 'CHAF Donor Coordination Inquiry',
    membership: 'CHAF Membership Application',
  };

  const lines = [
    `Form Type: ${subjectMap[payload.formType]}`,
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : '',
    payload.topic ? `Area / Focus: ${payload.topic}` : '',
    payload.membershipTier ? `Membership Tier: ${payload.membershipTier}` : '',
    '',
    'Message:',
    payload.message,
  ].filter(Boolean);

  const subject = encodeURIComponent(`${subjectMap[payload.formType]} — ${payload.fullName}`);
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
}

export function bindInquiryForms(
  root: ParentNode,
  onSuccessNavigate: (path: string) => void,
): void {
  const forms = root.querySelectorAll<HTMLFormElement>('form[data-chaf-form]');

  for (const form of forms) {
    const preset = (form.dataset.chafForm as FormPreset | undefined) ?? 'contact';
    const statusBox = form.querySelector<HTMLDivElement>('[data-form-status]');
    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        'input:not([type="hidden"]):not([tabindex="-1"]), select, textarea',
      ),
    );

    const setFieldError = (
      control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      message: string,
    ): void => {
      const errorId = control.getAttribute('aria-describedby');
      const errorEl = errorId ? form.querySelector<HTMLElement>(`#${CSS.escape(errorId)}`) : null;
      if (message) {
        control.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
      } else {
        control.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    };

    const validateControl = (
      control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    ): string => {
      if (control.type === 'radio') return '';
      const trimmed = control.value.trim();
      if (control.required && !trimmed) {
        return 'This field is required.';
      }
      if (control.type === 'email' && trimmed) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
          return 'Please enter a valid email address (for example, name@example.com).';
        }
      }
      return '';
    };

    for (const control of controls) {
      let touched = false;
      control.addEventListener('blur', () => {
        touched = true;
        setFieldError(control, validateControl(control));
      });
      control.addEventListener('input', () => {
        if (touched || control.getAttribute('aria-invalid') === 'true') {
          setFieldError(control, validateControl(control));
        }
      });
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const honeypot = form.querySelector<HTMLInputElement>('input[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      let firstInvalid: HTMLElement | null = null;
      for (const control of controls) {
        const errorMsg = validateControl(control);
        setFieldError(control, errorMsg);
        if (errorMsg && !firstInvalid) {
          firstInvalid = control;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (statusBox) {
          statusBox.className = 'form-status form-status--error';
          statusBox.hidden = false;
          statusBox.textContent = 'Please review the highlighted fields before submitting.';
        }
        return;
      }

      const data = new FormData(form);
      const payload: WordPressFormSubmission = {
        formType: preset,
        fullName: String(data.get('fullName') ?? '').trim(),
        email: String(data.get('email') ?? '').trim(),
        phone: String(data.get('phone') ?? '').trim() || undefined,
        topic: String(data.get('topic') ?? '').trim() || undefined,
        membershipTier: String(data.get('membershipTier') ?? '').trim() || undefined,
        message: String(data.get('message') ?? '').trim(),
        pageUrl: window.location.href,
        submittedAt: new Date().toISOString(),
      };

      const originalLabel = submitBtn?.textContent ?? 'Send Message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (statusBox) {
        statusBox.hidden = true;
        statusBox.textContent = '';
      }

      try {
        const response = await fetch(getFormEndpoint(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        onSuccessNavigate('/thankyou/');
      } catch {
        const mailtoHref = buildMailtoFallback(payload);
        if (statusBox) {
          statusBox.className = 'form-status form-status--error';
          statusBox.hidden = false;
          statusBox.innerHTML = `
            <strong>Direct WordPress mail gateway is not connected yet.</strong>
            <span>Your inquiry details are ready—you can send them directly to our Dhaka coordination team via email or call ${escapeHtml(CONTACT_INFO.phoneDisplay)}.</span>
            <div>
              <a class="btn btn--secondary btn--sm" href="${escapeHtml(mailtoHref)}">
                Open Pre-Filled Email to ${escapeHtml(CONTACT_INFO.email)}
              </a>
            </div>
          `;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }
}
