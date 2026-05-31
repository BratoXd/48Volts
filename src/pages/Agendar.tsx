import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Button } from '../components/Button'

// ── Tipos ──────────────────────────────────────────────────────
interface Member {
  name: string
  instrument: string
}

interface FormState {
  band_name: string
  genre: string
  members: Member[]
  music_link: string
  social_instagram: string
  social_tiktok: string
  social_youtube: string
  audience_size: string
  preferred_dates: string
  num_songs: string
  willing_to_share: boolean
  contact_email: string
  contact_whatsapp: string
  referral_source: string
}

type DiscountStatus = 'idle' | 'loading' | 'valid' | 'invalid'
type SubmitStatus = 'idle' | 'loading' | 'error'

const EMPTY_FORM: FormState = {
  band_name: '',
  genre: '',
  members: [{ name: '', instrument: '' }],
  music_link: '',
  social_instagram: '',
  social_tiktok: '',
  social_youtube: '',
  audience_size: '',
  preferred_dates: '',
  num_songs: '',
  willing_to_share: false,
  contact_email: '',
  contact_whatsapp: '',
  referral_source: '',
}

// ── Helper fuera del componente (evita deps en useEffect) ──────
async function fetchDiscount(code: string): Promise<{ valid: boolean; percent: number }> {
  try {
    const { data, error } = await supabase.functions.invoke('validate-discount', {
      body: { code },
    })
    if (error || !data?.valid) return { valid: false, percent: 0 }
    return { valid: true, percent: data.percent as number }
  } catch {
    return { valid: false, percent: 0 }
  }
}

