/**
 * Teknoloji partnerleri ve çözüm altyapıları.
 * Görseller assets/partners/ altındaki YEREL dosyalardır; dış bağlantı
 * kullanılmaz. Google Partner rozeti proje varlıklarında sağlandığı için
 * gösterilir; metin içinde ayrıca ortaklık iddiası eklenmemiştir.
 */
import awsIcon from '../../assets/partners/aws-icon.webp'
import dokploy from '../../assets/partners/dokploy.png'
import googlePartner from '../../assets/partners/Google-Partner.jpg'
import litespeed from '../../assets/partners/litespeed.png'
import netcup from '../../assets/partners/netcup.png'
import nextjs from '../../assets/partners/nextjs.webp'
import php from '../../assets/partners/php.png'

export interface Partner {
  id: string
  name: string
  image: string
  alt: string
  category: 'platform' | 'altyapı' | 'teknoloji'
  /** Diğerlerinden görsel olarak büyük/küçük kalan logolar için yükseklik sınıfı. */
  heightClass: string
}

export const partners: Partner[] = [
  {
    id: 'google-partner',
    name: 'Google Partner',
    image: googlePartner,
    alt: 'Google Partner rozeti',
    category: 'platform',
    heightClass: 'h-14 sm:h-16',
  },
  {
    id: 'aws',
    name: 'AWS',
    image: awsIcon,
    alt: 'Amazon Web Services logosu',
    category: 'altyapı',
    heightClass: 'h-10 sm:h-12',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    image: nextjs,
    alt: 'Next.js logosu',
    category: 'teknoloji',
    heightClass: 'h-10 sm:h-12',
  },
  {
    id: 'php',
    name: 'PHP',
    image: php,
    alt: 'PHP logosu',
    category: 'teknoloji',
    heightClass: 'h-9 sm:h-10',
  },
  {
    id: 'litespeed',
    name: 'LiteSpeed',
    image: litespeed,
    alt: 'LiteSpeed web sunucusu logosu',
    category: 'altyapı',
    heightClass: 'h-9 sm:h-10',
  },
  {
    id: 'netcup',
    name: 'netcup',
    image: netcup,
    alt: 'netcup barındırma logosu',
    category: 'altyapı',
    heightClass: 'h-8 sm:h-9',
  },
  {
    id: 'dokploy',
    name: 'Dokploy',
    image: dokploy,
    alt: 'Dokploy dağıtım platformu logosu',
    category: 'altyapı',
    heightClass: 'h-10 sm:h-11',
  },
]
