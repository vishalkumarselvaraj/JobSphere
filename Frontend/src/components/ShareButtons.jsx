import { useState } from 'react'
import { Share2, Copy, Check, MessageCircle } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'

export default function ShareButtons({ job }) {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const url = window.location.href
  const text = `${job.title} at ${job.company}${job.location ? ` (${job.location})` : ''} - JobSphere`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      el.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const native = async () => {
    try {
      await navigator.share({ title: text, url })
    } catch {
      /* user cancelled */
    }
  }

  const btn = 'inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-sm font-medium text-ink-2 hover:bg-surface-2'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted">{t('job.share')}:</span>
      <a className={btn} href={`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`} target="_blank" rel="noreferrer">
        <MessageCircle size={15} /> WhatsApp
      </a>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">
        <Share2 size={15} /> LinkedIn
      </a>
      <button type="button" className={btn} onClick={copy}>
        {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? t('job.copied') : t('job.copy')}
      </button>
      {typeof navigator !== 'undefined' && navigator.share && (
        <button type="button" className={btn} onClick={native} aria-label={t('job.share')}>
          <Share2 size={15} />
        </button>
      )}
    </div>
  )
}
