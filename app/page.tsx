import { AttackExplorerWorkbench } from '@/components/AttackExplorerWorkbench';
import { SeoSemanticDocumentation } from '@/components/SeoSemanticDocumentation';
import { buildRootJsonLd, resolveSiteUrl } from '@/lib/seo-root-metadata';

// Prerender for Workers Static Assets (Free plan: avoid Worker CPU on page hits).
export const dynamic = 'force-static';

const HOME_JSON_LD = JSON.stringify(buildRootJsonLd(resolveSiteUrl()));

export default function HomePage() {
  return (
    <>
      <script
        id="home-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: HOME_JSON_LD }}
      />
      <AttackExplorerWorkbench />
      <SeoSemanticDocumentation />
    </>
  );
}
