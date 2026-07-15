export type ProjectVariant = 'web' | 'commerce' | 'brand' | 'social' | 'ads'

export interface Project {
  id: string
  index: string
  title: string
  category: string
  year: string
  tags: string[]
  description: string
  /** Geçici önizleme görselinin türü. */
  variant: ProjectVariant
  /** 'browser' tarayıcı çerçevesi, 'phone' telefon çerçevesi gösterir. */
  frame: 'browser' | 'phone'
  accent: string
}

/**
 * NOT: Aşağıdaki projeler ÖRNEK PORTFÖY GİRİŞLERİDİR (yer tutucu).
 * Tümü onaylı hizmet alanlarıyla (web, e-ticaret, marka, mobil,
 * sosyal medya, dijital reklam) eşleşir. Gerçek proje verileri hazır
 * olduğunda bu diziyi güncelleyin; "Örnek Çalışma" rozeti otomatik gösterilir.
 */
export const projects: Project[] = [
  {
    id: 'kurumsal-web-sitesi',
    index: '01',
    title: 'Kurumsal Web Sitesi',
    category: 'Web Tasarım',
    year: '2025',
    tags: ['Web Tasarım', 'SEO', 'Kurumsal E-Posta'],
    description:
      'Modern arayüzü, hızlı sayfa yapısı ve arama motoru uyumluluğu ile kurumsal iletişimi güçlendiren bir web sitesi konsepti.',
    variant: 'web',
    frame: 'browser',
    accent: '#176bff',
  },
  {
    id: 'e-ticaret-deneyimi',
    index: '02',
    title: 'E-Ticaret Deneyimi',
    category: 'E-Ticaret',
    year: '2025',
    tags: ['E-Ticaret', 'Ödeme Altyapısı', 'Ürün Fotoğrafı'],
    description:
      'Ürün keşfinden ödemeye kadar akışı sadeleştiren; dönüşüm odaklı bir çevrim içi mağaza konsepti.',
    variant: 'commerce',
    frame: 'browser',
    accent: '#e8842c',
  },
  {
    id: 'marka-kimligi',
    index: '03',
    title: 'Marka Kimliği ve Logo Çalışması',
    category: 'Marka Tasarımı',
    year: '2024',
    tags: ['Logo Tasarım', 'Kartvizit', 'Kurumsal Kimlik'],
    description:
      'Logo, renk paleti, tipografi ve kartvizit tasarımını tek bir görsel sistemde birleştiren marka kimliği konsepti.',
    variant: 'brand',
    frame: 'browser',
    accent: '#8b5cf6',
  },
  {
    id: 'mobil-uygulama-arayuzu',
    index: '04',
    title: 'Mobil Uygulama Arayüzü',
    category: 'Mobil Uygulama',
    year: '2024',
    tags: ['Mobil Uygulama', 'Arayüz Tasarımı'],
    description:
      'Sade gezinme yapısı ve modern bileşenleriyle günlük kullanıma odaklanan bir mobil uygulama arayüzü konsepti.',
    variant: 'web',
    frame: 'phone',
    accent: '#00b8d9',
  },
  {
    id: 'sosyal-medya-icerik-sistemi',
    index: '05',
    title: 'Sosyal Medya İçerik Sistemi',
    category: 'Sosyal Medya',
    year: '2024',
    tags: ['Sosyal Medya', 'İçerik Tasarımı', 'Fotoğraf'],
    description:
      'Markanın tüm hesaplarında tutarlı görünen; şablon ve içerik planına dayalı bir sosyal medya tasarım sistemi konsepti.',
    variant: 'social',
    frame: 'browser',
    accent: '#ec4899',
  },
  {
    id: 'dijital-reklam-kampanyasi',
    index: '06',
    title: 'Dijital Reklam Kampanyası',
    category: 'Google Reklam',
    year: '2024',
    tags: ['Google Ads', 'Tanıtım Filmi', 'Raporlama'],
    description:
      'Arama ve görüntülü reklam ağlarında yürütülen; tanıtım videosuyla desteklenmiş örnek bir kampanya kurgusu.',
    variant: 'ads',
    frame: 'browser',
    accent: '#16a34a',
  },
]
