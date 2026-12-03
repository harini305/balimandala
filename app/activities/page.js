import PageMotion from '@/components/PageMotion';
import PageCta from '@/components/PageCta';
import ActivityExplorer from '@/components/ActivityExplorer';
export const metadata={title:'Activities'};
export default function Page(){return <PageMotion><section className="activities-heading page-heading"><img className="activities-heading-photo" src="/images/home-5.webp" alt="Dolphins in the Bali Sea"/><div className="activities-heading-shade"/><h1 data-page-title>The island,<br/>beyond the usual.</h1><div data-heading-support><p>Ancient, unhurried and extraordinary. Discover Northern Bali with local guides who know its heart.</p><span aria-hidden="true">↘</span></div></section><ActivityExplorer/><PageCta title="Let curiosity lead the way." text="Tell us what you would love to see and our team will help you plan it."/></PageMotion>}
