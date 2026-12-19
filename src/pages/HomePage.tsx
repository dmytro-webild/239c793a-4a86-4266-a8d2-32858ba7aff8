import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Building Digital Excellence"
          title="Digital excellence for modern websites."
          mutedTitle="for modern web platforms."
          description="We architect, design, and build custom web solutions that elevate your brand identity and convert visitors into clients."
          primaryButton={{
            text: "Get Started",
            href: "#contact"
          }}
          secondaryButton={{
            text: "How It Works",
            href: "#process"
          }}
          variant="board"
          dashboard={{
            appName: "Olive Digital",
            logoSrc: "https://storage.googleapis.com/webild/users/user_3NfkjCMDh84sHEDJ6xYFImC7sCZ/uploaded-1797649154869-azdm0xq3.png",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Overview",
                icon: "overview"
              },
              {
                label: "Projects",
                icon: "folder"
              },
              {
                label: "Performance",
                icon: "chart"
              },
              {
                label: "Clients",
                icon: "users"
              },
              {
                label: "Messages",
                icon: "mail"
              }
            ],
            activeIndex: 0,
            generalLabel: "General",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Support",
                icon: "help"
              }
            ],
            pageTitle: "Client Portal",
            greeting: "Welcome back, Owen",
            subline: "Live web performance and build metrics.",
            stats: [
              {
                label: "Conversion Lift",
                value: "45%",
                delta: "+12%",
                points: [
                  30,
                  35,
                  38,
                  42,
                  40,
                  45
                ]
              },
              {
                label: "Projects Built",
                value: "150+",
                delta: "+18",
                points: [
                  110,
                  120,
                  130,
                  140,
                  145,
                  150
                ]
              }
            ],
            chart: {
              title: "Site Velocity",
              legend: [
                "Speed",
                "Target"
              ],
              bars: [
                {
                  label: "Jan",
                  value: 92,
                  target: 95
                },
                {
                  label: "Feb",
                  value: 94,
                  target: 95
                },
                {
                  label: "Mar",
                  value: 96,
                  target: 95
                },
                {
                  label: "Apr",
                  value: 98,
                  target: 95
                },
                {
                  label: "May",
                  value: 97,
                  target: 95
                },
                {
                  label: "Jun",
                  value: 99,
                  target: 95
                }
              ]
            },
            table: {
              title: "Recent Launches",
              columns: [
                "Client",
                "Status"
              ],
              rows: [
                {
                  title: "Apex Logistics",
                  meta: "Web Build",
                  value: "Launched"
                },
                {
                  title: "Kestrel Cloud",
                  meta: "Redesign",
                  value: "Launched"
                },
                {
                  title: "Vanguard Retail",
                  meta: "Optimization",
                  value: "In Progress"
                }
              ]
            },
            promo: {
              title: "Ready to launch?",
              text: "Book a technical web consultation or call us directly at 817-565-7275.",
              progress: 0.95,
              button: {
                text: "Call 817-565-7275",
                href: "tel:817-565-7275"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="process" data-webild-section="ProcessFluidSteps" data-webild-section-id="ProcessFluidSteps-1" data-section="process">
        <ProcessFluidSteps
          tag="Our Approach"
          title="How a Custom Website Works for Your Business"
          mutedTitle="for Your Business"
          description="A custom website isn't just a static digital brochure. It acts as your 24/7 sales engine—attracting local traffic, building client trust, and capturing high-intent leads."
          items={[
            {
              title: "24/7 Digital Storefront & Credibility",
              description: "Your website works around the clock, providing prospective clients with clear answers, service details, and immediate confidence when searching for your business online.",
              ui: {
                kind: "connect",
                variant: "hub",
                sources: [
                  {
                    label: "Google Search",
                    icon: "cloud"
                  },
                  {
                    label: "Brand Trust",
                    icon: "file"
                  },
                  {
                    label: "Local Traffic",
                    icon: "users"
                  }
                ]
              }
            },
            {
              title: "Seamless Lead & Inquiry Capture",
              description: "Turn passive website visitors into active leads through easy-to-use contact forms, direct click-to-call links, and frictionless call-to-action buttons.",
              ui: {
                kind: "approve",
                variant: "chat",
                title: "New Customer Inquiry",
                badge: "Instant",
                tasks: [
                  "Inquiry submitted",
                  "Details captured",
                  "Team notified"
                ],
                primary: "View Inquiry",
                secondary: "Respond"
              }
            },
            {
              title: "Highlighting Proof & Customer Reviews",
              description: "Showcase completed projects, glowing customer reviews, and key service offerings to show clients exactly why they should choose you.",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Trust Drivers",
                badge: "Impact",
                rows: [
                  {
                    label: "Customer reviews & proof",
                    value: 0.98
                  },
                  {
                    label: "Portfolio & results",
                    value: 0.94
                  },
                  {
                    label: "Clear service details",
                    value: 0.89
                  }
                ]
              }
            },
            {
              title: "Automating Inquiry Routing & Sync",
              description: "Submissions flow directly into your inbox or CRM, saving time on admin work so you can focus on serving your clients.",
              ui: {
                kind: "connect",
                variant: "hub",
                sources: [
                  {
                    label: "Form Submissions",
                    icon: "inbox"
                  },
                  {
                    label: "Direct Email",
                    icon: "mail"
                  },
                  {
                    label: "Calendar Booking",
                    icon: "calendar"
                  }
                ]
              }
            },
            {
              title: "Optimized Speed & Mobile Experience",
              description: "Fast loading and responsive layout ensure visitors stay on your site and convert into paying customers.",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Mobile Performance",
                badge: "Live Score",
                rows: [
                  {
                    label: "Mobile responsiveness",
                    value: 0.99
                  },
                  {
                    label: "Page load speed",
                    value: 0.96
                  },
                  {
                    label: "SEO visibility",
                    value: 0.94
                  }
                ]
              }
            },
            {
              title: "Managed Updates & Stress-Free Hosting",
              description: "Continuous hosting management, security updates, and flexible content edits mean your website keeps performing as your business scales.",
              ui: {
                kind: "approve",
                variant: "checklist",
                title: "Managed Platform",
                badge: "Active",
                tasks: [
                  "Secure SSL & Hosting",
                  "Routine performance check",
                  "On-demand content edits"
                ],
                primary: "System Online",
                secondary: "Details"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Help Center"
          title="FAQ's"
          mutedTitle="About Your Website"
          description="Quick answers to help you understand how a custom website built by Olive Digital works for your business."
          items={[
            {
              question: "Why choose a website?",
              answer: "While Facebook is a great tool, not everyone uses it. A website makes your business accessible to anyone with an internet connection, builds credibility, and helps turn more visitors into customers."
            },
            {
              question: "How long does a typical build take?",
              answer: "Small projects can take 2-4 weeks, while complex platforms may require 2-3 months depending on scope."
            },
            {
              question: "Do you offer ongoing maintenance?",
              answer: "Yes, we provide flexible support packages to ensure your site remains secure, updated, and performing optimally."
            },
            {
              question: "Can I update my wesbite after it is built?",
              answer: "Absolutely! You can manage your own website or let Olive Digital handle updates for you. We offer flexible maintenance options to keep your website up to date as your business grows."
            },
            {
              question: "Do you build custom responsive designs?",
              answer: "Every website we build at Olive Digital is custom tailored to your brand, fully responsive, and engineered for high performance."
            },
            {
              question: "How do we get started on a project?",
              answer: "Send us an inquiry or give us a call. We will review your goals and provide a detailed scope and timeline."
            }
          ]}
          contactCard={{
            title: "Have more questions?",
            description: "Get in touch with Olive Digital for custom project inquiries or call us directly at 817-565-7275.",
            button: {
              text: "Call 817-565-7275",
              href: "tel:817-565-7275"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/programming-language-code-editor-software-ui-computer-display_482257-124942.jpg",
            imageAlt: "Programming language code editor software UI on computer display"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Start Project"
          title="Build Your Website-Expand Your Business"
          mutedTitle="web project"
          phone="817-565-7275"
          nameLabel="Your Name"
          emailLabel="Email"
          companyLabel="Company Name"
          messageLabel="Website Details "
          submitText="Send Inquiry"
          variant="calendar"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/job-career-success-concept-indoor-shot-talented-young-male-architect-wearing-white-shirt-sweater-tied-around-his-neck-using-cad-program-computer-while-working-construction-project_344912-1837.jpg",
              imageAlt: "Job, career and success concept. Indoor shot of talented young male architect wearing white shirt and sweater tied around his neck using CAD program on computer while working on construction project",
              initials: "OW"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-with-pinkish-hair-posing_344912-804.jpg",
              imageAlt: "Young female with pinkish hair posing",
              initials: "HG"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-freelancer-looking-camera-sitting-desk-with-charts-smart-businessman-sitting-his-workplace-course-late-night-hours-doing-his-job_482257-10278.jpg",
              imageAlt: "Portrait of freelancer looking at camera sitting at desk with charts. Smart businessman sitting at his workplace in the course of late night hours doing his job.",
              initials: "TH"
            }
          ]}
          note="Replies in under 2 hours"
          successText="Inquiry sent successfully. We will respond shortly."
          sendingText="Sending inquiry..."
          errorText="Could not send inquiry. Please try again."
          placeholders={{
            name: "Owen Walsh",
            company: "Acme Corp",
            message: "Tell us about your website goals and timeline..."
          }}
        />
      </div>
    </>
  );
}
