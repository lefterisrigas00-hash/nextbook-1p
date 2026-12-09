import type { Book } from './books'

export type Language = 'el' | 'en'
export type Duration = '' | 'short' | 'medium' | 'long'
export type Profile = {
  username: string; email: string; birthdate: string; consent: boolean; avatar: string; language: Language
  genres: string[]; bookLanguages: ('Greek' | 'Foreign')[]; moods: string[]; duration: Duration
  pagesPerSession: number; daysPerWeek: number; schedule: { day: string; time: string }[]
}
export type Library = { likes: string[]; read: string[] }
export const emptyProfile: Profile = { username: '', email: '', birthdate: '', consent: false, avatar: '', language: 'el', genres: [], bookLanguages: [], moods: [], duration: '', pagesPerSession: 0, daysPerWeek: 0, schedule: [] }
export const genres = ['Horror', 'Sci-Fi', 'Fantasy', 'Romance', 'Mystery', 'History', 'Self-Improvement', 'Fiction']
export const moods = ['Relaxation', 'Passing time', 'Commuting', 'Bedtime', 'Learning']
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const labels: Record<string, string> = { Horror: 'Τρόμου', 'Sci-Fi': 'Επιστημονική φαντασία', Fantasy: 'Φαντασίας', Romance: 'Ρομαντικά', Mystery: 'Μυστήριο / Θρίλερ', History: 'Ιστορία', 'Self-Improvement': 'Αυτοβελτίωση', Fiction: 'Λογοτεχνία', Relaxation: 'Για χαλάρωση', 'Passing time': 'Να περάσει η ώρα', Commuting: 'Στα μέσα μεταφοράς', Bedtime: 'Πριν τον ύπνο', Learning: 'Μάθηση', Monday: 'Δευτέρα', Tuesday: 'Τρίτη', Wednesday: 'Τετάρτη', Thursday: 'Πέμπτη', Friday: 'Παρασκευή', Saturday: 'Σάββατο', Sunday: 'Κυριακή', Greek: 'Ελληνικά', Foreign: 'Ξενόγλωσσα', Epic: 'Έπος', Classic: 'Κλασικό', Contemporary: 'Σύγχρονο', Philosophical: 'Φιλοσοφία', Adventure: 'Περιπέτεια', 'Coming of Age': 'Ενηλικίωση', Political: 'Πολιτική', Heist: 'Ληστεία', 'Literary Fiction': 'Λογοτεχνία', 'Historical Fiction': 'Ιστορικό μυθιστόρημα', Psychology: 'Ψυχολογία', Mythology: 'Μυθολογία', 'Non-Fiction': 'Μη μυθοπλασία', Memoir: 'Απομνημονεύματα', Fable: 'Μύθος', Dystopian: 'Δυστοπία' }
export function label(value: string, language: Language) { return language === 'el' ? labels[value] || value : value }
export function tr(language: Language, el: string, en: string) { return language === 'el' ? el : en }
export function toggle<T>(items: T[], value: T): T[] { return items.includes(value) ? items.filter(item => item !== value) : [...items, value] }
export function durationMatches(hours: number, duration: Duration) { return !duration || (duration === 'short' ? hours < 3 : duration === 'medium' ? hours >= 3 && hours < 5 : hours >= 5) }
export function matchesProfile(book: Book, profile: Profile) {
  return (!profile.genres.length || profile.genres.some(g => book.genres.includes(g))) && (!profile.moods.length || profile.moods.some(m => book.moods.includes(m))) && (!profile.bookLanguages.length || profile.bookLanguages.includes(book.language)) && durationMatches(book.totalHours, profile.duration)
}
export function estimatedDays(book: Book, profile: Profile) {
  if (profile.pagesPerSession > 0 && profile.daysPerWeek > 0) return Math.max(1, Math.ceil(book.pages / profile.pagesPerSession * 7 / profile.daysPerWeek))
  if (profile.pagesPerSession > 0) return Math.max(1, Math.ceil(book.pages / profile.pagesPerSession))
  return Math.ceil(book.totalHours)
}
