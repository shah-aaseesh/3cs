import SiteHeader from "../components/SiteHeader";
import BrochureFab from "../components/BrochureFab";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import FocusAreas from "../components/FocusAreas";
import Stories from "../components/Stories";
import Events from "../components/Events";
import Vision from "../components/Vision";
import People from "../components/People";
import GetInvolved from "../components/GetInvolved";
import Ending from "../components/Ending";
import SiteFooter from "../components/SiteFooter";
import ClientEffects from "../components/ClientEffects";

export default function Home() {
  return (
    <div className="root">
      <SiteHeader />
      <BrochureFab />
      <main id="top">
        <Hero />
        <Journey />
        <FocusAreas />
        <Stories />
        <Events />
        <Vision />
        <People />
        <GetInvolved />
        <Ending />
      </main>
      <SiteFooter />
      <ClientEffects />
    </div>
  );
}
