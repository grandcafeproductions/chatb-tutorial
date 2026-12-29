import VideoPlayer from '../../components/VideoPlayer';

export const metadata = {
  title: 'How to setup institute business module | ChatB',
  description: 'Learn how to setup the ChatB Institute Business Module, including branches, courses, students, fee collection, attendance, and accounting.',
  keywords: ['how to setup institute business module', 'ChatB institute tutorial', 'institute business module setup'],
  alternates: { canonical: '/institution/how-to-setup-institute-business-module/' },
  openGraph: {
    title: 'How to setup institute business module',
    description: 'Step-by-step ChatB Institute Business Module setup tutorial with chapters.',
    type: 'video.other',
    url: '/institution/how-to-setup-institute-business-module/',
    images: ['/assets/institution-video-thumbnail.jpg'],
  },
};

export default function InstituteBusinessModuleTutorialPage() {
  return <main className="tutorial-page">
    <header className="tutorial-toolbar"><a className="tutorial-menu" href="/institution/institution-overview/">← <span>Menu</span></a><span className="tutorial-title">How to setup institute business module</span></header>
    <VideoPlayer />
  </main>;
}
