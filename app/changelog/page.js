import DocsShell from '../components/DocsShell';

export const metadata = { title: 'Changelog', description: 'See what is new in ChatB documentation and product workflows.', alternates: { canonical: '/changelog/' } };

export default function ChangelogPage() {
  return <DocsShell><div className="breadcrumb">Product guide <span>/</span> Changelog</div><div className="title-row"><div><p className="kicker">WHAT'S NEW</p><h1 id="overview">Changelog</h1></div></div><p className="lede">A running record of documentation improvements, new guides, and workflow updates across ChatB.</p><section id="next-steps"><h2>Documentation updates</h2><p>New product guides are being organized by the teams and workflows they support. Check back here for release notes and guide revisions.</p><div className="callout"><div className="callout-icon">✦</div><div><strong>Keep your team aligned</strong><span>Use the left navigation to open the newest guide for each ChatB area.</span></div></div></section></DocsShell>;
}
