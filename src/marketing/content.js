export const company = 'Salt and Light Technologies'
export const origin = 'https://saltandlighttechnologies.com'
export const email = 'info@saltandlighttechnologies.com'
export const tagline = 'There’s always a better way. Let’s make things happen.'

// Add only logos and quotes with permission for public use.
export const clientLogos = []
export const testimonials = []

export const services = [
  {
    slug: 'strategic-it-consulting', title: 'Strategic IT Consulting', image: 'consulting', icon: 'compass',
    description: 'Make technology decisions with a clear view of your priorities, risks, and budget.',
    overview: 'We help you understand your current systems, decide what to improve first, and build a roadmap your team can carry out.',
    capabilities: [['Technology assessments', 'Map systems, dependencies, and gaps before committing to changes.'], ['IT strategy and roadmaps', 'Set priorities and sequence investments around business goals.'], ['Digital transformation', 'Plan changes to systems, workflows, and the way your teams use them.']],
    outcomes: 'A clearer investment plan and a shared basis for making technology decisions.', related: ['operational-efficiency', 'growth-revenue'],
  },
  {
    slug: 'software-engineering', title: 'Software Engineering', image: 'software', icon: 'code',
    description: 'Build custom software around the work your people and customers need to do.',
    overview: 'From discovery through launch, we design and build web, mobile, and enterprise applications with a practical plan for integration and ongoing maintenance.',
    capabilities: [['Custom applications', 'Build internal tools, customer portals, and enterprise platforms around real workflows.'], ['Mobile app development', 'Put essential tasks in reach on iOS and Android.'], ['Web design and development', 'Create responsive, accessible websites and web applications.'], ['UI/UX design', 'Use research, prototypes, and usability feedback to improve key interactions.']],
    outcomes: 'Software your users can work with and your team can maintain as needs evolve.', related: ['custom-websites-apps', 'custom-applications', 'customer-experience', 'field-operations-platform'],
    examples: [['mobile', 'Mobile applications'], ['web', 'Web development'], ['design', 'UI/UX design']],
  },
  {
    slug: 'it-procurement', title: 'IT Procurement', image: 'services', icon: 'cart',
    description: 'Source hardware, software, and technology services that fit your requirements.',
    overview: 'We help define what to buy, compare options, and coordinate purchasing decisions with the teams responsible for deployment and support.',
    capabilities: [['Requirements and sourcing', 'Translate operational needs into clear purchasing criteria.'], ['Vendor evaluation', 'Compare proposals, costs, licensing terms, and support options.'], ['Lifecycle planning', 'Plan for renewals, replacements, rollouts, and end-of-life transitions.']],
    outcomes: 'Purchasing decisions tied to the full cost and lifecycle of the technology.', related: ['inventory-asset-management', 'government-digital-modernization'],
  },
  {
    slug: 'cloud-infrastructure', title: 'Cloud & Infrastructure', image: 'cloud', icon: 'cloud',
    description: 'Modernize the systems your organization depends on and plan for what comes next.',
    overview: 'We help design, migrate, and operate cloud, hybrid, and on-premises environments with attention to reliability, security, and cost.',
    capabilities: [['Cloud architecture', 'Design environments around workload, access, and availability requirements.'], ['Migration planning', 'Inventory dependencies and sequence the transition around business operations.'], ['Reliability and recovery', 'Plan monitoring, backups, recovery, and infrastructure ownership.']],
    outcomes: 'Infrastructure your team can monitor, manage, and adapt with confidence.', related: ['cloud-modernization', 'security-compliance'],
  },
  {
    slug: 'cybersecurity', title: 'Cybersecurity', image: 'security', icon: 'shield',
    description: 'Understand your exposure and strengthen the controls that matter most.',
    overview: 'We help you assess technology risk, prioritize remediation, and build security into the systems and processes your teams use.',
    capabilities: [['Security assessments', 'Review current controls and prioritize gaps by business impact.'], ['Identity and access', 'Align account permissions and authentication with business responsibilities.'], ['Security readiness', 'Plan hardening, monitoring, and response processes around your environment.']],
    outcomes: 'A prioritized security plan with clearer responsibilities and stronger day-to-day practices.', related: ['security-compliance', 'government-digital-modernization'],
  },
  {
    slug: 'data-automation', title: 'Data & Automation', image: 'operations', icon: 'chart',
    description: 'Connect your data and reduce repetitive work across teams and systems.',
    overview: 'We identify where better data and automation can make a measurable difference, then build around the systems and decisions that matter.',
    capabilities: [['Reporting and analytics', 'Turn operational data into usable dashboards and reports.'], ['Workflow automation', 'Connect tools and automate repeatable handoffs with clear ownership and exception handling.'], ['AI integration', 'Evaluate where AI fits and design integrations with human review and data safeguards.']],
    outcomes: 'More consistent reporting and fewer manual handoffs in high-value workflows.', related: ['operational-efficiency', 'growth-revenue', 'inventory-asset-management'],
  },
  {
    slug: 'managed-it-services', title: 'Managed IT Services', image: 'cloud-modernization', icon: 'layers',
    description: 'Keep day-to-day technology operations organized, supported, and ready for change.',
    overview: 'We shape ongoing support around your environment and internal team, with clear expectations for maintenance, escalation, and planning.',
    capabilities: [['Ongoing IT support', 'Define support coverage, ownership, and escalation paths.'], ['Monitoring and maintenance', 'Plan routine upkeep and visibility across critical systems.'], ['Technology lifecycle management', 'Track changing needs, renewals, and refresh priorities.']],
    outcomes: 'A more predictable approach to keeping everyday technology running.', related: ['cloud-modernization', 'security-compliance'],
  },
]

