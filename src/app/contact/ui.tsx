'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';


interface ContactFormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage({ copy, children }: { copy: Record<string, string>; children: React.ReactNode }) {
  const router = useRouter();
  const [formState, setFormState] = useState<ContactFormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const mailtoLink = (() => {
    const subject = formState.subject && formState.subject.trim().length > 0 ? formState.subject : 'Contact';
    const body = `Nom: ${formState.fullName}\nEmail: ${formState.email}\n\n${formState.message}`;
    return `mailto:${copy.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  })();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: null, message: '' });

    if (!formState.fullName.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({ type: 'error', message: copy.champsObligatoires });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || copy.erreurServeur);
      }
      setStatus({ type: 'success', message: copy.confirmation });
      setFormState({ fullName: '', email: '', subject: '', message: '' });
      router.push('/merci');
    } catch (error: any) {
      setStatus({ type: 'error', message: error?.message || copy.erreur });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      {children}

      {/* Hero */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0 }}>{copy.titrePrincipal}</h1>
          <p style={{ margin: '8px 0 0' }}>{copy.texte}</p>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section">
        <div className="container grid-2">
          <div className="form-card">
            <form className="form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="fullName">{copy.libelle}</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="input"
                  placeholder={copy.exemple}
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  required
                  maxLength={120}
                />
              </div>

              <div className="field">
                <label htmlFor="email">{copy.libelle_2}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  placeholder={copy.exemple_2}
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  required
                  maxLength={254}
                />
              </div>

              <div className="field">
                <label htmlFor="subject">{copy.libelle_3}</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="input"
                  placeholder={copy.exemple_3}
                  value={formState.subject}
                  maxLength={200}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="message">{copy.libelle_4}</label>
                <textarea
                  id="message"
                  name="message"
                  className="textarea"
                  placeholder={copy.exemple_4}
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                  maxLength={5000}
                />
              </div>

              {status.type && (
                <div className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? copy.envoi : copy.envoyer}
                </button>
                <a className="btn btn-ghost" href={mailtoLink}>
                  {copy.bouton}
                </a>
              </div>
            </form>
          </div>

          <div className="map-card">
            <div className="map-embed">
              <iframe
                title={copy.titre}
                src={`https://www.google.com/maps?q=${encodeURIComponent(copy.localisation)}&output=embed`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="map-info">
              <p>{copy.texte_2}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
