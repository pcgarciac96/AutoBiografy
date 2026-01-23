import type { APIContext } from 'astro'
import { allLocales } from '@/config'
import { getLangRouteParam } from '@/i18n/lang'
import { generateAtom } from '@/utils/feed'

export function getStaticPaths() {
  return [
    {}, // ✅ default sin prefijo
    ...allLocales
      .map(l => getLangRouteParam(l))
      .filter(Boolean)
      .map(lang => ({ params: { lang } })),
  ]
}

export async function GET(context: APIContext) {
  return generateAtom(context)
}
