import mg from './mg'
import fr from './fr'
import en from './en'

export const DEFAULT_LANG = 'mg'
export const LANGUAGES = [
  { code: 'mg', label: 'MG', name: 'Malagasy' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' }
]
export const messages = { mg, fr, en }
