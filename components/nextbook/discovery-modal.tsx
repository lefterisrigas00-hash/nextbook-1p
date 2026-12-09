'use client'

import { useRef, useState } from 'react'
import { BookCheck, Heart, RotateCcw, Sparkles, X } from 'lucide-react'
import { allBooks, type Book } from '@/lib/books'
import { estimatedDays, label, matchesProfile, tr, type Profile } from '@/lib/nextbook'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { BookCover } from './book-cover'

type Props = { open: boolean; onOpenChange: (open: boolean) => void; profile: Profile; onAction: (book: Book, action: 'like' | 'read' | 'dismiss') => void }
export function DiscoveryModal({ open, onOpenChange, profile, onAction }: Props) {
  const [seen, setSeen] = useState<string[]>([])
  const [scores, setScores] = useState<Record<string, number>>({})
  const start = useRef<{ x: number; y: number } | null>(null)
  const t = (el: string, en: string) => tr(profile.language, el, en)
  const deck = allBooks.filter(book => !seen.includes(book.id) && matchesProfile(book, profile)).sort((a, b) => {
    const score = (book: Book) => [...book.genres, ...book.moods].reduce((total, tag) => total + (scores[tag] || 0), 0)
    return score(b) - score(a)
  })
  const book = deck[0]
  const act = (action: 'like' | 'read' | 'dismiss') => {
    if (!book) return
    setSeen(current => [...current, book.id])
    setScores(current => { const next = { ...current }; [...book.genres, ...book.moods].forEach(tag => { next[tag] = (next[tag] || 0) + (action === 'dismiss' ? -1 : 2) }); return next })
    onAction(book, action)
  }
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent showCloseButton={false} className="discovery-dialog"><div className="discovery-top"><div><p className="eyebrow"><Sparkles size={14} /> {t('Η ΕΠΟΜΕΝΗ ΣΟΥ ΙΣΤΟΡΙΑ', 'YOUR NEXT STORY')}</p><DialogTitle className="dialog-title">{t('Ανακάλυψε βιβλία', 'Discover books')}</DialogTitle><DialogDescription>{t('Ένα βιβλίο τη φορά, μια νέα ανακάλυψη.', 'One book at a time, a new discovery.')}</DialogDescription></div><button className="icon-button" aria-label={t('Κλείσιμο', 'Close')} onClick={() => onOpenChange(false)}><X size={20} /></button></div>
    {book ? <><div className="swipe-card" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, y: e.clientY } }} onPointerUp={e => { if (!start.current) return; const dx = e.clientX - start.current.x; const dy = e.clientY - start.current.y; start.current = null; if (dy < -65 && Math.abs(dy) > Math.abs(dx)) act('read'); else if (dx > 65) act('like'); else if (dx < -65) act('dismiss') }}><BookCover book={book} className="swipe-cover" /><div className="swipe-info"><p className="eyebrow">{t('ΕΠΙΛΟΓΗ ΓΙΑ ΕΣΕΝΑ', 'PICKED FOR YOU')}</p><h3>{book.title}</h3><p className="muted-copy">{book.author}</p><div className="pills">{book.genres.slice(0, 3).map(g => <span className="tag" key={g}>{label(g, profile.language)}</span>)}</div><p className="swipe-mood">{book.moods.map(m => label(m, profile.language)).join(' · ')}</p><p className="reading-time">{book.totalHours} {t('ώρες', 'hours')} <span>({estimatedDays(book, profile)} {t('μέρες', 'days')})</span></p></div></div><p className="swipe-hint">{t('Σύρε αριστερά, δεξιά ή προς τα πάνω', 'Swipe left, right or up')}</p><div className="swipe-actions"><button type="button" onClick={() => act('dismiss')}><span><X size={22} /></span>{t('Δεν με ενδιαφέρει', 'Not interested')}</button><button type="button" onClick={() => act('read')}><span><BookCheck size={21} /></span>{t('Το έχω διαβάσει', 'Already read')}</button><button type="button" onClick={() => act('like')}><span className="like-action"><Heart size={22} /></span>{t('Θέλω να το διαβάσω', 'Want to read')}</button></div></> : <div className="empty-state"><Sparkles size={27} /><h3>{t('Αυτά ήταν προς το παρόν!', 'That’s all for now!')}</h3><p>{t('Δεν υπάρχουν άλλα βιβλία με αυτές τις προτιμήσεις. Άλλαξέ τες στο προφίλ σου ή ξεκίνα ξανά.', 'There are no more books matching these preferences. Change them in your profile or start again.')}</p><button className="outline-button" onClick={() => { setSeen([]); setScores({}) }}><RotateCcw size={16} />{t('Ξεκίνα ξανά', 'Start again')}</button></div>}
  </DialogContent></Dialog>
}
