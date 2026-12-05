export interface StoryRun {
  text: string;
  href?: string;
  bold?: boolean;
}

export type CaseStoryBlock =
  | { type: 'section'; id: string; label: string }
  | { type: 'h1' | 'h2' | 'h3' | 'h4' | 'p'; runs: StoryRun[] }
  | { type: 'list'; ordered: boolean; items: StoryRun[][] }
  | { type: 'image'; url: string; caption?: string }
  | { type: 'embed'; src: string; fallbackUrl: string; title: string };

export const CASE_STORY_BLOCKS: Record<string, CaseStoryBlock[]> = {
  "upmeals": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Reimagining Healthy Food Access Through Design"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "UpMeals is a smart vending and meal planning platform serving corporate campuses, universities, and wellness-focused organizations. My mission is to redesign the UpMeals OS web dashboard to enhance the user experience, improve operational efficiency, and drive engagement across its B2B admin interface — ultimately contributing to increased adoption and retention. I redesigned a multi-role SaaS operating system used to manage food products, orders, ingredients, production workflows, users, and operational settings. The challenge went beyond improving individual screens. The product needed a more coherent information architecture, clearer workflows across interconnected modules, and interfaces that supported the different responsibilities of Admins, Managers, and Kitchen Staff. Through user research, heuristic evaluation, usability testing, and close collaboration with product and engineering, I helped reshape the platform into a more structured and consistent operational experience."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Clunky Admin Portal, Confused Users, Costly Errors"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "UpMeals' web admin dashboard was underperforming due to the following critical UX issues:"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "1. Lack of information hierarchy."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "2. Users felt overwhelmed by the dense dashboard and unclear actions."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "3. Poor scalability: As UpMeals grew, the interface couldn’t accommodate new roles, SKUs, or analytics needs."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "4. Manual friction: Meal scheduling and menu updates were painfully manual, leading to frequent operational errors."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "5. No clear system feedback: Admins weren't sure if actions were saved, failed, or processed correctly."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Designing a Scalable OS for Smart Nutrition Delivery"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "A complete UI/UX overhaul of the UpMeals OS admin system with a focus on: 1. Improved information architecture and navigation 2. Customizable workflows and smart defaults 3. Clear system feedback and confirmation messages 4. Scalable design system built for rapid iteration and engineering handoff"
        }
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1. Discovery & Research"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I started by interviewing 12+ stakeholders across operations, nutrition, and kitchen staff. These conversations uncovered pain points ranging from clunky cost workflows to broken navigation in the current system."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In parallel, I ran a heuristic audit and accessibility scan, surfacing 40+ usability issues (keyboard traps, contrast failures, and inconsistent interactions). I also benchmarked against SaaS leaders like"
        },
        {
          "text": " ClickUp, Mailchimp, Notion, and Asana",
          "bold": true
        },
        {
          "text": " to map gaps in enterprise usability."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2a302072e0fa8cb4799ae_Screenshot%202025-08-17%20at%208.50.04%E2%80%AFPM.png",
      "caption": "Heuristic Audit and Accessibility Scan"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2. Information Architecture, Navigation Restructure & Progressive Disclosure"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "When I joined the project, the platform was overloaded with features scattered across multiple screens—a clear case of "
        },
        {
          "text": "cognitive overload",
          "bold": true
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I mapped critical workflows like creating new meals, managing costs, updating production schedules, and handling multi-location operations. Then I restructured the IA into "
        },
        {
          "text": "five logical domains",
          "bold": true
        },
        {
          "text": ": "
        },
        {
          "text": "Dashboard, Meals, Orders, Users, and Settings",
          "bold": true
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To make navigation feel intuitive, I designed "
        },
        {
          "text": "role-based dashboards",
          "bold": true
        },
        {
          "text": " so each persona (kitchen lead, nutritionist, or ops manager) saw only what mattered to them."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To further reduce complexity, I applied "
        },
        {
          "text": "progressive disclosure",
          "bold": true
        },
        {
          "text": " principles ("
        },
        {
          "text": "NN/g",
          "href": "https://www.nngroup.com/articles/progressive-disclosure/"
        },
        {
          "text": "):"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Show "
          },
          {
            "text": "primary tasks upfront",
            "bold": true
          },
          {
            "text": " (e.g., KPIs, “Add Meal” button, ingredient lists)."
          }
        ],
        [
          {
            "text": "Reveal "
          },
          {
            "text": "advanced options only when needed",
            "bold": true
          },
          {
            "text": " (expandable filters, accordions, and “Advanced” toggles)."
          }
        ],
        [
          {
            "text": "Use "
          },
          {
            "text": "breadcrumbs and cues",
            "bold": true
          },
          {
            "text": " to help users drill down without losing context."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The result was a platform that felt "
        },
        {
          "text": "clean, approachable, and scalable",
          "bold": true
        },
        {
          "text": "—first-time users were no longer overwhelmed, while power users could still access advanced functionality on demand."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2d2a95aa2b48f42641d01_Worklist%20-%20With%20editable%20par.jpg",
      "caption": "Navigation Restructure & Progress Disclosure"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "3. Rapid Competitive Case Studies"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Before locking patterns, I ran "
        },
        {
          "text": "quick case studies on micro-interactions",
          "bold": true
        },
        {
          "text": "—things like table filtering, inline editing, and order management flows. I compared how different SaaS platforms solved them (e.g., Airtable vs. Asana vs. Monday)."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "By dissecting these approaches, I could cherry-pick the most effective patterns and "
        },
        {
          "text": "adapt them to UpMeals OS’s domain",
          "bold": true
        },
        {
          "text": ". This not only accelerated decision-making but also ensured we were learning from best-in-class tools, not reinventing wheels."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2d6b931297cf865b8286b_Top%20bar%20research.jpg",
      "caption": "Detailed research on functions/interactions: Top bar research example"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "4. Integrating the Old While Building the New"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I inherited a partial design system from the previous vendor. Some pieces were salvageable; most weren’t scalable."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I conducted a "
        },
        {
          "text": "system audit",
          "bold": true
        },
        {
          "text": " to rescue usable tokens and patterns while building a "
        },
        {
          "text": "new design system from scratch",
          "bold": true
        },
        {
          "text": " in parallel. The new system introduced:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "WCAG 2.1 AA–compliant tokens and components",
            "bold": true
          }
        ],
        [
          {
            "text": "Dynamic, enterprise-grade components",
            "bold": true
          },
          {
            "text": " (tables, bulk actions, inline editing, dashboards)"
          }
        ],
        [
          {
            "text": "One unified source of truth",
            "bold": true
          },
          {
            "text": " for dev handoff"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This hybrid design system balanced "
        },
        {
          "text": "speed of adoption",
          "bold": true
        },
        {
          "text": " with "
        },
        {
          "text": "future scalability",
          "bold": true
        },
        {
          "text": "—a win for both design and engineering."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2c341ccfcae2e34db5e50_Screenshot%202025-08-17%20at%2011.07.27%E2%80%AFPM.png",
      "caption": "Integrate existing & build new design system"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "5. Prototyping & Early User Testing"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "With the first redesign prototype ready, I ran "
        },
        {
          "text": "user tests with 10 real UpMeals partners",
          "bold": true
        },
        {
          "text": " (kitchen staff, nutritionists, and operations managers)."
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Key feedback",
            "bold": true
          },
          {
            "text": ": the IA felt clearer, but cost tables were still overwhelming."
          }
        ],
        [
          {
            "text": "Iteration",
            "bold": true
          },
          {
            "text": ": I simplified data tables further, added progressive disclosure, and visualized dependencies with clear network-style diagrams."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Testing this early not only validated design direction but also built trust with stakeholders who saw their feedback implemented quickly."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "6. Communication Through Design Annotation & Comparison Decks"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To align stakeholders across operations, product, and engineering, I prepared "
        },
        {
          "text": "detailed design annotations and comparison decks",
          "bold": true
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Annotations",
            "bold": true
          },
          {
            "text": ": Every flow and component had clear notes for behaviour, accessibility, and dev logic, making handoff smoother."
          }
        ],
        [
          {
            "text": "Comparison decks",
            "bold": true
          },
          {
            "text": ": I presented side-by-side comparisons of “old vs. new” and "
          },
          {
            "text": "multi-platform references",
            "bold": true
          },
          {
            "text": ", so non-design stakeholders could easily see why decisions were made."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This approach eliminated ambiguity, streamlined decision-making, and gave stakeholders confidence that the redesign was "
        },
        {
          "text": "data-driven, not just aesthetic",
          "bold": true
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2c45777af4feb18d535f1_Screenshot%202025-08-17%20at%2011.12.09%E2%80%AFPM.png",
      "caption": "Use before/after screens to communicate, present, and collaborate better with stakeholders"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "7. Simplifying a Complex SaaS Into an Intuitive Experience"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The heart of the redesign was "
        },
        {
          "text": "taming operational complexity",
          "bold": true
        },
        {
          "text": " and making it approachable. I simplified through three levers:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Restructured IA",
            "bold": true
          },
          {
            "text": " → Clear domains & role-based dashboards"
          }
        ],
        [
          {
            "text": "AI-Driven Indicators",
            "bold": true
          },
          {
            "text": " → Predictive alerts for cost variance, low inventory, scheduling conflicts"
          }
        ],
        [
          {
            "text": "Data Visualization + Progressive Disclosure",
            "bold": true
          },
          {
            "text": " → Dense spreadsheets became layered charts; advanced options stayed hidden until needed"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The result: workflows were "
        },
        {
          "text": "40% faster",
          "bold": true
        },
        {
          "text": ", error rates dropped significantly, and users actually described the platform as “less overwhelming.”"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2d3309189275cba238456_Details%20Editing.jpg",
      "caption": "AI-Driven Indicators & Data Visualization"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "8. UX/UI Execution & Iterative Refinement"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I built interactive prototypes in Figma and iterated quickly, layering in:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "KPI-focused dashboards"
          }
        ],
        [
          {
            "text": "Real-time “meal builder” with costing + label previews"
          }
        ],
        [
          {
            "text": "WCAG-compliant forms with inline validation"
          }
        ],
        [
          {
            "text": "Bulk management tools for users and locations"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "These refinements were tested in "
        },
        {
          "text": "rapid design-test cycles",
          "bold": true
        },
        {
          "text": ", allowing me to address usability concerns beforehand."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2e1671b16ba25d4010a14_Dashboard%20-%20Approved%20Feb%204%202025.jpg",
      "caption": "KPI-focused Dashboard"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "9. Developer Handoff & QA"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I delivered a "
        },
        {
          "text": "hybrid design system",
          "bold": true
        },
        {
          "text": " in Figma Dev Mode, with tokens mapped into the library and design system for engineering. Weekly QA involved "
        },
        {
          "text": "WCAG testing, keyboard navigation checks, and screen reader reviews",
          "bold": true
        },
        {
          "text": ", ensuring the accessibility standards carried into production."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/68a2cc3571fa1ad775a0b63c_Screenshot%202025-08-17%20at%2011.45.44%E2%80%AFPM.png",
      "caption": "In-person and asynchronous communication and collaboration for rapid development hang-off"
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Scalability First",
            "bold": true
          },
          {
            "text": ": Designed for location complexity, not just startup use"
          }
        ],
        [
          {
            "text": "Accessibility = Usability",
            "bold": true
          },
          {
            "text": ": WCAG conformance benefitted all users"
          }
        ],
        [
          {
            "text": "Design System as Foundation",
            "bold": true
          },
          {
            "text": ": Allowed devs to launch fast and iterate faster"
          }
        ],
        [
          {
            "text": "Enterprise Readiness",
            "bold": true
          },
          {
            "text": ": Built UpMeals OS to confidently pitch to national retailers like "
          },
          {
            "text": "Save-On-Foods",
            "bold": true
          },
          {
            "text": " and "
          },
          {
            "text": "Loblaws",
            "bold": true
          }
        ]
      ]
    }
  ],
  "drinkfill": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Enhancing User Experience: Redesigning Kiosk UI/UX for Dispensing Machines"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "My client, a provider of dispensing machines catering to office workers and students (B2B, B2C), seeks to enhance the user experience (UI/UX) of their kiosk interface. As the sole designer on this project, my goal is to redesign the product from scratch and significantly improve the purchasing rate by 11%."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Usability challenges in the current kiosk design hinder efficient purchasing experiences."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The original design of the client's kiosk presents several key challenges:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Lack of Visual Appeal: The current design fails to captivate users with its visual presentation, resulting in a lack of engagement."
          }
        ],
        [
          {
            "text": "User Intimidation: Visitors feel intimidated by the kiosk machine and lack confidence in using it due to its complex interface."
          }
        ],
        [
          {
            "text": "User Experience Hurdles: Users encounter various obstacles throughout the purchasing process, leading to frustration and abandonment of transactions."
          }
        ]
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Elevating Kiosk Experience: Designing for Visual Appeal and Seamless Usability"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Enhance the kiosk UI/UX design with captivating graphics and micro-interactions to elevate visual appeal, usability, and efficiency, providing users with seamless purchasing experiences."
        }
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Research"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "During the research phase, I conducted extensive analysis and gathered insights into user behaviour, preferences, and pain points. Key aspects considered include:"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1. Examine the Original Design and Interactions"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Upon thorough examination of the original design, it became apparent that significant improvements were necessary to enhance both visual appeal and user experience. Several notable flaws were identified, primarily revolving around three key areas:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Visual Engagement",
            "bold": true
          },
          {
            "text": ": The landing page and product selection interface lacked compelling visual elements, failing to captivate users' attention effectively."
          }
        ],
        [
          {
            "text": "User Interaction Process",
            "bold": true
          },
          {
            "text": ": Issues were identified in the payment process, leading to a higher-than-desired bounce rate. Streamlining this interaction flow is imperative to improve user retention and conversion rates."
          }
        ],
        [
          {
            "text": "Clear Call to Action and Instructions",
            "bold": true
          },
          {
            "text": ": Insufficient guidance and unclear instructions hindered users' understanding of how to proceed, particularly in the dispensing process. Implementing clear and concise calls to action and instructions is vital to facilitate smooth user interactions."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Addressing these flaws through strategic design interventions is essential to elevate the overall user experience and drive better outcomes for the product."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2. Competitive research"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Through competitive research, I analyzed brands like Bevi, CocaColaFreeStyle KIOSK, and Algramo to understand their user interaction strategies. I aimed to leverage their strengths to enhance our own product, focusing on user engagement and interface design."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "3. Mood Board Development to Align Client Requirements"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In my exploration of beverage kiosk interaction design, I undertook a thorough study involving prominent brands such as Chatime, Starbucks, IKEA, KFC, McDonald's, Burger King, and bank ATMs. By expanding the research beyond drink dispensing machines, I sought insights and innovative ideas from a diverse array of sources."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This method facilitated effective decision-making by providing a comprehensive overview of design options. It ensured that the final UI/UX design not only aligned with the client's tastes but also incorporated industry best practices and innovative concepts. Ultimately, this approach streamlined communication, fostered collaboration, and propelled the project forward with creativity and efficiency."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514651c7cafa9231fa777f_66275614cfe832384faaaaa3_Screenshot%25202024-04-22%2520at%252011.32.09%25E2%2580%25AFPM.png",
      "caption": "Categorized Mood Board to organize specific features"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Recognizing the significance of visual appeal and understanding the client's preferences, I devised an innovative approach. I meticulously curated multiple mood boards, meticulously categorizing content to examine specific pages and functions in-depth. These mood boards showcased various design elements, functions, pages, indicators, and Call to Actions (CTA), allowing the client to visualize and select preferred design aspects with ease."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Key Findings"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Based on the research findings, several critical insights were uncovered:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Simplified Navigation:",
            "bold": true
          },
          {
            "text": " Users prefer a streamlined interface with intuitive navigation to facilitate quick and easy transactions."
          }
        ],
        [
          {
            "text": "Visual Appeal:",
            "bold": true
          },
          {
            "text": " A visually appealing design with cohesive branding elements enhances user engagement and trust."
          }
        ],
        [
          {
            "text": "Accessibility:",
            "bold": true
          },
          {
            "text": " Ensuring accessibility features are integrated to accommodate users with diverse needs and abilities."
          }
        ],
        [
          {
            "text": "Efficiency:",
            "bold": true
          },
          {
            "text": " Optimizing the purchasing process to minimize friction and reduce transaction times."
          }
        ]
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Ideation & Conceptualization",
          "bold": true
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1",
          "bold": true
        },
        {
          "text": ". Colour Selection"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "As I embark on revitalizing the Kiosk UI/UX design, my client and I seek not only a functional upgrade but also a reimagined visual identity. This journey begins with a thorough exploration of color palettes, aiming to seamlessly blend user engagement with the client's aspirations."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Central to the client's vision is the infusion of modernity and luxury, mobile and premium. Drawing inspiration from ethereal aesthetics, our objective is to craft an ambiance that exudes sophistication and artistic allure."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "With our target audience primarily consisting of female users, it's paramount that our rebranded visual identity resonates deeply with their preferences and sensibilities."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514651c7cafa9231fa7756_66278fbd8224c57e4d24683c_Screenshot%25202024-04-23%2520at%25203.38.38%25E2%2580%25AFAM.png",
      "caption": "Colour Palette"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The colour selection strategy revolves around evoking a sense of nobility and premium quality. The rich brown gradient of #BC8439 and #895E25 serves as our primary colour, instilling an aura of opulence and exclusivity. To maintain visual coherence and sleekness, we opt for a "
        },
        {
          "text": "monochromatic palette",
          "bold": true
        },
        {
          "text": ", ensuring consistency across the user interface."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Furthermore, our secondary colour (#BC8439) and accent colour (#D47D09) are meticulously chosen from within the brown spectrum, adding depth and visual interest while staying true to our theme of luxury and refinement."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "2. Rapid Sketches and wireframing"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I conducted extensive sketching sessions, producing a multitude of annotated sketches to present my conceptual ideas comprehensively to stakeholders, hardware and software engineers, and the marketing team. This method enabled us to pinpoint genuine requirements, identify engineering constraints within the QT system and current setup, and address concerns and preferences. Consequently, the design process and decision-making were significantly enhanced in terms of effectiveness and efficiency."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514651c7cafa9231fa7794_6628dfedc1482560a490223d_Sketch_Kiosk.jpeg",
      "caption": "Rapid sketch for aligning ideas and decisions"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Mockup Design and Prototype"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Key UI UX Improvements"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Improved User Experience:",
            "bold": true
          },
          {
            "text": " The redesigned interface offers a more intuitive and efficient user experience, leading to increased user satisfaction."
          }
        ],
        [
          {
            "text": "Enhanced Engagement:",
            "bold": true
          },
          {
            "text": " Visual enhancements and streamlined navigation contribute to higher user engagement and interaction rates."
          }
        ],
        [
          {
            "text": "Increased Conversion Rate:",
            "bold": true
          },
          {
            "text": " The redesigned kiosk interface resulted in an "
          },
          {
            "text": "11% increase in the purchasing rate",
            "bold": true
          },
          {
            "text": ", exceeding the client's expectations."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514652c7cafa9231fa77be_662a22a4d83de5d990f0b561_Kiosk%2520feature%25201_1.gif"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 1. Enhancing User Navigation and Product Selection with Clear Visual Cues"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In my endeavour to optimize user experience, I have meticulously implemented clear visual cues aimed at streamlining step progression and distinguishing between product categories. By leveraging high-fidelity product imagery and crafting succinct yet informative UX copy, I ensure that drink products are prominently showcased, enriching the browsing experience with visually captivating and informative content. Through strategically placed buttons, icons, and instructional prompts, users are seamlessly guided through the interaction process, empowering them to make informed selections and navigate the interface with ease. This holistic approach to visual design fosters intuitive user navigation and enhances overall engagement with the kiosk interface."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514652c7cafa9231fa77c2_662a2375c9dd752ec739b0cf_Product%2520Selection.jpeg"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 2. Accessibility - Adjustment Bar"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In the realm of UI/UX design, the seamless interaction between users and touchscreens is paramount. Recognizing this, I delved into specific research on font size, button size, and screen dimensions, understanding their pivotal role in enhancing accessibility and user engagement. ("
        },
        {
          "text": "see details via my article",
          "href": "https://yingdesign.medium.com/kiosk-user-interface-ui-design-notes-for-ya-4b58a03240bb"
        },
        {
          "text": ")"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Button Size: Minimum of 20 mm or more"
          }
        ],
        [
          {
            "text": "Distance between Buttons: Minimum of 5 mm or more"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Minimum button size: 82 px"
          }
        ],
        [
          {
            "text": "Minimum distance between buttons: 21 px"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "H1 Headline: 42 px for main instructions"
          }
        ],
        [
          {
            "text": "H2 Sub-headlines: 25.5 px for additional instructions"
          }
        ],
        [
          {
            "text": "Main function button labels: 25.5 px"
          }
        ],
        [
          {
            "text": "Primary button labels: 20 px"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "My meticulous approach to kiosk UI/UX design prioritizes user experience and accessibility. Incorporating legible text, appropriate contrast, and large touch targets, I ensure seamless interaction for all users. Specifically, the button design focuses on easy pressing, promoting inclusivity and usability."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514652c7cafa9231fa77a8_662a2f8054b5366ab59dbc67_Kiosk%2520feature%25202.gif"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 3. Seamless Transaction Processing for Payment and Confirmation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In the realm of kiosk interface design, the integration of micro animations, graphic elements, and visual cues during transaction processing plays a crucial role in guiding users seamlessly through the payment and confirmation process. A secure and streamlined process for payment and confirmation is essential to ensure a seamless user experience. By meticulously crafting micro animations and visual cues, we aim to create a cohesive and user-friendly interface that facilitates effortless transaction processing while maintaining a high level of security and usability."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 4. Intuitive Touchscreen Interface and interaction"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "My design prioritizes intuitive touchscreen interactions, ensuring users can navigate effortlessly and engage seamlessly with the interface. By incorporating intuitive gestures and responsive touch controls, we enhance the overall user experience, making interactions intuitive and user-friendly."
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Touchscreens play a vital role in user interaction, offering intuitive and low-friction experiences."
          }
        ],
        [
          {
            "text": "Prompts to touch, such as words on the screen and visual cues, enhance user understanding of interactive elements."
          }
        ],
        [
          {
            "text": "Attract screens, displayed when the device is idle, can serve as prompts indicating interactivity."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514652c7cafa9231fa77ab_662a30c7d7f1dce51b02428d_Kiosk%2520feature%25201_4.gif"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 5. User Guidance for Beverage Extrusion"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "One of the most challenging aspects",
          "bold": true
        },
        {
          "text": " of this kiosk interface design lies in instructing users on correctly extruding their selected beverage. This "
        },
        {
          "text": "IoT-driven process",
          "bold": true
        },
        {
          "text": " requires seamless integration of software, hardware, and design elements to ensure a smooth user experience. Through the implementation of intuitive visual cues, clear instructions, and interactive elements, we aim to guide users through the beverage extrusion process with ease and confidence. By leveraging micro animations and graphic design, we enhance user understanding and engagement, ultimately delivering a satisfying and efficient interaction experience."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 6. Consistent Branding and Design System"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Ensuring consistent branding and adherence to a design system is paramount for reinforcing the client's identity and fostering product recognition across kiosk interfaces. By maintaining uniformity in spacing, colours, typography, visual style, and button usage across all pages, the interface establishes a cohesive brand presence that resonates with users. This consistency not only enhances brand recognition but also instills trust and familiarity, resulting in a more immersive and engaging user experience."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "UI Flow for Decision-Making"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I orchestrated a comprehensive UI flow to foster clear understanding of the established interactions among stakeholders, developers, and marketing teams. Following thorough discussion and decision-making, I iterated the prototype to incorporate agreed-upon changes."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514651c7cafa9231fa7782_6628802e9f16b51d38780705_Screenshot%25202024-04-23%2520at%25208.41.27%25E2%2580%25AFPM.png",
      "caption": "UI Flow"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Establishing a Robust Style Guide and Design System"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67514651c7cafa9231fa7770_662ae69ba452013b29d4a936_Screenshot%25202024-04-25%2520at%25204.18.31%25E2%2580%25AFPM.png",
      "caption": "Style Guide and Design System"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In every project, maintaining consistency and coherence in design elements is paramount. I meticulously crafted a design system encompassing text styles, colour palettes, button configurations, icon symbols, and micro-animation components using tools like Figma. This systematic approach ensures uniformity across the interface, enhancing user experience and brand identity."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Additionally, upon completing the MVP design, I compiled a comprehensive UI Style Guide and asset collections. These resources serve as invaluable references for future designers, developers, and marketing personnel, enabling them to swiftly grasp the design principles and implementations."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "By establishing a robust style guide and design system, I ensure continuity and efficiency in design iterations and implementations, ultimately contributing to the success of the project."
        }
      ]
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Despite recognizing the need for certain UI/UX enhancements, such as streamlined payment steps, I acknowledged the constraints of time limitations on engineering resources and dynamic design cycles. Consequently, I cataloged these suggestions for future iterations, ensuring a balanced approach between immediate product launch requirements and long-term UX improvements."
          }
        ],
        [
          {
            "text": "While prioritizing rapid product launch at the behest of the startup founder, I maintained a commitment to user-centric design by planning additional user tests and insight interviews post-MVP launch. This strategic decision ensures that user feedback is incorporated iteratively, optimizing the product's user experience without impeding the urgency of market entry."
          }
        ],
        [
          {
            "text": "Recognizing the interdisciplinary nature of the project, I actively engaged with software and hardware engineers to integrate design solutions seamlessly. Additionally, collaboration with marketing personnel facilitated alignment on UX copy and marketing strategies, enriching the overall product experience and market positioning."
          }
        ],
        [
          {
            "text": "In response to challenges encountered during client presentations, I refined my strategy to streamline decision-making. By presenting three distinct design directions—each catering to different priorities such as personal preference, company goals, and user/stakeholder preferences—I facilitated more efficient discussions and enabled the client to make informed decisions with clarity and confidence."
          }
        ]
      ]
    }
  ],
  "neesh": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "How might we support LGBTQ2+ individuals to alleviate anxieties about their sexual orientation and self-identity"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "As a senior product designer and product owner, I led a non-profit startup's mobile app development project from ideation to launch on the iOS App Store in just 3.5 months. Responsibilities included strategic ideation, UX research, concept development, prototyping, iterative design, collaboration with developers, and facilitating agile methodologies. Achievements included validating the first MVP design prototype through 25 rounds of usability and accessibility testing. Deliverables comprised defining Information Architecture (IA) and creating a Product Requirement Document (PRD) for effective collaboration. The outcome was a seamless user experience that resonated with our target audience, showcasing my expertise in UX design and product management."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "42% of queer youth seriously considered attempting suicide, even in 2021."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Queer college students are looking for a positive affirming space to gain peer support for a sense of belonging and advice from lived experiences of other queer individuals and alleviate their anxiety about finding acceptance in themselves and society. However, few apps let users share queer-specific stories or easily find others’ stories in the LGBTQ2+ community. Plus LGBTQ2+ social apps are geared toward romantic and/or physical relationships."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Empowering LGBTQ2+ College Students to Find Community and Support"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Neesh, designed for LGBTQ2+ individuals in Canada, offers a secure digital space to foster belonging and alleviate anxieties about acceptance. Unlike other platforms, Neesh prioritizes peer support, providing relevant information, practical tips, and real-life experiences. Users freely express themselves, find solidarity, and gain the knowledge they need, empowering them to navigate their identities with confidence."
        }
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Primary Research"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Achievements"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To verify our hypothesis from secondary research for the above problem and potential solution, I led the team to conduct 9 user insight interviews by recruiting queer participants in the beginning 2 weeks. And, we summarized the analysis with 3 personas to include 3 main different situations within LGBTQ2+ groups."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Personas"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To enhance our understanding of the unique challenges and needs of LGBTQ2+ individuals, we meticulously distilled and reassembled the insights gathered from our user research efforts. Through this process, we crafted three personas that vividly encapsulate the diverse experiences and perspectives within this community."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac9ba92a270e76b6bb8_6608ddcc2a64b123bed7fdd0_persona1.jpeg",
      "caption": "Reza - Persona 1/3"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Age: 34"
          }
        ],
        [
          {
            "text": "Gender: Female"
          }
        ],
        [
          {
            "text": "Pronoun: She/her"
          }
        ],
        [
          {
            "text": "Sexual orientation: Bisexual"
          }
        ],
        [
          {
            "text": "Status: closet, never come out to anyone"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Growing up in a conservative place"
          }
        ],
        [
          {
            "text": "Family has conservative views about homosexuality"
          }
        ],
        [
          {
            "text": "New immigrant from Iran"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "No queer peer support"
          }
        ],
        [
          {
            "text": "There are school orgs available, but I don’t want to show my face to anyone"
          }
        ],
        [
          {
            "text": "Fear of reaction from family and friends with heteronormative views"
          }
        ],
        [
          {
            "text": "Fear of bully by sexual orientation"
          }
        ],
        [
          {
            "text": "Fear of being treated differently once she comes out"
          }
        ],
        [
          {
            "text": "Scare of getting kicked out of home if parents find out her sexual orientation"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Safe space to explore and learn more about sexuality"
          }
        ],
        [
          {
            "text": "Encouraging or positive message"
          }
        ],
        [
          {
            "text": "Anonymity"
          }
        ],
        [
          {
            "text": "Quiet, lo-fi way to be supported"
          }
        ],
        [
          {
            "text": "Another queer peer who has similar experience"
          }
        ],
        [
          {
            "text": "Feeling that it's ok to be who I am"
          }
        ],
        [
          {
            "text": "Online friendshipIntimate"
          }
        ],
        [
          {
            "text": "1-on-1 conversation"
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac8ba92a270e76b6b70_6608e03ab7bf7090955bbfc2_persona2.jpeg",
      "caption": "Alex - Persona 2/3"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Age: 27"
          }
        ],
        [
          {
            "text": "Gender: Transgender"
          }
        ],
        [
          {
            "text": "Pronoun: They/them"
          }
        ],
        [
          {
            "text": "Sexual orientation: Pansexual"
          }
        ],
        [
          {
            "text": "Status: Openly out to everyone"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Looking to do transition surgery"
          }
        ],
        [
          {
            "text": "Canadian who born and raised up in Canada"
          }
        ],
        [
          {
            "text": "Family has concerns and conflicts about the surgery but they are okay with their sexual orientation"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Feeling of underrepresented"
          }
        ],
        [
          {
            "text": "Higher risk for getting bullied because of their different appearance"
          }
        ],
        [
          {
            "text": "Lack of access to health care as a transgender student"
          }
        ],
        [
          {
            "text": "On campus resources are not easily accessible due to life circumstances"
          }
        ],
        [
          {
            "text": "Difficult to find a romantic partner - Connections through dating apps are not meaningful - ppl look for hookup"
          }
        ],
        [
          {
            "text": "Pronouns and misgendering"
          }
        ],
        [
          {
            "text": "Feel the pressure to educate people in a non-confrontational way"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Find an appropriate/suitable medical resource (doctor for surgery)"
          }
        ],
        [
          {
            "text": "One stop point for all the resources"
          }
        ],
        [
          {
            "text": "Meet other transgender peers"
          }
        ],
        [
          {
            "text": "See positive trans representation"
          }
        ],
        [
          {
            "text": "Gender expression"
          }
        ],
        [
          {
            "text": "Have a safe environment to feel comfortable in their gender identity to dress what they want"
          }
        ],
        [
          {
            "text": "Be called by the correct pronoun"
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac9ba92a270e76b6bc1_660914a3ddcc6311b3c2ebea_persona3.jpeg",
      "caption": "Filip - Persona 3/3"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Age: 21"
          }
        ],
        [
          {
            "text": "Gender: Gay male"
          }
        ],
        [
          {
            "text": "Pronoun: He/him"
          }
        ],
        [
          {
            "text": "Sexual orientation: Same sex"
          }
        ],
        [
          {
            "text": "Status: Come out only to friends"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Student athlete"
          }
        ],
        [
          {
            "text": "Immigrant from Poland"
          }
        ],
        [
          {
            "text": "Family seems okay to LGBTQ2+, but he's not so sureHas been living in US for 3 years"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "No queer peer support"
          }
        ],
        [
          {
            "text": "There are school orgs available, but I don’t want to show my face to anyone"
          }
        ],
        [
          {
            "text": "Fear of reaction from family and friends with heteronormative views"
          }
        ],
        [
          {
            "text": "Fear of bully by sexual orientation"
          }
        ],
        [
          {
            "text": "Fear of being treated differently once she comes out"
          }
        ],
        [
          {
            "text": "Scare of getting kicked out of home if parents find out her sexual orientation"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Queer's real-life experience/ suggestions"
          }
        ],
        [
          {
            "text": "Meet more queer friends/ allies"
          }
        ],
        [
          {
            "text": "Connect with like-minded queers on campus or in other schoolsLaid back space after a long day"
          }
        ],
        [
          {
            "text": "Easier access to LGBTQ resources"
          }
        ],
        [
          {
            "text": "A place where they can feel safe to express themselves"
          }
        ]
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Ideation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "According to the research and personas, we practiced 2-3 times of paper prototypes and bullseye to figure out and formulate an optimal solution from 0 to 1."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Paper Prototyping"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I led the team to run activities to gather our ideas for the problems, demand, and opportunities and discuss it as a team."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac8ba92a270e76b6b6d_66091a57eef4f37b60f17161_paper%2520prototyping2.jpeg",
      "caption": "Wireframe/sketch activity for the app concepts and features"
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Bullseye"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "We engaged in a dynamic brainstorming session to generate a multitude of ideas, which we then meticulously assessed using the bullseye technique to pinpoint our primary areas of focus. Through this iterative process, we honed in on three key pillars that form the foundation of our strategy, enabling us to streamline our efforts and accelerate progress toward our goals."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Queer-specific"
          }
        ],
        [
          {
            "text": "A sense of belonging"
          }
        ],
        [
          {
            "text": "Safe space"
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac8ba92a270e76b6b73_66091d428f15f22593f475c1_Bullseye.jpeg",
      "caption": "Ideas and bullseye processes"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Information Architecture"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "According to the research and personas, I conducted the 1st version of "
        },
        {
          "text": "User Flow and Functional Map ",
          "href": "https://www.figma.com/file/XaPHH0qW0hk1z5JFOefO1U/User-flow-(to-Dev)?type=whiteboard&node-id=0%3A1&t=WymfFj0w8ZH7pDgZ-1"
        },
        {
          "text": "to communicate with the product designers and developers."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "With UX design and interaction design in mind, I had iterated them 4 times while the plan changes along with the team’s discussions."
        }
      ]
    },
    {
      "type": "embed",
      "src": "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FXaPHH0qW0hk1z5JFOefO1U%2FUser-flow-%28to-Dev%29%3Ftype%3Dwhiteboard%26node-id%3D0%253A1%26t%3DWymfFj0w8ZH7pDgZ-1",
      "fallbackUrl": "https://www.figma.com/file/XaPHH0qW0hk1z5JFOefO1U/User-flow-(to-Dev)?type=whiteboard&node-id=0%3A1&t=WymfFj0w8ZH7pDgZ-1",
      "title": "Interactive FigJam User Flow & Functional Map"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Usability Testing"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Following the user flow and functional map, I led the designers to make 10 different versions of ios design prototypes on Figma and 3 testing plans on Notion for the usability testings by Aug. 2022. Here, I only list the 3rd usability testing (with prototype 0.8, as below) for building the 1.0 prototype, which is the one we sent to the UBC programming team to develop and collaborate."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "User test #3 - Test Plan"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In the user test, I recruit LGBTQ2+ users and participated by switching the roles of facilitator, observer, and note-taker to understand users’ live reaction and behavior."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Test Goal"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The purpose of usability test #2 is to collect feedback about how users use Neesh app, what problems they may encounter using the app, what improvements they would like to see to make it easier to engage with (active) convos, tag system and profile, and what feelings they have to the visual and copy."
        }
      ]
    },
    {
      "type": "embed",
      "src": "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Fj96cB7aZEWL9tMkIx54YSu%2FNeesh%3Fembed_host%3Dshare%26kind%3Dproto%26node-id%3D775-19282%26page-id%3D736%253A9662%26scaling%3Dscale-down%26starting-point-node-id%3D775%253A19282%26viewport%3D-1559%252C4347%252C0.47%26mode%3Ddesign%26t%3DwcQaX9m5pXHyNyyj-1",
      "fallbackUrl": "https://www.figma.com/proto/j96cB7aZEWL9tMkIx54YSu/Neesh?embed_host=share&kind=proto&node-id=775-19282&page-id=736%3A9662&scaling=scale-down&starting-point-node-id=775%3A19282&viewport=-1559%2C4347%2C0.47&mode=design&t=wcQaX9m5pXHyNyyj-1",
      "title": "Interactive Figma Prototype"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To have a better experience, please enlarge the prototype into full screen by clicking the icon at the top right corner. If you cannot directly access the 0.8 prototype on this page, please try it via this link: "
        },
        {
          "text": "shorturl.at/owL45",
          "href": "https://shorturl.at/owL45"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Analysis & Summary"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "System Usability Score Result (SUS): 90.31%"
          }
        ],
        [
          {
            "text": "Easy to use"
          }
        ],
        [
          {
            "text": "Eye-catching UI Design"
          }
        ],
        [
          {
            "text": "Users mainly found the app Comfortable and Fun - based on Product Reaction result"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The researchers also observed the usability problems and prioritized the tasks for iterating the experience. Here, I only list high priority recommendations:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Improve UX: eg. once user selected a tag, the Enter button change state from disabled to enabled; Needs clear instructions/explanations on how to select the topics"
          }
        ],
        [
          {
            "text": "Consider a indicator for featured comment"
          }
        ],
        [
          {
            "text": "Make clear what the Shoutout function (like) is for the users"
          }
        ],
        [
          {
            "text": "Change the symbol and hide the password for security"
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Beside the iteration of UI/UX design, I also updated the user flow and functional map according to the analysis and takeaways after each user test."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Iteration - Version 1.0 Design Prototype"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac9ba92a270e76b6b77_660e7b507bdf70ca6539565b_Untitled-1.gif"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Product Requirement Document",
          "href": "https://subsequent-yuzu-309.notion.site/Product-Requirement-Document-114c701c2593483c87e09a99e4eb4ee6?pvs=4"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After the 3.5 months ideation, implementation, design prototyping, and verification (user test), I wrote a Product Requirement Document (PRD) to build the "
        },
        {
          "text": "Minimum Viable Product (MVP)",
          "bold": true
        },
        {
          "text": " with the programming UBC and BCIT teams. It includes:"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "1. Background"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I clarified and simplified "
        },
        {
          "text": "Target Audience, Problem overview,",
          "bold": true
        },
        {
          "text": " "
        },
        {
          "text": "Goals & Success, Non-goals, and Risks",
          "bold": true
        },
        {
          "text": " to let the developers know the background knowledge and main purpose for this product."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "2. Launch Plan"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I defined and prioritized the key features for Minimum Viable Product (MVP) with Timeline, User Story, Feature Description, Milestone, and Decision Log."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "3. Product Key Features List"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The 1st MVP is expected to launch on Apple Store by the end of April  2023 which mainly focus on the features comprising the pages and system of the "
        },
        {
          "text": "Feed page, the Inactive Convo page, Tag system (explore), Start a convo, Reply system, and Notification (Activity) with user stories ",
          "bold": true
        },
        {
          "text": "to let the devs understand the scenario"
        },
        {
          "text": "s",
          "bold": true
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67516ac9ba92a270e76b6b7a_660a38e6d4cb0876d072448d_Features.jpeg",
      "caption": "Product Key Features List"
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This is the 1st time I took charge of Product Owner and project manager roles with my UI/UX design experiences. With my passion to contribute to the LGBTQ2+ community, I learnt a lot during the whole process. Overall, I practiced various problem-solving skills, user tests, pitches, and collaborations."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1. Users and participants are significant"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- Recruiting more users in each LGBTQ2+ categories for primary research can make our ideas and final prototype more verified, convincing, and inclusive."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- The product and project works could block my way so dragging myself back with users is essential"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- Importance of respect expertise and encourage various perspectives"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2. Each step is an opportunity for enhancing"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- It’s challenging to find LGBTQ2+ users attending user insight interview in the beginning but I insisted to reach out and finally recruited 8 users."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- Your saying could inspire someone’s mind"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "3. Perfection isn't always necessary"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- Just conduct your belief with rapid iteration"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "- Mistakes or failures can be my success friends"
        }
      ]
    }
  ],
  "tourism-ar-game": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "How might we encourage participants take action to visit North West Territory thorough a virtually experience which is made based on the natures and information about the region."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "My aim for this project is to leverage my UI/UX expertise to develop a design prototype from concept to completion. The objective is to inspire adventurous individuals to explore the Northwest Territories. Through an immersive virtual experience showcasing the region's natural beauty and informative content, users will be motivated to embark on a journey to the Northwest Territories."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Encourage young experience seekers in western Canada to travel to the NWT as a way to explore what unique experiences the north as to offer."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "While the NWT is known as one of the best places to see aurora, only a small percentage of Canada makes the trip up north. Few Canadians know what the “far north” has to offer and hold assumptions that don’t accurately represent the region."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "A mobile AR walking tour of the NWT that engages young experience seekers in a 3D environment."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "According to the problem and research results, we proposed 10 solid ideas to the clients to build the product from 0 to 1. And, I’m proud that my idea-AR walking tour was selected by all the clients. To be more specific, we defined the solution with "
        },
        {
          "text": "Agile Statement",
          "bold": true
        },
        {
          "text": ":"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "For",
          "bold": true
        },
        {
          "text": " young experience seekers"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Who",
          "bold": true
        },
        {
          "text": " are looking for new experiences outside of their comfort zone"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The product",
          "bold": true
        },
        {
          "text": " NWT walking tour"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Is",
          "bold": true
        },
        {
          "text": " a AR experience accessible on smart phones"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Which",
          "bold": true
        },
        {
          "text": " provides a glimpse into what the NWT offers during all seasons"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Comparing to",
          "bold": true
        },
        {
          "text": " traditional tourism marketing such as digital and print material"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Our product",
          "bold": true
        },
        {
          "text": " engages the user in a 3D environment"
        }
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Research"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "From 0 to 1, the team and I started doing research to find an optimal solution and potential market that can solve the defined problem. We summarized our primary, secondary and comparative research to the persona."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Persona"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a2786550e3_660fcc17335a27719eaf3076_Persona_AR.jpeg",
      "caption": "Persona_Young seeker"
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Name: Hannah Johnson"
          }
        ],
        [
          {
            "text": "Age: 27"
          }
        ],
        [
          {
            "text": "Gender: Female"
          }
        ],
        [
          {
            "text": "Income: 60,000 a year"
          }
        ],
        [
          {
            "text": "Occupation: Industry relations for a medium start up"
          }
        ],
        [
          {
            "text": "Education: Bachelors in Business"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Hannah likes new experiences with new products, travel and fun, which she can share on social media and find information easily, but the traditional travel marketing doesn’t satisfy her need."
          }
        ],
        [
          {
            "text": "Hannah seeks diversity travel through cultural sampling and nature scenes, instead of city environment."
          }
        ],
        [
          {
            "text": "Hannah has limited time span and low expense in travel"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Apply virtual experiences for marketing with state-of-art technology and social elements can attract young adventurers’ attention and satisfy Hannah’s sharing demand."
          }
        ],
        [
          {
            "text": "Northwest Territory provides a far-north adventure with unique culture and natural sceneries."
          }
        ],
        [
          {
            "text": "The travel expense and time span from Vancouver to Northwest territory are, in fact, affordable and suitable to this group of people."
          }
        ]
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "UX Design"
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "User flow"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I crafted the initial user flow by synthesizing client specifications, internal team deliberations, and my research insights. The flow begins with a landing page accessed via a QR code, aligning with the team's decision to develop the product as a website for universal device accessibility, meeting the clients' diverse needs."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a2786550e0_660fcf02c167b01905a4b9aa_User%2520flow.jpeg",
      "caption": "User flow"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Before users embark on the web-based AR walking tour, I facilitated discussions with both clients and the internal team by presenting quick sketches of the process. This step allowed us to visualize and refine the journey, ensuring alignment with project objectives and user expectations."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Users come by the wall in the mural festival and scan the QR code to land our AR web and start the journey. (in the 1st design, we aimed for collaborating with Vancouver mural festival to promote this AR experience)"
          }
        ],
        [
          {
            "text": "Users found the the QR code, e.g. at the bus station or somewhere, and the GPS system on their phone will direct users to the start point (walking tour area, e.g. in a park). Then, the user starts the AR journey."
          }
        ],
        [
          {
            "text": "After opening the website by scanning the QRcode, there is going to be an instruction about how to start the NWT AR tour by your device. The instruction will show the user how to use functions in the application."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a278655110_661317caff3fd2e80be554f0_Quick%2520sketch_Instruction%2520UI.jpeg",
      "caption": "Quick sketch_Instruction UI"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a2786550dd_660fcfb7ad726e1e59e36019_Quick%2520sketch_QR%2520code%2520spots.jpeg",
      "caption": "Quick sketch_QR code spots"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1st UI Flow (Wireframe)"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a27865511c_66139bb54beec3a966ce7050_1st%2520UI%2520Flow%2520(Wireframe)_2.gif"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After presenting and discussing with the clients for our 3 different versions of the initial UI Flow (Wireframe). We refined the ideas from these 3 flows into one, as showing in the wireframe.In this stage, we had a pivot and changed the direction to allow users experience the tour anywhere, which means in the their rooms, a park, or an office wherever they get the tour’s QR code. During the tour, users can understand what to do by an onboarding guide with simple instructions. Also, when they walk close to the elements, the green dot will light up to let users click its information."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Constraints"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Considering the ethical concern and the marketing purpose from the clients, the product  cannot be designed for starting the AR tour at the places not within North West Territory."
          }
        ],
        [
          {
            "text": "The information dots cannot be well presented with 2D/3D UI system in the AR environment in the programming perspective."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a2786550f5_66139ded073b6402680caf10_2nd%2520UI%2520Flow%2520(Wireframe)_2.gif"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2nd UI Flow (Wireframe)"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After discussing the 1st UI flow with the clients, we added an onboarding process (tutorial) after the user land on the AR environment. The scenes and 3D elements also be made by the 3D modeller. The developer also build up the environment, 3D, and UI elements in VR on Unity."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Game Map Design"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512073050860a2786550e6_661339c05902f9c02fa14f38_Route%2520Map.jpeg"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The experiences current layout encourages the user to move in one direction in a 2m-by-2m space. Models may reside outside of the safe zone to create a larger-than- life experience. The user will start the onboarding within scene1 and walk through the scenes in sequence with the animal guide’s instruction."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "AR UX Design (developed)"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655188_6613a189e8b895f732721eb2_AR%2520tour%2520-%2520final%2520walk%2520through_1.gif"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To achieve a great user experience in AR setting, I researched the updated guidelines from Google, Apple, Unity, and other AR UX design articles. Below are the summaries for the key points we utilized in our AR walking tour. The developer built the AR environment and UI/UX elements based on the 2nd UX design and settle it up on Testfight."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Constraints"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Except keeping the foundational AR UX rules in mind, I found matching the exact distance between AR environment and real world is an essential and difficult part for UX designer. I suggested the developer trying multiple approaches including Class ARRaycastManager, TryAcquireHumanDepthCpuImage(out XRCpuImage), and ARcore measurement to measure the distance."
          }
        ],
        [
          {
            "text": "The design requirements cannot be implemented completely before usability test because the developer didn’t have experience in AR design and the project is quiet urgent (time limitation). Thus, we (the designers) can only applied the version made by the developers for the usability testing."
          }
        ]
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Usability testing"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The primary user test was conducted to understand how users feel about the AR experience and the app’s general usability. It was conducted primarily in person but did have additional tests outside of the space. It was moderated and included a semi-structured interview and lasted around 30 minutes."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Test Propose"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The primary user test was conducted to understand how users feel about the AR experience and the app’s general usability. It was conducted primarily in person but did have additional tests outside of the space. It was moderated and included a semi-structured interview and lasted around 30 minutes."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Implementation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I conducted the test in 3 main sessions with another UX designer in the usability test."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Provide the user a clear agenda and understandings for this user testing"
          }
        ],
        [
          {
            "text": "consent form and filming agreement"
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "According to our test goals, we setup 3 tasks to observe how the users interact with the objects and the UI elements/instructions/hints."
          }
        ],
        [
          {
            "text": "The 1st task had the user use the app for the first time and go through the onboarding experience. The 2nd task had the user explore the rest of the experience with no facilitator intervention."
          }
        ],
        [
          {
            "text": "We asked questions right after each task to examine if they understood the ideas and their thoughts when experience it."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To complete the test the users finished with a post-test questionnaire asking them to reflect on the experience and its impacts."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655145_6613a39c52e283944fccf9ed_User%2520test%2520%25232.jpeg",
      "caption": "User test #2"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655148_6613a381f1c096d672a81fd7_User%2520test%2520%25231.jpeg",
      "caption": "User test #1"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "*2 scenes from 9 of usability testing which the designers facilitated and observed when the users were exploring the AR experience. (the display of the photos were approved by the users)"
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Usability Testing Analysis"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In the user test, I and another designer took turns to be a facilitator and observer. With the notes, we conducted an activity to categorize with positive/negative feedback/observations and analyzed the result (with red dots showing priorities)."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655151_6613a66a0a5b1afe7f8f3344_Analysis%2520activity%2520-%2520Categorize.jpeg",
      "caption": "Analysis activity - Categorizing"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Takeaways"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Considering the work units and the scale in this team, we implemented a KFC activity (Keep, Fix, Change) based on analysis to decide the items which can be input on the 2nd design. We also added a future column for the long-term plan."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655185_6613a6aad84f1696cde07abe_KFC.jpeg",
      "caption": "The result we got from KFC. The iterations for the 3rd version mainly focus on “Fix” and “Change” items."
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Final UI/UX design (3rd version)"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655182_6617a1d0c406cbae0a758acb_Future%2520plan.gif"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "For further development of the project, I refined the design based on the analysis and KFC. While making the iteration, I also did the AR design research again to build a better experience for users.   The user test identified the following additional that would be beneficial to add in the future:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Scaling of model"
          }
        ],
        [
          {
            "text": "Visual guidance more hints during experience"
          }
        ],
        [
          {
            "text": "Add prompt (what to do next) to users for each action"
          }
        ],
        [
          {
            "text": "Additional interesting interactions"
          }
        ],
        [
          {
            "text": "Adjustable font size function"
          }
        ]
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Design focus"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "It was found when users set the start point, they cannot see the models on where they tap. It’s also hard for a programmer to measure it, so we included some measurement systems and steps to make the onboarding experience smoother and clearer."
          }
        ],
        [
          {
            "text": "Furthermore, some users cannot find the next scene or don’t know what to do after the tutorial session. To improve this, minimal but useful visual cues were added for testing. For instance, secondary instruction on top can remind them to close the instructions by tapping on the screen. Also, the navigating motion will appear when users haven’t found the scene in 15 seconds"
          }
        ]
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Design Iteration Highlights"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "1. Navigation Cue (visual cue)"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a278655142_6617a6de3034f895bf0cedd4_Final%2520prototype1.jpeg",
      "caption": "Navigation Cue - after"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a2786551bf_6617a70b4866110fad28ab76_2nd%2520prototype1.jpeg",
      "caption": "Navigation Cue - before"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In the 2nd prototype, users sometimes cannot find the next scene properly but users also said they enjoy exploring the elements.Therefore, while the user lose track in 30 seconds, the navigation icon with its motion will show up leading them to the spot."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "2. Secondary Tips"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a27865513f_6617a618a515db1da254e8c5_Final%2520prototype2.jpeg",
      "caption": "Secondary Tips - after"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a27865514b_6617a620c313ffcd0cec36d8_2nd%2520prototype2.jpeg",
      "caption": "Secondary Tips - before"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "As per 3 users said they want to purely enjoy the scene, and considering the mobile screen is generally small. I aimed for letting users have control to explore more or fewer visuals in the tour.Thus, after users tap on a random place on the screen, all the UI displays will disappear. When they tap again, it will show up."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "3. Model Placement"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a27865518b_6617a507423ff09b3959a881_Model%2520Placement.gif",
      "caption": "Model Placement - After"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67512074050860a27865514e_6617a539a5389eb09aa13be4_2nd%2520prototype3.jpeg",
      "caption": "Model Placement - Before"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The model placement action is a very important part for the experience. We found 2 participants cannot understand the instruction even they read the whole guiding text seriously. I found the problem are:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "The text guide is not intuitive enough."
          }
        ],
        [
          {
            "text": "The visual guide is not clear enough."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After loading the product, it will suggest users move to a place with enough space before starting their tour. It also shows them a reminder in a clear play space. After users move their camera aiming at the floor, they will see the dots on the probable area and set the start point for the first model in the tour."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Next Usability Testing Plan"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This test consists of the user using the app as normal while talking out loud as the facilitator observes. The facilitator should watch how the user goes through the onboarding, sets up the experience, manoeuvres through it and finally how they liked it."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "The first task asks the user to go through the process of setting up the experience, they are asked about the said experience."
          }
        ],
        [
          {
            "text": "The final task has them navigate through the rest of the experience, at the end asking them about navigating the map with the cues and what they found."
          }
        ]
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The participants are then asked some post-test questions regarding the overall experience, the information they read and any pain points."
        }
      ]
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Design Achievements"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "I independently accomplished the final iteration (UI/UX) with design spec and the usability testing plan."
          }
        ],
        [
          {
            "text": "I built the foundational structure of AR UX design and implemented the tailored general rules to this product."
          }
        ]
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Evaluation"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "UX designer’s limitation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The largest uniqueness of AR UX is that if the designer has more knowledge of coding in Unity or Unreal, it would be much easier to design the experience. It’s especially for measuring the distance between virtual space and reality."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Alignment with client"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "There’s a pivot in the initial stage because the clients had ethical concerns about NorthWest Territory’s culture and reset on other territories. If I can check  this earlier with the client, the project can be move forward faster."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Fast path is a key while working with an agent (client-oriented)"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The final design cannot be built by the developer and verified with usability testing since the time limitation in merely 2.5 months. However, the 3rd design prototype and testing plan are ready for the later development."
        }
      ]
    }
  ],
  "bluemeg": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "My goal of this project is to redesign the registration system and its user interface to increased the average task completion rate of registration for my client."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Client Background: My client, Bluemeg, provides a one-stop service for an individual or a group establishing a company online quickly. Final Design prototype:"
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Based on the quantitive data, users frequently bounced out on the 1st or 2nd page (sign up & purchase processes), which caused high jump-out rate (near 76%)."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Goal"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Encourage users to complete the registration and purchase process. Provide an intuitive and easy-to-use experience to let users move forward through all the steps. This ultimately increases the company’s business and revenue."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Review of previous design"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d85_661af9d3206333dca49f7d90_Before3.jpeg",
      "caption": "Order confirmation page_Before"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15dc9_661af9efce69af0c08ad149f_Before2.jpeg",
      "caption": "Payment page_Before"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d88_661afa4f0e5f306f0bf58bb5_Before1.jpeg",
      "caption": "Welcome page_Before"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Pain Points Takeaway"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Users were easily distracted and had difficulties completing the actions they should make in the process."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Final Iteration on Hi-fidelity UI &Interaction Design"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "When I designed the visual system and layouts, the wireframe was also iterated with more new ideas along the way."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "UI Flow and Design Spec for developer"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15db5_661afde4ce45512f8d8c2d81_UI%2520Flow.jpeg",
      "caption": "UI Flow"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1. Get started"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15dc3_661afe138bda4a590a22e292_Get%2520started.jpeg"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Only remains BlueMeg’s icon and login icon on the Nav bar to make users take more focus on the page. Further, when users click the BlueMeg's icon for checking the trust points, it shall open by a new page to make sure their filings would not disappear and make users get back to accomplish the sign-up process."
          }
        ],
        [
          {
            "text": "The abstract banner with vibrant blue and green-blue makes the screen of forms become vivid, attractive and comfortable. At the meantime, it also makes users can get more focus on the page and more willing to fill the forms.",
            "bold": true
          }
        ],
        [
          {
            "text": "The white words of BlugMeg with slight shadows for background makes users be influenced by the brand unconsciously and also make the screen noble and professional."
          }
        ],
        [
          {
            "text": "The progress bar lets users clearly recognize the whole process and their current stage and know it would not take them too much time for signup.",
            "bold": true
          }
        ],
        [
          {
            "text": "The ‘trust points’ setting on the top of the page directly indecates what can users gain after the process to make users have more motivation to conduct. Instead of using icon or graphics, I chose graphic labels to highlight the benefits, since it shall not overceed the importance of the selection session."
          }
        ],
        [
          {
            "text": "Use icons and straght languages for ‘call to action’ to let users easily recognize what’s the page for and what should they do in this page.",
            "bold": true
          }
        ],
        [
          {
            "text": "The select part of users' company type is the first priority for this page, so I use icons with gradual colors to catch their eyes and different symbols of the icon can let them recognize the meaning of the item easier. When users arrow hovered the item, the shadow would be darker and deeper to imply they can click on it and choose it directly."
          }
        ],
        [
          {
            "text": "The part of the multiple payment methods shows on the landing page to make users have no worry on payment and get more willing to continue the process.",
            "bold": true
          }
        ],
        [
          {
            "text": "The claim of rights and Terms & Conditions usually set on the footer, since the importance is less relevant than other elements. The chatbot would pop-up when the user clicks it."
          }
        ]
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2. Select Country"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15dae_661b34cbdfa515670ac64159_Country%2520selection.jpeg"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "The top of the select form appears back button to make the users can modify or check their previous fillings. As for the progress bar, when the page accomplished, it would indicate an arrow icon to let the users know the page has been done.",
            "bold": true
          }
        ],
        [
          {
            "text": "For user’s better understanding and attracting, I enhance the selecting jurisdiction part with high-quality pictures, flags, and icons to make them get more desire to choose the one they need."
          }
        ],
        [
          {
            "text": "When the users' preferable jurisdiction is not on the list, they can simply click the 'ADD' icon or the sentence to provide feedback. When clicking, the chatbot would pop-up or the typing column would show right on the page.",
            "bold": true
          }
        ]
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "3. Order Form"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d97_661b35308bda4a590a4eeea3_Order%2520Form.jpeg"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Prioritizing the company name section to remind users their business can be quick start with filling the name on the website. Also, the name checking function of Singapore's form can be highlighted in the first section. Further, for letting each stage can be separated, I clarify the layout with numeral labels and gradient icons to make people simply understand what should they do.",
            "bold": true
          }
        ],
        [
          {
            "text": "It displays 'have chosen' for the required products with darker blue icons to let users clearly know they are must-include items. The gradient icons make each section be divided and get users’ attraction."
          }
        ],
        [
          {
            "text": "Since the company secretary is the most important section of this page, I designed a simple and clear comparable layout for the different packages. Also, I highlight the free including with accent colors and thoughtful typography.",
            "bold": true
          }
        ],
        [
          {
            "text": "If users want to know more about the packages of the company secretary, they can easily press the icon to a new page for detail information."
          }
        ],
        [
          {
            "text": "The part of the optional items, the background of the card becomes light green with a dark shadow when users select the item. At the meantime, the icon becomes energetic blue to make users comprehend their chosen product. As for the items included drop-down list, it directly shows on the card would be better for users recognition.",
            "bold": true
          }
        ],
        [
          {
            "text": "When users are requested to provide their personal information, they usually worried about security. Therefore, I add guarantees to gain their trusts."
          }
        ],
        [
          {
            "text": "If the ordered items could be summarized, it will be useful and beneficial for users. The floating card for order summary assists users to check their order. It simply indicates the functions of changing user-type, nation and entering the coupon number. Also, it marks the prices of the one-time fee, annual fee, and total cost with a clear layout.",
            "bold": true
          }
        ]
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "4. Checkout"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15db1_661b35ae40edaca5a892953e_Checkout.jpeg"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "As users are asked for checkout, they want to make sure the exact products of their order. Accordingly, a detailed order summary should provide with the payment on the same page."
          }
        ],
        [
          {
            "text": "The payment methods display in a clear way of selecting with graphics for users' convenience. The payment details also indicate with a physical payment graphic design to make users ensure their payment method and fill with correct information."
          }
        ]
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Competitive Research"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d9a_661b38f1bd5832badf4ef673_Moodboard.jpeg",
      "caption": "Moodboard_Competitive Research"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I conducted a thorough competitive analysis of successful one-stop service sites to gain insights into their user registration and purchase flows. By understanding the common strategies employed by these platforms, I was able to identify effective solutions to incorporate into my design. This approach informed my decision-making process and ensured that the user experience of my design aligns with industry best practices."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Takeaways"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After examining various one-stop service sites, I realized my client was missing:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "The CTAs are lack of highlights",
            "bold": true
          }
        ],
        [
          {
            "text": "The visual design is too flat and tedious.",
            "bold": true
          }
        ],
        [
          {
            "text": "There’re too many steps between pages.",
            "bold": true
          }
        ]
      ]
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Information Architecture"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Design more attractive and friendly interfaces and processes to make users accomplish the whole process. Meanwhile, help BlueMeg to achieve the commercial goal."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "User story"
          }
        ],
        [
          {
            "text": "Functional map"
          }
        ],
        [
          {
            "text": "Flow chart"
          }
        ],
        [
          {
            "text": "UI Flow"
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15da3_661b3d29478d2158a7541d62_BlueMeg_Information%2520Architecture.jpeg",
      "caption": "Information Architecture"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Wireframes & Interaction Design"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The wireframes introduced a new user flow inspired by common patterns found in market research. It includes:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Increase the highlight for the CTAs and information"
          }
        ],
        [
          {
            "text": "Redesign the visual system to make it more"
          }
        ],
        [
          {
            "text": "Simplification: Combine some pages into one to reduce the jump-out rate"
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d94_661b441769beade56c52b128_1st%2520step%2520pages.jpeg",
      "caption": "1st step pages - Introduction, Get start & Select country pages"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Move the sidebar to the header of the column; Make the main content clearer and easier to understand."
          }
        ],
        [
          {
            "text": "Simplify the process: Combine 3 pages (Introduction, Get start & select country page) into one to reduce steps and jump-out possibility."
          }
        ],
        [
          {
            "text": "Add photos, icons and simplify the content to let users understand the information quicker."
          }
        ],
        [
          {
            "text": "Highlight the Call To Action (CTA) button and simplify multiple buttons into one."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15d91_661b449a28421aa7a57c81b8_2nd%2520step%2520-%2520Order%2520Form.jpeg",
      "caption": "2nd step - Order Form"
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Let the users try on their company name, this function can be hook to make them feel helpful and build their trust."
          }
        ],
        [
          {
            "text": "Default selected and expand the most highlighted plan. Also, I added icons and the font hierarchy for a concise information display."
          }
        ]
      ]
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Visual system & Inspiration"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "As the brand name relates to blue colour, I decided to use the primary colour for this redesign project. However, the original design system was too dark to focus; therefore, I selected the bright blue as the primary colour to create brand awareness."
          }
        ],
        [
          {
            "text": "Additionally, I applied the brand's 'B' letter to generate the background shape vividly and enhance brand identification."
          }
        ],
        [
          {
            "text": "I set blue monochromatic colour schemes for harmonious design and chose a contrast colour, bright orange, as an accent colour to highlight 'call-to-action'."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15dbc_661b4586bd5832badf584eae_Style%2520Guide%2520%2526%2520Visaul%2520System.jpeg",
      "caption": "Style Guide & Visaul System"
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Multiple Colour Scheme"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I provided two versions with different colour schemes and pictures to create a more business-like style for my client."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15da6_661b469adfa515670ad305d6_Option1.jpeg",
      "caption": "Main Visual option 1"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15dc6_661b4695ce69af0c08e7d1d3_Option2.jpeg",
      "caption": "Main Visual option 2"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/675143d9396a243621c15da0_661b468c98de582ed369afde_Option3.jpeg",
      "caption": "Main Visual option 3"
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Achievements"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "I iterated the experience by redesigning the flow and enhancing the information"
          }
        ],
        [
          {
            "text": "I demonstrated that the quality of interfaces can genuinely help with conversion rate"
          }
        ],
        [
          {
            "text": "The client was satisfied with the frameworks, UX design, visual, and the interfaces"
          }
        ]
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Evaluation"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Providing different UI/UX designs can increase the efficiency on communication, spark ideas, and let the client make a quicker decision."
          }
        ],
        [
          {
            "text": "The designer should also pay effort to the management of keeping the client updated to gain feedback and confirmation from them on time before moving on to the next phase. Or it could cause extra adjustments and time costs."
          }
        ],
        [
          {
            "text": "The design or combining two steps into one page didn't work eventually since the process was already developed by the two steps programming architecture. It would take too much costs and effort for the programming team. Therefore, I realized that designer is not only design for the whole flow, interactions, and visual performance, but the basic knowledge of programming, the communication with developers and the detailed understanding of the client's goals are also important while designing."
          }
        ]
      ]
    }
  ],
  "ixacademia": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "ixAcademia: A User-Centered Design Approach for Financial Learning"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This project details the design process for ixAcademia, an online learning platform focused on empowering investors with financial knowledge. The platform caters to students seeking to improve their investment skills and instructors looking to share their expertise and generate income. The following sections delve into the project, outlining the problem statement, user needs, design solutions, and the importance of a user-centred approach. The project concludes with reflecting on the key takeaways and the potential for future development based on user feedback."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "A Need for Investment Education: The Challenge Behind Learning Platform"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Young investors often make investment decisions based on unreliable market news or \"expert tips\" without a strong foundation in financial knowledge."
          }
        ],
        [
          {
            "text": "The steep learning curve in financial education creates a barrier for young investors to improve their investment skills and reach their financial goals."
          }
        ]
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Empowering Investors Through a Streamlined Learning Platform"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "ixAcademia provides an online platform to empower young investors:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Offers online courses for both beginners and advanced learners."
          }
        ],
        [
          {
            "text": "Separate dashboards for students and instructors for streamlined management."
          }
        ],
        [
          {
            "text": "Token system for course enrollment using cryptocurrency or credit card."
          }
        ],
        [
          {
            "text": "Secure verification system ensures course and instructor credibility."
          }
        ],
        [
          {
            "text": "Instructors can upload documents to build their reputation."
          }
        ]
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Research: Building a Strong Foundation",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The ixAcademia design process began with a robust research phase to build a strong foundation for the platform."
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Competitive Analysis:",
            "bold": true
          },
          {
            "text": " We conducted a thorough examination of existing financial learning platforms like Coursera, LinkedIn Learning, and Udemy. This analysis helped us identify best practices in the industry, potential weaknesses in existing platforms, and unique opportunities for ixAcademia to differentiate itself."
          }
        ],
        [
          {
            "text": "Secondary Research:",
            "bold": true
          },
          {
            "text": " Extensive research delved into current investment education trends and user needs. We explored how people learn about finance, what their pain points are, and what kind of learning experience they seek. This provided valuable insights into the target audience's preferences and ensured the platform catered effectively to their learning styles."
          }
        ],
        [
          {
            "text": "Primary Research:",
            "bold": true
          },
          {
            "text": " To gain firsthand information, we conducted user interviews with students and instructors. This involved reaching out to investment instructors recommended by the client and connecting with financial students through colleagues. By understanding their specific needs and preferences, we ensured ixAcademia would resonate with both parties."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7951f47c4036928b81_667dec5d7b73866eb2d9eb48_ixAcademia_competitive%2520research.png",
      "caption": "Competitive Research"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Information Architecture: Defining the User Journey",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The website's structure and organization were meticulously planned to create an intuitive and user-friendly experience for both students and instructors. A well-defined information architecture ensured easy navigation and efficient access to relevant information."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Sketches and Wireframes: Visualizing the Solution",
          "bold": true
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Low-fidelity sketches were created to brainstorm ideas and user flows. This initial exploration phase allowed for rapid iteration and exploration of different design concepts."
          }
        ],
        [
          {
            "text": "Wireframes were then developed to represent the website's layout and functionality in a more detailed way. Wireframes provided a clear visual representation of the user interface, aiding in discussions and refinement."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7851f47c4036928b6f_667deeea41579d8e032456c5_ixAcademia_wireframe.png",
      "caption": "Wireframe for better communication"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Collaboration and Refinement: Ensuring Success Through Feedback",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Information architecture, sketches, and wireframes were presented to colleagues and stakeholders for constructive feedback. This collaborative approach ensured that the design addressed the needs of both users and the business. Feedback from this stage was incorporated to further refine the design and create an exceptional user experience. With this remote setting team, we usually use digital format to clearly write done our comments and thoughts for a better communication."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7951f47c4036928b86_667def65031e53ca2008e6c0_ixAcademia_communication%2520example.png",
      "caption": "Communication example: Interaction explanation and comments"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Mockup prototypes"
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "User Onboarding: A Seamless Introduction"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "ixAcademia prioritizes a seamless onboarding experience for new users. Upon landing on the website, visitors will encounter a clear and concise overview of the platform's core functionalities. This overview will showcase how ixAcademia works and how it can benefit them as investors."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To further engage browsing users and encourage them to join the platform, we've strategically unlocked select features and functionalities. This allows them to \"try before they buy,\" experiencing the platform's value proposition firsthand. This approach fosters user trust and compels them to explore the full range of benefits available through registration."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7951f47c4036928b77_66838bc3ceae8eb91758c10e_Sequence%252001_6.gif",
      "caption": "Onboarding Flow"
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Streamlined Sign-Up: Tailored for Users"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "ixAcademia recognizes the distinct needs of students and instructors.  The sign-up process reflects this by offering two separate flows:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Student Sign-Up:",
            "bold": true
          },
          {
            "text": " Prioritizing ease and accessibility, student sign-up is designed for a smooth and swift onboarding experience. This encourages rapid registration and minimizes barriers to entry."
          }
        ],
        [
          {
            "text": "Instructor Sign-Up:",
            "bold": true
          },
          {
            "text": " To ensure platform credibility and course quality, instructor sign-up emphasizes verification. This involves uploading detailed information and certifications, establishing the instructor's expertise and experience. A more rigorous verification process safeguards the platform's integrity and fosters trust among students."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7951f47c4036928b89_6683bbd18cd6aa89c1a27a07_Instuctor%2520register.gif",
      "caption": "Register & Login Process"
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Personalized Dashboards: Empowering Users"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "ixAcademia provides distinct dashboards tailored to the specific needs of students and instructors."
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Student Dashboard:",
            "bold": true
          },
          {
            "text": " Designed to be visually engaging and informative, the student dashboard utilizes information charts, milestone markers, and other visual elements to provide a clear understanding of their learning progress. This fosters a sense of accomplishment and motivates students to continue their educational journey by attending more courses."
          }
        ],
        [
          {
            "text": "Instructor Dashboard:",
            "bold": true
          },
          {
            "text": " The instructor dashboard prioritizes clarity and efficiency. It prominently displays upcoming courses and earnings, allowing instructors to easily manage their schedules and track their income. This streamlined interface empowers them to focus on creating and delivering high-quality courses while maximizing their earning potential within the platform."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666b7951f47c4036928b94_6683d0a30ab85a59e6e6e8b9_Instructor%2520Dashboard.gif"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Conclusion: A Platform Designed for Success",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The ixAcademia web platform design project highlights the importance of user-centered design principles. By conducting thorough research to understand the needs of both students and instructors, the design team was able to craft a solution that caters effectively to both user groups. The separate login sections, distinct dashboards, and token system  facilitate a smooth user experience. The focus on instructor verification ensures the platform's credibility and provides a valuable learning environment for students."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This project serves as a testament to the power of collaboration. By involving stakeholders throughout the design process, the team was able to create a platform that is not only user-friendly but also aligns with the business goals of ixfintech."
        }
      ]
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The ixAcademia project has been a valuable learning experience, highlighting the importance of:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Modular Design Systems:",
            "bold": true
          },
          {
            "text": " I witnessed firsthand the effectiveness of modular components and symbol sets within a design system. This approach ensured design consistency, alignment with the ixFintech brand, and facilitated efficient iteration throughout the design process."
          }
        ],
        [
          {
            "text": "Understanding User Needs:",
            "bold": true
          },
          {
            "text": " Catering to distinct user groups was a core focus. The separated student and instructor sign-up flows, along with personalized dashboards, demonstrate the importance of understanding and addressing user needs in a targeted manner."
          }
        ],
        [
          {
            "text": "The Power of Research:",
            "bold": true
          },
          {
            "text": " The extensive research conducted, including competitive analysis, user research, and secondary research, yielded invaluable insights. This research not only informed the design but also fostered a deeper understanding of the financial industry from a design perspective."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67666ade195b9993a403686a_6684c3196b541c2e67adb6d1_ixAcademia_components%2520%2526%2520symbol.png",
      "caption": "Modular Design Systems"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Looking Forward:",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The potential for an instructor dashboard feature focused on course improvement and design assistance is intriguing.  However, as you rightly pointed out, user testing is crucial to validate such a hypothesis.  By incorporating user feedback, we can ensure any future implementation caters effectively to the needs of instructors and further strengthens the platform's value proposition."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Overall, the ixAcademia project has been a rewarding experience, allowing me to refine my design skills, delve deeper into user-centered design principles, and gain valuable knowledge about the financial education landscape."
        }
      ]
    }
  ],
  "chefling": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Chefling x IoT changes people’s daily life by generating the possibilities between software and hardware."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Chefling's IoT integration project is a new venture for our corporation, involving collaboration with appliance businesses. Our goal is to connect Chefling's software application with appliances via iOS, enhancing users' lives. I work with the UX team to articulate the user journey and translate findings into intuitive interface designs."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "How can we seamlessly integrate users' pantry inventory data with recipes and kitchen appliances to facilitate smooth cooking and drink preparation within our mobile application?"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577df_661c67601baf0b04d0eb326b_Screenshot%25202024-04-14%2520at%25204.31.30%25E2%2580%25AFPM.png",
      "caption": "Problem definition"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In today's tech-driven world, industries have ample opportunities to create user-friendly products that enhance people's lives. Chefling is leveraging this trend by expanding its recipe platform to integrate with IoT cooking appliances and coffee makers, streamlining daily operations for users. Our mission is to bridge the gap between recipes and machines, ensuring intuitive processes that improve user experiences."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To streamline the user experience, my team and I streamlined the IoT functions and features within the existing pantry food and recipe app. We seamlessly integrated the pantry food and recipe database with the IoT system, empowering users to effortlessly connect their appliances and cook according to their needs. This approach prioritized simplicity and convenience, ensuring a smooth and intuitive experience for users as they navigate between the app and their IoT devices."
        }
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Research for Interaction"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577b0_661c6b5638e41da2242a35a0_Design%2520reference%2520-%2520ios%2520map%2520interaction.png",
      "caption": "Interaction Design reference - ios map system"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After defining our goals and challenges, our next step was to research real-world examples that align with our project, focusing on user-friendly products available on the app store. We drew inspiration from the iOS map's route guidance mode for the initial version, ensuring a familiar and intuitive experience for users."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Quick Sketch for discussion"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I took cues from the iOS map system as a reference point and tailored it to fit our project's needs. Through rapid sketching and collaborative discussions, we mapped out the flow of steps. Our primary design objectives were twofold: first, to develop intuitive functions for controlling the microwave/oven and coffee maker, and second, to seamlessly integrate these functions with user behaviour and machine interactions."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577a3_661c6c477a14900ef302f390_Interaction%2520Sketch.png",
      "caption": "Interaction Sketch"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The primary focus was to develop intuitive controls for the microwave/oven and coffeemaker, seamlessly integrating them with user behavior. Leveraging insights from existing systems, I refined our approach to meet project specifications. Through collaborative rapid sketching sessions, we ensured that the flow was clear and aligned with user needs, facilitating a smooth interaction experience."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Key Features"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Imagine coming home after a hectic day, eager to unwind with a delectable homemade meal. With the Chefling app and IoT kitchen appliances, cooking becomes a breeze. As you launch the app, personalized recipe suggestions tailored to your pantry items await, allowing you to effortlessly select a pasta dish and transmit the cooking instructions to your smart oven. While the oven preheats, you initiate brewing coffee with your smart coffee maker. A notification from the app alerts you when the oven reaches the desired temperature, prompting you to seamlessly slide in the dish while you enjoy a cup of freshly brewed coffee. Once dinner is ready, you retrieve the perfectly cooked pasta and savor a delightful meal, effortlessly prepared with Chefling and your IoT appliances. Below, discover the key features designed to help users achieve their culinary aspirations."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577ad_661db79626978f8a35f3a4a1_Streamlined%2520Control%2520Panel.gif",
      "caption": "Streamlined Control Panel"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 1. Streamlined Control Panel"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Users can easily expand or collapse the IoT functionality with a simple tap on the bottom indicator bar. This feature allows users to access additional features without cluttering the interface, ensuring a seamless experience while using the existing app features. By providing clear visibility of the details and process, users can efficiently navigate the app and engage with the IoT functionality as needed. This intuitive design approach enhances user interaction and facilitates a smoother experience overall."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577dc_661dbd1e5da8ad02a60fcf96_Time%2520adjusting%2520bar.gif",
      "caption": "Time adjusting bar"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 2."
        },
        {
          "text": " Special Time adjusting bar",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Our stakeholders expressed a preference for implementing a slide bar, similar to the light adjuster in the iOS system. However, considering the wide range of cooking times, spanning from a few minutes to several hours, a touch function alone on the mobile screen would not suffice for precise time adjustments. To address this challenge, the product owner, UX team, and I collaborated to determine the most effective approach for adjusting time using a slide bar, ensuring consistency and usability across the platform."
        }
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Specific Challenge"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "I proposed three potential solutions to the team to address the challenge of selecting longer cooking times:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Dynamic Time Adjustment: When users press and drag the end of the adjustment bar, the timer dynamically adjusts to the selected time, providing flexibility and precision in setting longer durations."
          }
        ],
        [
          {
            "text": "Time Selector Popup: Clicking the adjustment icon triggers a time selector popup, allowing users to choose the desired duration from a list of options, enhancing ease of use and clarity."
          }
        ],
        [
          {
            "text": "Limited Timer Increments: Implementing a limited timer with preset increments of 5 or 10 minutes simplifies the adjustment process for longer durations, providing users with predefined options for efficient time selection."
          }
        ]
      ]
    },
    {
      "type": "h4",
      "runs": [
        {
          "text": "Final decision with option 2"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Following discussions with the team, we unanimously agreed to implement option 2 for the product as it offered greater ease of understanding and intuitiveness. Subsequent usability testing confirmed that users instinctively interacted with the icon to select a customized time, validating our decision. Upon launch, we observed a significant increase in conversion rates, underscoring the success of our choice."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577a6_661dc136509b58a31fc68637_Accidental%2520Touch%2520Prevention%2520Design.gif",
      "caption": "Accidental Touch Prevention Design"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "Feature 3. "
        },
        {
          "text": "Accidental Touch Prevention Design",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "This is a critical feature aimed at enhancing user experience by minimizing unintended interactions with the interface. This design element ensures that users can navigate the app without inadvertently triggering actions or commands due to accidental touches. By implementing intuitive gestures and strategically placing interactive elements, we create a seamless and frustration-free interaction environment. This feature not only improves usability but also boosts user confidence and satisfaction with the application."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "UI Flow & Prototype"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After refining the sketches and engaging in thorough discussions, I translated the concepts into final design mockups, complete with interactive elements and a cohesive UI flow."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577be_661ce4729911086b9056a33a_Screenshot%25202024-04-15%2520at%25201.23.38%25E2%2580%25AFAM.png",
      "caption": "UI Flow to developers"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Style Guide"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After finalizing the prototype and layouts, I facilitated the handoff process by uploading all relevant documentation to Zeplin. This ensured that developers had easy access to the materials they needed to implement the design effectively. Additionally, I crafted a comprehensive Style Guide to maintain consistency and uphold design standards throughout the development phase. By sharing the mockups, style guide, and interaction design on Zeplin, we fostered collaboration between the design and development teams, promoting a smooth integration of design and functionality."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/67513eb6b56899e7106577fa_661ced1d51b339285cc0b68e_0.Style_guide.jpeg",
      "caption": "Style Guide_Chefling"
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "1. Efficient communication makes a better product.",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Given the tight schedule and time zone differences between San Francisco and Taiwan, we organized daily remote meetings to ensure alignment and progress. This necessitated clear and concise communication, focusing on every detail within a dynamic environment. However, this approach fostered rapid feedback and facilitated an efficient iteration process, ultimately contributing to the project's success."
        }
      ]
    },
    {
      "type": "h3",
      "runs": [
        {
          "text": "2. "
        },
        {
          "text": "The limitation of distance",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Working remotely on the IoT project limited my ability to conduct direct testing of the appliances in San Francisco. However, had this been an on-site position, I would have had more opportunities to explore and refine the design through hands-on testing and direct interaction with the appliances. This would have allowed for a deeper understanding of the user experience and potential improvements to the overall design."
        }
      ]
    }
  ],
  "ixcircle": [
    {
      "type": "section",
      "id": "overview",
      "label": "Overview"
    },
    {
      "type": "h1",
      "runs": [
        {
          "text": "Enhancing User Engagement: Optimizing Responsive Design and Interaction for ixCircle"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "ixCircle, the flagship platform developed by ixFintech Inc., serves as a dynamic nexus connecting investors with startups, fostering collaboration, and catalyzing development opportunities. To ensure continued user satisfaction and engagement, it's imperative to refine and elevate the platform's User Experience (UX) and User Interface (UI) design. With the conclusion of the outsourcing design team's contract, a strategic opportunity arises to enhance the ixCircle platform's design, aligning it with evolving user needs and organizational objectives. This project aims to build upon the existing design foundation, addressing deficiencies, and implementing enhancements that resonate with the company's vision and exceed user expectations."
        }
      ]
    },
    {
      "type": "section",
      "id": "problem",
      "label": "The Problem"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Unifying Vision: Rebuilding Design Infrastructure for ixCircle's Evolution"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "The existing ixCircle platform faces user dissatisfaction with its original UI design and interactions, compounded by the absence of retained design guidelines and elements from the previous development team. Additionally, the founder's aspiration to introduce new website pages is hindered by the lack of a structured design framework. The challenge at hand is to bridge this gap by deciphering the programming and design system from the website and reconstructing missing documents to facilitate the creation of new pages that seamlessly align with the platform's programming system and original visual design."
        }
      ]
    },
    {
      "type": "section",
      "id": "solution",
      "label": "The Solution"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Bridging the Gap: Constructing Design Foundations for ixCircle's Expansion"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "To overcome the challenges posed by the lack of retained design guidelines and the need to add new website pages, a strategic solution is proposed:"
        }
      ]
    },
    {
      "type": "list",
      "ordered": true,
      "items": [
        [
          {
            "text": "Design System Exploration:",
            "bold": true
          },
          {
            "text": " Undertake a comprehensive exploration of the ixCircle platform to understand its underlying design principles and interactions. Analyze existing components and patterns to discern the platform's design language."
          }
        ],
        [
          {
            "text": "Documentation Reconstruction",
            "bold": true
          },
          {
            "text": ": Reconstruct missing design guidelines, elements, and documentation based on insights gained from the platform exploration. Document programming structures, visual styles, and interaction patterns to form a comprehensive design system."
          }
        ],
        [
          {
            "text": "Alignment Verification",
            "bold": true
          },
          {
            "text": ": Validate the reconstructed design system against the existing platform to ensure seamless integration with the programming architecture and original visual design. Rectify any discrepancies or inconsistencies through rigorous alignment efforts."
          }
        ],
        [
          {
            "text": "New Page Creation",
            "bold": true
          },
          {
            "text": ": Utilize the reconstructed design system as a blueprint for developing new website pages. Design interfaces and interactions that adhere to established design principles while fulfilling the founder's vision for platform expansion."
          }
        ],
        [
          {
            "text": "Iterative Enhancement",
            "bold": true
          },
          {
            "text": ": Foster a culture of iterative improvement by continuously refining the design system and newly developed pages based on user feedback and emerging design trends. Collaborate closely with development teams to ensure smooth implementation and integration."
          }
        ]
      ]
    },
    {
      "type": "section",
      "id": "approach",
      "label": "Design Process"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Assessing Copywriter's Content"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631b262a029879a924dcbec_Screenshot%202024-04-30%20at%207.46.10%E2%80%AFPM.png",
      "caption": "Traditional Chinese content"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631b25c80f2d02d4f95dadf_Screenshot%202024-04-30%20at%207.46.44%E2%80%AFPM.png",
      "caption": "Simplified Chinese content"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631b2eac6076533c8b180f0_Screenshot%202024-04-30%20at%207.47.20%E2%80%AFPM.png",
      "caption": "English content"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In my role, I transformed the company's copywriter content into engaging web pages, ensuring readability and accessibility. I analyzed the messaging, structured the information hierarchy, and crafted compelling narratives. Additionally, I translated the content into traditional and simplified Chinese to reach a broader audience. Through these efforts, I enhanced the platform's appeal and inclusivity across diverse backgrounds and cultures."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Creating UI Flow Diagram"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631b46b628d89a89f8202e5_UI_Flow%20(1).png"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After receiving the copywriter's documents, my first step was to analyze the existing hierarchy of web pages within the original system. Using this information, I developed a UI flow diagram to visualize the navigation structure, aiming to streamline and enhance efficiency. I shared this diagram with the founder and engineer to communicate my proposed changes and receive feedback and confirmation."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Additionally, it enabled me to adhere to the established design system while suggesting professional and user-friendly modifications based on my previous experiences."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Overall, this process of reviewing the existing structure, creating a UI flow diagram, and collaborating with stakeholders laid the foundation for the extended visual and interface design. It ensured that subsequent design decisions were not only informed by user experience principles but also aligned with the project's goals and objectives."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Wireframe Development and Initial Mockup Creation",
          "bold": true
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631d3f90456fb94177a9dd3_HongKong_startup_ecosystem%20EN.jpg"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631d3d4b64cf314969b7248_wirefram_ixcircle.png"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Following the confirmation of wireframe functionality, I proceeded to deliver the first version of mockups, meticulously adhering to pixel-perfect details and the original color scheme as per design rules."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Collaborating with the team, we refined wireframes based on the UI flow and feedback from stakeholders, prioritizing clarity and accessibility in our designs."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Navigating Design Between Cultures",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "A significant challenge arose when addressing cultural differences in design preferences. While purple symbolizes royalty and nobility in many Asian cultures, it was used as a primary colour in the original design. However, feedback from an American consultant highlighted that purple carries sexual innuendo and connotations in Western cultures, diverging from the business's core concept."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In response, my task was to modify the original color system to accommodate cultural sensitivities, emphasizing the importance of thorough confirmation and research. This adjustment impacted the project's timeline and potential costs, underscoring the need for cultural awareness and adaptability in design endeavours."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "High-Fidelity Mockup Design"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Enhancing Content Engagement:",
          "bold": true
        },
        {
          "text": " I transformed dry content into visually engaging high-fidelity mockups, incorporating vibrant design elements while aligning with company goals and user demands."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "See the live website"
        },
        {
          "text": " 👉🏻",
          "href": "https://ixcircle.com/en/communities/hk-startup-ecosystem"
        },
        {
          "text": " "
        },
        {
          "text": "here",
          "href": "https://ixcircle.com/en/communities/hk-startup-ecosystem"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631daaeeb2671bc12968539_ixCircle_HI-FI%20mockup.jpg",
      "caption": "High-Fidelity Mockups"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Responsive Design Implementation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Implementing responsive web design for laptops, tablets, and mobile devices, I engaged in thorough communication with both my employer and the copywriter to ascertain the real demands and company goals for these web pages. By understanding the specific requirements and objectives, I tailored the responsive design approach to ensure optimal user experience across different screen sizes, ultimately aligning the design with the company's vision and objectives."
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631dbeb95ad5d2eb22499fb_Portfolio-YingLai.png",
      "caption": "Responsive Design Implementation"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Style Guide Development"
        }
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631dd08653619dff7422cf9_ixCircle_Style%20Guide.png"
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "After finalizing project details, I proactively created a comprehensive style guide to prevent future designers from encountering similar challenges. This guide documented key design elements, color schemes, typography choices, and other visual components, ensuring consistency and coherence throughout the product's design. By providing clear guidelines and standards, I facilitated smooth collaboration among team members and contributed to the project's long-term success."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Marketing Design Integration"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "In addition to our online services, we organized physical activities to foster relationships. I created a campaign page detailing the tour's specifics and a pop-up page to encourage user enrollment. Additionally, I designed various-sized banners with captivating visuals and clear Call-To-Actions (CTA) to promote the campaign effectively."
        }
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Campaign Page Development:",
            "bold": true
          },
          {
            "text": " Create a campaign page for the Guangzhou tour, incorporating event details and registration options. Design attractive pop-up pages to encourage user enrolment."
          }
        ]
      ]
    },
    {
      "type": "list",
      "ordered": false,
      "items": [
        [
          {
            "text": "Banner Design:",
            "bold": true
          },
          {
            "text": " Produce banners of various sizes to promote the campaign across different platforms, utilizing visually appealing visuals to attract user attention."
          }
        ]
      ]
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631df8b8159be68f26ab6aa_GZtour_adpage_en.jpg",
      "caption": "Event page"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/663334e1a573c057060bda34_Marketing_banners.jpg",
      "caption": "Different sized banners"
    },
    {
      "type": "image",
      "url": "https://cdn.prod.website-files.com/65ea2edf65732893d84f6ae8/6631de418159be68f2698393_Marketing_Web%20popup.png",
      "caption": "Landing page pop-up"
    },
    {
      "type": "section",
      "id": "reflection",
      "label": "Reflection"
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Achievements",
          "bold": true
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Mastering the art of adaptability and fluidity in project approaches, I honed my ability to navigate diverse challenges and requirements seamlessly. This skill enabled me to thrive in dynamic project environments and deliver exceptional results."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Successfully executing the entire visual system and design across multiple tasks and assignments, I demonstrated proficiency in maintaining consistency and coherence. By effectively controlling the design system, I ensured uniformity across various formats and media, including digital and printed design."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Beyond UI/UX design, this project served as a platform for expanding my skill set and expertise. Managing a complex structure encompassing motion design, marketing design, and printed design, I broadened my capabilities and applied them effectively in the commercial sector."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Leveraging my newfound expertise, I seamlessly integrated digital and print design elements to deliver comprehensive solutions that catered to diverse needs and preferences. This integration not only enhanced the project's outcomes but also reinforced my versatility as a designer."
        }
      ]
    },
    {
      "type": "h2",
      "runs": [
        {
          "text": "Evaluation"
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Throughout the project, I successfully advocated for the value of usability testing to the founder, ultimately persuading her to adopt the idea. While the decision was made not to iterate the product or introduce testing at the project's conclusion, this experience served as a valuable learning opportunity."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Now equipped with more experience and confidence, I am better prepared to advocate for human-centered design principles in future projects. Armed with the knowledge of how usability testing can enhance product success and user satisfaction, I am committed to advocating for its inclusion in the design process."
        }
      ]
    },
    {
      "type": "p",
      "runs": [
        {
          "text": "Moving forward, I am determined to leverage my expertise to persuade future clients or employers to prioritize human-centered design procedures. By championing user-oriented approaches, I aspire to contribute to the creation of more positive and impactful products that truly resonate with users' needs and preferences."
        }
      ]
    }
  ]
};
