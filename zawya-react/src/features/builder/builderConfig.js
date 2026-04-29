import { videoAnglesData } from '../../data/videoAngles'
import { cameraAnglesData } from '../../data/cameraAngles'
import { productPhotoData } from '../../data/productPhoto'
import { LENSES_DATA } from '../../data/lenses'

function libToChip(item) {
  return {
    en: item.nameEn,
    ar: item.nameAr,
    p: item.prompt,
    tags: item.tags || [],
  }
}

export const B_TABS = [
  { key: 'camera-work', ar: 'حركة الكاميرا',   en: 'Camera Work'   },
  { key: 'comp',        ar: 'التكوين',          en: 'Composition'   },
  { key: 'light',       ar: 'الإضاءة',          en: 'Lighting'      },
  { key: 'edit',        ar: 'السرد والمونتاج',  en: 'Editing'       },
  { key: 'genres',      ar: 'الأنواع والـ VFX', en: 'Genres & VFX' },
  { key: 'angles',      ar: 'زوايا التصوير',    en: 'Photo Angles'  },
  { key: 'lens',        ar: 'العدسات',          en: 'Lenses'        },
]

export const PB_TABS = [
  { key: 'angle',    ar: 'الزوايا',        en: 'Angles'    },
  { key: 'style',    ar: 'الستايلات',      en: 'Styles'    },
  { key: 'lighting', ar: 'الإضاءة',        en: 'Lighting'  },
  { key: 'advanced', ar: 'تقنيات متقدمة',  en: 'Advanced'  },
  { key: 'post',     ar: 'Post Production', en: 'Post'      },
  { key: 'lens',     ar: 'العدسات',        en: 'Lenses'    },
]

export function buildBDATA() {
  return {
    'camera-work': videoAnglesData.filter(i => i.cat === 'camera-work').map(libToChip),
    'comp':        videoAnglesData.filter(i => i.cat === 'composition').map(libToChip),
    'light':       videoAnglesData.filter(i => i.cat === 'lighting').map(libToChip),
    'edit':        videoAnglesData.filter(i => i.cat === 'editing' || i.cat === 'storytelling').map(libToChip),
    'genres':      videoAnglesData.filter(i => i.cat === 'genres' || i.cat === 'vfx').map(libToChip),
    'angles':      cameraAnglesData.map(libToChip),
    'lens':        LENSES_DATA.map(l => ({ en: l.nameEn, ar: l.nameAr, p: l.prompt, tags: l.tags || [] })),
  }
}

export function buildPBDATA() {
  return {
    'angle':    productPhotoData.filter(i => i.cat === 'angles').map(libToChip),
    'style':    productPhotoData.filter(i => i.cat === 'styles').map(libToChip),
    'lighting': productPhotoData.filter(i => i.cat === 'lighting').map(libToChip),
    'advanced': productPhotoData.filter(i => i.cat === 'advanced').map(libToChip),
    'post':     productPhotoData.filter(i => i.cat === 'post').map(libToChip),
    'lens':     LENSES_DATA.map(l => ({ en: l.nameEn, ar: l.nameAr, p: l.prompt, tags: l.tags || [] })),
  }
}
