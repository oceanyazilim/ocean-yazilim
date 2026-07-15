export interface NavLink {
  id: string
  label: string
  href: string
}

/** Üst menü ve alt gezinme yuvasında kullanılan ana bağlantılar. */
export const navLinks: NavLink[] = [
  { id: 'ana-sayfa', label: 'Ana Sayfa', href: '#ana-sayfa' },
  { id: 'hizmetler', label: 'Hizmetler', href: '#hizmetler' },
  { id: 'projeler', label: 'Projeler', href: '#projeler' },
  { id: 'hakkimizda', label: 'Hakkımızda', href: '#hakkimizda' },
  { id: 'iletisim', label: 'İletişim', href: '#iletisim' },
]

/** Aktif bölüm takibi için gezinme bölümü kimlikleri (sayfa sırasına göre). */
export const navSectionIds = navLinks.map((link) => link.id)
