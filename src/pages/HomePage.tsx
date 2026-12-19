import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Building Digital Excellence"
          title="Digital excellence for modern web platforms."
          mutedTitle="for modern web platforms."
          description="We architect, design, and build custom web solutions that elevate your brand identity and convert visitors into clients."
          primaryButton={{
            text: "Get Started",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Work",
            href: "#integrations"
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
          title="Strategy-First Development for Web Success"
          mutedTitle="for Web Success"
          description="We bridge the gap between creative design and technical precision. Every project starts with a deep dive into your business goals to ensure measurable results."
          items={[
            {
              title: "Discovery and research",
              description: "Analyzing your target market and technical requirements to define clear website project objectives.",
              ui: {
                kind: "connect",
                variant: "hub",
                sources: [
                  {
                    label: "Brief",
                    icon: "file"
                  },
                  {
                    label: "Metrics",
                    icon: "chart"
                  },
                  {
                    label: "Audience",
                    icon: "users"
                  }
                ]
              }
            },
            {
              title: "Architecture and wireframes",
              description: "Mapping out user flows, layout structures, and high-contrast UI assets for seamless navigation.",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Site priorities",
                badge: "Stage 1",
                rows: [
                  {
                    label: "User experience",
                    value: 0.95
                  },
                  {
                    label: "Site architecture",
                    value: 0.85
                  },
                  {
                    label: "Speed target",
                    value: 0.75
                  }
                ]
              }
            },
            {
              title: "Custom web design",
              description: "Crafting modern visual identities, dark aesthetic components, and responsive interface design.",
              ui: {
                kind: "approve",
                variant: "chat",
                title: "Design review",
                badge: "Stage 2",
                tasks: [
                  "Brand UI kit",
                  "Layout mockups",
                  "Design tokens"
                ],
                primary: "Approve designs",
                secondary: "Revise"
              }
            },
            {
              title: "Scalable technical build",
              description: "Writing clean, secure code optimized for rapid page load speeds and seamless integration.",
              ui: {
                kind: "connect",
                variant: "hub",
                sources: [
                  {
                    label: "Codebase",
                    icon: "file"
                  },
                  {
                    label: "Hosting",
                    icon: "cloud"
                  },
                  {
                    label: "Database",
                    icon: "database"
                  }
                ]
              }
            },
            {
              title: "QA and performance audit",
              description: "Auditing accessibility, cross-browser support, and SEO performance before live launch.",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Audit score",
                badge: "Stage 3",
                rows: [
                  {
                    label: "Core Web Vitals",
                    value: 0.98
                  },
                  {
                    label: "SEO readiness",
                    value: 0.95
                  },
                  {
                    label: "Accessibility",
                    value: 0.92
                  }
                ]
              }
            },
            {
              title: "Launch and optimization",
              description: "Deploying your new web build with real-time analytics to drive measurable business growth.",
              ui: {
                kind: "approve",
                variant: "checklist",
                title: "Go-live checklist",
                badge: "Final",
                tasks: [
                  "DNS routing",
                  "Analytics setup",
                  "Final launch"
                ],
                primary: "Launch website",
                secondary: "Preview"
              }
            }
          ]}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="Recent Projects"
          title="Selected Works built for performance and growth."
          mutedTitle="performance and growth."
          description="A curated collection of web projects and custom web solutions we have brought to life for ambitious clients."
          button={{
            text: "Start Your Project",
            href: "#contact"
          }}
          items={[
            {
              name: "Tech Platform",
              category: "Dashboard UI",
              icon: "LayoutDashboard"
            },
            {
              name: "Retail Store",
              category: "E-Commerce",
              icon: "ShoppingCart"
            },
            {
              name: "Travel App",
              category: "Booking UI",
              icon: "Globe"
            },
            {
              name: "Agency Site",
              category: "Portfolio Case",
              icon: "Briefcase"
            },
            {
              name: "Finance Tool",
              category: "Analytics Board",
              icon: "BarChart2"
            },
            {
              name: "Fitness App",
              category: "Bento Grid UI",
              icon: "Smartphone"
            },
            {
              name: "Cloud Service",
              category: "Architecture",
              icon: "Cloud"
            },
            {
              name: "SaaS Portal",
              category: "Web Application",
              icon: "Code2"
            },
            {
              name: "Media Network",
              category: "Content Hub",
              icon: "Layers"
            },
            {
              name: "Logistics Hub",
              category: "Operations UI",
              icon: "Server"
            },
            {
              name: "Security Suite",
              category: "Enterprise Web",
              icon: "Shield"
            },
            {
              name: "AI Interface",
              category: "Interactive App",
              icon: "Zap"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Help Center"
          title="FAQ's"
          mutedTitle="About Our Process"
          description="Quick answers to help you understand our website construction process and technical workflow."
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
