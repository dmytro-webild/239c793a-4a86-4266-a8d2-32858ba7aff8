import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Olive Digital"
          navItems={[
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Selected Works",
              href: "#integrations"
            },
            {
              name: "Performance",
              href: "#metrics"
            },
            {
              name: "Testimonials",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Start a Project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call 817-565-7275",
            href: "tel:817-565-7275"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Olive Digital"
          phone="817-565-7275"
          description="High-performance website construction and scalable web solutions engineered for business growth."
          subscribe={{
            placeholder: "Enter your work email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Website Construction",
                  href: "#process"
                },
                {
                  text: "Selected Works",
                  href: "#integrations"
                },
                {
                  text: "Proven Performance",
                  href: "#metrics"
                },
                {
                  text: "Strategy & Architecture",
                  href: "#process"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Olive Digital",
                  href: "#hero"
                },
                {
                  text: "Client Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "Common Questions",
                  href: "#faq"
                },
                {
                  text: "Call 817-565-7275",
                  href: "tel:817-565-7275"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Development Insights",
                  href: "#process"
                },
                {
                  text: "Featured Projects",
                  href: "#integrations"
                },
                {
                  text: "Client FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Support",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Security",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "X / Twitter",
              href: "#"
            },
            {
              text: "GitHub",
              href: "#"
            }
          ]}
          copyright="© 2026 Olive Digital. All rights reserved."
          successText="Subscribed successfully"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </footer>
    </div>
  );
}