export const solutions = [
  {
    slug: 'operational-efficiency', title: 'Operational Efficiency', image: 'operations', icon: 'compass',
    description: 'Reduce friction in the work your teams do every day.',
    overview: 'We map where work slows down, where information gets lost, and which changes would free up the most time.',
    capabilities: [['Process automation', 'Automate repetitive tasks and keep exceptions visible.'], ['Systems integration', 'Reduce duplicate entry by connecting the tools teams already use.'], ['Operational visibility', 'Track queues, handoffs, and service levels in one place.']],
    outcomes: 'Fewer manual steps and better visibility into how work moves.',
  },
  {
    slug: 'customer-experience', title: 'Customer Experience', image: 'gateway-arch-dusk', icon: 'people',
    description: 'Create digital experiences that help customers get things done.',
    overview: 'We look at how customers move between your website, apps, and support channels, then focus on the interactions that create the most friction.',
    capabilities: [['Journey mapping', 'Identify where customers get stuck and what they need at each step.'], ['Accessible design', 'Make key tasks easier to find, understand, and complete.'], ['Connected support', 'Carry context between customer channels and the people who support them.']],
    outcomes: 'Clearer journeys and easier access to the services customers use.',
  },
  {
    slug: 'growth-revenue', title: 'Growth & Revenue', image: 'gateway-arch-dusk', icon: 'chart',
    description: 'Build digital systems that support new customers, offerings, and revenue.',
    overview: 'We help turn growth goals into a technology plan, from improving a sales workflow to launching a new digital offering.',
    capabilities: [['Revenue workflows', 'Connect sales, service, and reporting around shared customer information.'], ['Digital products', 'Validate and build new products or channels in manageable stages.'], ['Performance measurement', 'Track customer acquisition and conversion to guide the next investment.']],
    outcomes: 'Better visibility into growth and the technology to support it.',
  },
  {
    slug: 'security-compliance', title: 'Security & Compliance', image: 'security', icon: 'shield',
    description: 'Protect sensitive information and organize the work of meeting requirements.',
    overview: 'We help teams understand applicable requirements, review technology controls, and prioritize gaps that affect business operations.',
    capabilities: [['Risk and control review', 'Document existing safeguards and identify gaps.'], ['Compliance readiness', 'Map evidence and responsibilities to the relevant requirements.'], ['Security implementation', 'Improve access, configuration, monitoring, and response practices.']],
    outcomes: 'A clearer view of risk and a documented path toward stronger controls.',
  },
  {
    slug: 'cloud-modernization', title: 'Cloud Modernization', image: 'cloud-modernization', icon: 'cloud',
    description: 'Give your workloads a foundation that can adapt as demand changes.',
    overview: 'We assess application dependencies and operational needs to determine what should move, what should change, and how to make the transition.',
    capabilities: [['Migration planning', 'Group workloads and plan cutovers around business continuity.'], ['Architecture modernization', 'Improve deployment, observability, and resilience where they matter most.'], ['Cost management', 'Set up ownership and visibility for cloud spending.']],
    outcomes: 'An environment your team can operate and improve after migration.',
  },
  {
    slug: 'custom-applications', title: 'Custom Applications', image: 'applications', icon: 'code',
    description: 'Build purpose-built software around the way your organization works.',
    overview: 'We help convert complex workflows into applications that connect users, information, and existing systems.',
    capabilities: [['Application strategy', 'Define the users, workflows, and capabilities that matter first.'], ['Full-stack development', 'Build and integrate the application across interfaces and systems.'], ['Long-term maintenance', 'Plan for deployment, updates, documentation, and ownership.']],
    outcomes: 'An application that fits your workflow and has room to evolve.',
  },
  {
    slug: 'field-operations-platform', title: 'Field Operations Platform', image: 'field', featured: true, icon: 'compass',
    description: 'Connect field teams with the jobs, data, and tools they need away from the office.',
    overview: 'We design field platforms around the people doing the work and the teams coordinating it, including environments with inconsistent connectivity.',
    capabilities: [['Dispatch and assignments', 'Give teams a shared view of jobs, priorities, and status.'], ['Mobile data capture', 'Collect photos, notes, forms, and locations where work happens.'], ['Equipment and reporting', 'Track assets and surface updates for coordinators and managers.']],
    outcomes: 'A shared picture of what is happening in the field and what needs attention.',
    industries: ['Construction and site management', 'Utilities and infrastructure', 'Field services'],
  },
  {
    slug: 'government-digital-modernization', title: 'Government Digital Modernization', image: 'government', featured: true, icon: 'building',
    description: 'Modernize public-sector systems and improve the delivery of digital services.',
    overview: 'We help agencies and municipalities plan changes to legacy systems, improve access to services, and prepare for security, procurement, and continuity requirements.',
    capabilities: [['Legacy modernization', 'Map dependencies and phase upgrades around critical public services.'], ['Accessible digital services', 'Design public-facing workflows around usability and accessibility requirements.'], ['Infrastructure and governance', 'Plan secure integration, data stewardship, and long-term support.']],
    outcomes: 'More accessible services and a modernization plan that accounts for agency operations.',
    industries: ['Federal agencies', 'State agencies', 'Municipalities'],
  },
  {
    slug: 'inventory-asset-management', title: 'Inventory & Asset Management', image: 'inventory', cardImage: 'inventory-card', featured: true, icon: 'layers',
    description: 'See what you have, where it is, and what needs attention.',
    overview: 'We connect inventory, equipment, and operational records so teams can understand how assets move across sites and throughout their useful life.',
    capabilities: [['Inventory and asset tracking', 'Record locations, quantities, ownership, and equipment history.'], ['Updates and notifications', 'Create alerts and workflows for shortages, transfers, and maintenance.'], ['Operational reporting', 'Give teams visibility into utilization and lifecycle costs.']],
    outcomes: 'More reliable inventory records and clearer asset decisions across locations.',
    industries: ['Manufacturing', 'Field services', 'Construction'],
  },
  {
    slug: 'custom-websites-apps', title: 'Custom Websites & Apps', image: 'web', featured: true, icon: 'code',
    description: 'Plan, design, and build a responsive website, web app, or mobile app around what your users need to do.',
    overview: 'We start with your goals, audience, and existing tools. Together we identify whether a website, web app, or mobile app best fits the job, then map the pages, features, and integrations needed for a first release.',
    capabilities: [
      ['Website design and development', 'Create a responsive, accessible site with clear navigation, a manageable content setup, and a foundation for search visibility.'],
      ['Web and mobile app development', 'Build the features your users need, from online accounts and bookings to mobile workflows on iOS and Android.'],
      ['Prototyping and usability testing', 'Test navigation and key tasks with prototypes before committing to the full build.'],
      ['Launch and ongoing support', 'Plan content migration, redirects, analytics, and maintenance so your team can run and improve the experience after launch.'],
    ],
    outcomes: 'A website or app that helps people complete the tasks they came for, with a clear plan for keeping it current.',
    examples: [['web', 'Responsive websites'], ['mobile', 'Mobile apps'], ['design', 'Usability and interface design']],
  },
]

