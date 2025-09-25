"use client"

import { Button } from "@/components/ui/button"
import { useLocale, useTranslations } from 'next-intl'
import Image from "next/image"
import { usePathname, useRouter } from 'next/navigation'

const languages = [
  {
    code: 'ar',
    name: 'العربية',
    shortName: 'عربي',
  },
  {
    code: 'en',
    name: 'English',
    shortName: 'EN',
  }
]

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('languageSwitcher')

  const handleLanguageToggle = () => {
    // Toggle between Arabic and English
    const newLocale = locale === 'ar' ? 'en' : 'ar'

    // Remove the current locale from the pathname
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/'
    // Navigate to the new locale
    router.push(`/${newLocale}${pathWithoutLocale}`)
  }

  const currentLanguage = languages.find(lang => lang.code === locale)
  const otherLanguage = languages.find(lang => lang.code !== locale)


  return (
    <Button
      variant="outline"
      onClick={handleLanguageToggle}
      className="gap-2 hover:bg-gray-50 transition-colors rounded-md m-0 p-0 min-w-[60px] "
      title={`${t('switchTo')} ${otherLanguage?.name}`}
      aria-label={`${t('switchTo')} ${otherLanguage?.name}`}
    >
      <Image
        src={`/images/${otherLanguage?.code}.png`}
        alt="Arabic Flag"
        width={60}
        height={60}
        className="rounded-sm"
      />
    </Button>
  )
}
