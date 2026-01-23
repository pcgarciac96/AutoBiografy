import type { APIContext } from 'astro'
import { allLocales } from '@/config'
import { getLangRouteParam } from '@/i18n/lang'
import { generateAtom } from '@/utils/feed'

export function getStaticPaths() {
  return allLocales
    .map(lang => getLangRouteParam(lang))
    .filter((langParam): langParam is string => !!langParam) // ✅ quita '' / undefined
    .map(langParam => ({
      params: { lang: langParam },
    }))
}

export async function GET(context: APIContext) {
  return generateAtom(context)
}
