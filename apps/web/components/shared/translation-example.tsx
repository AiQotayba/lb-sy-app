"use client"

import { useTranslations } from 'next-intl'

export function TranslationExample() {
  const t = useTranslations('common')
  const tNav = useTranslations('navigation')
  const tAuth = useTranslations('auth.login')

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Translation Example</h2>
      
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Common translations:</h3>
        <p>Loading: {t('loading')}</p>
        <p>Save: {t('save')}</p>
        <p>Cancel: {t('cancel')}</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Navigation translations:</h3>
        <p>Home: {tNav('home')}</p>
        <p>Dashboard: {tNav('dashboard')}</p>
        <p>Products: {tNav('products')}</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Auth translations:</h3>
        <p>Title: {tAuth('title')}</p>
        <p>Username: {tAuth('username')}</p>
        <p>Password: {tAuth('password')}</p>
      </div>
    </div>
  )
}