// ── Componente ─────────────────────────────────────────────────
export default function Agendar() {
  const [searchParams] = useSearchParams()

  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [discountCode, setDiscountCode] = useState('')
  const [discountPercent, setDiscountPercent] = useState(0)
  const [discountStatus, setDiscountStatus] = useState<DiscountStatus>('idle')
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})

  // Auto-validar código de URL al montar
  useEffect(() => {
    const code = searchParams.get('code')
    if (!code) return
    const upper = code.trim().toUpperCase()
    setDiscountCode(upper)
    setDiscountStatus('loading')
    fetchDiscount(upper).then(result => {
      if (result.valid) {
        setDiscountStatus('valid')
        setDiscountPercent(result.percent)
      } else {
        setDiscountStatus('invalid')
      }
    })
  }, [searchParams])

  // ── Helpers de estado ────────────────────────────────────────
  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  function updateMember(index: number, field: keyof Member, value: string) {
    setForm(prev => {
      const members = [...prev.members]
      members[index] = { ...members[index], [field]: value }
      return { ...prev, members }
    })
  }

  function addMember() {
    setForm(prev => ({ ...prev, members: [...prev.members, { name: '', instrument: '' }] }))
  }

  function removeMember(index: number) {
    setForm(prev => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }))
  }

  async function applyDiscount() {
    const code = discountCode.trim().toUpperCase()
    if (!code) return
    setDiscountStatus('loading')
    const result = await fetchDiscount(code)
    if (result.valid) {
      setDiscountStatus('valid')
      setDiscountPercent(result.percent)
      setDiscountCode(code)
    } else {
      setDiscountStatus('invalid')
      setDiscountPercent(0)
    }
  }

  // ── Validación ───────────────────────────────────────────────
  function validate(): boolean {
    const next: Record<string, string> = {}

    if (!form.band_name.trim()) {
      next.band_name = 'El nombre de la banda es requerido'
    }
    if (!form.contact_email.trim() && !form.contact_whatsapp.trim()) {
      next.contact = 'Incluye al menos un dato de contacto (email o WhatsApp)'
    }

    setErrors(next)

    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      document.getElementById(firstKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return false
    }
    return true
  }

  // ── Submit ───────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitStatus('loading')

    const { error } = await supabase.from('session_requests').insert({
      band_name: form.band_name.trim(),
      genre: form.genre.trim() || null,
      members: form.members.filter(m => m.name.trim() || m.instrument.trim()),
      music_link: form.music_link.trim() || null,
      social_links: {
        instagram: form.social_instagram.trim() || null,
        tiktok: form.social_tiktok.trim() || null,
        youtube: form.social_youtube.trim() || null,
      },
      audience_size: form.audience_size.trim() || null,
      preferred_dates: form.preferred_dates.trim() || null,
      num_songs: parseInt(form.num_songs) || null,
      willing_to_share: form.willing_to_share,
      contact_email: form.contact_email.trim() || null,
      contact_whatsapp: form.contact_whatsapp.trim() || null,
      referral_source: form.referral_source.trim() || null,
      discount_code: discountStatus === 'valid' ? discountCode : null,
      discount_percent: discountStatus === 'valid' ? discountPercent : 0,
      // access_token se autogenera en la DB
    })

    if (error) {
      setSubmitStatus('error')
    } else {
      setSubmitted(true)
    }
  }

  // ── Pantalla de gracias ──────────────────────────────────────
  if (submitted) {
    const contact = form.contact_email.trim() || form.contact_whatsapp.trim()
    return (
      <div className="gracias">
        <h1>Ya recibimos tu solicitud</h1>
        <p>
          Nos ponemos en contacto pronto
          {contact ? ` — buscalos en ${contact}` : ''}.
        </p>
      </div>
    )
  }

  // ── Formulario ───────────────────────────────────────────────
  return (
    <div className="form-container form-page">
      <h1>Agenda tu sesión</h1>
      <p className="form-intro">
        Llena el form y te contactamos. Sin compromiso todavía — solo queremos conocerlos.
      </p>

      <form onSubmit={handleSubmit} noValidate>

        {/* ── La banda ── */}
        <section className="form-section">
          <h2>La banda</h2>

          <div className="field">
            <label htmlFor="band_name">Nombre de la banda *</label>
            <input
              id="band_name"
              type="text"
              value={form.band_name}
              onChange={e => setField('band_name', e.target.value)}
              placeholder="Ej. Los Sísmicos"
            />
            {errors.band_name && <span className="field-error">{errors.band_name}</span>}
          </div>

          <div className="field">
            <label htmlFor="genre">Género</label>
            <input
              id="genre"
              type="text"
              value={form.genre}
              onChange={e => setField('genre', e.target.value)}
              placeholder="Rock, post-punk, indie, lo que sea"
            />
          </div>

          <div className="field">
            <label>Integrantes</label>
            {form.members.map((m, i) => (
              <div key={i} className="members-row">
                <input
                  type="text"
                  value={m.name}
                  onChange={e => updateMember(i, 'name', e.target.value)}
                  placeholder="Nombre"
                />
                <input
                  type="text"
                  value={m.instrument}
                  onChange={e => updateMember(i, 'instrument', e.target.value)}
                  placeholder="Instrumento / rol"
                />
                {form.members.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeMember(i)}
                    aria-label="Eliminar integrante"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <Button type="button" variant="ghost" size="md" onClick={addMember}>
              + Agregar integrante
            </Button>
          </div>
        </section>

        {/* ── Su música ── */}
        <section className="form-section">
          <h2>Su música</h2>

          <div className="field">
            <label htmlFor="music_link">Link a su música</label>
            <input
              id="music_link"
              type="url"
              value={form.music_link}
              onChange={e => setField('music_link', e.target.value)}
              placeholder="Spotify, YouTube, SoundCloud..."
            />
          </div>

          <div className="field">
            <label htmlFor="social_instagram">Instagram</label>
            <input
              id="social_instagram"
              type="text"
              value={form.social_instagram}
              onChange={e => setField('social_instagram', e.target.value)}
              placeholder="@usuario"
            />
          </div>

          <div className="field">
            <label htmlFor="social_tiktok">TikTok</label>
            <input
              id="social_tiktok"
              type="text"
              value={form.social_tiktok}
              onChange={e => setField('social_tiktok', e.target.value)}
              placeholder="@usuario"
            />
          </div>

          <div className="field">
            <label htmlFor="social_youtube">YouTube</label>
            <input
              id="social_youtube"
              type="text"
              value={form.social_youtube}
              onChange={e => setField('social_youtube', e.target.value)}
              placeholder="Canal o link"
            />
          </div>
        </section>

        {/* ── La sesión ── */}
        <section className="form-section">
          <h2>La sesión</h2>

          <div className="field">
            <label htmlFor="preferred_dates">¿Cuándo les quedaría?</label>
            <input
              id="preferred_dates"
              type="text"
              value={form.preferred_dates}
              onChange={e => setField('preferred_dates', e.target.value)}
              placeholder="Fines de semana en junio, cualquier miércoles..."
            />
          </div>

          <div className="field">
            <label htmlFor="num_songs">¿Cuántas rolas quieren grabar?</label>
            <input
              id="num_songs"
              type="number"
              min="1"
              value={form.num_songs}
              onChange={e => setField('num_songs', e.target.value)}
              placeholder="Número de canciones"
            />
          </div>

          <div className="field">
            <label htmlFor="audience_size">Tamaño estimado de su audiencia</label>
            <input
              id="audience_size"
              type="text"
              value={form.audience_size}
              onChange={e => setField('audience_size', e.target.value)}
              placeholder="Ej. 500 seguidores en IG, 2k en TikTok..."
            />
          </div>

          <div className="field field-check">
            <label className="check-label">
              <input
                type="checkbox"
                checked={form.willing_to_share}
                onChange={e => setField('willing_to_share', e.target.checked)}
              />
              ¿Están dispuestos a compartir el contenido en sus redes?
            </label>
          </div>
        </section>

        {/* ── Contacto ── */}
        <section className="form-section">
          <h2>Contacto</h2>
          <p className="section-hint">Al menos uno de los dos.</p>

          <div className="field">
            <label htmlFor="contact_email">Email</label>
            <input
              id="contact_email"
              type="email"
              value={form.contact_email}
              onChange={e => setField('contact_email', e.target.value)}
              placeholder="banda@correo.com"
            />
          </div>

          <div className="field">
            <label htmlFor="contact_whatsapp">WhatsApp</label>
            <input
              id="contact_whatsapp"
              type="tel"
              value={form.contact_whatsapp}
              onChange={e => setField('contact_whatsapp', e.target.value)}
              placeholder="+52 55 1234 5678"
            />
          </div>

          {errors.contact && (
            <span className="field-error" id="contact">{errors.contact}</span>
          )}

          <div className="field">
            <label htmlFor="referral_source">¿Cómo se enteraron de 48 Volts?</label>
            <input
              id="referral_source"
              type="text"
              value={form.referral_source}
              onChange={e => setField('referral_source', e.target.value)}
              placeholder="Instagram, boca en boca, un amigo..."
            />
          </div>
        </section>

        {/* ── Código de descuento ── */}
        <section className="form-section">
          <h2>Código de descuento</h2>

          <div className="discount-row">
            <input
              type="text"
              value={discountCode}
              onChange={e => {
                setDiscountCode(e.target.value.toUpperCase())
                if (discountStatus !== 'idle') setDiscountStatus('idle')
              }}
              placeholder="Tu código"
              className="discount-input"
            />
            <Button
              type="button"
              variant="ghost"
              size="md"
              disabled={discountStatus === 'loading' || !discountCode.trim()}
              onClick={applyDiscount}
            >
              {discountStatus === 'loading' ? '...' : 'Aplicar'}
            </Button>
          </div>

          {discountStatus === 'valid' && (
            <p className="discount-banner discount-valid">
              {discountPercent === 100
                ? 'Sesión de cortesía / acceso exclusivo'
                : `Código aplicado: ${discountPercent}% de descuento`}
            </p>
          )}
          {discountStatus === 'invalid' && (
            <p className="discount-banner discount-invalid">
              Código inválido o ya no disponible
            </p>
          )}
        </section>

        {/* ── Submit ── */}
        {submitStatus === 'error' && (
          <p className="field-error submit-error">
            Algo salió mal al enviar. Intenta de nuevo o escríbenos directo.
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitStatus === 'loading'}
        >
          {submitStatus === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
        </Button>

      </form>
    </div>
  )
}
