import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCloudArrowDown, faCloudSun, faDatabase, faGaugeHigh, faLocationDot, faMagnifyingGlass, faPlus, faRotate, faRulerCombined, faTriangleExclamation, faXmark, faClockRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import '../css/app.css';

const recordIcons = {
    dashboard: faGaugeHigh,
    locations: faLocationDot,
    observations: faCloudSun,
    forecasts: faCloudArrowDown,
    'climate-datasets': faDatabase,
    'climate-measurements': faRulerCombined,
    'environmental-events': faTriangleExclamation,
    activity: faClockRotateLeft,
};

function Icon({ icon, className = '', title }) {
    return <FontAwesomeIcon icon={icon} className={className} aria-hidden={title ? undefined : true} title={title} />;
}

const navigation = [
    ['Product', '/product'],
    ['Platform', '/platform'],
    ['Use cases', '/use-cases'],
    ['Pricing', '/pricing'],
    ['Journal', '/blog'],
];

const companyOffices = [
    {
        label: 'Sri Lanka office',
        entity: 'Farseno Innovations (Private) Limited',
        address: '63, Cedar Walk, Matara, Sri Lanka',
        phone: '+94 70 128 2256',
        telephone: '+94701282256',
        map: '63%20Cedar%20Walk%2C%20Matara%2C%20Sri%20Lanka',
    },
    {
        label: 'United States office',
        entity: 'Farseno Innovations Inc.',
        address: '700 Wilshire Boulevard, Suite 201, Los Angeles, CA 90017, USA',
        phone: '+1 801 635 6889',
        telephone: '+18016356889',
        map: '700%20Wilshire%20Boulevard%2C%20Suite%20201%2C%20Los%20Angeles%2C%20CA%2090017',
    },
];

const blogArticles = {
    'what-makes-a-weather-observation-useful': {
        slug: 'what-makes-a-weather-observation-useful',
        category: 'Data practice',
        title: 'What makes a weather observation useful?',
        summary: 'A reading becomes easier to interpret when its time, place, unit, source, and review history travel with the number.',
        publishedAt: '30 November 2026',
        readingTime: '6 min read',
        takeaway: 'A useful observation is a value plus enough context for another person to understand where it came from, what it means, and how it was checked.',
        sections: [
            {
                id: 'start-with-the-question',
                heading: 'Start with the question the record should answer',
                paragraphs: [
                    'A temperature value on its own is difficult to use. A team may need to know whether it describes an instant reading, a daily maximum, or a monthly average. Before collecting fields, agree on the questions the record should support: comparing locations, reviewing a time period, documenting an event, or preparing a report.',
                    'That purpose helps keep the record practical. It also prevents a common problem: collecting a number without preserving the definition that gave the number meaning.'
                ]
            },
            {
                id: 'make-time-and-place-explicit',
                heading: 'Make time and place explicit',
                paragraphs: [
                    'Record when an observation was made and the time zone or convention used to interpret it. A date without a time may be sufficient for a daily summary, but it should not be treated as an hourly reading. If a value covers a period, store the period start and end rather than assigning it a single instant.',
                    'Location deserves the same care. A place name helps a person scan a table; a stable location record and coordinates help systems distinguish similar names and support map views. Keep the descriptive label alongside the coordinates so that a coordinate pair does not become the only explanation of a site.'
                ]
            },
            {
                id: 'keep-units-and-methods-together',
                heading: 'Keep units and methods beside the value',
                paragraphs: [
                    'Units should be stored with the measurement type, not left for a reader to infer from a chart. Temperature in degrees Celsius and temperature in Fahrenheit are different representations of the same kind of quantity; rainfall in millimetres is not comparable to a value in inches until the units are known.',
                    'Where available, add useful method details: whether the value is observed or calculated, the averaging period, instrument or source method, and any transformation applied. If a detail is unknown, mark it as unknown instead of inventing a value.'
                ]
            },
            {
                id: 'preserve-source-and-review-history',
                heading: 'Preserve the source and the review history',
                paragraphs: [
                    'A source name and a reference help a later reader trace a value to a file, station log, publication, or data provider. Keep the original source material where your organization is allowed to retain it, and record who imported or edited the application record when that history matters.',
                    'A review label should say what actually happened. “Reviewed” can mean a person checked required fields; it does not automatically mean an independent measurement was confirmed. Document the check, keep corrections visible, and avoid silently replacing the original value.'
                ]
            },
            {
                id: 'a-practical-record-checklist',
                heading: 'A practical record checklist',
                paragraphs: [
                    'Before a record is shared, check that its date or period, location, measurement type, value, unit, source, and review status are present and consistent. Add notes for unusual collection conditions or limitations. A second person should be able to understand the record without relying on a private conversation with the person who entered it.',
                    'For example, a clearly marked fictional sample might read “Matara coast sample · 14 June 2026 at 06:00 Asia/Colombo · 28.4 °C · source: demonstration dataset.” The sample is not a live station reading; the labels make that boundary visible.'
                ]
            }
        ]
    },
    'organizing-climate-records-across-teams': {
        slug: 'organizing-climate-records-across-teams',
        category: 'Team workflow',
        title: 'Organizing climate records across teams',
        summary: 'A shared structure can help researchers, planners, and analysts compare records without losing the detail behind each source.',
        publishedAt: '30 November 2026',
        readingTime: '7 min read',
        takeaway: 'Start with a small shared vocabulary, keep source files traceable, and assign clear ownership for review and correction.',
        sections: [
            {
                id: 'inventory-before-import',
                heading: 'Build an inventory before importing',
                paragraphs: [
                    'Teams often receive information in spreadsheets, reports, station exports, and notes prepared for a particular project. Begin by listing what exists, who maintains it, the period and locations it covers, and any known limitations. This inventory can reveal duplicate files, gaps, conflicting definitions, and records that should not be combined.',
                    'The inventory is also a useful way to agree on scope. A dataset may contain observations, calculated summaries, forecasts supplied by another organization, or planning notes. Those are related forms of information, but they should remain distinguishable.'
                ]
            },
            {
                id: 'agree-on-shared-fields',
                heading: 'Agree on shared fields, then preserve the original',
                paragraphs: [
                    'Choose a common set of fields that makes records findable: location, time or period, variable, value, unit, source, and status. Define each field in plain language. For example, state whether “date” means the local observation date, a UTC timestamp, or the first day of a monthly period.',
                    'A shared format should make records easier to compare without erasing their origins. Keep the original filename or source reference, record import details, and document any unit conversion or normalization. If two sources use different definitions, retain that distinction instead of forcing them into a misleadingly uniform value.'
                ]
            },
            {
                id: 'separate-catalogue-from-measurements',
                heading: 'Separate dataset descriptions from measurements',
                paragraphs: [
                    'A dataset catalogue describes a collection: its title, provider, coverage period, update pattern, license or usage terms, and known caveats. Individual measurements hold the values and their specific times and locations. Keeping both levels clear lets a team understand the collection while still tracing a chart point to its record.',
                    'The distinction matters when a source is updated. A new version of a file should not silently change what an older report meant. A version label, received date, or source reference can help explain which material was used for a particular analysis.'
                ]
            },
            {
                id: 'assign-review-ownership',
                heading: 'Make review ownership visible',
                paragraphs: [
                    'Agree who can add records, who checks them, and who can correct or retire them. Small teams may assign several responsibilities to one person, but the responsibilities should still be clear. Record the review status and the action taken so that “complete” is not mistaken for “verified.”',
                    'Corrections should leave an understandable history. If a unit was wrong or a date was entered incorrectly, record the correction and reason according to the organization’s process. This makes later reporting more explainable and supports handover when a project changes owners.'
                ]
            },
            {
                id: 'make-summaries-traceable',
                heading: 'Make summaries traceable to their inputs',
                paragraphs: [
                    'A dashboard is most useful when a reader can move from a summary back to the locations, periods, and source records included in it. Show the filters and date range used, state the unit, and distinguish a count of records from a measured quantity. Where records are incomplete or unevenly distributed, communicate that limitation alongside the summary.',
                    'A practical rollout can begin with one programme or region. Review the vocabulary with the people who enter and use the information, adjust the fields that cause confusion, then expand the same working rules to other teams.'
                ]
            }
        ]
    },
    'labeling-sample-reviewed-and-operational-data': {
        slug: 'labeling-sample-reviewed-and-operational-data',
        category: 'Data governance',
        title: 'Sample, reviewed, operational: label data honestly',
        summary: 'Clear labels prevent demonstration records, checked submissions, and operational feeds from being mistaken for one another.',
        publishedAt: '30 November 2026',
        readingTime: '6 min read',
        takeaway: 'Use status labels that describe a specific source or review action, and make demo data visibly fictional anywhere it appears.',
        sections: [
            {
                id: 'labels-are-part-of-the-record',
                heading: 'Treat labels as part of the record',
                paragraphs: [
                    'People make decisions from tables, maps, exports, and screenshots. A disclaimer hidden on another page may not travel with a copied chart. Put the status close to the record itself, and preserve it when data is exported or summarized.',
                    'Useful labels are specific. “Fictional demo” communicates that a value exists to illustrate an interface. “Imported” describes how a record entered a system. “Reviewed” should refer to a defined check. “Operational” should only be used when a service or process is actually operating within an agreed scope.'
                ]
            },
            {
                id: 'document-demo-data',
                heading: 'Document what a demonstration record is',
                paragraphs: [
                    'Sample data helps explain screens, filters, and summaries, but it can be mistaken for a real observation when it resembles an official reading. Use fictional locations or unmistakable sample names, attach a sample source label, and repeat the disclaimer in the interface where the values appear.',
                    'Avoid using real people’s information or implying that a sample value came from an instrument. When a demo includes a date, state that the record is illustrative. Keep the demonstration dataset separate from user-managed records so a user cannot accidentally rely on it as evidence.'
                ]
            },
            {
                id: 'define-review-status',
                heading: 'Define what “reviewed” means',
                paragraphs: [
                    'Review can mean checking that required fields are filled in, comparing a file against a source, confirming a unit, or asking a domain specialist to assess a value. Those checks do not provide the same assurance. Write down the review steps and show which steps were completed.',
                    'If data has not been independently confirmed, do not let a status label suggest that it has. Keep an audit note for corrections and make clear who performed the review if that information is appropriate for the organization.'
                ]
            },
            {
                id: 'describe-operational-scope',
                heading: 'Describe operational scope in plain language',
                paragraphs: [
                    'A product may organize forecast records supplied by a team without generating forecasts itself. It may store measurements without connecting to a live station. State these boundaries wherever a reader could reasonably infer a live feed, alert, or prediction service.',
                    'For Farseno Atlas today, the product organizes environmental records managed by an organization. It does not provide live station or satellite feeds, operational forecast generation, or severe-weather alerts. Proposed research directions should be marked as future exploration, not presented as current capabilities.'
                ]
            },
            {
                id: 'design-for-context-to-travel',
                heading: 'Design so context travels with the data',
                paragraphs: [
                    'Carry source, unit, time period, location, and status into charts and downloads. Give users a way to see the records behind a summary, and show when a view uses fictional demonstration material. These small choices make it easier for another person to interpret an output correctly after it leaves the original screen.',
                    'Clear labels are not a substitute for good data practices, but they are an important part of them. They help teams explain what they have, what they checked, and what remains uncertain.'
                ]
            }
        ]
    }
};

function Brand({ light = false }) {
    return <a className={`brand${light ? ' brand-light' : ''}`} href="/" aria-label="Farseno home"><span className="brand-mark-window"><img src="/images/farseno/logo-source.webp" alt="" /></span><span className="brand-wordmark">farseno<span>.</span></span></a>;
}

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="header-inner">
                <Brand />
                <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
                    <span /><span />
                </button>
                <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
                    {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
                    <a href="/about">About</a>
                    <a className="nav-contact" href="/product">Explore Farseno Atlas <span aria-hidden="true">↗</span></a>
                </nav>
            </div>
        </header>
    );
}

