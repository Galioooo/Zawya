export { videoAnglesData } from './videoAngles'
export { cameraAnglesData } from './cameraAngles'
export { productPhotoData } from './productPhoto'
export { LENSES_DATA } from './lenses'

import { videoAnglesData } from './videoAngles'
import { cameraAnglesData } from './cameraAngles'
import { productPhotoData } from './productPhoto'

export function allItems() {
  return [...videoAnglesData, ...cameraAnglesData, ...productPhotoData]
}

export function findItem(id) {
  return allItems().find(i => i.id === id)
}

export function getCategoryData(catId) {
  const map = {
    'camera-work':   () => videoAnglesData.filter(i => i.cat === 'camera-work'),
    'comp-light':    () => videoAnglesData.filter(i => i.cat === 'composition' || i.cat === 'lighting'),
    'story-edit':    () => videoAnglesData.filter(i => i.cat === 'storytelling' || i.cat === 'editing'),
    'genres-styles': () => videoAnglesData.filter(i => i.cat === 'genres' || i.cat === 'vfx'),
    'camera-angles': () => cameraAnglesData,
    'pp-angles':     () => productPhotoData.filter(i => i.cat === 'angles'),
    'pp-styles':     () => productPhotoData.filter(i => i.cat === 'styles'),
    'pp-lighting':   () => productPhotoData.filter(i => i.cat === 'lighting'),
    'pp-advanced':   () => productPhotoData.filter(i => i.cat === 'advanced'),
    'pp-post':       () => productPhotoData.filter(i => i.cat === 'post'),
  }
  return map[catId] ? map[catId]() : []
}

export const MODES = {
  cinematic: { ar: 'Cinematic', en: 'CINEMATIC TOOLS' },
  product:   { ar: 'Product Photo', en: 'PRODUCT PHOTOGRAPHY' },
}

export const CATEGORIES = {
  cinematic: [
    { id: 'camera-work',   ar: 'حركة الكاميرا',    en: 'Camera Movement',       desc: 'حركات وزوايا الكاميرا السينمائية',       count: 41 },
    { id: 'comp-light',    ar: 'التكوين والإضاءة',  en: 'Composition & Lighting', desc: 'قواعد التكوين البصري وأساليب الإضاءة',   count: 51 },
    { id: 'story-edit',    ar: 'السرد والمونتاج',    en: 'Storytelling & Editing', desc: 'تقنيات السرد البصري والمونتاج',           count: 29 },
    { id: 'genres-styles', ar: 'الأنواع والأساليب', en: 'Genres & Styles',        desc: 'الأنواع السينمائية والأساليب البصرية',    count: 29 },
    { id: 'camera-angles', ar: 'زوايا التصوير',     en: 'Photography Angles',     desc: 'الزوايا الأساسية للتصوير الفوتوغرافي',   count: 15 },
  ],
  product: [
    { id: 'pp-angles',   ar: 'الزوايا',        en: 'Shooting Angles',     desc: 'كل زوايا تصوير المنتجات',            count: 23 },
    { id: 'pp-styles',   ar: 'الستايلات',       en: 'Shooting Styles',     desc: 'أساليب تصوير المنتجات الاحترافية',  count: 17 },
    { id: 'pp-lighting', ar: 'الإضاءة',         en: 'Product Lighting',    desc: 'تقنيات الإضاءة المتخصصة للمنتجات', count: 15 },
    { id: 'pp-advanced', ar: 'تقنيات متقدمة',   en: 'Advanced Techniques', desc: 'التقنيات الاحترافية المتخصصة',      count: 7  },
    { id: 'pp-post',     ar: 'Post Production', en: 'Post Production',     desc: 'معالجة ما بعد التصوير',             count: 5  },
  ],
}

export function diffLabel(d) {
  return d === 'basic' ? 'مبتدئ' : d === 'intermediate' ? 'متوسط' : d === 'advanced' ? 'متقدم' : d
}
