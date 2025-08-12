'use client'

import { ReactNode } from 'react'
import { FoodEstablishmentJSONLD, LocalBusinessJSONLD, OrganizationJSONLD, WebSiteJSONLD } from './json-ld'

interface SEOProviderProps {
  children: ReactNode
  includeOrganization?: boolean
  includeWebsite?: boolean
  includeLocalBusiness?: boolean
  includeFoodEstablishment?: boolean
}

export default function SEOProvider({
  children,
  includeOrganization = true,
  includeWebsite = true,
  includeLocalBusiness = true,
  includeFoodEstablishment = true
}: SEOProviderProps) {
  return (
    <>
      {includeOrganization && <OrganizationJSONLD />}
      {includeWebsite && <WebSiteJSONLD />}
      {includeLocalBusiness && <LocalBusinessJSONLD />}
      {includeFoodEstablishment && <FoodEstablishmentJSONLD />}
      {children}
    </>
  )
}

// مكون SEO للصفحات العامة
export function PublicPageSEO({ children }: { children: ReactNode }) {
  return (
    <SEOProvider>
      {children}
    </SEOProvider>
  )
}

// مكون SEO للصفحات التجارية
export function BusinessPageSEO({ children }: { children: ReactNode }) {
  return (
    <SEOProvider
      includeOrganization={true}
      includeWebsite={true}
      includeLocalBusiness={true}
      includeFoodEstablishment={true}
    >
      {children}
    </SEOProvider>
  )
}

// مكون SEO للصفحات البسيطة
export function SimplePageSEO({ children }: { children: ReactNode }) {
  return (
    <SEOProvider
      includeOrganization={true}
      includeWebsite={false}
      includeLocalBusiness={false}
      includeFoodEstablishment={false}
    >
      {children}
    </SEOProvider>
  )
}
