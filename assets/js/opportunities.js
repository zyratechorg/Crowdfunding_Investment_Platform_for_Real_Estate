/* ==========================================================================
   Aura - Investment Opportunity Details
   Provides full, transparent information for every listed property:
   location & map, area covered, tenants, lease terms and financial projections.
   Usage: any element with [data-opportunity="<id>"] opens the detail panel.
   ========================================================================== */
(function () {
    'use strict';

    const STRATEGIES = {
        'Core': { risk: 1, label: 'Low Risk', desc: 'Stabilised, fully leased assets focused on steady income with minimal renovation.' },
        'Core+': { risk: 2, label: 'Low-Moderate Risk', desc: 'High-quality assets with light improvements to increase income over time.' },
        'Value-Add': { risk: 3, label: 'Moderate Risk', desc: 'Assets with clear upside through renovation, repositioning or lease-up.' },
        'Opportunistic': { risk: 4, label: 'Higher Risk', desc: 'Development or major repositioning with the highest return potential and volatility.' }
    };

    const OPPORTUNITIES = {
        manhattan: {
            name: 'The Manhattan Tower',
            location: 'Midtown, New York, NY',
            type: 'Class A Office',
            strategy: 'Core+',
            status: 'Funding',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
            overview: 'A 40-story Class A office tower in Midtown Manhattan, 85% leased to Fortune 500 tenants. Capital funds a lobby and amenity renovation to lease the remaining 15% at market rents.',
            address: '425 Park Avenue, New York, NY 10022',
            mapQuery: '425 Park Avenue, New York, NY',
            nearby: ['2 min walk to Grand Central Terminal', 'Plaza District office submarket', '12 subway lines within 0.5 miles'],
            area: { 'Building Size': '620,000 sq ft', 'Land Area': '0.9 acres', 'Floors': '40', 'Year Built / Renovated': '1998 / 2027' },
            lease: { 'Occupancy': '85%', 'Lease Type': 'Full-Service Gross', 'Avg. Lease Term Left (WALT)': '7.2 years', 'Annual Rent Increases': '2.5%' },
            tenants: [
                { name: 'Hartwell Capital Partners', sector: 'Financial Services', share: '28%', expiry: '2034' },
                { name: 'Lumen & Grey LLP', sector: 'Legal', share: '22%', expiry: '2032' },
                { name: 'Orion Media Group', sector: 'Media & Technology', share: '19%', expiry: '2031' },
                { name: 'Multiple tenants (9)', sector: 'Professional Services', share: '16%', expiry: '2027-2030' }
            ],
            terms: {
                'Target IRR': '12.5%', 'Target Cash Yield': '7.0% / yr', 'Equity Multiple': '1.65x',
                'Min Investment': '$25,000', 'Hold Period': '3-5 Years', 'Distributions': 'Quarterly',
                'Total Raise': '$4.8M', 'Remaining': '$1.2M', 'Loan-to-Value': '55%'
            },
            projections: [
                { year: 'Year 1', noi: 31.2, occ: '85%', yield: 6.0 },
                { year: 'Year 2', noi: 33.0, occ: '90%', yield: 6.5 },
                { year: 'Year 3', noi: 35.4, occ: '94%', yield: 7.2 },
                { year: 'Year 4', noi: 36.6, occ: '95%', yield: 7.5 },
                { year: 'Year 5', noi: 37.5, occ: '95%', yield: 7.8 }
            ],
            multiple: 1.65,
            funded: 75, investors: 214, closes: 'Nov 30, 2026',
            plan: [
                'Months 0-12: Complete $6M lobby, fitness and rooftop amenity upgrade.',
                'Months 6-30: Lease vacant floors at ~12% above in-place rents.',
                'Years 3-5: Refinance or sell the stabilised asset and return capital.'
            ],
            risks: [
                'Office demand could soften, slowing lease-up of vacant floors.',
                'Renovation costs may exceed budget (10% contingency included).',
                'Higher interest rates could affect exit valuation.'
            ]
        },
        azure: {
            name: 'Azure Residences',
            location: 'Brickell, Miami, FL',
            type: 'Multifamily (312 units)',
            strategy: 'Value-Add',
            status: 'New',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
            overview: 'A 312-unit apartment community currently 94% occupied with rents ~18% below newly renovated comparables. The plan upgrades unit interiors and amenities to capture that rent gap.',
            address: '1200 Brickell Bay Drive, Miami, FL 33131',
            mapQuery: '1200 Brickell Bay Drive, Miami, FL',
            nearby: ['5 min walk to Brickell City Centre', 'Metromover station on site', '15 min drive to Miami International Airport'],
            area: { 'Building Size': '298,000 sq ft', 'Land Area': '3.4 acres', 'Units': '312 (1-3 bed)', 'Year Built': '2004' },
            lease: { 'Occupancy': '94%', 'Lease Type': 'Residential (12-month)', 'Avg. Rent / Unit': '$2,150 / mo', 'Lease Renewal Rate': '61%' },
            tenants: [
                { name: '1-Bedroom residents', sector: '148 units', share: '47%', expiry: 'Rolling 12-mo' },
                { name: '2-Bedroom residents', sector: '124 units', share: '40%', expiry: 'Rolling 12-mo' },
                { name: '3-Bedroom residents', sector: '40 units', share: '13%', expiry: 'Rolling 12-mo' },
                { name: 'Ground-floor retail (café)', sector: 'Retail', share: '4,200 sq ft', expiry: '2031' }
            ],
            terms: {
                'Target IRR': '15.0%', 'Target Cash Yield': '5.5% / yr', 'Equity Multiple': '1.95x',
                'Min Investment': '$10,000', 'Hold Period': '5 Years', 'Distributions': 'Quarterly',
                'Total Raise': '$5.0M', 'Remaining': '$3.5M', 'Loan-to-Value': '62%'
            },
            projections: [
                { year: 'Year 1', noi: 4.6, occ: '90%', yield: 3.5 },
                { year: 'Year 2', noi: 5.1, occ: '92%', yield: 4.8 },
                { year: 'Year 3', noi: 5.8, occ: '95%', yield: 6.0 },
                { year: 'Year 4', noi: 6.2, occ: '95%', yield: 6.5 },
                { year: 'Year 5', noi: 6.5, occ: '96%', yield: 6.9 }
            ],
            multiple: 1.95,
            funded: 30, investors: 96, closes: 'Jan 15, 2027',
            plan: [
                'Renovate ~200 units with modern kitchens, flooring and smart-home tech.',
                'Add a co-working lounge, upgraded pool deck and EV charging.',
                'Grow average rents from $2,150 to ~$2,540 per month over 36 months.'
            ],
            risks: [
                'Temporary occupancy dip while units are renovated.',
                'New apartment supply in Miami could limit rent growth.',
                'Insurance costs in coastal Florida may keep rising.'
            ]
        },
        techhub: {
            name: 'Tech Hub Logistics',
            location: 'Austin, TX',
            type: 'Industrial / Logistics',
            strategy: 'Core',
            status: 'Closing Soon',
            image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=1200',
            overview: 'A 100% leased distribution facility on a 10-year net lease to an investment-grade e-commerce tenant, with 3% annual rent increases built in.',
            address: '9800 Logistics Parkway, Austin, TX 78744',
            mapQuery: '9800 Logistics Parkway, Austin, TX',
            nearby: ['Direct access to I-35 and SH-130', '8 min to Austin-Bergstrom Airport', 'Southeast Austin industrial corridor'],
            area: { 'Building Size': '480,000 sq ft', 'Land Area': '32 acres', 'Clear Height': '36 ft', 'Year Built': '2021' },
            lease: { 'Occupancy': '100%', 'Lease Type': 'Triple Net (NNN)', 'Lease Term Left': '9.5 years', 'Annual Rent Increases': '3.0%' },
            tenants: [
                { name: 'Northstar Commerce Inc.', sector: 'E-commerce (BBB+ rated)', share: '100%', expiry: '2036' }
            ],
            terms: {
                'Target IRR': '9.5%', 'Target Cash Yield': '6.8% / yr', 'Equity Multiple': '1.80x',
                'Min Investment': '$50,000', 'Hold Period': '7 Years', 'Distributions': 'Monthly',
                'Total Raise': '$5.0M', 'Remaining': '$400K', 'Loan-to-Value': '45%'
            },
            projections: [
                { year: 'Year 1', noi: 5.9, occ: '100%', yield: 6.5 },
                { year: 'Year 2', noi: 6.1, occ: '100%', yield: 6.7 },
                { year: 'Year 3', noi: 6.3, occ: '100%', yield: 6.8 },
                { year: 'Year 4', noi: 6.5, occ: '100%', yield: 7.0 },
                { year: 'Year 5', noi: 6.7, occ: '100%', yield: 7.2 }
            ],
            multiple: 1.80,
            funded: 92, investors: 88, closes: 'Oct 31, 2026',
            plan: [
                'Hold for predictable income backed by a long-term net lease.',
                'Tenant covers taxes, insurance and maintenance (NNN lease).',
                'Sell near the end of the lease term to a long-term income buyer.'
            ],
            risks: [
                'Single-tenant exposure if the tenant does not renew.',
                'Lower upside than value-add deals due to the fixed lease.',
                'Exit pricing depends on industrial market conditions in year 7.'
            ]
        },
        coastal: {
            name: 'Coastal Resort & Spa',
            location: 'Charleston, SC',
            type: 'Hospitality (180 keys)',
            strategy: 'Opportunistic',
            status: 'Funding',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
            overview: 'A 180-room oceanfront resort acquired below replacement cost. A full repositioning and rebrand to a luxury flag targets significantly higher nightly rates and occupancy.',
            address: '1 Ocean Boulevard, Isle of Palms, SC 29451',
            mapQuery: 'Isle of Palms, SC',
            nearby: ['Direct beachfront with 900 ft of ocean frontage', '25 min to downtown Charleston', '30 min to Charleston International Airport'],
            area: { 'Building Size': '215,000 sq ft', 'Land Area': '11 acres', 'Rooms': '180 keys', 'Year Built': '1996' },
            lease: { 'Occupancy (trailing 12-mo)': '68%', 'Operating Model': 'Hotel management agreement', 'Operator Agreement': '15 years', 'Avg. Nightly Rate': '$240' },
            tenants: [
                { name: 'Luxury hotel operator (incoming)', sector: 'Management & brand', share: 'Entire resort', expiry: '2041' },
                { name: 'Tidewater Spa', sector: 'Spa lease', share: '12,000 sq ft', expiry: '2033' },
                { name: 'Restaurant & bar', sector: 'Food & beverage', share: '8,500 sq ft', expiry: '2032' }
            ],
            terms: {
                'Target IRR': '18.0%', 'Target Cash Yield': '3.0% / yr', 'Equity Multiple': '2.20x',
                'Min Investment': '$100,000', 'Hold Period': '5-7 Years', 'Distributions': 'Semi-Annual',
                'Total Raise': '$4.9M', 'Remaining': '$2.2M', 'Loan-to-Value': '58%'
            },
            projections: [
                { year: 'Year 1', noi: 3.1, occ: '58%', yield: 0.0 },
                { year: 'Year 2', noi: 4.4, occ: '66%', yield: 2.0 },
                { year: 'Year 3', noi: 6.2, occ: '72%', yield: 4.0 },
                { year: 'Year 4', noi: 7.4, occ: '76%', yield: 5.5 },
                { year: 'Year 5', noi: 8.1, occ: '78%', yield: 6.5 }
            ],
            multiple: 2.20,
            funded: 55, investors: 31, closes: 'Dec 20, 2026',
            plan: [
                'Year 1-2: Full room, spa and restaurant renovation; rebrand to a luxury operator.',
                'Year 2-4: Ramp average daily rate from $240 to ~$385.',
                'Year 5-7: Sell the stabilised resort to an institutional hotel buyer.'
            ],
            risks: [
                'Hotel income is seasonal and sensitive to travel demand.',
                'Major renovation carries construction and timing risk.',
                'Distributions are limited during the renovation period.'
            ]
        }
    };

    const fmt = n => '$' + Math.round(n).toLocaleString('en-US');

    function riskMeter(level) {
        let bars = '';
        for (let i = 1; i <= 4; i++) {
            bars += `<span class="h-1.5 flex-1 rounded-full ${i <= level ? 'bg-brand-gold' : 'bg-brand-stone/60 dark:bg-white/10'}"></span>`;
        }
        return `<div class="flex gap-1 w-24">${bars}</div>`;
    }

    function list(items, icon) {
        return items.map(t => `
            <li class="flex items-start gap-3">
                <span class="mt-0.5 flex-shrink-0 text-brand-gold">${icon}</span>
                <span>${t}</span>
            </li>`).join('');
    }

    function factGrid(obj) {
        return Object.entries(obj).map(([k, v]) => `
            <div class="p-4 bg-brand-ivory dark:bg-white/5 rounded-sm">
                <div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">${k}</div>
                <div class="font-semibold">${v}</div>
            </div>`).join('');
    }

    const H3 = 'text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-4 flex items-center gap-2';
    const CHECK = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>';
    const WARN = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>';
    const PIN = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>';

    function projections(o) {
        const maxNoi = Math.max(...o.projections.map(p => p.noi));
        const invest = 10000;
        const totalDist = o.projections.reduce((s, p) => s + invest * p.yield / 100, 0);
        const totalBack = invest * o.multiple;

        const bars = o.projections.map(p => `
            <div class="flex flex-col items-center gap-2 flex-1">
                <span class="text-xs font-semibold">$${p.noi}M</span>
                <div class="w-full max-w-[44px] h-32 bg-brand-stone/30 dark:bg-white/5 rounded-t-sm flex items-end">
                    <div class="w-full bg-gradient-to-t from-brand-gold to-brand-mutedgold rounded-t-sm" style="height:${(p.noi / maxNoi * 100).toFixed(0)}%"></div>
                </div>
                <span class="text-[11px] text-gray-500 dark:text-gray-400">${p.year}</span>
            </div>`).join('');

        const rows = o.projections.map(p => `
            <tr class="border-t border-brand-stone/40 dark:border-white/10">
                <td class="py-2.5 pr-4 font-medium">${p.year}</td>
                <td class="py-2.5 pr-4">$${p.noi}M</td>
                <td class="py-2.5 pr-4">${p.occ}</td>
                <td class="py-2.5 pr-4">${p.yield.toFixed(1)}%</td>
                <td class="py-2.5 text-right font-semibold">${fmt(invest * p.yield / 100)}</td>
            </tr>`).join('');

        return `
            <div class="grid md:grid-cols-5 gap-6">
                <div class="md:col-span-2 p-5 border border-brand-stone/40 dark:border-white/10 rounded-sm">
                    <div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Projected Net Operating Income</div>
                    <div class="flex items-end gap-2">${bars}</div>
                </div>
                <div class="md:col-span-3 overflow-x-auto">
                    <table class="w-full text-sm">
                        <thead>
                            <tr class="text-left text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                <th class="pb-2 pr-4 font-medium">Period</th><th class="pb-2 pr-4 font-medium">NOI</th><th class="pb-2 pr-4 font-medium">Occupancy</th><th class="pb-2 pr-4 font-medium">Cash Yield</th><th class="pb-2 text-right font-medium">Per $10K</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
            <div class="mt-5 grid sm:grid-cols-3 gap-3 p-5 bg-brand-charcoal dark:bg-black/40 text-white rounded-sm">
                <div><div class="text-[11px] uppercase tracking-wider text-gray-400 mb-1">If you invest</div><div class="font-display text-2xl font-semibold">${fmt(invest)}</div></div>
                <div><div class="text-[11px] uppercase tracking-wider text-gray-400 mb-1">Projected 5-yr income</div><div class="font-display text-2xl font-semibold text-brand-gold">${fmt(totalDist)}</div></div>
                <div><div class="text-[11px] uppercase tracking-wider text-gray-400 mb-1">Projected total back (${o.multiple.toFixed(2)}x)</div><div class="font-display text-2xl font-semibold text-brand-gold">${fmt(totalBack)}</div></div>
            </div>`;
    }

    function render(o) {
        const s = STRATEGIES[o.strategy];
        const tenantRows = o.tenants.map(t => `
            <tr class="border-t border-brand-stone/40 dark:border-white/10">
                <td class="py-3 pr-4"><div class="font-medium">${t.name}</div><div class="text-xs text-gray-500 dark:text-gray-400">${t.sector}</div></td>
                <td class="py-3 pr-4 whitespace-nowrap">${t.share}</td>
                <td class="py-3 text-right whitespace-nowrap">${t.expiry}</td>
            </tr>`).join('');

        return `
        <div class="relative h-56 sm:h-64">
            <img src="${o.image}" alt="${o.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
            <button type="button" id="opp-modal-close" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-brand-gold text-white hover:text-brand-charcoal flex items-center justify-center transition-colors" aria-label="Close details">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div class="flex flex-wrap gap-2 mb-3">
                    <span class="bg-brand-gold text-brand-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm">${o.status}</span>
                    <span class="bg-white/15 backdrop-blur px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm">${o.strategy}</span>
                </div>
                <h2 id="opp-modal-title" class="font-display text-3xl font-bold">${o.name}</h2>
                <p class="text-gray-200 text-sm mt-1 flex items-center gap-1.5">${PIN} ${o.address}</p>
            </div>
        </div>

        <!-- Section quick-nav -->
        <nav class="sticky top-0 z-10 bg-white/95 dark:bg-brand-charcoal/95 backdrop-blur border-b border-brand-stone/40 dark:border-white/10 px-6 sm:px-8 overflow-x-auto">
            <ul class="flex gap-6 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                ${[['overview', 'Overview'], ['location', 'Location & Map'], ['tenants', 'Tenants & Leases'], ['financials', 'Projections'], ['plan', 'Plan & Risks']]
                .map(([id, l]) => `<li><a href="#opp-${id}" data-opp-jump="opp-${id}" class="block py-3.5 text-gray-500 hover:text-brand-gold transition-colors">${l}</a></li>`).join('')}
            </ul>
        </nav>

        <div class="p-6 sm:p-8 space-y-10">
            <section id="opp-overview" class="scroll-mt-16 space-y-6">
                <div>
                    <h3 class="${H3}">Property Overview</h3>
                    <p class="text-gray-600 dark:text-gray-300 leading-relaxed">${o.overview}</p>
                </div>
                <div class="grid sm:grid-cols-3 gap-4 p-5 border border-brand-stone/40 dark:border-white/10 rounded-sm">
                    <div>
                        <div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Funding Progress</div>
                        <div class="font-semibold text-lg text-brand-gold">${o.funded}% Funded</div>
                        <div class="w-full bg-brand-stone dark:bg-gray-700 h-1.5 rounded-full overflow-hidden mt-2"><div class="bg-brand-gold h-full rounded-full" style="width:${o.funded}%"></div></div>
                    </div>
                    <div><div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Investors Joined</div><div class="font-semibold text-lg">${o.investors}</div></div>
                    <div><div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Offering Closes</div><div class="font-semibold text-lg">${o.closes}</div></div>
                </div>
                <div>
                    <h3 class="${H3}">Key Investment Terms</h3>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">${factGrid(o.terms)}</div>
                </div>
                <div class="p-5 bg-brand-gold/10 border border-brand-gold/30 rounded-sm">
                    <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <h4 class="font-semibold">Strategy: ${o.strategy}</h4>
                        <div class="flex items-center gap-3 text-xs font-medium text-gray-600 dark:text-gray-300">${riskMeter(s.risk)} ${s.label}</div>
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-300">${s.desc}</p>
                </div>
            </section>

            <section id="opp-location" class="scroll-mt-16">
                <h3 class="${H3}">Location &amp; Area Covered</h3>
                <div class="grid md:grid-cols-5 gap-6">
                    <div class="md:col-span-3 rounded-sm overflow-hidden border border-brand-stone/40 dark:border-white/10 h-64 md:h-full min-h-[16rem] bg-brand-stone/20">
                        <iframe title="Map of ${o.name}" class="w-full h-full grayscale-[30%]" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                            src="https://maps.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&z=14&output=embed"></iframe>
                    </div>
                    <div class="md:col-span-2 space-y-4">
                        <div>
                            <div class="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Address</div>
                            <div class="font-semibold">${o.address}</div>
                            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}" target="_blank" rel="noopener" class="text-xs text-brand-gold hover:underline">Open in Google Maps ↗</a>
                        </div>
                        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300">${list(o.nearby, PIN)}</ul>
                    </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">${factGrid(o.area)}</div>
            </section>

            <section id="opp-tenants" class="scroll-mt-16">
                <h3 class="${H3}">Tenants &amp; Lease Details</h3>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">${factGrid(o.lease)}</div>
                <div class="overflow-x-auto">
                    <table class="w-full text-sm">
                        <thead>
                            <tr class="text-left text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                <th class="pb-2 pr-4 font-medium">Tenant</th><th class="pb-2 pr-4 font-medium">Share of Space</th><th class="pb-2 text-right font-medium">Lease Ends</th>
                            </tr>
                        </thead>
                        <tbody>${tenantRows}</tbody>
                    </table>
                </div>
            </section>

            <section id="opp-financials" class="scroll-mt-16">
                <h3 class="${H3}">5-Year Financial Projections</h3>
                ${projections(o)}
            </section>

            <section id="opp-plan" class="scroll-mt-16 grid md:grid-cols-2 gap-8">
                <div>
                    <h3 class="${H3}">Business Plan</h3>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-300">${list(o.plan, CHECK)}</ul>
                </div>
                <div>
                    <h3 class="${H3}">Key Risks</h3>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-300">${list(o.risks, WARN)}</ul>
                </div>
            </section>

            <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed border-t border-brand-stone/40 dark:border-white/10 pt-6">
                Projections and target returns are estimates, not guarantees. Real estate investments are illiquid and involve risk, including possible loss of principal. Review the full offering documents before investing.
            </p>

            <div class="flex flex-col sm:flex-row gap-3">
                <a href="signup.html" class="flex-1 bg-brand-charcoal dark:bg-brand-gold text-white dark:text-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal py-3.5 text-center rounded-sm transition-colors text-sm uppercase tracking-wider font-semibold">Invest in ${o.name}</a>
                <a href="contact.html" class="sm:w-auto px-8 border border-brand-stone dark:border-gray-600 hover:border-brand-gold py-3.5 text-center rounded-sm transition-colors text-sm uppercase tracking-wider font-medium">Ask a Question</a>
            </div>
        </div>`;
    }

    let modal, panel, lastTrigger;

    function build() {
        modal = document.createElement('div');
        modal.id = 'opp-modal';
        modal.className = 'fixed inset-0 z-[100] hidden items-center justify-center p-4 sm:p-6';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'opp-modal-title');
        modal.innerHTML = `
            <div class="absolute inset-0 bg-black/70 backdrop-blur-sm" data-opp-close></div>
            <div id="opp-modal-panel" class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-brand-ivory rounded-md shadow-2xl border border-brand-gold/20 animate-slide-up"></div>`;
        document.body.appendChild(modal);
        panel = modal.querySelector('#opp-modal-panel');
        modal.querySelector('[data-opp-close]').addEventListener('click', close);
        panel.addEventListener('click', e => {
            const j = e.target.closest('[data-opp-jump]');
            if (!j) return;
            e.preventDefault();
            const target = panel.querySelector('#' + j.dataset.oppJump);
            if (target) panel.scrollTo({ top: target.offsetTop - 56, behavior: 'smooth' });
        });
    }

    function open(id, trigger) {
        const o = OPPORTUNITIES[id];
        if (!o) return;
        if (!modal) build();
        lastTrigger = trigger;
        panel.innerHTML = render(o);
        panel.scrollTop = 0;
        panel.querySelector('#opp-modal-close').addEventListener('click', close);
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        panel.querySelector('#opp-modal-close').focus();
    }

    function close() {
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
    }

    document.addEventListener('click', e => {
        const t = e.target.closest('[data-opportunity]');
        if (t) {
            e.preventDefault();
            open(t.dataset.opportunity, t);
        }
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) close();
    });

    /* Property Locations map switcher (properties page) */
    const mapFrame = document.getElementById('location-map');
    if (mapFrame) {
        const items = document.querySelectorAll('.loc-item');
        const ACTIVE = ['border-brand-gold', 'shadow-md'];
        const IDLE = ['border-brand-stone/40', 'dark:border-white/10'];
        items.forEach(btn => btn.addEventListener('click', () => {
            items.forEach(b => {
                b.classList.remove(...ACTIVE);
                b.classList.add(...IDLE);
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.remove(...IDLE);
            btn.classList.add(...ACTIVE);
            btn.setAttribute('aria-pressed', 'true');
            mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(btn.dataset.map)}&z=14&output=embed`;
        }));
    }
})();
