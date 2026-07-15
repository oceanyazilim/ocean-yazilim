export interface SocialLink {
  label: string
  href: string
}

/** NOT: Bağlantılar YER TUTUCUDUR — gerçek profil adresleriyle güncelleyin. */
export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ocean-yazilim' },
  { label: 'Instagram', href: 'https://www.instagram.com/oceanyazilim' },
  { label: 'X', href: 'https://x.com/oceanyazilim' },
  { label: 'GitHub', href: 'https://github.com/ocean-yazilim' },
]