function Arrow({ diagonal = false }) {
    return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function ClimateGraphic() {
    return (
        <div className="climate-graphic" aria-label="Illustrative climate data visualization">
            <svg className="contour-map" viewBox="0 0 620 600" role="img" aria-labelledby="map-title">
                <title id="map-title">Illustrative topographic climate map</title>
                <defs>
                    <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#d1e5dd" />
                        <stop offset="1" stopColor="#8db8aa" />
                    </linearGradient>
                    <clipPath id="land-shape">
                        <path d="M315 50c91-27 183 24 203 98 15 55-17 82 6 137 25 60 3 132-53 176-43 34-86 22-128 61-38 35-102 35-139 3-43-38-37-89-91-111-58-25-94-79-71-136 17-43 57-54 64-102 8-51 48-93 99-102 39-7 69-13 110-24Z" />
                    </clipPath>
                </defs>
                <path className="map-land" d="M315 50c91-27 183 24 203 98 15 55-17 82 6 137 25 60 3 132-53 176-43 34-86 22-128 61-38 35-102 35-139 3-43-38-37-89-91-111-58-25-94-79-71-136 17-43 57-54 64-102 8-51 48-93 99-102 39-7 69-13 110-24Z" />
                <g clipPath="url(#land-shape)" className="map-lines">
                    <path d="M-15 216C84 109 176 93 273 115s194-18 365-116" />
                    <path d="M-28 252C69 145 179 125 279 147s204-14 372-111" />
                    <path d="M-34 288C69 181 179 160 286 182s210-10 379-106" />
                    <path d="M-43 324C55 217 176 198 293 219s220-5 385-100" />
                    <path d="M-47 360C54 253 178 232 302 254s223 0 387-95" />
                    <path d="M-55 397C43 290 171 270 309 290s235 6 391-89" />
                    <path d="M-63 434C34 327 168 306 315 327s243 12 393-83" />
                    <path d="M-69 472C29 364 160 343 322 363s251 18 393-77" />
                    <path d="M-76 510C25 401 151 380 329 400s256 24 393-70" />
                    <path d="M25 124c87 43 157 58 251 50s179-49 271-112" />
                    <path d="M30 161c87 43 160 57 258 48s180-47 270-109" />
                    <path d="M48 202c90 39 160 51 263 42s185-43 274-102" />
                    <path d="M34 424c97-74 160-91 265-78 103 13 185 56 285 6" />
                    <path d="M48 462c96-74 162-87 271-75 105 12 187 55 285 6" />
                </g>
                <path className="map-river" d="M173 146c39 45 18 88 57 124 47 43 92 45 108 105 9 35 44 60 88 77" />
                <circle className="map-point point-one" cx="288" cy="235" r="8" />
                <circle className="map-point point-two" cx="379" cy="357" r="6" />
                <circle className="map-point point-three" cx="198" cy="390" r="5" />
            </svg>
            <div className="graphic-label label-observation"><span className="live-dot" /> Observation <strong>24.8°</strong><small>Matara · sample record</small></div>
            <div className="graphic-label label-rain"><span className="rain-icon">↘</span> Rainfall <strong>18.2 mm</strong><small>Illustrative data</small></div>
            <div className="graphic-caption">A clearer picture<br />of changing conditions.</div>
        </div>
    );
}

function SectionEyebrow({ children }) {
    return <p className="eyebrow"><span />{children}</p>;
}

function CompanyDetails() {
    return <section className="company-details" aria-label="Farseno company details"><div className="company-facts"><p><span>Founder</span><strong>Inthujan Rajendran</strong></p><p><span>Founded</span><strong>13 February 2024</strong></p><p><span>Website</span><a href="https://farseno.net">farseno.net</a></p></div><div className="company-entities">{companyOffices.map((office) => <article key={office.label}><span>{office.label}</span><h3>{office.entity}</h3><p>{office.address}</p><a href={`tel:${office.telephone}`}>{office.phone}</a></article>)}</div></section>;
}

function FeatureCard({ number, title, description, href }) {
    return (
        <a className="feature-card" href={href}>
            <span className="feature-number">{number}</span>
            <span className="feature-content"><strong>{title}</strong><span>{description}</span></span>
            <Arrow />
        </a>
    );
}

function HomePage() {
    return (
        <>
            <main>
                <section className="hero-section page-shell">
                    <div className="hero-copy">
                        <SectionEyebrow>Weather and climate workspace</SectionEyebrow>
                        <h1>Bring your<br />climate data <span className="title-accent">into focus.</span></h1>
                        <p className="hero-description">A structured place for teams to organize weather observations, follow forecast records, and understand environmental change across locations.</p>
                        <div className="hero-actions">
                            <a className="button button-dark" href="/product">Meet Farseno Atlas <Arrow diagonal /></a>
                            <a className="text-link" href="/platform">See how it works <Arrow /></a>
                        </div>
                        <p className="hero-note"><span className="note-mark">✳</span> Built for researchers, planners, and teams working with weather data.</p>
                    </div>
                    <img className="home-hero-image" src="/images/farseno/hero.webp" alt="Climate analyst reviewing weather patterns and data visualizations" fetchPriority="high" />
                </section>

                <section className="trust-strip">
                    <div className="page-shell trust-inner">
                        <p>One workspace for environmental information</p>
                        <span>LOCATIONS</span><i /> <span>OBSERVATIONS</span><i /> <span>CLIMATE RECORDS</span><i /> <span>EVENTS</span>
                    </div>
                </section>

                <section className="section section-problem page-shell">
                    <div className="section-heading">
                        <SectionEyebrow>Less fragmentation, more context</SectionEyebrow>
                        <h2>From scattered readings<br />to a <span className="title-accent">shared picture.</span></h2>
                    </div>
                    <div className="problem-copy">
                        <p>Weather and environmental information can live in disconnected files, tools, and teams. Farseno is being shaped to bring those records together with the location, time, and source details that make them useful.</p>
                        <a className="text-link" href="/use-cases">Explore use cases <Arrow /></a>
                    </div>
                </section>

                <section className="section feature-section">
                    <div className="page-shell">
                        <div className="feature-intro">
                            <div><SectionEyebrow>One connected workflow</SectionEyebrow><h2>Keep the details.<br /><span className="title-accent">See the patterns.</span></h2></div>
                            <p>Organize the records behind your environmental work, then explore them by place, period, and measurement.</p>
                        </div>
                        <div className="feature-grid">
                            <FeatureCard number="01" title="Map the places that matter" description="Keep locations, coordinates, categories, and descriptions together." href="/platform#locations" />
                            <FeatureCard number="02" title="Record changing conditions" description="Maintain temperature, rainfall, and wind observations with source and time details." href="/platform#observations" />
                            <FeatureCard number="03" title="Keep a history of forecasts" description="Organize forecast records by location, period, source, and status." href="/platform#forecasts" />
                            <FeatureCard number="04" title="Explore climate and events" description="Bring historical measurements and environmental events into the same view." href="/platform#climate-data" />
                        </div>
                    </div>
                </section>

                <section className="section dashboard-preview page-shell">
                    <div className="preview-copy">
                        <SectionEyebrow>Designed around the work</SectionEyebrow>
                        <h2>A dashboard with<br /><span className="title-accent">place and time</span> at its core.</h2>
                        <p>Compare records across locations and date ranges. See measurement summaries alongside the sources and history behind them.</p>
                        <a className="text-link" href="/platform">Explore the platform <Arrow /></a>
                        <p className="data-disclaimer">Illustrative interface preview. Values shown are sample data, not live weather readings.</p>
                    </div>
                    <div className="dashboard-card" aria-label="Illustrative Farseno dashboard preview">
                        <div className="dashboard-top"><div><span className="dashboard-overline">OVERVIEW · SAMPLE DATA</span><strong>Weather workspace</strong></div><button aria-label="More options">•••</button></div>
                        <div className="dashboard-filters"><span>All locations⌄</span><span>Last 30 days⌄</span><span className="filter-mark">●</span></div>
                        <div className="summary-grid">
                            <div><small>Locations</small><strong>12</strong><span>Sample records</span></div>
                            <div><small>Observations</small><strong>384</strong><span>Sample records</span></div>
                            <div><small>Rainfall avg.</small><strong>14.6 <i>mm</i></strong><span>Illustrative</span></div>
                        </div>
                        <div className="chart-area">
                            <div className="chart-title"><strong>Temperature trend</strong><span>Illustrative · °C</span></div>
                            <div className="chart-plot">
                                <div className="chart-y"><span>32°</span><span>28°</span><span>24°</span><span>20°</span></div>
                                <svg viewBox="0 0 520 150" preserveAspectRatio="none" role="img" aria-label="Illustrative temperature chart">
                                    <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4e9585" stopOpacity=".24" /><stop offset="1" stopColor="#4e9585" stopOpacity="0" /></linearGradient></defs>
                                    <path className="chart-gridline" d="M0 20H520M0 56H520M0 93H520M0 130H520" />
                                    <path className="chart-fill" d="M0 106C26 98 34 76 64 84s38 21 64 8 40-34 63-27 36 43 60 36 35-39 61-39 43 18 64 6 39-33 61-26 38 20 54 11 25-28 37-30v107H0Z" />
                                    <path className="chart-line" d="M0 106C26 98 34 76 64 84s38 21 64 8 40-34 63-27 36 43 60 36 35-39 61-39 43 18 64 6 39-33 61-26 38 20 54 11 25-28 37-30" />
                                </svg>
                            </div>
                            <div className="chart-x"><span>01 Jun</span><span>08 Jun</span><span>15 Jun</span><span>22 Jun</span><span>30 Jun</span></div>
                        </div>
                        <div className="dashboard-bottom"><span><i className="legend-dot" />Temperature</span><span>Updated from sample dataset</span></div>
                    </div>
                </section>

                <section className="section audience-section">
                    <div className="page-shell audience-inner">
                        <div><SectionEyebrow>For people working with change</SectionEyebrow><h2>Useful context for<br /><span className="title-accent">real-world decisions.</span></h2></div>
                        <div className="audience-list">
                            <a href="/use-cases#research">01 <span>Climate research</span><Arrow /></a>
                            <a href="/use-cases#agriculture">02 <span>Agriculture and planning</span><Arrow /></a>
                            <a href="/use-cases#environment">03 <span>Environmental monitoring</span><Arrow /></a>
                            <a href="/use-cases#infrastructure">04 <span>Infrastructure and education</span><Arrow /></a>
                        </div>
                    </div>
                </section>

                <section className="section stories-section page-shell">
                    <div className="stories-heading"><SectionEyebrow>Stories from the field</SectionEyebrow><h2>Real work deserves<br /><span className="title-accent">real voices.</span></h2></div>
                    <div className="stories-empty"><span>✳</span><div><strong>Customer stories are on the way.</strong><p>We’ll share experiences from research, agriculture, and environmental teams with their approval.</p></div><a className="text-link" href="/contact">Share your use case <Arrow /></a></div>
                </section>

                <section className="section technology-section page-shell">
                    <div className="technology-mark">F<span>·</span></div>
                    <div className="technology-copy">
                        <SectionEyebrow>Researching what comes next</SectionEyebrow>
                        <h2>Exploring the future<br />of <span className="title-accent">weather intelligence.</span></h2>
                        <p>Farseno may explore NVIDIA Earth-2, PhysicsNeMo, CUDA, and RAPIDS as future technology options for accelerated climate data workflows and scientific modeling.</p>
                        <span className="proposal-label">PROPOSED TECHNOLOGIES · NOT CURRENTLY DEPLOYED</span>
                    </div>
                    <a className="text-link" href="/platform#technology">Read about our approach <Arrow /></a>
                </section>

                <section className="cta-section">
                    <div className="page-shell cta-inner">
                        <div><SectionEyebrow>Build a clearer picture</SectionEyebrow><h2>Let’s talk about<br />your climate data.</h2></div>
                        <a className="button button-light" href="/contact">Contact Farseno <Arrow diagonal /></a>
                    </div>
                </section>
            </main>
        </>
    );
}

const pageContent = {
    '/platform': {
        eyebrow: 'The Farseno platform', title: <>One workspace for<br /><span className="title-accent">weather records.</span></>, intro: 'Connect the location, measurement, source, and time details behind environmental work.',
        sections: [
            ['locations', 'Location registry', 'Create a structured catalogue of places with coordinates, categories, and descriptions. Use location context to organize observations, forecast records, datasets, and events.'],
            ['observations', 'Weather observations', 'Maintain temperature, rainfall, wind speed, and wind direction records with units, observation times, source details, and review history.'],
            ['forecasts', 'Forecast records', 'Store forecast information by location and forecast period, with status and history. These are records managed by your team; Farseno does not currently generate operational forecasts.'],
            ['climate-data', 'Climate datasets and events', 'Organize historical measurements and environmental events by location, category, date range, and source for review and reporting.'],
            ['governance', 'Sources, review, and history', 'Carry source references and review status with each record. Organization activity history helps teams see what changed and when.'],
            ['access', 'Organization access', 'Keep records within an organization workspace and assign team access according to the roles available in your account.'],
        ],
    },
    '/use-cases': {
        eyebrow: 'Use cases', title: <>Context for work<br />across <span className="title-accent">changing conditions.</span></>, intro: 'A shared record system can help teams make their environmental information easier to find, compare, and explain.',
        sections: [
            ['research', 'Climate research', 'Keep measurement histories, location references, and source notes together so research teams can compare records with better context.'],
            ['agriculture', 'Agriculture and planning', 'Organize local weather observations and historical records that inform planning conversations and field reporting.'],
            ['environment', 'Environmental monitoring', 'Track environmental events and related observations over time, with records connected to the places they describe.'],
            ['infrastructure', 'Infrastructure and education', 'Give planning teams and educational programs a structured starting point for reviewing weather and climate records.'],
            ['reporting', 'Environmental reporting', 'Prepare clearer internal summaries by keeping date ranges, locations, units, and source notes close to the information being discussed.'],
            ['coordination', 'Multi-team coordination', 'Use a shared record structure to coordinate information across departments, projects, and partner organizations.'],
        ],
    },
    '/about': {
        eyebrow: 'About Farseno', title: <>A more connected view<br />of <span className="title-accent">our environment.</span></>, intro: 'Farseno Innovations is developing a weather and climate data workspace for teams that need to organize environmental records and make their context easier to understand.',
        sections: [
            ['purpose', 'Our purpose', 'Help organizations bring fragmented weather and environmental information into a more structured, reviewable workspace.'],
            ['approach', 'Our approach', 'Start with reliable records, clear sources, and useful historical context. Any future modeling or live data integrations will be introduced as distinct capabilities.'],
            ['product', 'What we are building', 'Farseno Atlas is being developed to manage locations, observations, forecast records, climate datasets, measurements, events, and their activity history.'],
            ['audiences', 'Who we serve', 'Our intended users include weather analysts, climate researchers, environmental officers, agricultural planners, data analysts, and administrators.'],
            ['boundaries', 'What the product does not do', 'The current service is a data organization workspace, not a forecast engine. Operational predictions, live station connections, satellite feeds, and emergency alerts are outside the current product scope.'],
        ],
    },
};

function DetailPage({ content }) {
    const visual = content.eyebrow === 'Use cases'
        ? { src: '/images/farseno/use-cases.webp', alt: 'Analyst reviewing climate conditions and regional data' }
        : content.eyebrow === 'About Farseno'
            ? { src: '/images/farseno/about.webp', alt: 'Farseno team members reviewing environmental information' }
            : { src: '/images/farseno/platform.webp', alt: 'Weather records workspace with location and observation data' };

    return (
        <main className="interior-page">
            <section className="interior-hero interior-hero-visual page-shell"><div className="interior-hero-copy"><SectionEyebrow>{content.eyebrow}</SectionEyebrow><h1>{content.title}</h1><p>{content.intro}</p></div><img src={visual.src} alt={visual.alt} /></section>
            <section className="interior-sections page-shell">
                {content.sections.map(([id, title, body], index) => (
                    <article id={id} className="interior-row" key={id}><span className="feature-number">0{index + 1}</span><h2>{title}</h2><p>{body}</p></article>
                ))}
                {content.eyebrow === 'The Farseno platform' && <article id="technology" className="interior-row"><span className="feature-number">07</span><h2>Proposed technology exploration</h2><p>NVIDIA Earth-2, PhysicsNeMo, CUDA, and RAPIDS are proposed options for future exploration. They are not part of a live forecasting service today.</p></article>}
            </section>
            {content.eyebrow === 'About Farseno' && <section className="company-profile page-shell"><SectionEyebrow>Company profile</SectionEyebrow><h2>Built by Farseno Innovations.</h2><CompanyDetails /></section>}
            <section className="detail-principles page-shell"><SectionEyebrow>How we work</SectionEyebrow><div className="detail-principle-grid"><article><span>01</span><h3>Keep provenance visible</h3><p>Sources, dates, and location context should stay close to the record.</p></article><article><span>02</span><h3>Make sample status clear</h3><p>Illustrative information is labeled and kept separate from verified operational data.</p></article><article><span>03</span><h3>Build for team review</h3><p>Give teams a shared place to organize, check, and discuss records.</p></article></div></section>
            <section className="interior-cta"><div className="page-shell"><h2>Have a use case in mind?</h2><a className="button button-dark" href="/contact">Talk with our team <Arrow diagonal /></a></div></section>
        </main>
    );
}

function ProductPage() {
    const pillars = [
        ['01', 'Keep place and time attached', 'Connect each observation, dataset, and event to the location and period it describes.'],
        ['02', 'Keep the source in view', 'Carry source details and review status with the record, so teams can understand where information came from.'],
        ['03', 'Build a shared record', 'Bring field notes, historical measurements, forecast records, and environmental events into one organization workspace.'],
    ];
    const capabilities = [
        ['Place', 'Location registry', 'Organize the sites your team monitors, with coordinates, categories, and descriptions.'],
        ['Observe', 'Weather observations', 'Record temperature, rainfall, wind, source, and review history.'],
        ['Compare', 'Climate datasets', 'Catalog historical measurements and connect them to locations and their sources.'],
        ['Follow', 'Forecast records', 'Keep forecast information supplied by your team or partners, with period and provenance.'],
        ['Document', 'Environmental events', 'Track categorized events over time and connect them to relevant places.'],
        ['Understand', 'Workspace overview', 'Filter records by date and location, inspect history, and follow measured trends.'],
    ];

    return (
        <main className="product-page">
            <section className="product-hero page-shell">
                <div className="product-hero-copy">
                    <span className="product-kicker">FARSENO ATLAS <i /> WEATHER & CLIMATE RECORDS</span>
                    <h1>Make every<br />record <span className="title-accent">make sense.</span></h1>
                    <p>Farseno Atlas gives environmental teams one shared place to organize locations, observations, climate records, and events—with the sources and history that make the information useful.</p>
                    <div className="product-actions"><a className="button button-dark" href="/register">Create workspace <Arrow diagonal /></a><a className="text-link" href="/login">Sign in <Arrow /></a></div>
                    <span className="product-access-note">A workspace for organizations working with environmental data.</span>
                </div>
                <div className="product-hero-visual">
                    <img className="product-hero-image" src="/images/farseno/platform.webp" alt="Farseno Atlas workspace showing weather records, trends, locations, and recent observations" />
                    <div className="product-pathway" aria-label="How Farseno Atlas organizes environmental records">
                        <div className="pathway-heading"><span>THE RECORD, WITH ITS CONTEXT</span><span>ATLAS / 01</span></div>
                        <div className="pathway-line" aria-hidden="true"><i /><i /><i /></div>
                        <article className="pathway-step"><span className="pathway-index">01</span><div><strong>Start with a place</strong><p>Location · coordinates · category</p></div><span className="pathway-symbol">⌖</span></article>
                        <article className="pathway-step"><span className="pathway-index">02</span><div><strong>Add the record</strong><p>Measurement · time · source</p></div><span className="pathway-symbol">＋</span></article>
                        <article className="pathway-step"><span className="pathway-index">03</span><div><strong>Keep it reviewable</strong><p>History · status · team context</p></div><span className="pathway-symbol">↗</span></article>
                        <div className="pathway-foot"><span>ORGANIZATION WORKSPACE</span><span>PLACE <i /> TIME <i /> SOURCE</span></div>
                    </div>
                </div>
            </section>

            <section className="product-manifesto">
                <div className="page-shell product-manifesto-inner"><SectionEyebrow>More than a measurement</SectionEyebrow><h2>Information becomes useful<br />when its <span className="title-accent">context travels with it.</span></h2><p>Atlas is built around the details teams need to find a record, understand its source, and bring it into a shared view.</p></div>
            </section>

            <section className="product-pillars page-shell">
                {pillars.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
            </section>

            <section className="product-workflow">
                <div className="page-shell product-workflow-inner"><div className="product-workflow-heading"><SectionEyebrow>A clear working rhythm</SectionEyebrow><h2>From scattered records<br />to a <span className="title-accent">shared picture.</span></h2><p>Keep the source material intact while making it easier for your team to work across places and time.</p></div><div className="product-capabilities">{capabilities.map(([verb, title, description], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')} / {verb}</span><div><h3>{title}</h3><p>{description}</p></div><i>↗</i></article>)}</div></div>
            </section>

            <section className="sample-data-section page-shell">
                <div className="sample-data-heading"><SectionEyebrow>Illustrative sample dataset</SectionEyebrow><h2>See the record<br /><span className="title-accent">behind the summary.</span></h2><p>Example locations and readings show how Atlas keeps time, place, units, and source together. These values are fictional demonstration data, not live observations.</p><a className="text-link" href="/platform#observations">Explore record fields <Arrow /></a></div>
                <div className="sample-data-card"><div className="sample-data-label"><span>DEMO DATA · NOT OPERATIONAL</span><strong>Regional observation log</strong></div><div className="sample-data-table"><div className="sample-row sample-row-head"><span>Location</span><span>Observed</span><span>Temp.</span><span>Rain</span><span>Source</span></div><div className="sample-row"><strong>Matara coast</strong><span>14 Jun 2026</span><span>28.4 °C</span><span>4.2 mm</span><span>Demo station A</span></div><div className="sample-row"><strong>Kandy uplands</strong><span>14 Jun 2026</span><span>23.1 °C</span><span>8.6 mm</span><span>Demo station B</span></div><div className="sample-row"><strong>Anuradhapura</strong><span>14 Jun 2026</span><span>31.0 °C</span><span>0.0 mm</span><span>Demo station C</span></div><div className="sample-table-note">All rows are fictional samples included for interface demonstration.</div></div></div>
            </section>

            <section className="technology-roadmap"><div className="page-shell technology-roadmap-inner"><div><SectionEyebrow>Future exploration</SectionEyebrow><h2>Research directions,<br /><span className="title-accent">clearly marked.</span></h2><p>Farseno may explore the NVIDIA scientific computing ecosystem as a future option for climate data workflows. No component listed here powers current forecasts.</p><img className="research-visual" src="/images/farseno/research.webp" alt="Research professional holding a tablet" loading="lazy" /></div><div className="roadmap-options"><article><strong>NVIDIA Earth-2</strong><span>Potential climate-modeling foundation</span></article><article><strong>PhysicsNeMo</strong><span>Potential physics-informed modeling tools</span></article><article><strong>CUDA + RAPIDS</strong><span>Potential accelerated compute and analytics</span></article><p>PROPOSED ROADMAP · NOT CURRENTLY DEPLOYED</p></div></div></section>

            <section className="product-governance page-shell"><SectionEyebrow>Governance by design</SectionEyebrow><h2>Keep information<br /><span className="title-accent">reviewable and traceable.</span></h2><div className="governance-points"><article><strong>Source detail</strong><p>Capture a source name and reference with each observation or dataset.</p></article><article><strong>Time and place</strong><p>Keep location, date range, units, and period attached to records.</p></article><article><strong>History</strong><p>Use review status and activity history to understand record changes.</p></article><article><strong>Team access</strong><p>Keep work within organization-scoped accounts and roles.</p></article></div></section>

            <section className="product-boundary page-shell"><div className="boundary-mark">A<span>·</span></div><div><SectionEyebrow>Grounded in the records</SectionEyebrow><h2>Clear about what Atlas does.</h2><p>Farseno Atlas organizes records your organization manages and information supplied by your team or partners. It does not currently generate operational forecasts, connect to live monitoring stations or satellites, or issue severe-weather alerts.</p></div><a className="text-link" href="/platform#forecasts">See the platform details <Arrow /></a></section>

            <section className="product-cta"><div className="page-shell"><div><SectionEyebrow>Your environmental work, in context</SectionEyebrow><h2>Meet your team’s<br /><span className="title-accent">next shared workspace.</span></h2></div><div><a className="button button-dark" href="/register">Create workspace <Arrow diagonal /></a><a className="text-link" href="/login">Already have an account? Sign in <Arrow /></a><a className="text-link" href="/contact">Talk with Farseno <Arrow /></a></div></div></section>
        </main>
    );
}

function PricingPage() {
    return (
        <main className="interior-page">
            <section className="interior-hero interior-hero-visual page-shell"><div className="interior-hero-copy"><SectionEyebrow>Pricing</SectionEyebrow><h1>Plans shaped around<br /><span className="title-accent">your work.</span></h1><p>Flexible monthly subscriptions for teams and institutions. Contact us to discuss plan limits, billing details and pricing for your organization.</p></div><img src="/images/farseno/pricing.webp" alt="Climate analyst exploring global weather data" /></section>
            <section className="pricing-cards page-shell">
                <article><span className="plan-label">FOR SMALL TEAMS</span><h2>Workspace</h2><p>Organize locations, observations, and environmental records in one shared space.</p><div className="plan-prices"><div className="plan-price-option"><span>Monthly billing</span><p><strong>$49</strong><span>per month</span></p><small>Billed monthly</small></div><div className="plan-price-option"><span>Annual billing</span><p><strong>$39</strong><span>per month</span></p><small>Billed annually at $468</small></div></div><ul><li>Location and observation management</li><li>Historical filters and dashboard summaries</li><li>Role-based team access</li></ul><a href="/contact" className="button button-dark">Discuss your needs <Arrow diagonal /></a></article>
                <article className="plan-featured"><span className="plan-label">FOR INSTITUTIONS</span><h2>Institution</h2><p>Coordinate climate data workflows across larger teams and programs.</p><div className="plan-prices"><div className="plan-price-option"><span>Monthly billing</span><p><strong>$149</strong><span>per month</span></p><small>Billed monthly</small></div><div className="plan-price-option"><span>Annual billing</span><p><strong>$119</strong><span>per month</span></p><small>Billed annually at $1,428</small></div></div><ul><li>Everything in Workspace</li><li>Institutional onboarding</li><li>Expanded reporting requirements</li></ul><a href="/contact" className="button button-light">Contact us <Arrow diagonal /></a></article>
                <p className="pricing-note">Choose the plan that fits your organization. Features and limits may vary, so contact us to confirm what is included in each one.</p>
            </section>
            <section className="pricing-details"><div className="page-shell pricing-details-inner"><div><SectionEyebrow>Designed for teams</SectionEyebrow><h2>Clear value for<br /><span className="title-accent">environmental work.</span></h2><p>We are shaping plans around the practical work teams do: maintaining locations, organizing records, collaborating with colleagues, and preparing reliable summaries.</p></div><div className="pricing-value-list"><article><span>01</span><div><strong>Start with your locations</strong><p>Organize the places and programs your team follows.</p></div></article><article><span>02</span><div><strong>Bring records into context</strong><p>Keep dates, units, sources, and review status together.</p></div></article><article><span>03</span><div><strong>Choose a suitable team setup</strong><p>Discuss workspace size, roles, and onboarding before choosing a plan.</p></div></article></div></div></section>
            <section className="pricing-next page-shell"><div><SectionEyebrow>Institutional conversations</SectionEyebrow><h2>Need a tailored setup?</h2><p>Tell us about your organization, data sources, and reporting needs. We can discuss early access and institutional requirements directly.</p></div><a className="button button-dark" href="/contact">Discuss your workspace <Arrow diagonal /></a></section>
        </main>
    );
}

function BlogPage() {
    const articles = Object.values(blogArticles);

    return (
        <main className="interior-page">
            <section className="interior-hero interior-hero-visual page-shell"><div className="interior-hero-copy"><SectionEyebrow>Farseno journal</SectionEyebrow><h1>Notes on data,<br /><span className="title-accent">weather, and place.</span></h1><p>Practical guides to organizing environmental records, working across teams, and keeping the context behind a climate data point in view.</p></div><img src="/images/farseno/journal.webp" alt="Weather instruments and climate data display" /></section>
            <section className="journal-topics page-shell"><div className="journal-topics-heading"><SectionEyebrow>Field notes and guides</SectionEyebrow><h2>Ideas for more<br /><span className="title-accent">useful records.</span></h2><p>Clear, practical writing for the people who collect, manage, review, and use weather and climate information.</p><span className="journal-editorial-note">Farseno editorial · 30 November 2026</span></div><div className="journal-topic-grid">{articles.map((article, index) => <article className="journal-article-card" key={article.slug}><div className="journal-card-meta"><span>{article.category}</span><span>{article.readingTime}</span></div><span className="journal-card-number">0{index + 1}</span><h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3><p>{article.summary}</p><a className="journal-read-link" href={`/blog/${article.slug}`}>Read the article <Arrow /></a></article>)}</div></section>
            <section className="journal-cta"><div className="page-shell"><div><SectionEyebrow>Have a topic to suggest?</SectionEyebrow><h2>Share a question<br />from your work.</h2><p>We welcome practical questions about record quality, environmental data workflows, and responsible reporting.</p></div><a className="button button-dark" href="/contact">Suggest a topic <Arrow diagonal /></a></div></section>
        </main>
    );
}

function BlogArticlePage({ article }) {
    const related = Object.values(blogArticles).filter((item) => item.slug !== article.slug).slice(0, 2);

    return (
        <main className="interior-page journal-article-page">
            <nav className="page-shell journal-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Journal</a><span>/</span><span>{article.category}</span></nav>
            <header className="page-shell journal-article-header"><SectionEyebrow>{article.category}</SectionEyebrow><h1>{article.title}</h1><p>{article.summary}</p><div className="journal-article-meta"><span>Farseno Editorial</span><span>{article.publishedAt}</span><span>{article.readingTime}</span></div></header>
            <div className="page-shell journal-article-layout">
                <article className="journal-article-body">
                    {article.sections.map((section) => <section className="journal-article-section" id={section.id} key={section.id}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>)}
                    <aside className="journal-takeaway"><span>In brief</span><p>{article.takeaway}</p></aside>
                    <div className="journal-article-end"><span>Farseno Journal</span><p>Farseno Atlas organizes records supplied or managed by your team. It does not currently provide live station or satellite feeds, operational forecast generation, or severe-weather alerts.</p><a className="text-link" href="/product">Explore Farseno Atlas <Arrow /></a></div>
                </article>
                <aside className="journal-article-aside"><strong>In this article</strong>{article.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.heading}</a>)}<div className="journal-aside-note"><span>About this guide</span><p>These articles share practical data-management guidance, not meteorological forecasts or customer case studies.</p></div></aside>
            </div>
            <section className="journal-related page-shell"><div className="journal-related-heading"><SectionEyebrow>Keep reading</SectionEyebrow><h2>More from<br /><span className="title-accent">the journal.</span></h2></div><div className="journal-related-grid">{related.map((item) => <article key={item.slug}><span>{item.category} · {item.readingTime}</span><h3><a href={`/blog/${item.slug}`}>{item.title}</a></h3><p>{item.summary}</p><a className="journal-read-link" href={`/blog/${item.slug}`}>Read the article <Arrow /></a></article>)}</div></section>
        </main>
    );
}

function ContactPage() {
    const [status, setStatus] = useState('');
    const [busy, setBusy] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState('');
    const [turnstileError, setTurnstileError] = useState('');
    const turnstileContainer = useRef(null);
    const turnstileWidgetId = useRef(null);
    const turnstileSiteKey = document.getElementById('app')?.dataset.turnstileSiteKey || '';

    useEffect(() => {
        if (!turnstileSiteKey || !turnstileContainer.current) return undefined;

        let disposed = false;
        const renderWidget = () => {
            if (disposed || !window.turnstile || !turnstileContainer.current || turnstileWidgetId.current !== null) return;
            turnstileWidgetId.current = window.turnstile.render(turnstileContainer.current, {
                sitekey: turnstileSiteKey,
                theme: 'light',
                action: 'contact',
                callback: (token) => {
                    setTurnstileToken(token);
                    setTurnstileError('');
                },
                'expired-callback': () => setTurnstileToken(''),
                'error-callback': () => {
                    setTurnstileToken('');
                    setTurnstileError('The security check could not load. Refresh the page and try again.');
                },
            });
        };

        let script = document.getElementById('cloudflare-turnstile-script');
        if (!script) {
            script = document.createElement('script');
            script.id = 'cloudflare-turnstile-script';
            script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
            script.async = true;
            script.defer = true;
            script.addEventListener('load', renderWidget);
            script.addEventListener('error', () => setTurnstileError('The security check could not load. Refresh the page and try again.'), { once: true });
            document.head.appendChild(script);
        } else if (window.turnstile) {
            renderWidget();
        } else {
            script.addEventListener('load', renderWidget, { once: true });
        }

        return () => {
            disposed = true;
            if (turnstileWidgetId.current !== null && window.turnstile) {
                window.turnstile.remove(turnstileWidgetId.current);
                turnstileWidgetId.current = null;
            }
        };
    }, [turnstileSiteKey]);

    async function submitContact(event) {
        event.preventDefault();
        const submittedForm = event.currentTarget;
        setBusy(true);
        setStatus('');
        if (turnstileSiteKey && !turnstileToken) {
            setBusy(false);
            setStatus('Please complete the security check before sending your message.');
            return;
        }
        const form = new FormData(submittedForm);
        if (turnstileToken) form.set('turnstile_token', turnstileToken);
        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '',
                },
                body: form,
            });
            const result = await response.json();
            if (!response.ok) {
                if (turnstileSiteKey && turnstileWidgetId.current !== null && window.turnstile) {
                    setTurnstileToken('');
                    window.turnstile.reset(turnstileWidgetId.current);
                }
                setStatus(result.message || 'Please check the form and try again.');
                return;
            }
            submittedForm.reset();
            setStatus('Thanks for reaching out. Your message has been received.');
            setTurnstileToken('');
            if (turnstileWidgetId.current !== null && window.turnstile) window.turnstile.reset(turnstileWidgetId.current);
        } catch {
            setStatus('We could not send your message right now. Please try again shortly.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="interior-page contact-page">
            <section className="contact-layout page-shell">
                    <div className="contact-intro"><SectionEyebrow>Contact</SectionEyebrow><h1>Let’s make room<br />for <span className="title-accent">better context.</span></h1><p>Tell us about your team and the environmental information you work with. We’ll follow up about Farseno and your use case.</p><div className="contact-aside"><span>FARSENO INNOVATIONS</span><p>Weather and climate data workflows for organizations working with environmental change.</p></div></div>
                <form className="contact-form" onSubmit={submitContact}>
                    <input className="honeypot-field" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
                    <label>Your name<input name="name" autoComplete="name" required maxLength="120" /></label>
                    <label>Work email<input name="email" type="email" autoComplete="email" required maxLength="190" /></label>
                    <label>Organization <span className="optional">OPTIONAL</span><input name="organization" autoComplete="organization" maxLength="160" /></label>
                    <label>What would you like to discuss?<textarea name="message" rows="5" required minLength="10" maxLength="5000" /></label>
                    <label className="consent-field"><input type="checkbox" name="consent" value="1" required /><span>I agree that Farseno may use these details to respond to my inquiry. Read the <a href="/privacy">privacy notice</a>.</span></label>
                    {turnstileSiteKey && <div className="turnstile-wrap"><div ref={turnstileContainer} /><span className="turnstile-note">Protected by Cloudflare Turnstile.</span></div>}
                    {turnstileError && <p className="form-status" role="status">{turnstileError}</p>}
                    <button className="button button-dark" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send message'} <Arrow diagonal /></button>
                    {status && <p className="form-status" role="status">{status}</p>}
                </form>
            </section>
            <section className="office-section page-shell">
                <div className="office-heading"><SectionEyebrow>Company locations</SectionEyebrow><h2>Talk with our<br /><span className="title-accent">regional teams.</span></h2><p>Contact either Farseno company by phone or send a message using the form above.</p></div>
                <div className="office-grid">{companyOffices.map((office) => <article className="office-card" key={office.label}><div><span className="office-label">{office.label}</span><h3>{office.entity}</h3><p>{office.address}</p><a className="office-phone" href={`tel:${office.telephone}`}>{office.phone}</a><a className="office-directions" href={`https://www.google.com/maps/search/?api=1&query=${office.map}`} target="_blank" rel="noreferrer">Get directions ↗</a></div><iframe title={`Map of the ${office.label}`} src={`https://www.google.com/maps?q=${office.map}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></article>)}</div>
            </section>
        </main>
    );
}

function LegalPage({ privacy = false }) {
    const sections = privacy ? [
        ['operator', 'Who operates Farseno', 'Farseno Innovations (Private) Limited is located at 63, Cedar Walk, Matara, Sri Lanka. Farseno Innovations Inc. is located at 700 Wilshire Boulevard, Suite 201, Los Angeles, CA 90017, USA. The entity responsible for a particular account or paid service will be identified in the relevant order or written agreement. Farseno was founded by Inthujan Rajendran on 13 February 2024.'],
        ['information', 'Information we collect', 'We collect information you provide, including account name, email address, organization name, contact inquiries, and the weather, climate, location, and event records you add to an organization workspace. We also process authentication and security information such as session identifiers, request metadata, and account activity needed to operate and protect the service. Passwords are stored as password hashes, not as readable passwords.'],
        ['use', 'How we use information', 'We use information to create and secure accounts, provide workspace features, respond to inquiries, maintain activity history, prevent abuse, troubleshoot, and meet applicable legal obligations. We do not use private workspace records to answer the public website assistant.'],
        ['providers', 'Service providers and integrations', 'If enabled, Google sign-in sends authentication requests to Google. The contact form may use Cloudflare Turnstile to detect automated submissions; embedded office maps load from Google Maps. Public assistant questions are sent to Groq to generate an answer and are not saved as chat transcripts in the Farseno application. Avoid entering passwords, personal records, or confidential information in the public assistant. Each provider processes information under its own terms and privacy practices.'],
        ['cookies', 'Cookies, storage, and security logs', 'The site uses session and security storage required to sign in and protect forms. Your cookie preference is saved in this browser. Optional analytics and advertising tools are not currently configured. Security logs and request metadata may be used to investigate misuse and keep the service reliable.'],
        ['retention', 'Retention and deletion', 'We keep account and workspace information while the account or service relationship remains active, and retain contact inquiries for as long as needed to follow up and maintain business records. You can request access, correction, or deletion by contacting us through the website. Some records may need to be retained for legal, security, backup, or dispute-resolution purposes.'],
        ['transfers', 'International processing', 'Farseno operates through companies in Sri Lanka and the United States and uses service providers that may process information in other countries. Where required, we use appropriate safeguards for international transfers and provide additional information about a specific service relationship on request.'],
        ['rights', 'Your choices and privacy requests', 'Depending on your location and the laws that apply, you may have rights to request access to, correction of, deletion of, or a copy of your personal information, or to object to or limit certain processing. Contact us with your name, account email, and request. We may need to verify your identity before acting. You may also withdraw consent where processing is based on consent; this does not affect processing already carried out.'],
        ['children', 'Children', 'Farseno is intended for organizational and professional use and is not designed for children. Do not submit a child’s personal information unless you are authorized to do so.'],
        ['changes', 'Changes and contact', 'We may revise this notice as the product and its data practices change. We will post the current version here and update the date below. For a privacy question or request, use the contact form or call the company office listed on this page.'],
    ] : [
        ['company', 'The companies behind Farseno', 'Farseno is operated through Farseno Innovations (Private) Limited in Sri Lanka and Farseno Innovations Inc. in the United States. The contracting company for an account or paid service will be the company named in your order or written agreement. Farseno was founded by Inthujan Rajendran on 13 February 2024.'],
        ['service', 'The service', 'Farseno Atlas is a workspace for organizing geographical locations, weather observations, forecast records supplied by users or partners, historical climate datasets, measurements, and environmental events. Features may change as the service develops. Farseno does not currently generate operational weather forecasts, connect to live monitoring stations or satellites, or issue severe-weather alerts.'],
        ['samples', 'Demonstrations and sample information', 'Illustrative values, example locations, charts, and demonstration records are dummy data for showing how the product works. They are not verified readings or advice and must not be used for operational, safety, agricultural, investment, or other real-world decisions. Users are responsible for checking the source, quality, units, and context of information they enter.'],
        ['accounts', 'Accounts and access', 'Registration may be closed or limited to approved organizations. You must provide accurate account details, keep your sign-in credentials secure, and tell us if you believe someone has accessed your account without authorization. You are responsible for activity performed under your account and for managing access granted to your organization members.'],
        ['content', 'Your content and acceptable use', 'You retain your rights in information you submit. You give Farseno permission to host, process, display, back up, and transmit that information as needed to provide, secure, and support the service. Do not upload information you are not authorized to use, interfere with service security, attempt unauthorized access, or use Farseno to distribute unlawful or harmful material.'],
        ['billing', 'Plans and payment', 'Plan names and prices are not currently finalized and public checkout is not available. No subscription fee is due unless you accept a separate order or paid plan that states the price, billing period, renewal, and cancellation terms. Any enterprise or institutional arrangement will be governed by its signed agreement.'],
        ['ownership', 'Farseno materials', 'The Farseno name, branding, software, interface, and site materials belong to Farseno or its licensors. These terms do not transfer ownership of those materials. You may use the service and site only for their intended purposes and in accordance with these terms.'],
        ['third-parties', 'Third-party services', 'Some functions may rely on services such as Google authentication, Google Maps, Cloudflare Turnstile, or Groq. Those services are provided under their own terms and privacy notices. Farseno is not responsible for independent third-party services outside its control.'],
        ['disclaimers', 'No professional or emergency advice', 'Farseno is a record-management and information organization service. It is not a meteorological authority and does not replace official forecasts, emergency alerts, professional judgment, or validation by qualified personnel. The service and sample content are provided subject to applicable law; do not rely on them as the sole basis for a safety-critical decision.'],
        ['availability', 'Availability and changes', 'We may update, suspend, or discontinue features to maintain or improve the service, protect users, or address security or legal requirements. We will make reasonable efforts to provide notice of material planned changes where practical. You may stop using the service and request account closure through our contact page.'],
        ['law', 'Applicable agreements and law', 'Mandatory consumer and data-protection rights that apply to you remain unaffected. A signed enterprise agreement or order may identify the contracting Farseno company and applicable governing law for that service. If no separate agreement applies, contact us to identify the responsible Farseno company before entering a paid arrangement.'],
        ['contact', 'Questions and notices', 'For questions about these terms, contact Farseno Innovations (Private) Limited at 63, Cedar Walk, Matara, Sri Lanka, or Farseno Innovations Inc. at 700 Wilshire Boulevard, Suite 201, Los Angeles, CA 90017, USA. You can also call the listed office numbers or use the contact form on farseno.net.'],
    ];

    return (
        <main className="interior-page legal-page">
            <section className="interior-hero page-shell"><SectionEyebrow>Farseno policies</SectionEyebrow><h1>{privacy ? <>Privacy <span className="title-accent">notice.</span></> : <>Terms of <span className="title-accent">service.</span></>}</h1><p>{privacy ? 'How Farseno collects, uses, stores, and protects information when you visit the site or use the Atlas workspace.' : 'The terms for accessing the Farseno website and organization workspace.'}</p><span className="legal-updated">Effective date: 30 November 2026 · Last updated: 30 November 2026</span></section>
            <div className="page-shell legal-body"><nav className="legal-index" aria-label="On this page"><strong>On this page</strong>{sections.map(([id, title]) => <a href={`#${id}`} key={id}>{title}</a>)}</nav><div className="legal-sections">{sections.map(([id, title, body], index) => <section className="legal-section" id={id} key={id}><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{title}</h2><p>{body}</p></div></section>)}<section className="legal-contact"><h2>Company and contact details</h2><CompanyDetails /><a className="button button-dark" href="/contact">Contact Farseno <Arrow diagonal /></a></section></div></div>
        </main>
    );
}

function AccountDetails({ register }) {
    return <aside className="account-details"><SectionEyebrow>{register ? 'Built for shared work' : 'Workspace access'}</SectionEyebrow><h2>{register ? 'Bring your team’s records into context.' : 'Your team’s environmental records, together.'}</h2><p>Farseno Atlas keeps the location, time, source, and review history close to the data your organization manages.</p><div className="account-detail-list"><article><strong>Locations and observations</strong><span>Coordinate everyday records across your sites.</span></article><article><strong>Climate data and events</strong><span>Keep datasets, measurements, and event notes organized.</span></article><article><strong>Team context</strong><span>Use roles and activity history to support review.</span></article></div><span className="account-company-note">Farseno Innovations · Founded 13 February 2024</span></aside>;
}

function AccountPage({ register = false }) {
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState('');
    const [registrationPassword, setRegistrationPassword] = useState('');
    const registrationEnabled = document.getElementById('app')?.dataset.registrationEnabled === 'true';
    const googleEnabled = document.getElementById('app')?.dataset.googleAuthEnabled === 'true';
    const oauthStatus = new URLSearchParams(window.location.search).get('oauth');
    const registrationStatus = new URLSearchParams(window.location.search).get('registration');
    const passwordChecks = [
        registrationPassword.length >= 8,
        /[a-z]/.test(registrationPassword) && /[A-Z]/.test(registrationPassword),
        /\d/.test(registrationPassword),
        /[^A-Za-z0-9]/.test(registrationPassword),
    ];
    const passwordStrength = registrationPassword.length === 0 ? 0 : passwordChecks.filter(Boolean).length;
    const passwordStrengthLabel = ['', 'Needs work', 'Fair', 'Good', 'Strong'][passwordStrength];

    async function submitAccount(event) {
        event.preventDefault();
        setBusy(true);
        setStatus('');
        const formValues = Object.fromEntries(new FormData(event.currentTarget));

        try {
            const response = await fetch(register ? '/register' : '/login', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '',
                },
                body: JSON.stringify(formValues),
            });
            const result = await response.json();
            if (!response.ok) {
                const validationMessage = result.errors ? Object.values(result.errors).flat().join(' ') : '';
                setStatus(validationMessage || result.message || 'We could not complete sign in. Please try again.');
                return;
            }
            window.location.assign(result.redirect || '/dashboard');
        } catch {
            setStatus('We could not reach Farseno right now. Please try again shortly.');
        } finally {
            setBusy(false);
        }
    }

    if (register && !registrationEnabled) {
        return <main className="account-page page-shell"><div className="account-layout"><div className="account-card"><SectionEyebrow>Farseno workspace</SectionEyebrow><h1>Registration<br /><span className="title-accent">is opening soon.</span></h1><p>New workspace registration is not open yet. Request early access, or preview the password-strength guidance below. The preview stays in this browser and is not submitted.</p><label className="account-preview-password">Password strength preview<input type="password" autoComplete="new-password" value={registrationPassword} onChange={(event) => setRegistrationPassword(event.target.value)} /></label><div className={`password-strength password-strength-${passwordStrength}`}><div className="password-strength-track" role="meter" aria-label="Password strength" aria-valuemin="0" aria-valuemax="4" aria-valuenow={passwordStrength}><span /></div><strong>{registrationPassword ? passwordStrengthLabel : 'Choose a password'}</strong><small>Use 8+ characters with uppercase, a number, and a symbol for a stronger password.</small></div><a className="button button-dark" href="/contact">Request early access <Arrow diagonal /></a><a className="account-switch" href="/login">Already have an account? Sign in</a></div><AccountDetails register /></div></main>;
    }

    return (
        <main className="account-page page-shell">
            <div className="account-layout"><div className="account-card">
                <SectionEyebrow>{register ? 'Start a workspace' : 'Welcome back'}</SectionEyebrow>
                <h1>{register ? <>Create your<br /><span className="title-accent">Farseno workspace.</span></> : <>Sign in to your<br /><span className="title-accent">workspace.</span></>}</h1>
                <p>{register ? 'Set up an organization workspace for your team’s environmental records.' : 'Continue to your organization’s weather and climate records.'}</p>
                {oauthStatus && <p className="form-status" role="status">{oauthStatus === 'unverified' ? 'Google could not confirm this email address. Try another sign-in method.' : 'Google sign-in could not be completed. Please try again.'}</p>}
                {registrationStatus === 'closed' && <p className="form-status" role="status">Registration is not open yet. Existing accounts can still sign in.</p>}
                <form className="account-form" onSubmit={submitAccount}>
                    {register && <label>Your name<input name="name" autoComplete="name" required maxLength="120" /></label>}
                    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="190" /></label>
                    {register && <label>Organization name<input name="organization" autoComplete="organization" required maxLength="160" /></label>}
                    <label>Password<input name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} required minLength={register ? 8 : undefined} value={register ? registrationPassword : undefined} onChange={register ? (event) => setRegistrationPassword(event.target.value) : undefined} /></label>
                    {register && <div className={`password-strength password-strength-${passwordStrength}`}><div className="password-strength-track" role="meter" aria-label="Password strength" aria-valuemin="0" aria-valuemax="4" aria-valuenow={passwordStrength}><span /></div><strong>{registrationPassword ? passwordStrengthLabel : 'Choose a password'}</strong><small>Use 8+ characters with uppercase, a number, and a symbol for a stronger password.</small></div>}
                    {register && <label>Confirm password<input name="password_confirmation" type="password" autoComplete="new-password" required minLength="8" /></label>}
                    {!register && <label className="remember-field"><input name="remember" type="checkbox" value="1" />Keep me signed in</label>}
                    {register && <label className="consent-field"><input type="checkbox" name="consent" value="1" required /><span>I agree to the <a href="/terms">Terms</a> and acknowledge the <a href="/privacy">Privacy Notice</a>.</span></label>}
                    <button className="button button-dark" disabled={busy} type="submit">{busy ? 'Please wait…' : register ? 'Create workspace' : 'Sign in'} <Arrow diagonal /></button>
                    {status && <p className="form-status" role="alert">{status}</p>}
                </form>
                {googleEnabled && <><div className="account-divider"><span>or</span></div><a className="google-button" href="/auth/google/redirect"><Icon icon={faGoogle} className="google-icon" />Continue with Google</a></>}
                <a className="account-switch" href={register ? '/login' : '/register'}>{register ? 'Already have an account? Sign in' : 'Need a workspace? Request early access'}</a>
            </div><AccountDetails register={register} /></div>
        </main>
    );
}

function DashboardPage() {
    const [viewer, setViewer] = useState(null);
    const [overview, setOverview] = useState(null);
    const [activity, setActivity] = useState([]);
    const [locations, setLocations] = useState([]);
    const [filters, setFilters] = useState({ location_id: '', from_date: '', to_date: '' });
    const [filterDraft, setFilterDraft] = useState({ location_id: '', from_date: '', to_date: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/session', { headers: { 'Accept': 'application/json' } })
            .then((response) => response.json())
            .then((result) => {
                if (!result.user) {
                    window.location.assign('/login');
                    return;
                }
                setViewer(result.user);
                return Promise.all([
                    fetch('/workspace/activity?per_page=8', { headers: { 'Accept': 'application/json' } }).then((response) => response.ok ? response.json() : null),
                    fetch('/workspace/locations?per_page=100', { headers: { 'Accept': 'application/json' } }).then((response) => response.ok ? response.json() : null),
                ]);
            })
            .then((results) => {
                if (!results) return;
                setActivity(results[0]?.data ?? []);
                setLocations(results[1]?.data ?? []);
            })
            .catch(() => setViewer(null))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
        fetch(`/workspace/overview?${query}`, { headers: { 'Accept': 'application/json' } })
            .then((response) => response.ok ? response.json() : null)
            .then((result) => setOverview(result?.data ?? null))
            .catch(() => setOverview(null));
    }, [filters]);

    function applyFilters(event) {
        event.preventDefault();
        setFilters({ ...filterDraft });
    }

    async function logout() {
        await fetch('/logout', {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '',
                'Accept': 'application/json',
            },
        });
        window.location.assign('/');
    }

    return (
        <main className="workspace-page">
            <aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a className="workspace-current" href="/dashboard"><Icon icon={recordIcons.dashboard} />Overview</a><span className="workspace-label">DATA RECORDS</span>{Object.entries(recordPages).map(([key, item]) => <a href={`/dashboard/${key}`} key={key}><Icon icon={recordIcons[key]} />{item.title}</a>)}<span className="workspace-label">HISTORY</span><a href="/dashboard/activity"><Icon icon={recordIcons.activity} />Activity history</a><button onClick={logout}>Sign out <Arrow diagonal /></button></aside>
            <section className="workspace-main">
                <div className="workspace-top"><div><span className="workspace-overline">YOUR ORGANIZATION</span><strong>{loading ? 'Loading workspace…' : overview?.organization || viewer?.organization || 'Farseno workspace'}</strong></div><div className="workspace-avatar">{viewer?.name?.slice(0, 1)?.toUpperCase() || 'F'}</div></div>
                <div className="workspace-welcome"><SectionEyebrow>Weather and climate workspace</SectionEyebrow><h1>{viewer ? `Welcome, ${viewer.name.split(' ')[0]}.` : 'Your workspace is ready.'}</h1><p>Farseno brings your organization’s locations, weather observations, climate records, and environmental events into one place.</p></div>
                <AssistantPreview title="A sample observation review" message="Demo suggestion: compare records with the same observation window and unit before reading a trend across locations." type="observations" note="Illustrative assistant panel. This text is static demo content, not AI analysis or weather guidance." />
                <form className="workspace-filters" onSubmit={applyFilters}><label>Location<select value={filterDraft.location_id} onChange={(event) => setFilterDraft({ ...filterDraft, location_id: event.target.value })}><option value="">All locations</option>{locations.map((location) => <option value={location.id} key={location.id}>{location.name}</option>)}</select></label><label>From<input type="date" value={filterDraft.from_date} onChange={(event) => setFilterDraft({ ...filterDraft, from_date: event.target.value })} /></label><label>To<input type="date" value={filterDraft.to_date} onChange={(event) => setFilterDraft({ ...filterDraft, to_date: event.target.value })} /></label><button className="button button-dark" type="submit">Apply filters</button></form>
                <div className="workspace-stats">{[
                    ['Active locations', overview?.counts?.locations, recordIcons.locations],
                    ['Observations', overview?.counts?.observations, recordIcons.observations],
                    ['Forecast records', overview?.counts?.forecasts, recordIcons.forecasts],
                    ['Climate datasets', overview?.counts?.datasets, recordIcons['climate-datasets']],
                    ['Open events', overview?.counts?.events, recordIcons['environmental-events']],
                ].map(([label, count, icon]) => <article className="workspace-stat" key={label}><span><Icon icon={icon} />{label}</span><strong>{count ?? '—'}</strong></article>)}</div>
                <div className="workspace-panels">
                    <section className="workspace-panel workspace-trend-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">OBSERVATION HISTORY</span><h2>Temperature and rainfall</h2></div><span className="trend-unit">Daily records</span></div>{overview?.trend?.length ? <div className="trend-grid"><div className="trend-legend"><span><i className="trend-dot temp-dot" />Average temperature · °C</span><span><i className="trend-dot rain-dot" />Rainfall total · mm</span></div><div className="trend-bars" role="img" aria-label="Daily temperature and rainfall values for the selected filters">{overview.trend.slice(-30).map((point) => { const data = overview.trend.slice(-30); const rain = Math.max(0, Number(point.total_rainfall_mm || 0)); const temp = Number(point.average_temperature_c || 0); const rainScale = Math.max(...data.map((item) => Number(item.total_rainfall_mm || 0)), 1); const tempScale = Math.max(...data.map((item) => Math.abs(Number(item.average_temperature_c || 0))), 1); return <div className="trend-day" title={`${point.record_date}: ${temp.toFixed(1)}°C average, ${rain.toFixed(1)} mm rainfall`} key={point.record_date}><div className="trend-bars-pair"><i className="trend-temp-bar" style={{ height: `${Math.max(4, Math.abs(temp) / tempScale * 100)}%` }} /><i className="trend-rain-bar" style={{ height: `${Math.max(3, rain / rainScale * 100)}%` }} /></div><span>{point.record_date.slice(5)}</span></div>; })}</div></div> : <p className="workspace-quiet">Add observations with temperature or rainfall values to see trends for the selected range.</p>}</section>
                    <section className="workspace-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">LATEST RECORDS</span><h2>Weather observations</h2></div><a href="/dashboard/observations">View records ↗</a></div>
                        {overview?.recent_observations?.length ? <div className="workspace-record-list">{overview.recent_observations.map((record) => <article key={record.id}><span className="workspace-record-mark"><Icon icon={recordIcons.observations} /></span><div><strong>{record.location?.name || 'Location'}</strong><span>{new Date(record.observed_at).toLocaleString()} · {record.source_name || 'Source not recorded'}</span></div><div className="workspace-record-value">{record.temperature_c != null ? `${record.temperature_c}°C` : '—'}<small>{record.review_status}</small></div></article>)}</div> : <p className="workspace-quiet">No observations yet. Add a location, then record your first reading.</p>}
                    </section>
                    <section className="workspace-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">TEAM HISTORY</span><h2>Recent activity</h2></div><a href="/dashboard/activity">Full history ↗</a></div>
                        {activity.length ? <div className="workspace-record-list">{activity.map((entry) => <article key={entry.id}><span className="workspace-record-mark"><Icon icon={recordIcons.activity} /></span><div><strong>{entry.summary}</strong><span>{entry.actor?.name || 'Workspace'} · {new Date(entry.occurred_at).toLocaleString()}</span></div></article>)}</div> : <p className="workspace-quiet">Changes to locations and weather records will appear here.</p>}
                    </section>
                </div>
                <div className="workspace-footer"><span>{viewer?.email || ''}</span><span>Farseno · Organization data stays scoped to your workspace</span></div>
            </section>
        </main>
    );
}

