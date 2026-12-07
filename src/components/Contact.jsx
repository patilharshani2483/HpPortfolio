import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquareText,
  RotateCcw,
} from 'lucide-react'
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData'

const EMAILJS_SERVICE_ID = 'service_6v3lbrk'
const EMAILJS_TEMPLATE_ID = 'template_va480oh'
const EMAILJS_PUBLIC_KEY = 'whBP89HfeBtBa-URy'

const CONTACT_ITEMS = [
  {
    icon: Mail,
    title: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    icon: Phone,
    title: 'Phone',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/\s+/g, '')}`,
  },
  {
    icon: MapPin,
    title: 'Location',
    value: PROFILE.location,
    href: null,
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState(null)
  const [sentReceipt, setSentReceipt] = useState(null)

  useEffect(() => {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
  }, [])

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
    if (status) setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const name = formData.name.trim()
    const email = formData.email.trim()
    const message = formData.message.trim()

    if (!name || !email || !message) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, and message.',
      })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      })
      return
    }

    setIsSending(true)
    setStatus(null)

    try {
      const sendPromise = emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          name,
          email,
          reply_to: email,
          to_name: PROFILE.name,
          message,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      )

      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timed out')), 8000)
      })

      await Promise.race([sendPromise, timeoutPromise])

      setSentReceipt({
        senderName: name,
        senderEmail: email,
        message,
        sentAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
      setStatus({
        type: 'success',
        text: 'Message sent successfully!',
      })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      const reason = error?.text || error?.message
      setStatus({
        type: 'error',
        text: reason
          ? `Could not send right now (${reason}). Use the Email App option below for instant sending.`
          : 'Could not send via EmailJS right now. Use the Email App option below.',
      })
    } finally {
      setIsSending(false)
    }
  }

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  )}`

  return (
    <section
      id="contact"
      className="relative py-8 md:py-10 px-5 sm:px-6 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.12 }}
          className="text-center mb-7 md:mb-9"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 mb-4">
            <Sparkles size={16} />
            <span className="uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
              Get In Touch
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-white/80 text-base sm:text-lg leading-relaxed">
            Open for internships, freelance projects, collaborations, and
            full-time opportunities. Let&apos;s build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Left Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.12 }}
            className="relative overflow-hidden rounded-3xl md:rounded-[2.5rem] glass-panel p-6 sm:p-10 md:p-12"
          >
            <div className="hidden sm:flex absolute top-8 right-8 w-14 h-14 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 items-center justify-center">
              <ArrowUpRight className="text-cyan-400" size={24} />
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-extrabold mb-5 leading-tight pr-0 sm:pr-16 text-white">
              Let&apos;s Create{' '}
              <span className="text-cyan-400">Something Great</span>
            </h3>

            <p className="text-white/80 leading-relaxed text-base sm:text-lg mb-10">
              I&apos;m passionate about building modern web experiences and
              collaborating on impactful digital products. Feel free to reach
              out anytime.
            </p>

            <div className="space-y-5">
              {CONTACT_ITEMS.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-5 rounded-3xl border border-white/15 bg-white/[0.03] p-4 sm:p-5 hover:border-cyan-400/40 transition-colors duration-200">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-400 flex items-center justify-center">
                      <Icon size={26} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-cyan-300 text-xs sm:text-sm font-medium mb-1">
                        {item.title}
                      </p>
                      <h4 className="text-base sm:text-lg font-semibold text-white truncate">
                        {item.value}
                      </h4>
                    </div>
                  </div>
                )

                return item.href ? (
                  <a key={item.title} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.title}>{content}</div>
                )
              })}
            </div>

            <div className="flex gap-4 sm:gap-5 mt-10 flex-wrap">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:bg-cyan-400/15 hover:border-cyan-400/45 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-200"
                  >
                    <Icon size={22} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Right Form / Reply Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.12 }}
            className="relative overflow-hidden rounded-3xl md:rounded-[2.5rem] glass-panel p-6 sm:p-10 md:p-12"
          >
            <AnimatePresence mode="wait">
              {sentReceipt ? (
                <motion.div
                  key="reply-card"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs sm:text-sm font-semibold mb-5">
                      <CheckCircle2 size={16} />
                      Delivered at {sentReceipt.sentAt}
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                      Thank You,{' '}
                      <span className="text-cyan-400">
                        {sentReceipt.senderName}!
                      </span>
                    </h3>

                    {/* Reply Preview Box */}
                    <div className="mt-5 rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.08] p-5 space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-cyan-400 text-black font-display text-xs font-extrabold flex items-center justify-center">
                          HP
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            Reply from {PROFILE.name}
                          </p>
                          <p className="text-xs text-cyan-300">
                            {PROFILE.email}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                        &ldquo;Hi {sentReceipt.senderName}, thank you for reaching
                        out! I&apos;ve received your message and will reply to{' '}
                        <span className="text-cyan-300 font-semibold">
                          {sentReceipt.senderEmail}
                        </span>{' '}
                        shortly.&rdquo;
                      </p>
                    </div>

                    {/* Sent Message Summary */}
                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/50 p-4">
                      <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/60 font-semibold mb-1.5">
                        <MessageSquareText size={13} className="text-cyan-400" />
                        Your Sent Message
                      </p>
                      <p className="text-sm text-white/80 line-clamp-4">
                        {sentReceipt.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSentReceipt(null)
                      setStatus(null)
                    }}
                    className="w-full py-4 rounded-2xl border border-cyan-400/35 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 font-bold flex items-center justify-center gap-2.5 transition-colors"
                  >
                    <RotateCcw size={17} />
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold mb-2 text-white">
                      Send a <span className="text-cyan-400">Message</span>
                    </h3>
                    <p className="text-sm sm:text-base text-white/80">
                      Fill out the form and I&apos;ll get back to you soon.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block mb-2 text-sm text-white font-medium"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full p-4 rounded-2xl bg-black/80 border border-white/15 text-white placeholder:text-white/40 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block mb-2 text-sm text-white font-medium"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full p-4 rounded-2xl bg-black/80 border border-white/15 text-white placeholder:text-white/40 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block mb-2 text-sm text-white font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      className="w-full p-4 rounded-2xl bg-black/80 border border-white/15 text-white placeholder:text-white/40 outline-none resize-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 transition-all duration-200"
                    />
                  </div>

                  {status && status.type === 'error' && (
                    <div
                      role="status"
                      className="flex flex-col gap-2 px-4 py-3.5 rounded-2xl border bg-rose-500/10 border-rose-400/35 text-rose-300 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <AlertCircle size={18} className="shrink-0" />
                        <span>{status.text}</span>
                      </div>
                      <a
                        href={mailtoFallback}
                        className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 ml-7"
                      >
                        <Mail size={13} />
                        Open in Email App ({PROFILE.email})
                      </a>
                    </div>
                  )}

                  <button
                    disabled={isSending}
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-cyan-400 text-black font-bold flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(34,211,238,0.28)] hover:bg-cyan-300 hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={19} className="animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={19} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