export const process = [
  ['Discover', 'Understand your goals, constraints, and current technology.', 'search'],
  ['Design', 'Agree on priorities, scope, and a plan your team can use.', 'layers'],
  ['Deliver', 'Put the plan to work and measure what changes.', 'arrow'],
]

export const nav = [['Services', '/services'], ['Solutions', '/solutions'], ['Industries', '/industries'], ['About', '/about']]
export const marketingPages = {
  '/': { title: 'IT Consulting in St. Louis', description: 'Salt and Light Technologies is a St. Louis-based full-service IT consulting firm serving businesses and public-sector organizations nationwide.', image: 'gateway-arch-dusk' },
  '/services': { title: 'IT Consulting Services', description: 'Explore seven IT consulting services, from technology strategy and procurement to engineering, infrastructure, security, automation, and managed IT.', image: 'services' },
  '/solutions': { title: 'Technology Solutions', description: 'Explore solutions for operational efficiency, customer experience, growth, security, modernization, and custom applications.', image: 'solutions' },
  '/industries': { title: 'Industries We Serve', description: 'Technology consulting for small businesses, enterprises, educational institutions, and government organizations nationwide.', image: 'government' },
  '/about': { title: 'About Salt and Light Technologies', description: 'Meet the St. Louis-based technology consulting firm helping organizations nationwide plan, build, and support the systems they depend on.', image: 'gateway-arch-dusk' },
  '/contact': { title: 'Contact Salt and Light Technologies', description: 'Tell us what you are working on and talk to a St. Louis-based IT consulting team about your next technology project.', image: 'gateway-arch-dusk' },
  ...Object.fromEntries([['services', services], ['solutions', solutions]].flatMap(([group, items]) =>
    items.map(item => [`/${group}/${item.slug}`, item])
  )),
}
