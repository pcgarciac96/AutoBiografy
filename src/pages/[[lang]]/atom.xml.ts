import type { APIContext } from 'astro'
import { allLocales, defaultLocale } from '@/config'
import { getLangRouteParam } from '@/i18n/lang'
import { generateAtom } from '@/utils/feed'

export function getStaticPaths() {
  return allLocales.filter(lang => lang !== defaultLocale).map((lang) => {
    const langParam = getLangRouteParam(lang)
    const params = langParam ? { lang: langParam } : {}
    return { params }
  })
}

export async function GET(context: APIContext) {
  return generateAtom(context)
}
