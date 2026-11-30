import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

const navigation = [
    ['Product', '/product'],
    ['Platform', '/platform'],
    ['Use cases', '/use-cases'],
    ['Pricing', '/pricing'],
    ['Journal', '/blog'],
];

function Brand({ light = false }) {
    return <a className={`brand${light ? ' brand-light' : ''}`} href="/" aria-label="Farseno home">farseno<span>.</span></a>;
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
                    <a className="nav-contact" href="/contact">Talk to our team <span aria-hidden="true">↗</span></a>
                    <a className="nav-login" href="/login">Sign in</a>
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
                        <h1>Bring your<br />climate data <em>into focus.</em></h1>
                        <p className="hero-description">A structured place for teams to organize weather observations, follow forecast records, and understand environmental change across locations.</p>
                        <div className="hero-actions">
                            <a className="button button-dark" href="/product">Meet Farseno Atlas <Arrow diagonal /></a>
                            <a className="text-link" href="/platform">See how it works <Arrow /></a>
                        </div>
                        <p className="hero-note"><span className="note-mark">✳</span> Built for researchers, planners, and teams working with weather data.</p>
                    </div>
                    <ClimateGraphic />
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
                        <h2>From scattered readings<br />to a <em>shared picture.</em></h2>
                    </div>
                    <div className="problem-copy">
                        <p>Weather and environmental information can live in disconnected files, tools, and teams. Farseno is being shaped to bring those records together with the location, time, and source details that make them useful.</p>
                        <a className="text-link" href="/use-cases">Explore use cases <Arrow /></a>
                    </div>
                </section>

                <section className="section feature-section">
                    <div className="page-shell">
                        <div className="feature-intro">
                            <div><SectionEyebrow>One connected workflow</SectionEyebrow><h2>Keep the details.<br /><em>See the patterns.</em></h2></div>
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
                        <h2>A dashboard with<br /><em>place and time</em> at its core.</h2>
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
                        <div><SectionEyebrow>For people working with change</SectionEyebrow><h2>Useful context for<br /><em>real-world decisions.</em></h2></div>
                        <div className="audience-list">
                            <a href="/use-cases#research">01 <span>Climate research</span><Arrow /></a>
                            <a href="/use-cases#agriculture">02 <span>Agriculture and planning</span><Arrow /></a>
                            <a href="/use-cases#environment">03 <span>Environmental monitoring</span><Arrow /></a>
                            <a href="/use-cases#infrastructure">04 <span>Infrastructure and education</span><Arrow /></a>
                        </div>
                    </div>
                </section>

                <section className="section stories-section page-shell">
                    <div className="stories-heading"><SectionEyebrow>Stories from the field</SectionEyebrow><h2>Real work deserves<br /><em>real voices.</em></h2></div>
                    <div className="stories-empty"><span>✳</span><div><strong>Customer stories are on the way.</strong><p>We’ll share experiences from research, agriculture, and environmental teams with their approval.</p></div><a className="text-link" href="/contact">Share your use case <Arrow /></a></div>
                </section>

                <section className="section technology-section page-shell">
                    <div className="technology-mark">F<span>·</span></div>
                    <div className="technology-copy">
                        <SectionEyebrow>Researching what comes next</SectionEyebrow>
                        <h2>Exploring the future<br />of <em>weather intelligence.</em></h2>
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
        eyebrow: 'The Farseno platform', title: <>One workspace for<br /><em>weather records.</em></>, intro: 'Connect the location, measurement, source, and time details behind environmental work.',
        sections: [
            ['locations', 'Location registry', 'Create a structured catalogue of places with coordinates, categories, and descriptions. Use location context to organize observations, forecast records, datasets, and events.'],
            ['observations', 'Weather observations', 'Maintain temperature, rainfall, wind speed, and wind direction records with units, observation times, source details, and review history.'],
            ['forecasts', 'Forecast records', 'Store forecast information by location and forecast period, with status and history. These are records managed by your team; Farseno does not currently generate operational forecasts.'],
            ['climate-data', 'Climate datasets and events', 'Organize historical measurements and environmental events by location, category, date range, and source for review and reporting.'],
        ],
    },
    '/use-cases': {
        eyebrow: 'Use cases', title: <>Context for work<br />across <em>changing conditions.</em></>, intro: 'A shared record system can help teams make their environmental information easier to find, compare, and explain.',
        sections: [
            ['research', 'Climate research', 'Keep measurement histories, location references, and source notes together so research teams can compare records with better context.'],
            ['agriculture', 'Agriculture and planning', 'Organize local weather observations and historical records that inform planning conversations and field reporting.'],
            ['environment', 'Environmental monitoring', 'Track environmental events and related observations over time, with records connected to the places they describe.'],
            ['infrastructure', 'Infrastructure and education', 'Give planning teams and educational programs a structured starting point for reviewing weather and climate records.'],
        ],
    },
    '/about': {
        eyebrow: 'About Farseno', title: <>A more connected view<br />of <em>our environment.</em></>, intro: 'Farseno Innovations is developing a weather and climate data workspace for teams that need to organize environmental records and make their context easier to understand.',
        sections: [
            ['purpose', 'Our purpose', 'Help organizations bring fragmented weather and environmental information into a more structured, reviewable workspace.'],
            ['approach', 'Our approach', 'Start with reliable records, clear sources, and useful historical context. Any future modeling or live data integrations will be introduced as distinct capabilities.'],
        ],
    },
};

