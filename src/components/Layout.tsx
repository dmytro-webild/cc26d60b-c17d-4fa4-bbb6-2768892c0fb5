import { Outlet } from "react-router-dom";
import NavbarFullscreen from "@/components/navbars/NavbarFullscreen";
import FooterBrand from "@/components/sections/footer/FooterBrand";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFullscreen
          logo="Tidal Coffee Co."
          navItems={[
            {
              name: "The Origin",
              href: "#gallery"
            },
            {
              name: "Brewing Ritual",
              href: "#services"
            },
            {
              name: "Coffee Selection",
              href: "#menu"
            }
          ]}
          ctaButton={{
            text: "Get in Touch",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterBrand
          brand="Tidal Coffee Co."
          columns={[
            {
              items: [
                {
                  label: "The Bean",
                  href: "#gallery"
                },
                {
                  label: "Brewing Ritual",
                  href: "#services"
                },
                {
                  label: "Coffee Selection",
                  href: "#menu"
                }
              ]
            },
            {
              items: [
                {
                  label: "Café Location",
                  href: "#contact"
                },
                {
                  label: "Monthly Letter",
                  href: "#contact"
                },
                {
                  label: "Our Process",
                  href: "#gallery"
                }
              ]
            },
            {
              items: [
                {
                  label: "Send Inquiry",
                  href: "#contact"
                },
                {
                  label: "Visit Us",
                  href: "#contact"
                },
                {
                  label: "Return to Top",
                  href: "#hero"
                }
              ]
            }
          ]}
        />
      </footer>
    </div>
  );
}
