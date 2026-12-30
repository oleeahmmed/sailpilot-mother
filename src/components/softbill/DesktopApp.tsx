import { LINKS } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Ticks } from "@/components/ui/Ticks";

export function DesktopApp() {
  return (
    <section className="section desk" id="desktop" aria-labelledby="deskTitle">
      <div className="wrap desk__in">
        <Reveal className="desk__art" aria-hidden="true">
          <div className="win desk__win">
            <div className="win__bar"><i /><i /><i /><span>SOFTBILL</span></div>
            <div className="app">
              <nav><b>S</b><i /><i /><i /><i /><i /></nav>
              <div className="app__main">
                <header><b>Dashboard</b><span className="pill">Offline, 2 waiting</span></header>
                <div className="app__kpis">
                  <p><small>Sales</small><b>৳4,82,600</b></p>
                  <p><small>Collected</small><b>৳3,96,100</b></p>
                  <p><small>Due</small><b>৳86,500</b></p>
                </div>
                <svg viewBox="0 0 400 120" preserveAspectRatio="none">
                  <path className="area" d="M0 96L44 80 88 88 132 58 176 70 220 42 264 54 308 28 352 40 400 14V120H0z" />
                  <path className="line" d="M0 96L44 80 88 88 132 58 176 70 220 42 264 54 308 28 352 40 400 14" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="head" delay={1} style={{ margin: 0 }}>
          <p className="way">On your computer</p>
          <h2 id="deskTitle">A small Windows app, or just your browser</h2>
          <p className="lead">The Windows installer is about 5 MB and needs no administrator rights. Prefer the browser? It installs as an app and reloads offline.</p>
          <Ticks items={[["Books stay on the PC", "Removing the app does not delete them"], ["Light, dark and automatic", "Works on tablets and phones too"], ["Backup you can hold", "Export and import your data as a file"]]} />
          <div className="actions"><a className="btn btn--bill" href={LINKS.softbill}>Open SoftBill <Icon name="arrow" /></a></div>
        </Reveal>
      </div>
    </section>
  );
}