const recordPages = {
    locations: { title: 'Locations', endpoint: '/workspace/locations', icon: faLocationDot, primary: 'name', fields: [['name', 'Location name'], ['category', 'Category'], ['description', 'Description', 'textarea'], ['latitude', 'Latitude', 'number'], ['longitude', 'Longitude', 'number'], ['timezone', 'Timezone']], columns: ['name', 'category', 'status', 'latitude', 'longitude'] },
    observations: { title: 'Weather observations', endpoint: '/workspace/observations', icon: faCloudSun, primary: 'location.name', fields: [['location_id', 'Location', 'location'], ['observed_at', 'Observed at', 'datetime'], ['temperature_c', 'Temperature °C', 'number'], ['rainfall_mm', 'Rainfall mm', 'number'], ['wind_speed_mps', 'Wind speed m/s', 'number'], ['wind_direction_degrees', 'Wind direction °', 'number'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['notes', 'Notes', 'textarea']], columns: ['observed_at', 'location.name', 'temperature_c', 'rainfall_mm', 'review_status', 'source_name'] },
    forecasts: { title: 'Forecast records', endpoint: '/workspace/forecasts', icon: faCloudArrowDown, primary: 'title', fields: [['location_id', 'Location', 'location'], ['title', 'Title'], ['period_start', 'Period starts', 'datetime'], ['period_end', 'Period ends', 'datetime'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['summary', 'Summary', 'textarea'], ['notes', 'Notes', 'textarea']], columns: ['title', 'location.name', 'period_start', 'period_end', 'source_name', 'status'] },
    'climate-datasets': { title: 'Climate datasets', endpoint: '/workspace/climate-datasets', icon: faDatabase, primary: 'name', fields: [['name', 'Dataset name'], ['description', 'Description', 'textarea'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['period_start', 'Period starts', 'date'], ['period_end', 'Period ends', 'date']], columns: ['name', 'source_name', 'period_start', 'period_end', 'status', 'measurements_count'] },
    'climate-measurements': { title: 'Climate measurements', endpoint: '/workspace/climate-measurements', icon: faRulerCombined, primary: 'measurement_type', fields: [['dataset_id', 'Dataset', 'dataset'], ['location_id', 'Location', 'location_optional'], ['measured_at', 'Measured at', 'datetime'], ['measurement_type', 'Type', 'measurement_type'], ['value', 'Value', 'number'], ['unit', 'Unit']], columns: ['measured_at', 'dataset.name', 'location.name', 'measurement_type', 'value', 'unit'] },
    'environmental-events': { title: 'Environmental events', endpoint: '/workspace/environmental-events', icon: faTriangleExclamation, primary: 'title', fields: [['location_id', 'Location', 'location_optional'], ['title', 'Title'], ['category', 'Category'], ['description', 'Description', 'textarea'], ['severity', 'Severity', 'severity'], ['started_at', 'Started at', 'datetime'], ['ended_at', 'Ended at', 'datetime'], ['source_name', 'Source'], ['source_reference', 'Source reference']], columns: ['title', 'category', 'location.name', 'severity', 'started_at', 'status'] },
};

const recordPageDetails = {
    locations: { eyebrow: 'Spatial registry', intro: 'Maintain the places behind your environmental records, including coordinates, time zones, and team notes.', insightTitle: 'Location readiness check', insight: 'Demo suggestion: confirm that each site has a clear name, coordinate pair, and local time zone before comparing its records.', type: 'locations' },
    observations: { eyebrow: 'Field observations', intro: 'Review measured values with the location, observation time, units, source, and review status attached.', insightTitle: 'Observation review prompt', insight: 'Demo suggestion: compare like-for-like observation windows and units, then check source notes before describing a trend.', type: 'observations' },
    forecasts: { eyebrow: 'Forecast register', intro: 'Track forecast material supplied by your team or partners, including its valid period, source, and review status.', insightTitle: 'Forecast record checklist', insight: 'Demo suggestion: confirm the forecast source, issue time, and valid period. Atlas stores records; it does not generate forecasts.', type: 'forecasts' },
    'climate-datasets': { eyebrow: 'Dataset catalogue', intro: 'Describe each dataset’s provider, coverage period, source reference, and known limitations before adding measurements.', insightTitle: 'Dataset coverage prompt', insight: 'Demo suggestion: record the dataset period and source version so later summaries can be traced to the material used.', type: 'datasets' },
    'climate-measurements': { eyebrow: 'Measurement review', intro: 'Connect individual climate values to their dataset, location, timestamp, measurement type, and unit.', insightTitle: 'Measurement consistency check', insight: 'Demo suggestion: verify that measurement type and unit match before combining values in a report or chart.', type: 'measurements' },
    'environmental-events': { eyebrow: 'Event log', intro: 'Document environmental events with a category, location, time window, source, and clear status.', insightTitle: 'Event timeline prompt', insight: 'Demo suggestion: keep the event start time, location, source, and severity definition together when preparing a summary.', type: 'events' },
};

function AssistantPreview({ title, message, type = 'observations', note = 'Static demonstration only. No model is called; this is not operational guidance.' }) {
    let art;
    if (type === 'locations') art = <div className="showcase-map-points"><i /><i /><i /><i /></div>;
    else if (type === 'forecasts') art = <div className="showcase-timeline"><i /><i /><i /></div>;
    else if (type === 'datasets') art = <div className="showcase-catalog"><i /><i /><i /></div>;
    else if (type === 'measurements') art = <div className="showcase-measurements"><i>°C</i><i>mm</i><i>m/s</i></div>;
    else if (type === 'events') art = <div className="showcase-events"><i /><i /><i /></div>;
    else art = <div className="showcase-bars"><i /><i /><i /><i /><i /><i /></div>;

    return <section className={`records-showcase records-showcase-${type}`} aria-label="Farseno assistant demonstration"><div className="records-showcase-copy"><div className="records-showcase-head"><span>Atlas Assist · Demo</span><span className="demo-badge">SIMULATED</span></div><h2>{title}</h2><p>{message}</p><small>{note}</small></div><div className="records-showcase-art" aria-hidden="true">{art}</div></section>;
}

function RecordsPageVisualization({ section, rows }) {
    let content;
    let title;
    let description;

    if (section === 'locations') {
        title = 'Coordinate coverage';
        description = 'Locations with coordinates appear on this illustrative workspace map.';
        const points = rows.filter((row) => row.latitude !== null && row.latitude !== undefined && row.latitude !== '' && row.longitude !== null && row.longitude !== undefined && row.longitude !== '' && Number.isFinite(Number(row.latitude)) && Number.isFinite(Number(row.longitude)));
        const lats = points.map((row) => Number(row.latitude));
        const lngs = points.map((row) => Number(row.longitude));
        const latSpan = Math.max(...lats) - Math.min(...lats) || 1;
        const lngSpan = Math.max(...lngs) - Math.min(...lngs) || 1;
        content = points.length ? <div className="records-coverage-map" role="img" aria-label={`${points.length} saved locations plotted by coordinates`}>{points.slice(0, 30).map((point) => <i key={point.id} title={point.name} style={{ left: `${12 + ((Number(point.longitude) - Math.min(...lngs)) / lngSpan) * 76}%`, top: `${12 + (1 - (Number(point.latitude) - Math.min(...lats)) / latSpan) * 76}%` }} />)}</div> : <p className="records-visual-empty">Add latitude and longitude to locations to plot them here.</p>;
    } else if (section === 'observations') {
        title = 'Recent observation pattern';
        description = 'Bars use the latest saved temperature values in this workspace.';
        const values = rows.slice(0, 14).reverse().filter((row) => row.temperature_c !== null && row.temperature_c !== undefined);
        const max = Math.max(...values.map((row) => Number(row.temperature_c)), 1);
        content = values.length ? <div className="records-observation-bars">{values.map((row) => <div key={row.id} title={`${row.location?.name || 'Location'} · ${row.temperature_c} °C`}><i style={{ height: `${Math.max(8, (Number(row.temperature_c) / max) * 100)}%` }} /><span>{row.location?.name || new Date(row.observed_at).toLocaleDateString()}</span></div>)}</div> : <p className="records-visual-empty">Saved temperature values will appear here for a quick scan.</p>;
    } else if (section === 'forecasts') {
        title = 'Forecast record timeline';
        description = 'Review the periods and sources your organization has recorded.';
        content = rows.length ? <div className="records-timeline-list">{rows.slice(0, 4).map((row) => <article key={row.id}><i /><div><strong>{row.title}</strong><span>{row.location?.name || 'Location not linked'} · {row.period_start} – {row.period_end}</span></div><b>{row.status || 'Recorded'}</b></article>)}</div> : <p className="records-visual-empty">Forecast records supplied by your team or partners will appear here. Atlas does not generate forecasts.</p>;
    } else if (section === 'climate-datasets') {
        title = 'Dataset catalogue';
        description = 'A compact view of dataset coverage and source status.';
        content = rows.length ? <div className="records-dataset-grid">{rows.slice(0, 3).map((row) => <article key={row.id}><span>{row.status || 'Catalogued'}</span><strong>{row.name}</strong><small>{row.period_start || 'Start not set'} → {row.period_end || 'End not set'}</small></article>)}</div> : <p className="records-visual-empty">Add a dataset with its source and coverage dates to build your catalogue.</p>;
    } else if (section === 'climate-measurements') {
        title = 'Measurement mix';
        description = 'A quick breakdown of the measurement types currently in this list.';
        const grouped = rows.reduce((result, row) => { const key = row.measurement_type || 'Other'; result[key] = (result[key] || 0) + 1; return result; }, {});
        const groups = Object.entries(grouped).slice(0, 6);
        const max = Math.max(...groups.map(([, count]) => count), 1);
        content = groups.length ? <div className="records-measurement-list">{groups.map(([name, count]) => <div key={name}><span>{name.replaceAll('_', ' ')}</span><i><b style={{ width: `${(count / max) * 100}%` }} /></i><strong>{count}</strong></div>)}</div> : <p className="records-visual-empty">Saved values will group here by measurement type.</p>;
    } else {
        title = 'Event timeline';
        description = 'Follow recorded events by date, category, and review status.';
        content = rows.length ? <div className="records-timeline-list records-event-list">{rows.slice(0, 4).map((row) => <article key={row.id}><i /><div><strong>{row.title}</strong><span>{row.category} · {row.location?.name || 'Location not linked'}</span></div><b>{row.started_at ? new Date(row.started_at).toLocaleDateString() : 'Date not set'}</b></article>)}</div> : <p className="records-visual-empty">Recorded environmental events will be arranged here by their start date.</p>;
    }

    return <section className={`records-focus records-focus-${section}`}><div className="records-focus-heading"><div><span className="workspace-overline">WORKSPACE VIEW</span><h2>{title}</h2></div><p>{description}</p></div>{content}</section>;
}

function WorkspaceRecordsPage({ section }) {
    const config = recordPages[section];
    const pageDetails = recordPageDetails[section];
    const [rows, setRows] = useState([]);
    const [locations, setLocations] = useState([]);
    const [datasets, setDatasets] = useState([]);
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    const [formOpen, setFormOpen] = useState(false);
    const [search, setSearch] = useState('');

    async function loadRows() {
        const response = await fetch(`${config.endpoint}?per_page=50`, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('Could not load these records.');
        const result = await response.json();
        setRows(result.data ?? []);
    }

    useEffect(() => {
        Promise.all([
            loadRows(),
            fetch('/workspace/locations?per_page=100', { headers: { Accept: 'application/json' } }).then((response) => response.json()).then((result) => setLocations(result.data ?? [])),
            fetch('/workspace/climate-datasets?per_page=100', { headers: { Accept: 'application/json' } }).then((response) => response.json()).then((result) => setDatasets(result.data ?? [])),
        ]).catch((error) => setMessage(error.message));
    }, [section]);

    async function submit(event) {
        event.preventDefault();
        const formElement = event.currentTarget;
        setBusy(true);
        setMessage('');
        const form = new FormData(event.currentTarget);
        const payload = Object.fromEntries(form.entries());
        for (const field of config.fields) {
            if (field[2] === 'number' && payload[field[0]] !== '') payload[field[0]] = Number(payload[field[0]]);
            if (payload[field[0]] === '') delete payload[field[0]];
        }
        try {
            const response = await fetch(config.endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(Object.values(result.errors ?? {}).flat().join(' ') || result.message || 'Could not save this record.');
            formElement.reset();
            setMessage('Record saved.');
            await loadRows();
            setFormOpen(false);
        } catch (error) {
            setMessage(error.message);
        } finally {
            setBusy(false);
        }
    }

    function fieldControl([name, label, kind]) {
        const requiredFields = {
            locations: ['name', 'category'],
            observations: ['location_id', 'observed_at', 'source_name'],
            forecasts: ['location_id', 'title', 'period_start', 'period_end', 'source_name', 'summary'],
            'climate-datasets': ['name', 'source_name'],
            'climate-measurements': ['dataset_id', 'measured_at', 'measurement_type', 'value', 'unit'],
            'environmental-events': ['title', 'category', 'started_at'],
        };
        const required = requiredFields[section].includes(name);
        const fieldLabel = <span>{label}{required && <em className="field-required">*</em>}</span>;
        if (kind === 'textarea') return <label key={name}>{fieldLabel}<textarea name={name} rows="3" required={required} /></label>;
        if (['location', 'location_optional', 'dataset', 'measurement_type', 'severity'].includes(kind)) {
            const values = kind.startsWith('location') ? locations.map((item) => [item.id, item.name]) : kind === 'dataset' ? datasets.map((item) => [item.id, item.name]) : kind === 'measurement_type' ? ['temperature_mean', 'temperature_min', 'temperature_max', 'precipitation', 'wind_speed', 'wind_direction', 'relative_humidity', 'sea_level_pressure', 'other'].map((item) => [item, item.replaceAll('_', ' ')]) : ['unspecified', 'low', 'moderate', 'high', 'extreme'].map((item) => [item, item]);
            return <label key={name}>{fieldLabel}<select name={name} required={required}><option value="">{kind.endsWith('_optional') ? 'No location' : `Choose ${label.toLowerCase()}`}</option>{values.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>;
        }
        const type = kind === 'datetime' ? 'datetime-local' : kind === 'date' ? 'date' : kind === 'number' ? 'number' : 'text';
        return <label key={name}>{fieldLabel}<input name={name} type={type} step={type === 'number' ? 'any' : undefined} required={required} /></label>;
    }

    function cell(row, path) {
        const value = path.split('.').reduce((current, key) => current?.[key], row);
        return value === null || value === undefined || value === '' ? '—' : String(value);
    }

    const visibleRows = rows.filter((row) => !search.trim() || JSON.stringify(row).toLowerCase().includes(search.trim().toLowerCase()));
    const primaryLabel = config.primary === 'location.name' ? 'location' : config.primary.split('.').pop().replaceAll('_', ' ');
    const detailColumns = config.columns.filter((column) => column !== config.primary);

    return <main className="workspace-page"><aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a href="/dashboard"><Icon icon={recordIcons.dashboard} />Overview</a><span className="workspace-label">DATA RECORDS</span>{Object.entries(recordPages).map(([key, item]) => <a className={key === section ? 'workspace-current' : ''} href={`/dashboard/${key}`} key={key}><Icon icon={recordIcons[key]} />{item.title}</a>)}<span className="workspace-label">HISTORY</span><a href="/dashboard/activity"><Icon icon={recordIcons.activity} />Activity history</a><a className="workspace-sidebar-exit" href="/"><Icon icon={faArrowUpRightFromSquare} />Back to site</a></aside><section className="workspace-main"><div className="workspace-top"><div><span className="workspace-overline">FARSENO WORKSPACE · {pageDetails.eyebrow.toUpperCase()}</span><strong>{config.title}</strong></div><a href="/dashboard">Overview <Icon icon={faArrowUpRightFromSquare} /></a></div><div className="records-heading"><div><SectionEyebrow>{pageDetails.eyebrow}</SectionEyebrow><span className="records-count-pill">{rows.length} {rows.length === 1 ? 'record' : 'records'}</span></div><h1>{config.title}</h1><p>{pageDetails.intro}</p></div><AssistantPreview title={pageDetails.insightTitle} message={pageDetails.insight} type={pageDetails.type} note="Static sample assistant output and illustration only. It is not generated, forecast data, or decision guidance." /><RecordsPageVisualization section={section} rows={rows} /><section className="records-library"><div className="records-library-heading"><div className="records-library-title"><span className="records-icon-tile"><Icon icon={config.icon} /></span><div><span className="workspace-overline">YOUR WORKSPACE</span><h2>{config.title}</h2><p>{rows.length} items loaded · search this list</p></div></div><button className="button button-dark records-add-button" onClick={() => { setFormOpen((open) => !open); setMessage(''); }} type="button">{formOpen ? <Icon icon={faXmark} /> : <Icon icon={faPlus} />}{formOpen ? 'Close form' : `Add ${config.title.toLowerCase().replace(/ records$/, '').replace(/s$/, '')}`}</button></div>
            {formOpen && <form className="records-form" onSubmit={submit}><div className="records-form-heading"><div><span className="workspace-overline">NEW {config.title.replace(/s$/, '').toUpperCase()}</span><h3>Add to your workspace</h3><p><em className="field-required">*</em> Required field</p></div><span className="records-icon-tile records-icon-tile-soft"><Icon icon={config.icon} /></span></div><div className="records-form-fields">{config.fields.map(fieldControl)}</div><div className="records-form-actions"><button className="button button-dark" disabled={busy} type="submit">{busy ? 'Saving…' : 'Save record'} <Arrow /></button><button className="records-cancel-button" disabled={busy} onClick={() => setFormOpen(false)} type="button">Cancel</button>{message && <p className="records-message" role="status">{message}</p>}</div></form>}
            <div className="records-list-toolbar"><label className="records-search"><Icon icon={faMagnifyingGlass} /><input aria-label={`Search ${config.title}`} placeholder={`Search ${config.title.toLowerCase()}…`} value={search} onChange={(event) => setSearch(event.target.value)} /></label><button className="records-refresh" onClick={() => loadRows().catch((error) => setMessage(error.message))} type="button"><Icon icon={faRotate} /> Refresh</button><span className="records-results-count">Showing {visibleRows.length} of {rows.length}</span>{message && !formOpen && <p className="records-message" role="status">{message}</p>}</div>
            <div className="records-card-list">{visibleRows.map((row) => { const heading = cell(row, config.primary); const status = row.status || row.review_status; return <article className="record-card" key={row.id}><span className="record-card-icon"><Icon icon={config.icon} /></span><div className="record-card-main"><div className="record-card-title"><span>{primaryLabel}</span><h3>{heading === '—' ? `${config.title.replace(/s$/, '')} #${row.id}` : heading}</h3></div><div className="record-card-details">{detailColumns.map((column) => <span className="record-detail" key={column}><small>{column.split('.').pop().replaceAll('_', ' ')}</small><strong>{cell(row, column)}</strong></span>)}</div></div>{status && <span className={`record-status record-status-${String(status).toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`}>{status.replaceAll('_', ' ')}</span>}</article>; })}{!visibleRows.length && <div className="records-empty-state"><span className="records-empty-icon"><Icon icon={search ? faMagnifyingGlass : config.icon} /></span><h3>{search ? 'No matching records' : 'Your list is ready for its first record'}</h3><p>{search ? 'Try a different search term or clear the search field.' : `Add a ${config.title.toLowerCase().replace(/ records$/, '').replace(/s$/, '')} to start building this workspace.`}</p>{!search && <button className="button button-dark" onClick={() => setFormOpen(true)} type="button"><Icon icon={faPlus} />Add first record</button>}</div>}</div>
        </section><div className="workspace-footer"><a href="/dashboard">← Back to overview</a><span>Organization data stays scoped to this workspace</span></div></section></main>;
}

function ActivityHistoryPage() {
    const [entries, setEntries] = useState([]);
    const [message, setMessage] = useState('');
    useEffect(() => {
        fetch('/workspace/activity?per_page=100', { headers: { Accept: 'application/json' } })
            .then(async (response) => {
                const result = await response.json();
                if (!response.ok) throw new Error(result.message || 'Could not load activity history.');
                setEntries(result.data ?? []);
            })
            .catch((error) => setMessage(error.message));
    }, []);
    return <main className="workspace-page"><aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a href="/dashboard"><Icon icon={recordIcons.dashboard} />Overview</a><span className="workspace-label">DATA RECORDS</span>{Object.entries(recordPages).map(([key, item]) => <a href={`/dashboard/${key}`} key={key}><Icon icon={recordIcons[key]} />{item.title}</a>)}<span className="workspace-label">HISTORY</span><a className="workspace-current" href="/dashboard/activity"><Icon icon={recordIcons.activity} />Activity history</a><a className="workspace-sidebar-exit" href="/"><Icon icon={faArrowUpRightFromSquare} />Back to site</a></aside><section className="workspace-main"><div className="workspace-top"><div><span className="workspace-overline">FARSENO WORKSPACE · HISTORY</span><strong>Activity history</strong></div><a href="/dashboard">Overview <Icon icon={faArrowUpRightFromSquare} /></a></div><div className="records-heading"><div><SectionEyebrow>Organization audit trail</SectionEyebrow><span className="records-count-pill">{entries.length} {entries.length === 1 ? 'activity' : 'activities'}</span></div><h1>Activity history</h1><p>Review additions, updates, and removals recorded for this organization.</p></div><AssistantPreview title="A sample change review" message="Demo suggestion: check the actor, event time, and source record together when reviewing a change." type="events" note="Static sample assistant output only. No AI model is connected to this dashboard panel." /><section className="records-library activity-library"><div className="records-library-heading"><div className="records-library-title"><span className="records-icon-tile"><Icon icon={recordIcons.activity} /></span><div><span className="workspace-overline">RECENT ORGANIZATION CHANGES</span><h2>Activity feed</h2><p>{entries.length} recorded changes in this organization</p></div></div></div><div className="activity-feed">{entries.map((entry) => <article className="activity-card" key={entry.id}><span className="activity-card-icon"><Icon icon={entry.event?.toLowerCase().includes('delete') ? faXmark : entry.event?.toLowerCase().includes('create') ? faPlus : faRotate} /></span><div><h3>{entry.summary}</h3><p><strong>{entry.actor?.name || 'Workspace'}</strong><span>{entry.event}</span><time dateTime={entry.occurred_at}>{new Date(entry.occurred_at).toLocaleString()}</time></p></div></article>)}{!entries.length && <div className="records-empty-state"><span className="records-empty-icon"><Icon icon={recordIcons.activity} /></span><h3>{message ? 'Activity could not be loaded' : 'No activity yet'}</h3><p>{message || 'Changes made in this organization will appear here.'}</p></div>}</div></section><div className="workspace-footer"><a href="/dashboard">← Back to overview</a><span>Organization data stays scoped to this workspace</span></div></section></main>;
}

function FarsenoChatIcon() {
    return <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#d4a06c" /><path d="M8 22c4-7 8-7 12 0s8 7 12 0M11 27c3-4 6-4 9 0s6 4 9 0" fill="none" stroke="#193a3a" strokeLinecap="round" strokeWidth="2" /><circle cx="25" cy="14" r="2.5" fill="#193a3a" /></svg>;
}

function CookieConsent() {
    const [visible, setVisible] = useState(false);
    const [customizing, setCustomizing] = useState(false);
    const [analytics, setAnalytics] = useState(false);
    const [marketing, setMarketing] = useState(false);

    useEffect(() => {
        setVisible(!window.localStorage.getItem('farseno-cookie-consent'));
    }, []);

    useEffect(() => {
        if (!visible) {
            document.documentElement.style.removeProperty('--cookie-banner-offset');
            return undefined;
        }

        const banner = document.querySelector('.cookie-banner');
        const launcher = document.querySelector('.faq-launcher');
        if (!banner || !launcher) return undefined;

        const updateOffset = () => {
            document.documentElement.style.removeProperty('--cookie-banner-offset');
            const bannerRect = banner.getBoundingClientRect();
            const launcherRect = launcher.getBoundingClientRect();
            const overlapsHorizontally = launcherRect.left < bannerRect.right && launcherRect.right > bannerRect.left;
            const overlapsVertically = launcherRect.top < bannerRect.bottom && launcherRect.bottom > bannerRect.top;

            if (overlapsHorizontally && overlapsVertically) {
                const offset = Math.ceil(window.innerHeight - bannerRect.top + 14);
                document.documentElement.style.setProperty('--cookie-banner-offset', `${offset}px`);
            }
        };

        updateOffset();
        window.addEventListener('resize', updateOffset);
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateOffset);
        observer?.observe(banner);

        return () => {
            window.removeEventListener('resize', updateOffset);
            observer?.disconnect();
            document.documentElement.style.removeProperty('--cookie-banner-offset');
        };
    }, [visible, customizing]);

    function saveConsent(acceptOptional) {
        const acceptEverything = acceptOptional === 'all';
        const consent = {
            necessary: true,
            analytics: acceptEverything || (acceptOptional && analytics),
            marketing: acceptEverything || (acceptOptional && marketing),
            savedAt: new Date().toISOString(),
        };
        window.localStorage.setItem('farseno-cookie-consent', JSON.stringify(consent));
        setVisible(false);
    }

    if (!visible) return null;

    return (
        <aside className="cookie-banner" aria-label="Cookie preferences">
            <div className="cookie-copy"><span className="cookie-icon">✳</span><div><strong>Your privacy choices</strong><p>Essential storage keeps this site working. Optional analytics and marketing storage are off unless you choose them.</p>{customizing && <div className="cookie-options"><label><input type="checkbox" checked disabled />Essential <small>Always on</small></label><label><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />Analytics</label><label><input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} />Marketing</label></div>}<a href="/privacy">Privacy notice</a></div></div>
            <div className="cookie-actions"><button className="cookie-secondary" onClick={() => customizing ? saveConsent(true) : saveConsent(false)}>{customizing ? 'Save choices' : 'Essential only'}</button><button className="cookie-secondary" onClick={() => setCustomizing(!customizing)}>{customizing ? 'Back' : 'Customize'}</button><button className="cookie-primary" onClick={() => saveConsent('all')}>Accept all</button></div>
        </aside>
    );
}

function FaqAssistant() {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function ask(question) {
        const text = question.trim();
        if (!text || busy) return;
        setMessages((current) => [...current, { role: 'user', text }]);
        setMessage('');
        setError('');
        setBusy(true);
        try {
            const response = await fetch('/assistant/chat', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '',
                },
                body: JSON.stringify({ message: text }),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || 'The assistant is unavailable right now.');
            setMessages((current) => [...current, { role: 'assistant', text: result.answer }]);
        } catch (requestError) {
            setError(requestError.message || 'The assistant is unavailable right now. Please try again or contact our team.');
        } finally {
            setBusy(false);
        }
    }

    return <div className="faq-assistant"><button className="faq-launcher" type="button" aria-label={open ? 'Farseno assistant open' : 'Open Farseno assistant'} title="Ask Farseno" aria-expanded={open} onClick={() => setOpen(!open)}><FarsenoChatIcon /></button>{open && <section className="faq-panel" aria-label="Farseno public FAQ assistant"><div className="faq-panel-head"><div className="faq-title"><FarsenoChatIcon /><div><span className="workspace-overline">FARSENO GUIDE</span><strong>How can we help?</strong></div></div><button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button></div><p className="faq-disclosure">Answers use published Farseno information. This guide does not access your records.</p><div className="faq-prompts"><button type="button" disabled={busy} onClick={() => ask('What can I organize in Farseno Atlas?')}>What can I organize?</button><button type="button" disabled={busy} onClick={() => ask('Does Farseno provide live forecasts?')}>Does Farseno provide live forecasts?</button><button type="button" disabled={busy} onClick={() => ask('What are the plans and pricing?')}>Plans and pricing</button></div><div className="faq-messages" aria-live="polite" aria-busy={busy}>{messages.map((item, index) => <div className={`faq-message faq-message-${item.role}`} key={`${item.role}-${index}`}><span>{item.role === 'assistant' ? 'Farseno' : 'You'}</span><p>{item.text}</p></div>)}{busy && <p className="faq-thinking">Farseno is thinking…</p>}</div>{error && <p className="faq-error" role="status">{error} <a href="/contact">Contact us</a></p>}<form className="faq-input" onSubmit={(event) => { event.preventDefault(); ask(message); }}><input aria-label="Ask a question about Farseno" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about Farseno…" maxLength={1200} disabled={busy} /><button type="submit" aria-label="Send question" disabled={busy || !message.trim()}>↗</button></form></section>}</div>;
}

function Footer() {
    return (
        <footer className="site-footer">
            <div className="page-shell footer-main"><div className="footer-brand"><Brand light /><p>Weather and climate information,<br />with the context to make it useful.</p></div>
                <div className="footer-column"><strong>Explore</strong><a href="/product">Farseno Atlas</a><a href="/platform">Platform</a><a href="/use-cases">Use cases</a><a href="/pricing">Pricing</a><a href="/blog">Journal</a></div>
                <div className="footer-column"><strong>Company</strong><a href="/about">About</a><a href="/contact">Contact</a></div>
                <div className="footer-column"><strong>Information</strong><a href="/privacy">Privacy</a><a href="/terms">Terms</a><button className="footer-cookie" onClick={() => { window.localStorage.removeItem('farseno-cookie-consent'); window.location.reload(); }}>Cookie settings</button></div>
            </div>
            <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Farseno Innovations</span><span>Environmental records, made easier to understand.</span></div>
        </footer>
    );
}

function App() {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    const recordSection = path.startsWith('/dashboard/') ? path.split('/')[2] : null;
    const detail = pageContent[path];
    const article = path.startsWith('/blog/') ? blogArticles[path.slice('/blog/'.length)] : null;
    let page;

    if (path === '/') page = <HomePage />;
    else if (path === '/product') page = <ProductPage />;
    else if (detail) page = <DetailPage content={detail} />;
    else if (path === '/pricing') page = <PricingPage />;
    else if (path === '/blog') page = <BlogPage />;
    else if (article) page = <BlogArticlePage article={article} />;
    else if (path === '/contact') page = <ContactPage />;
    else if (path === '/login') page = <AccountPage />;
    else if (path === '/register') page = <AccountPage register />;
    else if (path === '/dashboard') page = <DashboardPage />;
    else if (path === '/dashboard/activity') page = <ActivityHistoryPage />;
    else if (recordSection && recordPages[recordSection]) page = <WorkspaceRecordsPage section={recordSection} />;
    else if (path === '/privacy') page = <LegalPage privacy />;
    else if (path === '/terms') page = <LegalPage />;
    else page = <main className="not-found page-shell"><SectionEyebrow>Page not found</SectionEyebrow><h1>Let’s find<br /><span className="title-accent">your way back.</span></h1><a className="button button-dark" href="/">Back to home <Arrow /></a></main>;

    useEffect(() => {
        const titles = {
            '/': 'Weather & Climate Data Workspace',
            '/product': 'Farseno Atlas · Product',
            '/platform': 'Platform',
            '/use-cases': 'Use Cases',
            '/pricing': 'Pricing',
            '/blog': 'Journal',
            '/about': 'About',
            '/contact': 'Contact',
            '/login': 'Sign In',
            '/register': 'Register',
            '/dashboard': 'Workspace',
            '/privacy': 'Privacy Notice',
            '/terms': 'Terms of Service',
        };
        document.title = `${titles[path] || article?.title || 'Page not found'} · Farseno`;
    }, [path, article]);

    if (path.startsWith('/dashboard')) return page;

    return <><Header />{page}<Footer /><CookieConsent /><FaqAssistant /></>;
}

createRoot(document.getElementById('app')).render(<App />);
