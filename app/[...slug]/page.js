import Link from 'next/link';
import { allItems, findDoc, navigation, parentFor } from '../../lib/docs';
import DocsShell from '../components/DocsShell';

export function generateStaticParams() { return allItems().map((item) => ({ slug: item.slug.split('/') })); }

export function generateMetadata({ params }) {
  const doc = findDoc(params.slug);
  const canonical = `/${params.slug.join('/')}/`;
  return { title: doc?.label || 'Documentation', description: doc?.description || 'ChatB product documentation.', alternates: { canonical } };
}

export default function DocumentationPage({ params }) {
  const doc = findDoc(params.slug) || { label: 'Documentation', description: 'ChatB product documentation.' };
  const parent = parentFor(doc);
  const siblings = parent?.children?.filter(([, slug]) => slug !== doc.pageSlug).slice(0, 4) || [];
  return <DocsShell><div className="breadcrumb">Product guide <span>/</span> {parent?.label || doc.label} <span>/</span> {doc.label}</div><div className="title-row"><div><p className="kicker">CHATB DOCUMENTATION</p><h1 id="overview">{doc.label}</h1></div><button className="copy-button" type="button">▣ Copy page</button></div><p className="lede">{doc.description} Learn the core concepts, follow the recommended setup path, and give your team a reliable way to use {doc.label.toLowerCase()} in ChatB.</p><div className="callout"><div className="callout-icon">✦</div><div><strong>Start with the overview</strong><span>This page is the best place to understand the workflow before you configure details.</span></div><a href="#next-steps">Continue reading <span>↗</span></a></div><section id="next-steps"><h2>What you can do here</h2><p>Use this guide to understand the main workflow, identify the information your team needs, and move to the next relevant step.</p><div className="steps"><div className="step"><span className="step-number">01</span><div><h3>Understand the workflow</h3><p>Review the purpose of this area and how it fits into the rest of your ChatB workspace.</p></div></div><div className="step"><span className="step-number">02</span><div><h3>Set up the essentials</h3><p>Gather the account details, team context, and configuration choices needed before you begin.</p></div></div><div className="step"><span className="step-number">03</span><div><h3>Keep moving</h3><p>Use the related pages below to continue through the workflow without losing context.</p></div></div></div></section><section id="related"><h2>Related docs</h2><p>Continue with a focused guide from the same product area.</p><div className="resource-grid">{siblings.length ? siblings.map(([label, slug]) => <Link className="resource-card" key={slug} href={`/${parent.slug}/${slug}/`}><span className="resource-icon mint">↗</span><span><strong>{label}</strong><small>Open the {label.toLowerCase()} guide.</small></span><span className="resource-arrow">↗</span></Link>) : <Link className="resource-card" href="/"><span className="resource-icon mint">⌂</span><span><strong>Documentation overview</strong><small>Return to the product guide home.</small></span><span className="resource-arrow">↗</span></Link>}</div></section></DocsShell>;
}
