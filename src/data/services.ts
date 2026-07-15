/**
 * Ocean Yazılım'ın ONAYLI hizmet listesi (11 hizmet).
 * İkonlar assets/services-icon/ altındaki YEREL görsellerdir — dış kaynak
 * veya ikon kütüphanesiyle DEĞİŞTİRMEYİN. Dosya adlarındaki Türkçe "İ"
 * karakteri (Email-İcon, Website-İcon) bilinçlidir; Vite bu yolları sorunsuz
 * çözümlediği için dosyalar yeniden adlandırılmamıştır.
 * İletişim formu ve altbilgi bağlantıları bu diziden otomatik türetilir.
 */
import advertisingIcon from '../../assets/services-icon/Advertising.png'
import cardvisitIcon from '../../assets/services-icon/Cardvisit.png'
import ecommerceIcon from '../../assets/services-icon/E-COMMERCE.png'
import emailIcon from '../../assets/services-icon/Email-İcon.png'
import trailerIcon from '../../assets/services-icon/Introducing-Trailerofcompany.png'
import logoDesignIcon from '../../assets/services-icon/Logo-Design.png'
import mobileAppIcon from '../../assets/services-icon/Mobile-Application.png'
import photoIcon from '../../assets/services-icon/Photo.png'
import seoIcon from '../../assets/services-icon/SEO.png'
import socialMediaIcon from '../../assets/services-icon/Social-Media-Management.png'
import websiteIcon from '../../assets/services-icon/Website-İcon.png'

export interface Service {
  id: string
  number: string
  title: string
  description: string
  /** assets/services-icon/ altındaki yerel ikon görseli. */
  icon: string
  slug: string
  /** Görsel oranı farklı ikonların algılanan boyutunu dengelemek için (1 = varsayılan). */
  iconScale?: number
}

export const services: Service[] = [
  {
    id: 'web-tasarim',
    number: '01',
    title: 'Web Tasarım',
    description:
      'Markanıza özel; hızlı, modern ve tüm cihazlarla uyumlu profesyonel web siteleri tasarlıyor ve geliştiriyoruz.',
    icon: websiteIcon,
    slug: 'web-tasarim',
  },
  {
    id: 'e-ticaret',
    number: '02',
    title: 'E-Ticaret Sitesi',
    description:
      'Ürünlerinizi güvenli ve kullanıcı dostu bir altyapıyla internet üzerinden satışa sunabileceğiniz e-ticaret sistemleri kuruyoruz.',
    icon: ecommerceIcon,
    slug: 'e-ticaret-sitesi',
  },
  {
    id: 'google-reklam',
    number: '03',
    title: 'Google Reklam Hizmeti',
    description:
      'Doğru hedef kitleye ulaşmanızı sağlayan Google reklam kampanyalarını planlıyor, yönetiyor ve performansını optimize ediyoruz.',
    icon: advertisingIcon,
    slug: 'google-reklam-hizmeti',
  },
  {
    id: 'kartvizit-tasarimi',
    number: '04',
    title: 'Kartvizit Tasarımı',
    description:
      'Kurumsal kimliğinizi yansıtan, baskıya hazır ve profesyonel kartvizit tasarımları hazırlıyoruz.',
    icon: cardvisitIcon,
    slug: 'kartvizit-tasarimi',
  },
  {
    id: 'mobil-uygulama',
    number: '05',
    title: 'Mobil Uygulama',
    description:
      'İşletmenizin ihtiyaçlarına uygun, kullanıcı dostu ve modern mobil uygulama deneyimleri tasarlıyor ve geliştiriyoruz.',
    icon: mobileAppIcon,
    slug: 'mobil-uygulama',
  },
  {
    id: 'sosyal-medya',
    number: '06',
    title: 'Sosyal Medya Yönetimi',
    description:
      'Markanızın sosyal medya hesapları için içerik planlaması, görsel tasarım ve sürdürülebilir iletişim stratejileri oluşturuyoruz.',
    icon: socialMediaIcon,
    slug: 'sosyal-medya-yonetimi',
  },
  {
    id: 'logo-tasarim',
    number: '07',
    title: 'Logo Tasarım',
    description:
      'Markanızın karakterini ve sektörünü yansıtan; özgün, güçlü ve farklı kullanım alanlarına uyarlanabilir logo tasarımları hazırlıyoruz.',
    icon: logoDesignIcon,
    slug: 'logo-tasarim',
  },
  {
    id: 'kurumsal-eposta',
    number: '08',
    title: 'Kurumsal E-Posta Kurulumu',
    description:
      'Alan adınıza bağlı kurumsal e-posta hesaplarını kuruyor; gerekli yönlendirme ve güvenlik ayarlarını yapılandırıyoruz.',
    icon: emailIcon,
    slug: 'kurumsal-e-posta-kurulumu',
  },
  {
    id: 'seo-hizmeti',
    number: '09',
    title: 'SEO Hizmeti',
    description:
      'Web sitenizin arama motorlarında daha görünür olması için teknik SEO, içerik yapısı ve sayfa performansı iyileştirmeleri gerçekleştiriyoruz.',
    icon: seoIcon,
    slug: 'seo-hizmeti',
  },
  {
    id: 'tanitim-filmi',
    number: '10',
    title: 'Tanıtım Filmi',
    description:
      'İşletmenizi, ürünlerinizi veya hizmetlerinizi etkili bir hikâye ve profesyonel görsel dil ile anlatan tanıtım içerikleri hazırlıyoruz.',
    icon: trailerIcon,
    slug: 'tanitim-filmi',
  },
  {
    id: 'fotograf-cekimi',
    number: '11',
    title: 'Fotoğraf Çekimi',
    description:
      'Ürün, mekân, proje ve kurumsal içerikleriniz için dijital platformlarda kullanıma uygun profesyonel fotoğraf çekimleri gerçekleştiriyoruz.',
    icon: photoIcon,
    slug: 'fotograf-cekimi',
  },
]

/** İletişim formundaki "Hizmet Seçimi" alanının seçenekleri. */
export const serviceFormOptions: string[] = [
  ...services.map((service) => service.title),
  'Birden Fazla Hizmet',
  'Diğer',
]
