import { Info } from "lucide-react";
import { contactCopy } from "@content/pages";

const field =
  "border-line text-ink placeholder:text-muted/70 focus:border-accent focus:ring-accent/20 mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base outline-none focus:ring-4";
const label = "text-ink text-sm font-medium";

/**
 * Consultation request form. Layout only for now: submission is switched off until the
 * contact flow (email delivery and spam protection) is built.
 */
export function ContactForm() {
  const { form } = contactCopy;
  return (
    <form
      id="consultation"
      aria-labelledby="consultation-title"
      aria-describedby="form-status"
      className="border-line rounded-2xl border bg-white p-6 shadow-sm sm:p-10"
    >
      <h2 id="consultation-title" className="text-2xl font-semibold sm:text-3xl">
        {form.title}
      </h2>
      <p
        id="form-status"
        className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
      >
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        {form.notLive}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={field}
          />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone <span className="text-muted font-normal">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Company <span className="text-muted font-normal">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={label}>
            Service needed
          </label>
          <select id="service" name="service" defaultValue="" className={field}>
            <option value="" disabled>
              Choose a service
            </option>
            {form.serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea id="message" name="message" rows={5} className={field} />
        </div>
      </div>
      <button
        type="submit"
        disabled
        className="bg-brand mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {form.submit}
      </button>
    </form>
  );
}
