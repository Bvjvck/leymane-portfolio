import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, CheckCircle2, Loader2 } from 'lucide-react'
import { quote } from '../data/content'
import { EMAILJS_CONFIG } from '../config/emailjs'
import { Reveal } from './ui'

const { projectTypes, budgets, timelines } = quote

const initialForm = {
  name: '',
  email: '',
  projectType: projectTypes[0],
  budget: budgets[0],
  timeline: timelines[0],
  message: '',
}

export default function Devis() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Merci de renseigner votre nom, votre email et une description du projet.')
      return
    }
    setError('')
    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          name: form.name,
          email: form.email,
          project_type: form.projectType,
          budget: form.budget,
          timeline: form.timeline,
          message: form.message,
        },
        EMAILJS_CONFIG.publicKey,
      )
      setStatus('sent')
    } catch (err) {
      console.error('Erreur EmailJS :', err)
      setStatus('failed')
      setError("L'envoi a échoué. Vérifiez votre connexion ou réessayez dans un instant.")
    }
  }

  return (
    <section id="devis" data-sheet className="relative bg-paper">
      <div className="py-20 container-page sm:py-24">
      <div className="flex flex-wrap items-start gap-12">
        <Reveal className="flex flex-col gap-3.5 flex-[1_1_300px]">
          <p className="eyebrow">// devis</p>
          <h2 className="heading">Un projet en tête ?</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Décrivez-le en quelques lignes : type d'application, budget, délai. Je reviens vers vous avec une
            estimation gratuite sous 48h.
          </p>
        </Reveal>

        <Reveal className="flex-[1.4_1_460px] min-w-0 p-6 sm:p-8 bg-white border rounded-3xl border-line">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                role="status"
                className="flex flex-col items-center gap-4 py-10 text-center"
              >
                <CheckCircle2 size={44} className="text-mint" />
                <h3 className="text-2xl font-bold font-display">Demande envoyée !</h3>
                <p className="max-w-sm text-muted">
                  Merci {form.name.split(' ')[0]}, votre demande est bien arrivée. Je reviens vers vous sous 48h.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setStatus('idle')
                  }}
                  className="py-2 mt-2 font-mono text-sm text-accent hover:text-accent-dark"
                >
                  ← faire une nouvelle demande
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-[18px] sm:grid-cols-2"
              >
                <Field label="Votre nom">
                  <input type="text" autoComplete="name" value={form.name} onChange={update('name')} placeholder="Ex : Aïcha Koné" className="input" />
                </Field>
                <Field label="Votre email">
                  <input type="email" autoComplete="email" value={form.email} onChange={update('email')} placeholder="Ex : aicha@exemple.com" className="input" />
                </Field>
                <Field label="Type de projet">
                  <select value={form.projectType} onChange={update('projectType')} className="input">
                    {projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Budget estimé">
                  <select value={form.budget} onChange={update('budget')} className="input">
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Délai souhaité" className="sm:col-span-2">
                  <select value={form.timeline} onChange={update('timeline')} className="input">
                    {timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Décrivez votre projet" className="sm:col-span-2">
                  <textarea
                    value={form.message}
                    onChange={update('message')}
                    rows={4}
                    placeholder="Objectif, fonctionnalités attendues, sites ou apps que vous aimez…"
                    className="resize-y input"
                  />
                </Field>

                {error && (
                  <p role="alert" className="text-sm font-medium sm:col-span-2 text-[#B42318]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  data-magnetic
                  className="sm:col-span-2 btn-accent py-4 text-base rounded-[14px] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Envoyer ma demande
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
      </div>
    </section>
  )
}

function Field({ label, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-medium ${className}`}>
      {label}
      {children}
    </label>
  )
}