function DetailPage({ content }) {
    return (
        <main className="interior-page">
            <section className="interior-hero page-shell"><SectionEyebrow>{content.eyebrow}</SectionEyebrow><h1>{content.title}</h1><p>{content.intro}</p></section>
            <section className="interior-sections page-shell">
                {content.sections.map(([id, title, body], index) => (
                    <article id={id} className="interior-row" key={id}><span className="feature-number">0{index + 1}</span><h2>{title}</h2><p>{body}</p></article>
                ))}
                {content.eyebrow === 'The Farseno platform' && <article id="technology" className="interior-row"><span className="feature-number">05</span><h2>Proposed technology exploration</h2><p>NVIDIA Earth-2, PhysicsNeMo, CUDA, and RAPIDS are proposed options for future exploration. They are not part of a live forecasting service today.</p></article>}
            </section>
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
                    <h1>Make every<br />record <em>make sense.</em></h1>
                    <p>Farseno Atlas gives environmental teams one shared place to organize locations, observations, climate records, and events—with the sources and history that make the information useful.</p>
                    <div className="product-actions"><a className="button button-dark" href="/contact">Request a conversation <Arrow diagonal /></a><a className="text-link" href="/pricing">Explore plans <Arrow /></a></div>
                    <span className="product-access-note">A workspace for organizations working with environmental data.</span>
                </div>
                <div className="product-pathway" aria-label="How Farseno Atlas organizes environmental records">
                    <div className="pathway-heading"><span>THE RECORD, WITH ITS CONTEXT</span><span>ATLAS / 01</span></div>
                    <div className="pathway-line" aria-hidden="true"><i /><i /><i /></div>
                    <article className="pathway-step"><span className="pathway-index">01</span><div><strong>Start with a place</strong><p>Location · coordinates · category</p></div><span className="pathway-symbol">⌖</span></article>
                    <article className="pathway-step"><span className="pathway-index">02</span><div><strong>Add the record</strong><p>Measurement · time · source</p></div><span className="pathway-symbol">＋</span></article>
                    <article className="pathway-step"><span className="pathway-index">03</span><div><strong>Keep it reviewable</strong><p>History · status · team context</p></div><span className="pathway-symbol">↗</span></article>
                    <div className="pathway-foot"><span>ORGANIZATION WORKSPACE</span><span>PLACE <i /> TIME <i /> SOURCE</span></div>
                </div>
            </section>

            <section className="product-manifesto">
                <div className="page-shell product-manifesto-inner"><SectionEyebrow>More than a measurement</SectionEyebrow><h2>Information becomes useful<br />when its <em>context travels with it.</em></h2><p>Atlas is built around the details teams need to find a record, understand its source, and bring it into a shared view.</p></div>
            </section>

            <section className="product-pillars page-shell">
                {pillars.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
            </section>

            <section className="product-workflow">
                <div className="page-shell product-workflow-inner"><div className="product-workflow-heading"><SectionEyebrow>A clear working rhythm</SectionEyebrow><h2>From scattered records<br />to a <em>shared picture.</em></h2><p>Keep the source material intact while making it easier for your team to work across places and time.</p></div><div className="product-capabilities">{capabilities.map(([verb, title, description], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')} / {verb}</span><div><h3>{title}</h3><p>{description}</p></div><i>↗</i></article>)}</div></div>
            </section>

            <section className="product-boundary page-shell"><div className="boundary-mark">A<span>·</span></div><div><SectionEyebrow>Grounded in the records</SectionEyebrow><h2>Clear about what Atlas does.</h2><p>Farseno Atlas organizes records your organization manages and information supplied by your team or partners. It does not currently generate operational forecasts, connect to live monitoring stations or satellites, or issue severe-weather alerts.</p></div><a className="text-link" href="/platform#forecasts">See the platform details <Arrow /></a></section>

            <section className="product-cta"><div className="page-shell"><div><SectionEyebrow>Your environmental work, in context</SectionEyebrow><h2>Meet your team’s<br /><em>next shared workspace.</em></h2></div><div><a className="button button-dark" href="/contact">Talk with Farseno <Arrow diagonal /></a><a className="text-link" href="/pricing">View plan options <Arrow /></a></div></div></section>
        </main>
    );
}

function PricingPage() {
    return (
        <main className="interior-page">
            <section className="interior-hero page-shell"><SectionEyebrow>Pricing</SectionEyebrow><h1>Plans shaped around<br /><em>your work.</em></h1><p>Farseno is preparing subscription options for teams and institutions. We’re finalizing plan limits and billing details before publishing prices.</p></section>
            <section className="pricing-cards page-shell">
                <article><span className="plan-label">FOR SMALL TEAMS</span><h2>Workspace</h2><p>Organize locations, observations, and environmental records in one shared space.</p><ul><li>Location and observation management</li><li>Historical filters and dashboard summaries</li><li>Role-based team access</li></ul><a href="/contact" className="button button-dark">Discuss your needs <Arrow diagonal /></a></article>
                <article className="plan-featured"><span className="plan-label">FOR INSTITUTIONS</span><h2>Institution</h2><p>Coordinate climate data workflows across larger teams and programs.</p><ul><li>Everything in Workspace</li><li>Institutional onboarding</li><li>Expanded reporting requirements</li></ul><a href="/contact" className="button button-light">Contact us <Arrow diagonal /></a></article>
                <p className="pricing-note">Plan names and capabilities are a draft direction. Final features, limits, and prices will be published after they are confirmed.</p>
            </section>
        </main>
    );
}

function BlogPage() {
    return (
        <main className="interior-page">
            <section className="interior-hero page-shell"><SectionEyebrow>Farseno journal</SectionEyebrow><h1>Notes on data,<br /><em>weather, and place.</em></h1><p>Ideas for organizing environmental records and building better context around changing conditions.</p></section>
            <section className="journal-empty page-shell"><span className="journal-icon">✳</span><h2>Our first field notes are in progress.</h2><p>We’ll share practical guides and perspectives here as the Farseno platform takes shape.</p><a className="text-link" href="/contact">Get in touch <Arrow /></a></section>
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
                    <div className="contact-intro"><SectionEyebrow>Contact</SectionEyebrow><h1>Let’s make room<br />for <em>better context.</em></h1><p>Tell us about your team and the environmental information you work with. We’ll follow up about Farseno and your use case.</p><div className="contact-aside"><span>FARSENO INNOVATIONS</span><p>Weather and climate data workflows for organizations working with environmental change.</p></div></div>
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
        </main>
    );
}

function LegalPage({ privacy = false }) {
    return (
        <main className="interior-page">
            <section className="interior-hero page-shell"><SectionEyebrow>Farseno policies</SectionEyebrow><h1>{privacy ? <>Privacy <em>notice.</em></> : <>Terms of <em>service.</em></>}</h1><p>This page will contain the approved {privacy ? 'privacy notice' : 'terms of service'} before public account registration or paid subscriptions are enabled.</p></section>
            <section className="journal-empty page-shell"><h2>Policy content is being prepared.</h2><p>We will publish the final policy text before collecting account or payment information through this site.</p><a className="text-link" href="/contact">Contact Farseno <Arrow /></a></section>
        </main>
    );
}

function AccountPage({ register = false }) {
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState('');
    const registrationEnabled = document.getElementById('app')?.dataset.registrationEnabled === 'true';
    const googleEnabled = document.getElementById('app')?.dataset.googleAuthEnabled === 'true';
    const oauthStatus = new URLSearchParams(window.location.search).get('oauth');
    const registrationStatus = new URLSearchParams(window.location.search).get('registration');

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
        return <main className="account-page page-shell"><div className="account-card"><SectionEyebrow>Farseno workspace</SectionEyebrow><h1>Registration<br /><em>is opening soon.</em></h1><p>New workspace registration is not open yet. Contact our team to discuss early access.</p><a className="button button-dark" href="/contact">Request early access <Arrow diagonal /></a><a className="account-switch" href="/login">Already have an account? Sign in</a></div></main>;
    }

    return (
        <main className="account-page page-shell">
            <div className="account-card">
                <SectionEyebrow>{register ? 'Start a workspace' : 'Welcome back'}</SectionEyebrow>
                <h1>{register ? <>Create your<br /><em>Farseno workspace.</em></> : <>Sign in to your<br /><em>workspace.</em></>}</h1>
                <p>{register ? 'Set up an organization workspace for your team’s environmental records.' : 'Continue to your organization’s weather and climate records.'}</p>
                {oauthStatus && <p className="form-status" role="status">{oauthStatus === 'unverified' ? 'Google could not confirm this email address. Try another sign-in method.' : 'Google sign-in could not be completed. Please try again.'}</p>}
                {registrationStatus === 'closed' && <p className="form-status" role="status">Registration is not open yet. Existing accounts can still sign in.</p>}
                <form className="account-form" onSubmit={submitAccount}>
                    {register && <label>Your name<input name="name" autoComplete="name" required maxLength="120" /></label>}
                    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="190" /></label>
                    {register && <label>Organization name<input name="organization" autoComplete="organization" required maxLength="160" /></label>}
                    <label>Password<input name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} required minLength={register ? 8 : undefined} /></label>
                    {register && <label>Confirm password<input name="password_confirmation" type="password" autoComplete="new-password" required minLength="8" /></label>}
                    {!register && <label className="remember-field"><input name="remember" type="checkbox" value="1" />Keep me signed in</label>}
                    {register && <label className="consent-field"><input type="checkbox" name="consent" value="1" required /><span>I agree to the <a href="/terms">Terms</a> and acknowledge the <a href="/privacy">Privacy Notice</a>.</span></label>}
                    <button className="button button-dark" disabled={busy} type="submit">{busy ? 'Please wait…' : register ? 'Create workspace' : 'Sign in'} <Arrow diagonal /></button>
                    {status && <p className="form-status" role="alert">{status}</p>}
                </form>
                {googleEnabled && <><div className="account-divider"><span>or</span></div><a className="google-button" href="/auth/google/redirect"><span className="google-g">G</span>Continue with Google</a></>}
                <a className="account-switch" href={register ? '/login' : '/register'}>{register ? 'Already have an account? Sign in' : 'Need a workspace? Request early access'}</a>
            </div>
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
            <aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a className="workspace-current" href="/dashboard">Overview</a><span className="workspace-label">DATA RECORDS</span>{Object.entries(recordPages).map(([key, item]) => <a href={`/dashboard/${key}`} key={key}>{item.title}</a>)}<span className="workspace-label">HISTORY</span><a href="/dashboard/activity">Activity history</a><button onClick={logout}>Sign out <Arrow diagonal /></button></aside>
            <section className="workspace-main">
                <div className="workspace-top"><div><span className="workspace-overline">YOUR ORGANIZATION</span><strong>{loading ? 'Loading workspace…' : overview?.organization || viewer?.organization || 'Farseno workspace'}</strong></div><div className="workspace-avatar">{viewer?.name?.slice(0, 1)?.toUpperCase() || 'F'}</div></div>
                <div className="workspace-welcome"><SectionEyebrow>Weather and climate workspace</SectionEyebrow><h1>{viewer ? `Welcome, ${viewer.name.split(' ')[0]}.` : 'Your workspace is ready.'}</h1><p>Farseno brings your organization’s locations, weather observations, climate records, and environmental events into one place.</p></div>
                <form className="workspace-filters" onSubmit={applyFilters}><label>Location<select value={filterDraft.location_id} onChange={(event) => setFilterDraft({ ...filterDraft, location_id: event.target.value })}><option value="">All locations</option>{locations.map((location) => <option value={location.id} key={location.id}>{location.name}</option>)}</select></label><label>From<input type="date" value={filterDraft.from_date} onChange={(event) => setFilterDraft({ ...filterDraft, from_date: event.target.value })} /></label><label>To<input type="date" value={filterDraft.to_date} onChange={(event) => setFilterDraft({ ...filterDraft, to_date: event.target.value })} /></label><button className="button button-dark" type="submit">Apply filters</button></form>
                <div className="workspace-stats">{[
                    ['Active locations', overview?.counts?.locations],
                    ['Observations', overview?.counts?.observations],
                    ['Forecast records', overview?.counts?.forecasts],
                    ['Climate datasets', overview?.counts?.datasets],
                    ['Open events', overview?.counts?.events],
                ].map(([label, count]) => <article className="workspace-stat" key={label}><span>{label}</span><strong>{count ?? '—'}</strong></article>)}</div>
                <div className="workspace-panels">
                    <section className="workspace-panel workspace-trend-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">OBSERVATION HISTORY</span><h2>Temperature and rainfall</h2></div><span className="trend-unit">Daily records</span></div>{overview?.trend?.length ? <div className="trend-grid"><div className="trend-legend"><span><i className="trend-dot temp-dot" />Average temperature · °C</span><span><i className="trend-dot rain-dot" />Rainfall total · mm</span></div><div className="trend-bars" role="img" aria-label="Daily temperature and rainfall values for the selected filters">{overview.trend.slice(-30).map((point) => { const data = overview.trend.slice(-30); const rain = Math.max(0, Number(point.total_rainfall_mm || 0)); const temp = Number(point.average_temperature_c || 0); const rainScale = Math.max(...data.map((item) => Number(item.total_rainfall_mm || 0)), 1); const tempScale = Math.max(...data.map((item) => Math.abs(Number(item.average_temperature_c || 0))), 1); return <div className="trend-day" title={`${point.record_date}: ${temp.toFixed(1)}°C average, ${rain.toFixed(1)} mm rainfall`} key={point.record_date}><div className="trend-bars-pair"><i className="trend-temp-bar" style={{ height: `${Math.max(4, Math.abs(temp) / tempScale * 100)}%` }} /><i className="trend-rain-bar" style={{ height: `${Math.max(3, rain / rainScale * 100)}%` }} /></div><span>{point.record_date.slice(5)}</span></div>; })}</div></div> : <p className="workspace-quiet">Add observations with temperature or rainfall values to see trends for the selected range.</p>}</section>
                    <section className="workspace-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">LATEST RECORDS</span><h2>Weather observations</h2></div><a href="/dashboard/observations">View records ↗</a></div>
                        {overview?.recent_observations?.length ? <div className="workspace-record-list">{overview.recent_observations.map((record) => <article key={record.id}><div><strong>{record.location?.name || 'Location'}</strong><span>{new Date(record.observed_at).toLocaleString()} · {record.source_name || 'Source not recorded'}</span></div><div className="workspace-record-value">{record.temperature_c != null ? `${record.temperature_c}°C` : '—'}<small>{record.review_status}</small></div></article>)}</div> : <p className="workspace-quiet">No observations yet. Add a location, then record your first reading.</p>}
                    </section>
                    <section className="workspace-panel"><div className="workspace-panel-heading"><div><span className="workspace-overline">TEAM HISTORY</span><h2>Recent activity</h2></div><a href="/dashboard/activity">Full history ↗</a></div>
                        {activity.length ? <div className="workspace-record-list">{activity.map((entry) => <article key={entry.id}><div><strong>{entry.summary}</strong><span>{entry.actor?.name || 'Workspace'} · {new Date(entry.occurred_at).toLocaleString()}</span></div></article>)}</div> : <p className="workspace-quiet">Changes to locations and weather records will appear here.</p>}
                    </section>
                </div>
                <div className="workspace-footer"><span>{viewer?.email || ''}</span><span>Farseno · Organization data stays scoped to your workspace</span></div>
            </section>
        </main>
    );
}

const recordPages = {
    locations: { title: 'Locations', endpoint: '/workspace/locations', fields: [['name', 'Location name'], ['category', 'Category'], ['description', 'Description', 'textarea'], ['latitude', 'Latitude', 'number'], ['longitude', 'Longitude', 'number'], ['timezone', 'Timezone']], columns: ['name', 'category', 'status', 'latitude', 'longitude'] },
    observations: { title: 'Weather observations', endpoint: '/workspace/observations', fields: [['location_id', 'Location', 'location'], ['observed_at', 'Observed at', 'datetime'], ['temperature_c', 'Temperature °C', 'number'], ['rainfall_mm', 'Rainfall mm', 'number'], ['wind_speed_mps', 'Wind speed m/s', 'number'], ['wind_direction_degrees', 'Wind direction °', 'number'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['notes', 'Notes', 'textarea']], columns: ['observed_at', 'location.name', 'temperature_c', 'rainfall_mm', 'review_status', 'source_name'] },
    forecasts: { title: 'Forecast records', endpoint: '/workspace/forecasts', fields: [['location_id', 'Location', 'location'], ['title', 'Title'], ['period_start', 'Period starts', 'datetime'], ['period_end', 'Period ends', 'datetime'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['summary', 'Summary', 'textarea'], ['notes', 'Notes', 'textarea']], columns: ['title', 'location.name', 'period_start', 'period_end', 'source_name', 'status'] },
    'climate-datasets': { title: 'Climate datasets', endpoint: '/workspace/climate-datasets', fields: [['name', 'Dataset name'], ['description', 'Description', 'textarea'], ['source_name', 'Source'], ['source_reference', 'Source reference'], ['period_start', 'Period starts', 'date'], ['period_end', 'Period ends', 'date']], columns: ['name', 'source_name', 'period_start', 'period_end', 'status', 'measurements_count'] },
    'climate-measurements': { title: 'Climate measurements', endpoint: '/workspace/climate-measurements', fields: [['dataset_id', 'Dataset', 'dataset'], ['location_id', 'Location', 'location_optional'], ['measured_at', 'Measured at', 'datetime'], ['measurement_type', 'Type', 'measurement_type'], ['value', 'Value', 'number'], ['unit', 'Unit']], columns: ['measured_at', 'dataset.name', 'location.name', 'measurement_type', 'value', 'unit'] },
    'environmental-events': { title: 'Environmental events', endpoint: '/workspace/environmental-events', fields: [['location_id', 'Location', 'location_optional'], ['title', 'Title'], ['category', 'Category'], ['description', 'Description', 'textarea'], ['severity', 'Severity', 'severity'], ['started_at', 'Started at', 'datetime'], ['ended_at', 'Ended at', 'datetime'], ['source_name', 'Source'], ['source_reference', 'Source reference']], columns: ['title', 'category', 'location.name', 'severity', 'started_at', 'status'] },
};

function WorkspaceRecordsPage({ section }) {
    const config = recordPages[section];
    const [rows, setRows] = useState([]);
    const [locations, setLocations] = useState([]);
    const [datasets, setDatasets] = useState([]);
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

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
        if (kind === 'textarea') return <label key={name}>{label}<textarea name={name} rows="3" required={required} /></label>;
        if (['location', 'location_optional', 'dataset', 'measurement_type', 'severity'].includes(kind)) {
            const values = kind.startsWith('location') ? locations.map((item) => [item.id, item.name]) : kind === 'dataset' ? datasets.map((item) => [item.id, item.name]) : kind === 'measurement_type' ? ['temperature_mean', 'temperature_min', 'temperature_max', 'precipitation', 'wind_speed', 'wind_direction', 'relative_humidity', 'sea_level_pressure', 'other'].map((item) => [item, item.replaceAll('_', ' ')]) : ['unspecified', 'low', 'moderate', 'high', 'extreme'].map((item) => [item, item]);
            return <label key={name}>{label}<select name={name} required={required}><option value="">{kind.endsWith('_optional') ? 'No location' : `Choose ${label.toLowerCase()}`}</option>{values.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>;
        }
        const type = kind === 'datetime' ? 'datetime-local' : kind === 'date' ? 'date' : kind === 'number' ? 'number' : 'text';
        return <label key={name}>{label}<input name={name} type={type} step={type === 'number' ? 'any' : undefined} required={required} /></label>;
    }

    function cell(row, path) {
        const value = path.split('.').reduce((current, key) => current?.[key], row);
        return value === null || value === undefined || value === '' ? '—' : String(value);
    }

    return <main className="workspace-page"><aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a href="/dashboard">Overview</a>{Object.entries(recordPages).map(([key, item]) => <a className={key === section ? 'workspace-current' : ''} href={`/dashboard/${key}`} key={key}>{item.title}</a>)}<a href="/dashboard/activity">Activity history</a><a className="workspace-sidebar-exit" href="/">Back to site ↗</a></aside><section className="workspace-main"><div className="workspace-top"><div><span className="workspace-overline">FARSENO WORKSPACE</span><strong>{config.title}</strong></div><a href="/dashboard">Overview ↗</a></div><div className="records-heading"><SectionEyebrow>Organization records</SectionEyebrow><h1>{config.title}</h1><p>Records and sources are private to your organization. Values are stored as entered with their source details.</p></div><div className="records-layout"><form className="records-form" onSubmit={submit}><span className="workspace-overline">ADD A RECORD</span><div className="records-form-fields">{config.fields.map(fieldControl)}</div><button className="button button-dark" disabled={busy} type="submit">{busy ? 'Saving…' : 'Save record'} <Arrow /></button>{message && <p className="records-message" role="status">{message}</p>}</form><section className="records-table-wrap"><div className="workspace-panel-heading"><div><span className="workspace-overline">LATEST ENTRIES</span><h2>{rows.length} shown</h2></div><button className="records-refresh" onClick={() => loadRows().catch((error) => setMessage(error.message))}>Refresh</button></div><div className="records-table-scroll"><table className="records-table"><thead><tr>{config.columns.map((column) => <th key={column}>{column.replace('.', ' · ').replaceAll('_', ' ')}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.id}>{config.columns.map((column) => <td key={column}>{cell(row, column)}</td>)}</tr>)}{!rows.length && <tr><td colSpan={config.columns.length} className="records-no-data">No records have been added.</td></tr>}</tbody></table></div></section></div><div className="workspace-footer"><a href="/dashboard">← Back to overview</a><span>Organization data stays scoped to this workspace</span></div></section></main>;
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
    return <main className="workspace-page"><aside className="workspace-sidebar"><Brand light /><span className="workspace-label">WORKSPACE</span><a href="/dashboard">Overview</a>{Object.entries(recordPages).map(([key, item]) => <a href={`/dashboard/${key}`} key={key}>{item.title}</a>)}<a className="workspace-current" href="/dashboard/activity">Activity history</a></aside><section className="workspace-main"><div className="workspace-top"><div><span className="workspace-overline">FARSENO WORKSPACE</span><strong>Activity history</strong></div><a href="/dashboard">Overview ↗</a></div><div className="records-heading"><SectionEyebrow>Organization audit trail</SectionEyebrow><h1>Activity history</h1><p>Recent additions, updates, and removals recorded for this organization.</p></div><section className="records-table-wrap"><div className="records-table-scroll"><table className="records-table"><thead><tr><th>Activity</th><th>Team member</th><th>Event</th><th>Time</th></tr></thead><tbody>{entries.map((entry) => <tr key={entry.id}><td>{entry.summary}</td><td>{entry.actor?.name || 'Workspace'}</td><td>{entry.event}</td><td>{new Date(entry.occurred_at).toLocaleString()}</td></tr>)}{!entries.length && <tr><td colSpan="4" className="records-no-data">{message || 'No activity has been recorded yet.'}</td></tr>}</tbody></table></div></section><div className="workspace-footer"><a href="/dashboard">← Back to overview</a><span>Organization data stays scoped to this workspace</span></div></section></main>;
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

    return <div className="faq-assistant"><button className="faq-launcher" type="button" aria-expanded={open} onClick={() => setOpen(!open)}><FarsenoChatIcon />{open ? 'Close guide' : 'Ask Farseno'}</button>{open && <section className="faq-panel" aria-label="Farseno public FAQ assistant"><div className="faq-panel-head"><div className="faq-title"><FarsenoChatIcon /><div><span className="workspace-overline">FARSENO GUIDE</span><strong>How can we help?</strong></div></div><button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button></div><p className="faq-disclosure">Answers use published Farseno information. This guide does not access your records.</p><div className="faq-prompts"><button type="button" disabled={busy} onClick={() => ask('What can I organize in Farseno Atlas?')}>What can I organize?</button><button type="button" disabled={busy} onClick={() => ask('Does Farseno provide live forecasts?')}>Does Farseno provide live forecasts?</button><button type="button" disabled={busy} onClick={() => ask('What are the plans and pricing?')}>Plans and pricing</button></div><div className="faq-messages" aria-live="polite" aria-busy={busy}>{messages.map((item, index) => <div className={`faq-message faq-message-${item.role}`} key={`${item.role}-${index}`}><span>{item.role === 'assistant' ? 'Farseno' : 'You'}</span><p>{item.text}</p></div>)}{busy && <p className="faq-thinking">Farseno is thinking…</p>}</div>{error && <p className="faq-error" role="status">{error} <a href="/contact">Contact us</a></p>}<form className="faq-input" onSubmit={(event) => { event.preventDefault(); ask(message); }}><input aria-label="Ask a question about Farseno" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about Farseno…" maxLength={1200} disabled={busy} /><button type="submit" aria-label="Send question" disabled={busy || !message.trim()}>↗</button></form></section>}</div>;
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
    let page;

    if (path === '/') page = <HomePage />;
    else if (path === '/product') page = <ProductPage />;
    else if (detail) page = <DetailPage content={detail} />;
    else if (path === '/pricing') page = <PricingPage />;
    else if (path === '/blog') page = <BlogPage />;
    else if (path === '/contact') page = <ContactPage />;
    else if (path === '/login') page = <AccountPage />;
    else if (path === '/register') page = <AccountPage register />;
    else if (path === '/dashboard') page = <DashboardPage />;
    else if (path === '/dashboard/activity') page = <ActivityHistoryPage />;
    else if (recordSection && recordPages[recordSection]) page = <WorkspaceRecordsPage section={recordSection} />;
    else if (path === '/privacy') page = <LegalPage privacy />;
    else if (path === '/terms') page = <LegalPage />;
    else page = <main className="not-found page-shell"><SectionEyebrow>Page not found</SectionEyebrow><h1>Let’s find<br /><em>your way back.</em></h1><a className="button button-dark" href="/">Back to home <Arrow /></a></main>;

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
        document.title = `${titles[path] || 'Page not found'} · Farseno`;
    }, [path]);

    if (path.startsWith('/dashboard')) return page;

    return <><Header />{page}<Footer /><CookieConsent /><FaqAssistant /></>;
}

createRoot(document.getElementById('app')).render(<App />);
