// Logo, phone menu button and overlay, and desktop navigation.
// Generated from the static homepage; edit freely.
export default function SiteHeader() {
  return (
    <>
<a href="#top" className="logo-top" aria-label="3CS home"><img src="/assets/3cs-logo.png" alt="Ashoka University, Centre for Climate Change and Sustainability" className="logo-img" style={{display: "block", mixBlendMode: "multiply"}} /></a>
<button className="menu-btn" type="button" aria-expanded="false" aria-controls="mnav"><span className="mb-lines" aria-hidden="true"></span><span className="mb-label">Menu</span></button>
<nav className="mnav" id="mnav" aria-label="Mobile"><div className="mnav-in"><a href="https://3cs.ashoka.edu.in/about">About</a><a href="#journey">Research</a><a href="https://3cs.ashoka.edu.in/innovation">Innovation</a><a href="https://3cs.ashoka.edu.in/education">Initiatives</a><a href="https://3cs.ashoka.edu.in/sustainability">Sustainability at Ashoka</a></div></nav>
<nav className="topnav" aria-label="Main"><a href="https://3cs.ashoka.edu.in/about">About</a><a href="#journey">Research</a><a href="https://3cs.ashoka.edu.in/innovation">Innovation</a><a href="https://3cs.ashoka.edu.in/education">Initiatives</a><a href="https://3cs.ashoka.edu.in/sustainability">Sustainability at Ashoka</a></nav>
    </>
  );
}
