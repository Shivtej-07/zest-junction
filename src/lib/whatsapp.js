import { business } from '../data/content.js'

export const waLink = (text) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`
