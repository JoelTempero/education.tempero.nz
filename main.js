        // Product modal
        let activeModalCard = null;

        function openModal(card) {
            const modal = document.getElementById('product-modal');
            const backdrop = document.getElementById('product-modal-backdrop');
            const body = document.getElementById('product-modal-body');

            if (activeModalCard) closeModal(false);

            activeModalCard = card;
            card.setAttribute('aria-expanded', 'true');

            const face = card.querySelector('.card__face');
            const expanded = card.querySelector('.card__expanded');
            const faceClone = face.cloneNode(true);

            body.innerHTML = '';
            body.appendChild(faceClone);
            body.appendChild(expanded);
            expanded.setAttribute('aria-hidden', 'false');

            document.body.classList.add('modal-open');
            backdrop.classList.add('active');
            backdrop.setAttribute('aria-hidden', 'false');
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            modal.scrollTop = 0;

            document.getElementById('product-modal-close').focus();
        }

        function closeModal(animate) {
            if (!activeModalCard) return;
            const modal = document.getElementById('product-modal');
            const backdrop = document.getElementById('product-modal-backdrop');
            const body = document.getElementById('product-modal-body');

            modal.classList.remove('active');
            backdrop.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            backdrop.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');

            const expanded = body.querySelector('.card__expanded');
            if (expanded && activeModalCard) {
                // Reset any activated lite-youtube embeds back to placeholder,
                // otherwise re-parenting the iframe reloads it with autoplay=1
                // and the video starts playing in the background.
                expanded.querySelectorAll('lite-youtube').forEach(el => {
                    if (!el.querySelector('iframe')) return;
                    const fresh = document.createElement('lite-youtube');
                    for (const attr of el.attributes) fresh.setAttribute(attr.name, attr.value);
                    el.replaceWith(fresh);
                });
                expanded.setAttribute('aria-hidden', 'true');
                activeModalCard.appendChild(expanded);
                activeModalCard.setAttribute('aria-expanded', 'false');
            }

            const returnCard = activeModalCard;
            activeModalCard = null;
            if (animate !== false && returnCard) returnCard.focus();
        }

        // Attach click/keyboard listeners to all product cards
        document.addEventListener('DOMContentLoaded', () => {
            const modal = document.getElementById('product-modal');
            const backdrop = document.getElementById('product-modal-backdrop');
            const closeBtn = document.getElementById('product-modal-close');

            closeBtn.addEventListener('click', () => closeModal());
            backdrop.addEventListener('click', () => closeModal());
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && activeModalCard) closeModal();
            });

            document.querySelectorAll('.product-card[data-product]').forEach(card => {
                card.addEventListener('click', (e) => {
                    if (e.target.closest('button, input, select, label, a')) return;
                    openModal(card);
                });

                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModal(card);
                    }
                });
            });
        });

        // Product details for lightbox
        const productDetails = {
            'eoy-highlights': {
                'Entry': {
                    price: 850,
                    baseEvents: 0,
                    details: [
                        'You provide the footage, we craft it into a polished 2-3 minute highlights film',
                        'Delivered in time for prizegiving',
                        '1 revision'
                    ]
                },
                'Basic': {
                    price: 1750,
                    baseEvents: 4,
                    details: [
                        'We capture 4 key events in the year, blended with your own footage',
                        '3-4 minute final edit',
                        'Up to 2 revisions'
                    ]
                },
                'Standard': {
                    price: 3000,
                    baseEvents: 8,
                    details: [
                        'We capture up to 8 events across the year',
                        'Combined with any footage your staff or students contribute',
                        '4-5 minute final edit',
                        'Up to 3 revisions'
                    ]
                },
                'Premium': {
                    price: 4500,
                    baseEvents: 20,
                    details: [
                        'Comprehensive coverage across the year. We handle it all so you do not have to think about it.',
                        'Up to 20 events covered',
                        '5-6 minute final edit',
                        'Up to 5 revisions',
                        'Can still include any footage from your community'
                    ]
                }
            },
            'day-highlights': {
                'Entry': {
                    price: 500,
                    details: [
                        'Coverage of a short event, up to 1.5 hours',
                        '60 second highlights video',
                        'Perfect for smaller moments like assemblies, chapel services, or award ceremonies',
                        'Delivered within 2 weeks'
                    ]
                },
                'Basic': {
                    price: 750,
                    details: [
                        'Half day coverage, up to 3 hours',
                        '2 minute highlights video',
                        'Ideal for single-session events like sports finals or performances',
                        'Delivered within 2 weeks'
                    ]
                },
                'Standard': {
                    price: 1600,
                    details: [
                        'Full day coverage, up to 5 hours',
                        '3-4 minute highlights video',
                        'Great for bigger events, festivals, athletics/swim days, end of year celebrations',
                        'Delivered within 10 days'
                    ]
                },
                'Premium': {
                    price: 2500,
                    details: [
                        'Full day coverage, no hour limit',
                        '5-6 minute highlights video',
                        'Comprehensive coverage for your biggest events - we stay until it is done',
                        '1 social media cut (30-60 seconds, vertical format)',
                        'Delivered within 7 days'
                    ]
                }
            },
            'formal-events': {
                'Entry': {
                    price: 500,
                    details: [
                        '1 hour of coverage - ideally the highlight of the evening',
                        '1 minute highlights video',
                        'Delivered within 2 weeks'
                    ]
                },
                'Basic': {
                    price: 1100,
                    details: [
                        'Up to 2.5 hours of coverage',
                        '2 minute highlights video',
                        'Captures arrivals, venue details, and the event in full swing',
                        'Delivered within 2 weeks'
                    ]
                },
                'Standard': {
                    price: 1450,
                    details: [
                        'Up to 4 hours of coverage',
                        '3 minute highlights video',
                        'Full coverage from arrivals through to speeches or key moments',
                        'Delivered within 10 days'
                    ]
                },
                'Premium': {
                    price: 1850,
                    details: [
                        'Full event coverage',
                        '4-5 minute highlights video',
                        'Comprehensive storytelling: arrivals, details, dancing, speeches, candid moments',
                        'Delivered within 7 days'
                    ]
                }
            },
            'school-productions': {
                'recording-basic': {
                    price: 600,
                    name: 'Recording Basic',
                    details: [
                        '1 camera angle',
                        'Full show recording',
                        'Fully edited and mixed audio',
                        'Price per show'
                    ]
                },
                'recording-standard': {
                    price: 900,
                    name: 'Recording Standard',
                    details: [
                        '2 camera angles',
                        'Full show recording with cuts',
                        'Fully edited and mixed audio',
                        'Price per show'
                    ]
                },
                'recording-premium': {
                    price: 1200,
                    name: 'Recording Premium',
                    details: [
                        '3 camera angles',
                        'Full show recording with professional cuts',
                        'Fully edited and mixed audio',
                        'Price per show'
                    ]
                },
                'highlights-standard': {
                    price: 800,
                    name: 'Highlights Standard',
                    details: [
                        '2 rehearsal shoots',
                        'Coverage of 1 show & dress rehearsal',
                        '2-3 minute highlights video',
                        'Perfect for social media and promotion'
                    ]
                },
                'highlights-premium': {
                    price: 1400,
                    name: 'Highlights Premium',
                    details: [
                        '4 rehearsal shoots',
                        'Coverage of 2 shows & dress rehearsal',
                        '4-5 minute highlights video',
                        'Comprehensive coverage of the production journey'
                    ]
                },
                'documentary': {
                    price: 2000,
                    name: 'Documentary',
                    details: [
                        '7 rehearsal shoots',
                        'Tech & dress rehearsal coverage',
                        'Cast & crew interviews',
                        'Timelapses',
                        '15-20 minute video',
                        'Can include any photos or video shot by cast or crew'
                    ]
                },
                'full-package': {
                    price: 3300,
                    name: 'Full Package',
                    details: [
                        '3 products in 1 package',
                        '2 camera angle show recording',
                        'Premium Highlights video',
                        'Documentary video',
                        'Best value! Save $1000!'
                    ]
                }
            },
            'recap-website': {
                'Entry': {
                    price: 350,
                    details: [
                        'Up to 10 galleries',
                        'Basic digital yearbook website',
                        'Host your video highlights',
                        'Simple, clean design'
                    ]
                },
                'Basic': {
                    price: 450,
                    details: [
                        'Up to 15 galleries',
                        'Enhanced digital yearbook',
                        'Custom branding',
                        'Multiple video sections'
                    ]
                },
                'Standard': {
                    price: 550,
                    details: [
                        'Up to 20 galleries',
                        'Full-featured yearbook site',
                        'Custom design & branding',
                        'Unlimited video embeds',
                        'Interactive timeline'
                    ]
                },
                'Premium': {
                    price: 700,
                    details: [
                        'Unlimited galleries',
                        'Premium yearbook experience',
                        'Bespoke design',
                        'Student/staff spotlights',
                        'Archive access for future years',
                        'Priority support'
                    ]
                }
            },
            'pamphlets': {
                'Entry': {
                    price: 350,
                    details: [
                        'Basic A5 layout',
                        'No photos included',
                        'Show information & credits',
                        'Print-ready PDF'
                    ]
                },
                'Basic': {
                    price: 550,
                    details: [
                        'A5 Layout',
                        'Cast photo included',
                        'Design revisions included',
                        'Print-ready PDF'
                    ]
                },
                'Standard': {
                    price: 650,
                    details: [
                        'Cast & Show previews',
                        'Extra pages available',
                        'Custom branding',
                        'Print-ready PDF'
                    ]
                },
                'Premium': {
                    price: 850,
                    details: [
                        'Fully customisable design',
                        'Including custom shape',
                        'Unlimited revisions',
                        'Digital & print versions'
                    ]
                }
            },
            'school-website': {
                'Entry': {
                    price: 1180,
                    setup: 700,
                    annual: 480,
                    details: [
                        'Up to 5 pages',
                        'Events calendar',
                        'News/blog section',
                        'Mobile responsive',
                        'Contact form',
                        'SSL & daily backups',
                        'Basic hosting'
                    ]
                },
                'Basic': {
                    price: 2280,
                    setup: 1500,
                    annual: 780,
                    details: [
                        'Up to 10 pages',
                        'Photo galleries',
                        'Small CMS access',
                        'Email support'
                    ]
                },
                'Standard': {
                    price: 3700,
                    setup: 2500,
                    annual: 1200,
                    details: [
                        'Up to 20 pages',
                        'Full CMS',
                        'Newsletter integration',
                        'Staff directory',
                        'Content updates included'
                    ]
                },
                'Premium': {
                    price: 5800,
                    setup: 4000,
                    annual: 1800,
                    details: [
                        'Unlimited pages',
                        'Bespoke design',
                        'Integrations (KAMAR, Google Workspace etc.)',
                        'SEO & analytics',
                        'Priority support'
                    ]
                }
            },
            'school-app': {
                'Entry': {
                    price: 2080,
                    setup: 1300,
                    annual: 780,
                    details: [
                        'Progressive Web App (PWA)',
                        'Events calendar',
                        'School info & contacts',
                        'Basic push notifications',
                        'Mobile responsive',
                        'Custom branding'
                    ]
                },
                'Basic': {
                    price: 3700,
                    setup: 2500,
                    annual: 1200,
                    details: [
                        'Photo galleries',
                        'News feed',
                        'Absentee form',
                        'Enhanced notifications'
                    ]
                },
                'Standard': {
                    price: 5800,
                    setup: 4000,
                    annual: 1800,
                    details: [
                        'Parent/student portal links',
                        'In-app messaging',
                        'Form submissions',
                        'Timetable viewer',
                        'Priority support'
                    ]
                },
                'Premium': {
                    price: 8400,
                    setup: 6000,
                    annual: 2400,
                    details: [
                        'Native iOS & Android listing',
                        'Deep integrations (SMS, KAMAR etc.)',
                        'Analytics dashboard',
                        'Custom feature development',
                        'Dedicated support'
                    ]
                }
            },
            'dept-portal': {
                'Standard': {
                    price: 4700,
                    setup: 3500,
                    annual: 1200,
                    details: [
                        'Full management for your selected department',
                        'CMS & data management',
                        'Notifications for staff',
                        'Task tracking',
                        'File storage and sharing',
                        'Process management and reviewing events or activities',
                        'Secure backend',
                        'Monthly support'
                    ]
                }
            }
        };

        // State management
        let selections = {
            'eoy-highlights': { tiers: {} },
            'day-highlights': { tiers: {} },
            'formal-events': { tiers: {} },
            'school-productions': { components: {} },
            'campaigns': { international: false, ourselves: 0, testimonials: 0 },
            'sports': { active: false, games: 5, videoMins: 1, socialCut: false },
            'arts': { active: false, events: 5, videoMins: 1, socialCut: false },
            'recap-website': { tiers: {} },
            'photography': { active: false, sessions: 0 },
            'pamphlets': { tiers: {} },
            'posters': { active: false, qty: 0, format1x1: false, format16x9: false, format9x16: false },
            'training': { entry: { active: false, students: 5, days: 1 }, basic: { active: false, students: 5, days: 1 }, standard: { active: false, students: 5, days: 1 }, premium: { active: false, students: 5, days: 1 } },
            'musicvideo': { active: false, students: 15, recordingDays: 1, shootDays: 1 },
            'school-website': { tiers: {} },
            'school-app': { tiers: {} },
            'dept-portal': { tiers: {} }
        };

        // Mobile quote panel toggle
        function toggleMobileQuote() {
            const panel = document.getElementById('summary-panel');
            const btn = document.getElementById('mobile-quote-btn');
            panel.classList.toggle('open');
            btn.classList.toggle('hidden');
        }

        // Close panel when clicking outside (on overlay)
        document.addEventListener('click', function(e) {
            const panel = document.getElementById('summary-panel');
            const btn = document.getElementById('mobile-quote-btn');
            if (panel && panel.classList.contains('open')) {
                if (!panel.contains(e.target) && !btn.contains(e.target)) {
                    panel.classList.remove('open');
                    btn.classList.remove('hidden');
                }
            }
        });

        function toggleProduct(header) {
            const card = header.closest('.product-card');
            card.classList.toggle('expanded');
        }

        function showInfo(product, tier) {
            const lightbox = document.getElementById('lightbox');
            const title = document.getElementById('lightbox-title');
            const price = document.getElementById('lightbox-price');
            const details = document.getElementById('lightbox-details');

            let info;
            let productName;

            if (product === 'school-productions') {
                info = productDetails[product][tier];
                productName = info.name;
            } else {
                info = productDetails[product][tier];
                const productNames = {
                    'eoy-highlights': 'End of Year Highlights',
                    'day-highlights': 'Day Highlights',
                    'formal-events': 'Formal Events',
                    'school-website': 'School Website',
                    'school-app': 'School App',
                    'dept-portal': 'Department Portal',
                    'recap-website': 'Recap Website',
                    'pamphlets': 'Production Pamphlets'
                };
                productName = product === 'dept-portal' ? productNames[product] : `${productNames[product]} – ${tier}`;
            }

            title.innerHTML = productName.replace(/(\w+)$/, '<span>$1</span>');

            // Show setup + annual breakdown for web products
            if (info.setup !== undefined) {
                price.innerHTML = `$${info.price.toLocaleString()} <span style="font-size:0.7em;color:#999;">(first year)</span><br><span style="font-size:0.7em;color:#999;">$${info.setup.toLocaleString()} setup + $${info.annual.toLocaleString()}/yr</span>`;
            } else {
                price.textContent = `$${info.price.toLocaleString()}`;
            }
            details.innerHTML = info.details.map(d => `<li>${d}</li>`).join('');

            lightbox.classList.add('active');
        }

        function closeLightbox(event) {
            if (!event || event.target === document.getElementById('lightbox')) {
                document.getElementById('lightbox').classList.remove('active');
            }
        }

        function changeTierQty(product, tierName, price, delta) {
            const qtyEl = document.getElementById(`qty-${product}-${tierName}`);
            let qty = parseInt(qtyEl.textContent) + delta;
            if (qty < 0) qty = 0;
            qtyEl.textContent = qty;

            if (qty > 0) {
                selections[product].tiers[tierName] = { price: price, quantity: qty };
            } else {
                delete selections[product].tiers[tierName];
            }

            const tierBtn = qtyEl.closest('.tier-btn');
            tierBtn.classList.toggle('selected', qty > 0);

            updateSummary();
        }

        function changeProductionQty(itemId, name, price, delta) {
            const qtyEl = document.getElementById(`qty-${itemId}`);
            let qty = parseInt(qtyEl.textContent) + delta;
            if (qty < 0) qty = 0;
            qtyEl.textContent = qty;

            if (qty > 0) {
                selections['school-productions'].components[itemId] = { name, price, quantity: qty };
            } else {
                delete selections['school-productions'].components[itemId];
            }

            qtyEl.closest('.production-option').classList.toggle('selected', qty > 0);
            updateSummary();
        }

        function updateCampaigns() {
            const international = document.getElementById('campaign-international').checked;
            const ourselvesActive = document.getElementById('campaign-ourselves-activate').checked;
            const testimonialsActive = document.getElementById('campaign-testimonials-activate').checked;
            const ourselves = ourselvesActive ? parseInt(document.getElementById('campaign-ourselves').value) : 0;
            const testimonials = testimonialsActive ? parseInt(document.getElementById('campaign-testimonials').value) : 0;

            // Update state
            selections['campaigns'] = { international, ourselves, testimonials };

            // Update display values
            document.getElementById('campaign-ourselves-value').textContent = ourselves || 1;
            document.getElementById('campaign-testimonials-value').textContent = testimonials || 1;

            // Calculate costs with discount
            const ourselvesCost = Math.round(ourselves * applyDiscount(800));
            const testimonialsCost = Math.round(testimonials * applyDiscount(150));

            document.getElementById('campaign-ourselves-total').textContent = `$${ourselvesCost.toLocaleString()}`;
            document.getElementById('campaign-testimonials-total').textContent = `$${testimonialsCost.toLocaleString()}`;

            updateSummary();
        }

        function toggleOurselvesCampaign() {
            const active = document.getElementById('campaign-ourselves-activate').checked;
            const sliderRow = document.getElementById('campaign-ourselves-slider-row');
            const priceHint = document.getElementById('campaign-ourselves-price-hint');
            
            if (active) {
                sliderRow.style.display = 'flex';
                priceHint.style.display = 'none';
                document.getElementById('campaign-ourselves').value = 1;
            } else {
                sliderRow.style.display = 'none';
                priceHint.style.display = '';
            }
            
            updateCampaigns();
        }

        function toggleTestimonialsCampaign() {
            const active = document.getElementById('campaign-testimonials-activate').checked;
            const sliderRow = document.getElementById('campaign-testimonials-slider-row');
            const priceHint = document.getElementById('campaign-testimonials-price-hint');
            
            if (active) {
                sliderRow.style.display = 'flex';
                priceHint.style.display = 'none';
                document.getElementById('campaign-testimonials').value = 1;
            } else {
                sliderRow.style.display = 'none';
                priceHint.style.display = '';
            }
            
            updateCampaigns();
        }

        function updateSports() {
            const active = document.getElementById('sports-activate').checked;
            const games = parseInt(document.getElementById('sports-games').value);
            const videoMins = parseInt(document.getElementById('sports-video').value);
            const socialCut = document.getElementById('sports-social').checked;

            // Update state
            selections['sports'] = { active, games, videoMins, socialCut };

            // Update display values
            document.getElementById('sports-games-value').textContent = `${games} game${games !== 1 ? 's' : ''}`;
            document.getElementById('sports-video-value').textContent = `${videoMins} min${videoMins !== 1 ? 's' : ''}`;

            // Calculate costs with discount
            const gamesCost = Math.round(games * applyDiscount(60));
            const videoCost = Math.round(videoMins * applyDiscount(150));

            document.getElementById('sports-games-total').textContent = `$${gamesCost}`;
            document.getElementById('sports-video-total').textContent = `$${videoCost}`;

            // Calculate total (base fee always included when active)
            let total = Math.round(applyDiscount(350)) + gamesCost + videoCost;
            if (socialCut) total += Math.round(applyDiscount(250));

            document.getElementById('sports-total').textContent = `$${total.toLocaleString()}`;

            updateSummary();
        }

        function updateArts() {
            const active = document.getElementById('arts-activate').checked;
            const events = parseInt(document.getElementById('arts-events').value);
            const videoMins = parseInt(document.getElementById('arts-video').value);
            const socialCut = document.getElementById('arts-social').checked;

            // Update state
            selections['arts'] = { active, events, videoMins, socialCut };

            // Update display values
            document.getElementById('arts-events-value').textContent = `${events} event${events !== 1 ? 's' : ''}`;
            document.getElementById('arts-video-value').textContent = `${videoMins} min${videoMins !== 1 ? 's' : ''}`;

            // Calculate costs with discount
            const eventsCost = Math.round(events * applyDiscount(70));
            const videoCost = Math.round(videoMins * applyDiscount(150));

            document.getElementById('arts-events-total').textContent = `$${eventsCost}`;
            document.getElementById('arts-video-total').textContent = `$${videoCost}`;

            // Calculate total (base fee always included when active)
            let total = Math.round(applyDiscount(350)) + eventsCost + videoCost;
            if (socialCut) total += Math.round(applyDiscount(250));

            document.getElementById('arts-total').textContent = `$${total.toLocaleString()}`;

            updateSummary();
        }

        function toggleArtsPackage() {
            const active = document.getElementById('arts-activate').checked;
            const optionsEl = document.getElementById('arts-options');

            if (active) {
                optionsEl.style.display = 'flex';
                // Set minimums
                document.getElementById('arts-events').value = 5;
                document.getElementById('arts-video').value = 1;
            } else {
                optionsEl.style.display = 'none';
                // Reset social cut when deactivating
                document.getElementById('arts-social').checked = false;
            }

            updateArts();
        }

        function toggleSportsPackage() {
            const active = document.getElementById('sports-activate').checked;
            const optionsEl = document.getElementById('sports-options');

            if (active) {
                optionsEl.style.display = 'flex';
                // Set minimums
                document.getElementById('sports-games').value = 5;
                document.getElementById('sports-video').value = 1;
            } else {
                optionsEl.style.display = 'none';
                // Reset social cut when deactivating
                document.getElementById('sports-social').checked = false;
            }

            updateSports();
        }

        // Photography functions
        function togglePhotography() {
            const active = document.getElementById('photography-activate').checked;
            const optionsEl = document.getElementById('photography-options');
            
            if (active) {
                optionsEl.style.display = 'flex';
                document.getElementById('photography-sessions').value = 1;
            } else {
                optionsEl.style.display = 'none';
            }
            
            selections['photography'].active = active;
            updatePhotography();
        }

        function updatePhotography() {
            const active = document.getElementById('photography-activate')?.checked || false;
            const sessions = parseInt(document.getElementById('photography-sessions').value);
            selections['photography'] = { active, sessions: active ? sessions : 0 };
            
            const total = Math.round(sessions * applyDiscount(150));
            document.getElementById('photography-sessions-value').textContent = `${sessions} session${sessions !== 1 ? 's' : ''}`;
            document.getElementById('photography-total').textContent = `$${total.toLocaleString()}`;
            
            updateSummary();
        }

        // Posters functions
        function togglePosters() {
            const active = document.getElementById('posters-activate').checked;
            const optionsEl = document.getElementById('posters-options');
            
            if (active) {
                optionsEl.style.display = 'flex';
                document.getElementById('posters-qty').value = 1;
                document.getElementById('posters-1x1').checked = false;
                document.getElementById('posters-16x9').checked = false;
                document.getElementById('posters-9x16').checked = false;
            } else {
                optionsEl.style.display = 'none';
            }
            
            selections['posters'].active = active;
            updatePosters();
        }

        function updatePosters() {
            const active = document.getElementById('posters-activate')?.checked || false;
            const qty = parseInt(document.getElementById('posters-qty').value);
            const format1x1 = document.getElementById('posters-1x1').checked;
            const format16x9 = document.getElementById('posters-16x9').checked;
            const format9x16 = document.getElementById('posters-9x16').checked;
            
            selections['posters'] = { active, qty: active ? qty : 0, format1x1, format16x9, format9x16 };
            
            // Calculate per-poster price with discount
            let perPoster = applyDiscount(75);
            if (format1x1) perPoster += applyDiscount(5);
            if (format16x9) perPoster += applyDiscount(5);
            if (format9x16) perPoster += applyDiscount(5);
            
            const baseTotal = Math.round(qty * applyDiscount(75));
            const total = Math.round(qty * perPoster);
            
            document.getElementById('posters-qty-value').textContent = `${qty} poster${qty !== 1 ? 's' : ''}`;
            document.getElementById('posters-base-total').textContent = `$${baseTotal}`;
            document.getElementById('posters-total').textContent = `$${total.toLocaleString()}`;
            
            updateSummary();
        }

        // Training functions
        const trainingPrices = {
            entry: { base: 125, perStudent: 20 },
            basic: { base: 175, perStudent: 20 },
            standard: { base: 265, perStudent: 20 },
            premium: { base: 475, perStudent: 20 }
        };

        function toggleTraining(tier) {
            const active = document.getElementById(`training-${tier}-activate`).checked;
            const optionsEl = document.getElementById(`training-${tier}-options`);
            
            if (active) {
                optionsEl.style.display = 'flex';
                document.getElementById(`training-${tier}-students`).value = 5;
                document.getElementById(`training-${tier}-days`).value = 1;
            } else {
                optionsEl.style.display = 'none';
            }
            
            selections['training'][tier].active = active;
            updateTraining(tier);
        }

        function updateTraining(tier) {
            const active = document.getElementById(`training-${tier}-activate`).checked;
            const students = parseInt(document.getElementById(`training-${tier}-students`).value);
            const days = parseInt(document.getElementById(`training-${tier}-days`).value);
            
            selections['training'][tier] = { active, students, days };
            
            // Calculate price with discount: (base + (students - 5) * perStudent rate) * days
            const prices = trainingPrices[tier];
            const studentsCost = Math.round(applyDiscount(prices.base + (students - 5) * prices.perStudent));
            const total = studentsCost * days;
            
            document.getElementById(`training-${tier}-students-value`).textContent = `${students} students`;
            document.getElementById(`training-${tier}-days-value`).textContent = `${days} day${days !== 1 ? 's' : ''}`;
            document.getElementById(`training-${tier}-students-cost`).textContent = `$${studentsCost.toLocaleString()}`;
            document.getElementById(`training-${tier}-total`).textContent = `$${total.toLocaleString()}`;
            
            updateSummary();
        }

        // Music Video functions
        function toggleMusicVideo() {
            const active = document.getElementById('musicvideo-activate').checked;
            const optionsEl = document.getElementById('musicvideo-options');
            
            if (active) {
                optionsEl.style.display = 'flex';
                document.getElementById('musicvideo-students').value = 15;
                document.getElementById('musicvideo-recording').value = 1;
                document.getElementById('musicvideo-shoot').value = 1;
            } else {
                optionsEl.style.display = 'none';
            }
            
            selections['musicvideo'].active = active;
            updateMusicVideo();
        }

        function updateMusicVideo() {
            const active = document.getElementById('musicvideo-activate').checked;
            const students = parseInt(document.getElementById('musicvideo-students').value);
            const recordingDays = parseInt(document.getElementById('musicvideo-recording').value);
            const shootDays = parseInt(document.getElementById('musicvideo-shoot').value);
            
            selections['musicvideo'] = { active, students, recordingDays, shootDays };
            
            // Calculate costs with discount
            const baseFee = Math.round(applyDiscount(600));
            const recordingCost = Math.round(students * recordingDays * applyDiscount(25));
            const shootCost = Math.round(students * shootDays * applyDiscount(30));
            const total = baseFee + recordingCost + shootCost;
            
            document.getElementById('musicvideo-students-value').textContent = `${students} students`;
            document.getElementById('musicvideo-recording-value').textContent = `${recordingDays} day${recordingDays !== 1 ? 's' : ''}`;
            document.getElementById('musicvideo-shoot-value').textContent = `${shootDays} day${shootDays !== 1 ? 's' : ''}`;
            document.getElementById('musicvideo-recording-total').textContent = `$${recordingCost.toLocaleString()}`;
            document.getElementById('musicvideo-shoot-total').textContent = `$${shootCost.toLocaleString()}`;
            document.getElementById('musicvideo-total').textContent = `$${total.toLocaleString()}`;
            
            updateSummary();
        }

        function countBonusEvents() {
            let count = 0;

            // Day Highlights - each one adds a bonus event
            Object.values(selections['day-highlights'].tiers).forEach(tier => {
                count += tier.quantity;
            });

            // Formal Events - each one adds a bonus event
            Object.values(selections['formal-events'].tiers).forEach(tier => {
                count += tier.quantity;
            });

            // School Productions - each item adds a bonus event
            Object.values(selections['school-productions'].components).forEach(comp => {
                count += comp.quantity;
            });

            // Campaigns - counts as 1 if any items selected
            const campSel = selections['campaigns'];
            if (campSel.international || campSel.ourselves > 0 || campSel.testimonials > 0) {
                count += 1;
            }

            return count;
        }

        function updateSummary() {
            const summaryItems = document.getElementById('summary-items');
            const subtotalEl = document.getElementById('subtotal-amount');
            const gstEl = document.getElementById('gst-amount');
            const totalEl = document.getElementById('total-amount');

            let html = '';
            let subtotal = 0;
            let hasItems = false;
            const bonusEvents = countBonusEvents();

            const productNames = {
                'eoy-highlights': 'End of Year Highlights',
                'day-highlights': 'Day Highlights',
                'formal-events': 'Formal Events'
            };

            // EOY Highlights with events tracking
            const eoyTiers = Object.entries(selections['eoy-highlights'].tiers);
            if (eoyTiers.length > 0) {
                hasItems = true;
                eoyTiers.forEach(([tierName, tierData]) => {
                    const itemTotal = tierData.price * tierData.quantity;
                    subtotal += itemTotal;

                    const baseEvents = productDetails['eoy-highlights'][tierName].baseEvents;
                    const totalEvents = baseEvents + bonusEvents;

                    const qtyText = tierData.quantity > 1 ? ` × ${tierData.quantity}` : '';

                    html += `
                        <div class="summary-item">
                            <div class="summary-item-details">
                                <div class="summary-item-name">${productNames['eoy-highlights']}</div>
                                <div class="summary-item-tier">${tierName}${qtyText}</div>
                                ${totalEvents > 0 ? `<div class="summary-item-events">${totalEvents} events included</div>` : ''}
                            </div>
                            <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                            <button class="summary-item-remove" onclick="removeTier('eoy-highlights', '${tierName}')">×</button>
                        </div>
                    `;
                });
            }

            // Other standard products
            ['day-highlights', 'formal-events'].forEach(product => {
                const tierEntries = Object.entries(selections[product].tiers);
                if (tierEntries.length > 0) {
                    hasItems = true;
                    tierEntries.forEach(([tierName, tierData]) => {
                        const itemTotal = tierData.price * tierData.quantity;
                        subtotal += itemTotal;
                        const qtyText = tierData.quantity > 1 ? ` × ${tierData.quantity}` : '';

                        html += `
                            <div class="summary-item">
                                <div class="summary-item-details">
                                    <div class="summary-item-name">${productNames[product]}</div>
                                    <div class="summary-item-tier">${tierName}${qtyText}</div>
                                </div>
                                <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                                <button class="summary-item-remove" onclick="removeTier('${product}', '${tierName}')">×</button>
                            </div>
                        `;
                    });
                }
            });

            // School Productions
            const prodEntries = Object.entries(selections['school-productions'].components);
            if (prodEntries.length > 0) {
                hasItems = true;
                prodEntries.forEach(([itemId, data]) => {
                    const itemTotal = data.price * data.quantity;
                    subtotal += itemTotal;
                    const qtyText = data.quantity > 1 ? ` × ${data.quantity}` : '';

                    html += `
                        <div class="summary-item">
                            <div class="summary-item-details">
                                <div class="summary-item-name">School Productions</div>
                                <div class="summary-item-tier">${data.name}${qtyText}</div>
                            </div>
                            <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                            <button class="summary-item-remove" onclick="removeProduction('${itemId}')">×</button>
                        </div>
                    `;
                });
            }

            // Campaigns
            const campSel = selections['campaigns'];
            const hasCampaigns = campSel.international || campSel.ourselves > 0 || campSel.testimonials > 0;
            if (hasCampaigns) {
                hasItems = true;
                let campTotal = 0;
                const campItems = [];

                if (campSel.international) {
                    campTotal += 3500;
                    campItems.push('International Campaign');
                }
                if (campSel.ourselves > 0) {
                    campTotal += campSel.ourselves * 800;
                    campItems.push(`Introducing Ourselves ×${campSel.ourselves}`);
                }
                if (campSel.testimonials > 0) {
                    campTotal += campSel.testimonials * 150;
                    campItems.push(`Testimonials ×${campSel.testimonials}`);
                }

                subtotal += campTotal;

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Advertising & Campaigns</div>
                            <div class="summary-item-tier" style="font-size: 0.75rem;">${campItems.join(', ')}</div>
                        </div>
                        <span class="summary-item-price">$${campTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('campaigns')">×</button>
                    </div>
                `;
            }

            // Sports
            const sportsSel = selections['sports'];
            if (sportsSel.active) {
                hasItems = true;
                let sportsTotal = 350; // base fee always included
                sportsTotal += sportsSel.games * 60;
                sportsTotal += sportsSel.videoMins * 150;
                if (sportsSel.socialCut) sportsTotal += 250;

                subtotal += sportsTotal;

                const sportsDetails = [];
                sportsDetails.push(`${sportsSel.games} games`);
                sportsDetails.push(`${sportsSel.videoMins} min video`);
                if (sportsSel.socialCut) sportsDetails.push('+ social cut');

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Sports Highlights</div>
                            <div class="summary-item-tier" style="font-size: 0.75rem;">${sportsDetails.join(', ')}</div>
                        </div>
                        <span class="summary-item-price">$${sportsTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('sports')">×</button>
                    </div>
                `;
            }

            // Arts
            const artsSel = selections['arts'];
            if (artsSel.active) {
                hasItems = true;
                let artsTotal = 350; // base fee always included
                artsTotal += artsSel.events * 70;
                artsTotal += artsSel.videoMins * 150;
                if (artsSel.socialCut) artsTotal += 250;

                subtotal += artsTotal;

                const artsDetails = [];
                artsDetails.push(`${artsSel.events} events`);
                artsDetails.push(`${artsSel.videoMins} min video`);
                if (artsSel.socialCut) artsDetails.push('+ social cut');

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Arts Highlights</div>
                            <div class="summary-item-tier" style="font-size: 0.75rem;">${artsDetails.join(', ')}</div>
                        </div>
                        <span class="summary-item-price">$${artsTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('arts')">×</button>
                    </div>
                `;
            }

            // Recap Website
            const recapEntries = Object.entries(selections['recap-website'].tiers);
            if (recapEntries.length > 0) {
                hasItems = true;
                recapEntries.forEach(([tierName, tierData]) => {
                    const itemTotal = tierData.price * tierData.quantity;
                    subtotal += itemTotal;
                    const qtyText = tierData.quantity > 1 ? ` × ${tierData.quantity}` : '';

                    html += `
                        <div class="summary-item">
                            <div class="summary-item-details">
                                <div class="summary-item-name">Recap Website</div>
                                <div class="summary-item-tier">${tierName}${qtyText}</div>
                            </div>
                            <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                            <button class="summary-item-remove" onclick="removeTier('recap-website', '${tierName}')">×</button>
                        </div>
                    `;
                });
            }

            // Photography
            if (selections['photography'].active) {
                hasItems = true;
                const photoTotal = selections['photography'].sessions * 150;
                subtotal += photoTotal;

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Event Photography</div>
                            <div class="summary-item-tier">${selections['photography'].sessions} session${selections['photography'].sessions !== 1 ? 's' : ''}</div>
                        </div>
                        <span class="summary-item-price">$${photoTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('photography')">×</button>
                    </div>
                `;
            }

            // Pamphlets
            const pamphletEntries = Object.entries(selections['pamphlets'].tiers);
            if (pamphletEntries.length > 0) {
                hasItems = true;
                pamphletEntries.forEach(([tierName, tierData]) => {
                    const itemTotal = tierData.price * tierData.quantity;
                    subtotal += itemTotal;
                    const qtyText = tierData.quantity > 1 ? ` × ${tierData.quantity}` : '';

                    html += `
                        <div class="summary-item">
                            <div class="summary-item-details">
                                <div class="summary-item-name">Production Pamphlets</div>
                                <div class="summary-item-tier">${tierName}${qtyText}</div>
                            </div>
                            <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                            <button class="summary-item-remove" onclick="removeTier('pamphlets', '${tierName}')">×</button>
                        </div>
                    `;
                });
            }

            // Posters
            if (selections['posters'].active) {
                hasItems = true;
                let perPoster = 75;
                if (selections['posters'].format1x1) perPoster += 5;
                if (selections['posters'].format16x9) perPoster += 5;
                if (selections['posters'].format9x16) perPoster += 5;
                const posterTotal = selections['posters'].qty * perPoster;
                subtotal += posterTotal;

                const formats = [];
                formats.push('A3');
                if (selections['posters'].format1x1) formats.push('1×1');
                if (selections['posters'].format16x9) formats.push('16×9');
                if (selections['posters'].format9x16) formats.push('9×16');

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Advertising Posters</div>
                            <div class="summary-item-tier">${selections['posters'].qty} poster${selections['posters'].qty !== 1 ? 's' : ''} (${formats.join(', ')})</div>
                        </div>
                        <span class="summary-item-price">$${posterTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('posters')">×</button>
                    </div>
                `;
            }

            // Training
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                if (selections['training'][tier].active) {
                    hasItems = true;
                    const students = selections['training'][tier].students;
                    const days = selections['training'][tier].days || 1;
                    const prices = trainingPrices[tier];
                    const studentsCost = prices.base + (students - 5) * prices.perStudent;
                    const total = studentsCost * days;
                    subtotal += total;

                    const tierName = tier.charAt(0).toUpperCase() + tier.slice(1);
                    html += `
                        <div class="summary-item">
                            <div class="summary-item-details">
                                <div class="summary-item-name">Student Training</div>
                                <div class="summary-item-tier">${tierName} (${students} students × ${days} day${days !== 1 ? 's' : ''})</div>
                            </div>
                            <span class="summary-item-price">$${total.toLocaleString()}</span>
                            <button class="summary-item-remove" onclick="removeProduct('training-${tier}')">×</button>
                        </div>
                    `;
                }
            });

            // Music Video
            if (selections['musicvideo'].active) {
                hasItems = true;
                const mv = selections['musicvideo'];
                const mvTotal = 600 + (mv.students * mv.recordingDays * 25) + (mv.students * mv.shootDays * 30);
                subtotal += mvTotal;

                html += `
                    <div class="summary-item">
                        <div class="summary-item-details">
                            <div class="summary-item-name">Music Video</div>
                            <div class="summary-item-tier">${mv.students} students, ${mv.recordingDays} rec day${mv.recordingDays !== 1 ? 's' : ''}, ${mv.shootDays} shoot day${mv.shootDays !== 1 ? 's' : ''}</div>
                        </div>
                        <span class="summary-item-price">$${mvTotal.toLocaleString()}</span>
                        <button class="summary-item-remove" onclick="removeProduct('musicvideo')">×</button>
                    </div>
                `;
            }

            // School Website, School App, Department Portal
            ['school-website', 'school-app', 'dept-portal'].forEach(product => {
                const tierEntries = Object.entries(selections[product].tiers);
                if (tierEntries.length > 0) {
                    hasItems = true;
                    const names = { 'school-website': 'School Website', 'school-app': 'School App', 'dept-portal': 'Department Portal' };
                    tierEntries.forEach(([tierName, tierData]) => {
                        const itemTotal = tierData.price * tierData.quantity;
                        subtotal += itemTotal;
                        const info = productDetails[product][tierName];
                        const qtyText = tierData.quantity > 1 ? ` x ${tierData.quantity}` : '';
                        html += `
                            <div class="summary-item">
                                <div class="summary-item-details">
                                    <div class="summary-item-name">${names[product]}</div>
                                    <div class="summary-item-tier">${tierName}${qtyText}</div>
                                    <div class="summary-item-breakdown">$${info.setup.toLocaleString()} setup + $${info.annual.toLocaleString()}/yr</div>
                                </div>
                                <span class="summary-item-price">$${itemTotal.toLocaleString()}</span>
                                <button class="summary-item-remove" onclick="removeTier('${product}', '${tierName}')">×</button>
                            </div>
                        `;
                    });
                }
            });

            if (!hasItems) {
                html = '<div class="summary-empty">Select products to build your quote</div>';
            }

            // Calculate discountable product count
            let discountableCount = 0;
            let discountableSubtotal = 0;

            // Count EOY Highlights
            Object.values(selections['eoy-highlights'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count Day Highlights
            Object.values(selections['day-highlights'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count Formal Events
            Object.values(selections['formal-events'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count School Productions
            Object.values(selections['school-productions'].components).forEach(comp => {
                discountableCount += comp.quantity;
                discountableSubtotal += comp.price * comp.quantity;
            });

            // Count Sports (counts as 1 discountable product if active)
            if (selections['sports'].active) {
                discountableCount += 1;
                let sportsSubtotal = 350;
                sportsSubtotal += selections['sports'].games * 60;
                sportsSubtotal += selections['sports'].videoMins * 150;
                if (selections['sports'].socialCut) sportsSubtotal += 250;
                discountableSubtotal += sportsSubtotal;
            }

            // Count Arts (counts as 1 discountable product if active)
            if (selections['arts'].active) {
                discountableCount += 1;
                let artsSubtotal = 350;
                artsSubtotal += selections['arts'].events * 70;
                artsSubtotal += selections['arts'].videoMins * 150;
                if (selections['arts'].socialCut) artsSubtotal += 250;
                discountableSubtotal += artsSubtotal;
            }

            // Count Recap Website
            Object.values(selections['recap-website'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count Photography (counts as 1 if any sessions)
            if (selections['photography'].active) {
                discountableCount += 1;
                discountableSubtotal += selections['photography'].sessions * 150;
            }

            // Count Pamphlets
            Object.values(selections['pamphlets'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count Posters (counts as 1 if any)
            if (selections['posters'].active) {
                discountableCount += 1;
                let perPoster = 75;
                if (selections['posters'].format1x1) perPoster += 5;
                if (selections['posters'].format16x9) perPoster += 5;
                if (selections['posters'].format9x16) perPoster += 5;
                discountableSubtotal += selections['posters'].qty * perPoster;
            }

            // Count Training (each tier counts as 1)
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                if (selections['training'][tier].active) {
                    discountableCount += 1;
                    const students = selections['training'][tier].students;
                    const days = selections['training'][tier].days || 1;
                    const prices = trainingPrices[tier];
                    discountableSubtotal += (prices.base + (students - 5) * prices.perStudent) * days;
                }
            });

            // Count Music Video (counts as 1 if active)
            if (selections['musicvideo'].active) {
                discountableCount += 1;
                const mv = selections['musicvideo'];
                discountableSubtotal += 600 + (mv.students * mv.recordingDays * 25) + (mv.students * mv.shootDays * 30);
            }

            // Count Campaigns (each counts as 1)
            const campSel2 = selections['campaigns'];
            if (campSel2.international) {
                discountableCount += 1;
                discountableSubtotal += 3500;
            }
            if (campSel2.ourselves > 0) {
                discountableCount += 1;
                discountableSubtotal += campSel2.ourselves * 800;
            }
            if (campSel2.testimonials > 0) {
                discountableCount += 1;
                discountableSubtotal += campSel2.testimonials * 150;
            }

            // Count School Website
            Object.values(selections['school-website'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count School App
            Object.values(selections['school-app'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Count Department Portal
            Object.values(selections['dept-portal'].tiers).forEach(tier => {
                discountableCount += tier.quantity;
                discountableSubtotal += tier.price * tier.quantity;
            });

            // Determine discount percentage
            // 3 projects - 5%, 6 projects - 8%, 12 projects - 12%, 20 projects - 15%
            let discountPercent = 0;
            if (discountableCount >= 30) {
                discountPercent = 20;
            } else if (discountableCount >= 20) {
                discountPercent = 15;
            } else if (discountableCount >= 12) {
                discountPercent = 12;
            } else if (discountableCount >= 6) {
                discountPercent = 8;
            } else if (discountableCount >= 3) {
                discountPercent = 5;
            }

            const discountAmount = discountableSubtotal * (discountPercent / 100);
            const discountedSubtotal = discountableSubtotal - discountAmount;
            const gst = discountedSubtotal * 0.15;
            const total = discountedSubtotal + gst;

            // Update discount line visibility
            const discountLine = document.getElementById('discount-line');
            const discountLabel = document.getElementById('discount-label');
            const discountAmountEl = document.getElementById('discount-amount');
            const discountedSubtotalLine = document.getElementById('discounted-subtotal-line');
            const discountedSubtotalAmount = document.getElementById('discounted-subtotal-amount');

            if (discountPercent > 0) {
                discountLine.style.display = 'flex';
                discountLabel.textContent = `Multi-product discount (${discountPercent}%)`;
                discountAmountEl.textContent = `-$${discountAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
                discountedSubtotalLine.style.display = 'flex';
                discountedSubtotalAmount.textContent = `$${discountedSubtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            } else {
                discountLine.style.display = 'none';
                discountedSubtotalLine.style.display = 'none';
            }

            summaryItems.innerHTML = html;
            subtotalEl.textContent = `$${subtotal.toLocaleString()}`;
            gstEl.textContent = `$${gst.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            totalEl.textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

            // Update mobile quote button total
            const mobileQuoteTotal = document.getElementById('mobile-quote-total');
            if (mobileQuoteTotal) {
                mobileQuoteTotal.textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`;
            }

            // Update all prices with discount
            updateAllPricesWithDiscount(discountPercent);

            // Update budget display
            updateBudgetDisplay(total);

            // Pulse sidebar when items change
            const sidebar = document.getElementById('summary-panel');
            if (hasItems && sidebar) {
                sidebar.classList.remove('pulse');
                void sidebar.offsetWidth;
                sidebar.classList.add('pulse');

                totalEl.classList.remove('total-bump');
                void totalEl.offsetWidth;
                totalEl.classList.add('total-bump');
            }
        }

        // Store original prices for reference (must match productDetails and HTML)
        const originalPrices = {
            tiers: {
                'eoy-highlights': { 'Entry': 850, 'Basic': 1750, 'Standard': 3000, 'Premium': 4500 },
                'day-highlights': { 'Entry': 500, 'Basic': 750, 'Standard': 1600, 'Premium': 2500 },
                'formal-events': { 'Entry': 500, 'Basic': 1100, 'Standard': 1450, 'Premium': 1850 },
                'recap-website': { 'Entry': 350, 'Basic': 450, 'Standard': 550, 'Premium': 700 },
                'pamphlets': { 'Entry': 350, 'Basic': 550, 'Standard': 650, 'Premium': 850 },
                'school-website': { 'Entry': 1180, 'Basic': 2280, 'Standard': 3700, 'Premium': 5800 },
                'school-app': { 'Entry': 2080, 'Basic': 3700, 'Standard': 5800, 'Premium': 8400 },
                'dept-portal': { 'Standard': 4700 }
            },
            productions: {
                'recording-basic': 600,
                'recording-standard': 900,
                'recording-premium': 1200,
                'highlights-standard': 800,
                'highlights-premium': 1400,
                'documentary': 2000,
                'full-package': 3300
            },
            perUnit: {
                'sports-game': 60,
                'sports-video': 150,
                'sports-social': 250,
                'sports-base': 350,
                'arts-event': 70,
                'arts-video': 150,
                'arts-social': 250,
                'arts-base': 350,
                'photography': 150,
                'posters-base': 75,
                'posters-1x1': 5,
                'posters-16x9': 5,
                'posters-9x16': 5,
                'musicvideo-base': 600,
                'musicvideo-recording': 25,
                'musicvideo-shoot': 30
            },
            campaigns: {
                'international': 3500,
                'ourselves': 800,
                'testimonials': 150
            },
            training: {
                'entry': { base: 125, perStudent: 20 },
                'basic': { base: 175, perStudent: 20 },
                'standard': { base: 265, perStudent: 20 },
                'premium': { base: 475, perStudent: 20 }
            }
        };

        let currentDiscountPercent = 0;

        function applyDiscount(price) {
            if (currentDiscountPercent === 0) return price;
            return price * (1 - currentDiscountPercent / 100);
        }

        function updateAllPricesWithDiscount(discountPercent) {
            currentDiscountPercent = discountPercent;

            // Only update display prices if there's actually a discount
            // When discount is 0, prices should show original values
            
            // Update tier buttons
            Object.entries(originalPrices.tiers).forEach(([product, tiers]) => {
                Object.entries(tiers).forEach(([tierName, originalPrice]) => {
                    const tierBtn = document.querySelector(`[data-product="${product}"][data-tier="${tierName}"]`);
                    if (!tierBtn) return;
                    const priceEl = tierBtn.querySelector('.tier-price');
                    if (!priceEl) return;
                    
                    if (discountPercent > 0) {
                        const newPrice = Math.round(applyDiscount(originalPrice));
                        priceEl.textContent = `$${newPrice.toLocaleString()}`;
                    } else {
                        priceEl.textContent = `$${originalPrice.toLocaleString()}`;
                    }
                });
            });

            // Update production options
            const productionPriceFormats = {
                'recording-basic': '1 camera · $PRICE/show',
                'recording-standard': '2 cameras · $PRICE/show',
                'recording-premium': '3 cameras · $PRICE/show',
                'highlights-standard': '2 min · $PRICE',
                'highlights-premium': '4-5 min · $PRICE',
                'documentary': '15-20 min · $PRICE',
                'full-package': 'All included · $PRICE'
            };
            
            Object.entries(originalPrices.productions).forEach(([id, originalPrice]) => {
                const priceEl = document.querySelector(`#qty-${id}`)?.closest('.production-option')?.querySelector('.production-option-price');
                if (priceEl && productionPriceFormats[id]) {
                    const price = discountPercent > 0 ? Math.round(applyDiscount(originalPrice)) : originalPrice;
                    priceEl.textContent = productionPriceFormats[id].replace('$PRICE', `$${price.toLocaleString()}`);
                }
            });

            // Update sports prices
            const sportsGameDesc = document.querySelector('#sports-games')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            const sportsVideoDesc = document.querySelector('#sports-video')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            const sportsSocialPrice = document.querySelector('#sports-social')?.closest('.sports-item')?.querySelector('.sports-fixed-price');
            const sportsBasePrice = document.querySelector('#sports-options .sports-item:first-child .sports-fixed-price');
            
            if (sportsGameDesc) sportsGameDesc.textContent = `$${Math.round(applyDiscount(60))}/game`;
            if (sportsVideoDesc) sportsVideoDesc.textContent = `$${Math.round(applyDiscount(150))}/minute`;
            if (sportsSocialPrice) sportsSocialPrice.textContent = `$${Math.round(applyDiscount(250))}`;
            if (sportsBasePrice) sportsBasePrice.textContent = `$${Math.round(applyDiscount(350))}`;

            // Update arts prices
            const artsEventDesc = document.querySelector('#arts-events')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            const artsVideoDesc = document.querySelector('#arts-video')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            const artsSocialPrice = document.querySelector('#arts-social')?.closest('.sports-item')?.querySelector('.sports-fixed-price');
            const artsBasePrice = document.querySelector('#arts-options .sports-item:first-child .sports-fixed-price');
            
            if (artsEventDesc) artsEventDesc.textContent = `$${Math.round(applyDiscount(70))}/event`;
            if (artsVideoDesc) artsVideoDesc.textContent = `$${Math.round(applyDiscount(150))}/minute`;
            if (artsSocialPrice) artsSocialPrice.textContent = `$${Math.round(applyDiscount(250))}`;
            if (artsBasePrice) artsBasePrice.textContent = `$${Math.round(applyDiscount(350))}`;

            // Update photography price
            const photoDesc = document.querySelector('#photography-sessions')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            if (photoDesc) photoDesc.textContent = `$${Math.round(applyDiscount(150))}/session (1hr shoot + 1hr edit)`;

            // Update poster prices
            const posterDesc = document.querySelector('#posters-qty')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            if (posterDesc) posterDesc.textContent = `$${Math.round(applyDiscount(75))}/poster (A3 design included)`;
            
            // Update poster addon prices
            document.querySelectorAll('#posters-1x1, #posters-16x9, #posters-9x16').forEach(checkbox => {
                const desc = checkbox.closest('.sports-item')?.querySelector('.sports-item-desc');
                if (desc) desc.textContent = `+$${Math.round(applyDiscount(5))}/poster`;
            });

            // Update training prices
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                const activatePrice = document.querySelector(`#training-${tier}-activate`)?.closest('.sports-activate-label')?.querySelector('.sports-activate-price');
                if (activatePrice) {
                    const basePrice = originalPrices.training[tier].base;
                    activatePrice.textContent = `from $${Math.round(applyDiscount(basePrice))}`;
                }
            });

            // Update music video prices
            const mvBasePrice = document.querySelector('#musicvideo-options .sports-item:first-child .sports-fixed-price');
            const mvRecordingDesc = document.querySelector('#musicvideo-recording')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            const mvShootDesc = document.querySelector('#musicvideo-shoot')?.closest('.sports-item')?.querySelector('.sports-item-desc');
            
            if (mvBasePrice) mvBasePrice.textContent = `$${Math.round(applyDiscount(600))}`;
            if (mvRecordingDesc) mvRecordingDesc.textContent = `$${Math.round(applyDiscount(25))}/student/day`;
            if (mvShootDesc) mvShootDesc.textContent = `$${Math.round(applyDiscount(30))}/student/day`;

            // Update campaign prices with discount
            const intlPriceEl = document.querySelector('#campaign-international')?.closest('.campaign-offer')?.querySelector('.campaign-offer-price');
            if (intlPriceEl) {
                const price = discountPercent > 0 ? Math.round(applyDiscount(3500)) : 3500;
                intlPriceEl.textContent = `$${price.toLocaleString()}`;
            }
            
            const ourselvesPriceHint = document.getElementById('campaign-ourselves-price-hint');
            const ourselvesUnit = document.querySelector('#campaign-ourselves-slider-row .campaign-slider-unit');
            if (ourselvesPriceHint) {
                const price = discountPercent > 0 ? Math.round(applyDiscount(800)) : 800;
                ourselvesPriceHint.textContent = `from $${price.toLocaleString()}`;
            }
            if (ourselvesUnit) {
                const price = discountPercent > 0 ? Math.round(applyDiscount(800)) : 800;
                ourselvesUnit.textContent = `$${price}/video`;
            }
            
            const testimonialsPriceHint = document.getElementById('campaign-testimonials-price-hint');
            const testimonialsUnit = document.querySelector('#campaign-testimonials-slider-row .campaign-slider-unit');
            if (testimonialsPriceHint) {
                const price = discountPercent > 0 ? Math.round(applyDiscount(150)) : 150;
                testimonialsPriceHint.textContent = `from $${price.toLocaleString()}`;
            }
            if (testimonialsUnit) {
                const price = discountPercent > 0 ? Math.round(applyDiscount(150)) : 150;
                testimonialsUnit.textContent = `$${price}/interview`;
            }

            // Update sports/arts package "from" prices
            const sportsFromPrice = document.querySelector('#sports-activate')?.closest('.sports-activate-label')?.querySelector('.sports-activate-price');
            const artsFromPrice = document.querySelector('#arts-activate')?.closest('.sports-activate-label')?.querySelector('.sports-activate-price');
            const mvFromPrice = document.querySelector('#musicvideo-activate')?.closest('.sports-activate-label')?.querySelector('.sports-activate-price');
            
            if (sportsFromPrice) {
                const minSports = Math.round(applyDiscount(350 + 300 + 150));
                sportsFromPrice.textContent = `from $${minSports.toLocaleString()}`;
            }
            if (artsFromPrice) {
                const minArts = Math.round(applyDiscount(350 + 350 + 150));
                artsFromPrice.textContent = `from $${minArts.toLocaleString()}`;
            }
            if (mvFromPrice) {
                const minMv = Math.round(applyDiscount(600 + 375 + 450));
                mvFromPrice.textContent = `from $${minMv.toLocaleString()}`;
            }

            // Update web product breakdown text
            ['school-website', 'school-app', 'dept-portal'].forEach(product => {
                const info = productDetails[product];
                Object.entries(info).forEach(([tierName, tierInfo]) => {
                    const btn = document.querySelector(`.tier-btn[data-product="${product}"][data-tier="${tierName}"]`);
                    if (!btn) return;
                    const breakdownEl = btn.querySelector('.tier-price-breakdown');
                    if (!breakdownEl) return;
                    if (discountPercent > 0) {
                        const dSetup = Math.round(applyDiscount(tierInfo.setup));
                        const dAnnual = Math.round(applyDiscount(tierInfo.annual));
                        breakdownEl.textContent = `$${dSetup.toLocaleString()} setup + $${dAnnual.toLocaleString()}/yr`;
                    } else {
                        breakdownEl.textContent = `$${tierInfo.setup.toLocaleString()} setup + $${tierInfo.annual.toLocaleString()}/yr`;
                    }
                });
            });

            // Update displayed totals for active packages (without triggering updateSummary again)
            updatePackageTotalsDisplay();
        }

        // Update package total displays without calling updateSummary (prevents infinite loop)
        function updatePackageTotalsDisplay() {
            // Sports
            if (selections['sports'].active) {
                const games = selections['sports'].games;
                const videoMins = selections['sports'].videoMins;
                const socialCut = selections['sports'].socialCut;
                const gamesCost = Math.round(games * applyDiscount(60));
                const videoCost = Math.round(videoMins * applyDiscount(150));
                let total = Math.round(applyDiscount(350)) + gamesCost + videoCost;
                if (socialCut) total += Math.round(applyDiscount(250));
                document.getElementById('sports-games-total').textContent = `$${gamesCost}`;
                document.getElementById('sports-video-total').textContent = `$${videoCost}`;
                document.getElementById('sports-total').textContent = `$${total.toLocaleString()}`;
            }

            // Arts
            if (selections['arts'].active) {
                const events = selections['arts'].events;
                const videoMins = selections['arts'].videoMins;
                const socialCut = selections['arts'].socialCut;
                const eventsCost = Math.round(events * applyDiscount(70));
                const videoCost = Math.round(videoMins * applyDiscount(150));
                let total = Math.round(applyDiscount(350)) + eventsCost + videoCost;
                if (socialCut) total += Math.round(applyDiscount(250));
                document.getElementById('arts-events-total').textContent = `$${eventsCost}`;
                document.getElementById('arts-video-total').textContent = `$${videoCost}`;
                document.getElementById('arts-total').textContent = `$${total.toLocaleString()}`;
            }

            // Photography
            if (selections['photography'].active) {
                const total = Math.round(selections['photography'].sessions * applyDiscount(150));
                document.getElementById('photography-total').textContent = `$${total.toLocaleString()}`;
            }

            // Posters
            if (selections['posters'].active) {
                const qty = selections['posters'].qty;
                let perPoster = applyDiscount(75);
                if (selections['posters'].format1x1) perPoster += applyDiscount(5);
                if (selections['posters'].format16x9) perPoster += applyDiscount(5);
                if (selections['posters'].format9x16) perPoster += applyDiscount(5);
                const baseTotal = Math.round(qty * applyDiscount(75));
                const total = Math.round(qty * perPoster);
                document.getElementById('posters-base-total').textContent = `$${baseTotal}`;
                document.getElementById('posters-total').textContent = `$${total.toLocaleString()}`;
            }

            // Training
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                if (selections['training'][tier].active) {
                    const students = selections['training'][tier].students;
                    const days = selections['training'][tier].days || 1;
                    const prices = trainingPrices[tier];
                    const studentsCost = Math.round(applyDiscount(prices.base + (students - 5) * prices.perStudent));
                    const total = studentsCost * days;
                    document.getElementById(`training-${tier}-students-cost`).textContent = `$${studentsCost.toLocaleString()}`;
                    document.getElementById(`training-${tier}-total`).textContent = `$${total.toLocaleString()}`;
                }
            });

            // Music Video
            if (selections['musicvideo'].active) {
                const mv = selections['musicvideo'];
                const baseFee = Math.round(applyDiscount(600));
                const recordingCost = Math.round(mv.students * mv.recordingDays * applyDiscount(25));
                const shootCost = Math.round(mv.students * mv.shootDays * applyDiscount(30));
                const total = baseFee + recordingCost + shootCost;
                document.getElementById('musicvideo-recording-total').textContent = `$${recordingCost.toLocaleString()}`;
                document.getElementById('musicvideo-shoot-total').textContent = `$${shootCost.toLocaleString()}`;
                document.getElementById('musicvideo-total').textContent = `$${total.toLocaleString()}`;
            }
        }

        function updateBudget() {
            updateBudgetDisplay(getCurrentTotal());
        }

        function getCurrentTotal() {
            const totalText = document.getElementById('total-amount').textContent;
            return parseFloat(totalText.replace(/[$,]/g, '')) || 0;
        }

        function getSubtotalAfterDiscount() {
            // First check if discounted subtotal line is visible
            const discountedLine = document.getElementById('discounted-subtotal-line');
            if (discountedLine && discountedLine.style.display !== 'none') {
                const subtotalText = document.getElementById('discounted-subtotal-amount').textContent;
                const value = parseFloat(subtotalText.replace(/[$,]/g, ''));
                if (!isNaN(value) && value > 0) {
                    return value;
                }
            }
            // If no discount or not visible, use regular subtotal
            const regularSubtotal = document.getElementById('subtotal-amount').textContent;
            return parseFloat(regularSubtotal.replace(/[$,]/g, '')) || 0;
        }

        function updateBudgetDisplay(currentTotal) {
            const budgetInput = document.getElementById('budget-input');
            const budgetInclGst = document.getElementById('budget-incl-gst').checked;
            const budgetContainer = document.getElementById('budget-progress-container');
            const budgetFill = document.getElementById('budget-progress-fill');
            const budgetSpent = document.getElementById('budget-spent');
            const budgetRemaining = document.getElementById('budget-remaining');

            const budget = parseFloat(budgetInput.value) || 0;

            // If no budget set or cart is empty, hide and clear
            if (budget <= 0) {
                budgetContainer.style.display = 'none';
                clearBudgetRestrictions();
                return;
            }

            // If cart is empty, show 0 spent
            if (currentTotal === 0) {
                budgetContainer.style.display = 'block';
                budgetFill.style.width = '0%';
                budgetFill.classList.remove('warning', 'danger');
                budgetSpent.textContent = '$0.00';
                budgetRemaining.textContent = `$${budget.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} remaining`;
                budgetRemaining.style.color = '#888';
                clearBudgetRestrictions();
                // Still apply budget restrictions for what can be added
                applyBudgetRestrictions(budget, budget, budgetInclGst);
                return;
            }

            budgetContainer.style.display = 'block';
            
            // Compare against the right value based on GST toggle
            let compareValue;
            if (budgetInclGst) {
                compareValue = currentTotal; // Total including GST
            } else {
                compareValue = getSubtotalAfterDiscount(); // Subtotal excluding GST
            }

            const percentage = Math.min((compareValue / budget) * 100, 100);
            const remaining = budget - compareValue;

            budgetFill.style.width = `${percentage}%`;
            budgetFill.classList.remove('warning', 'danger');
            if (percentage >= 100) {
                budgetFill.classList.add('danger');
            } else if (percentage >= 80) {
                budgetFill.classList.add('warning');
            }

            budgetSpent.textContent = `$${compareValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            
            if (remaining >= 0) {
                budgetRemaining.textContent = `$${remaining.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} remaining`;
                budgetRemaining.style.color = '#888';
            } else {
                budgetRemaining.textContent = `$${Math.abs(remaining).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} over`;
                budgetRemaining.style.color = '#ef4444';
            }

            // Apply budget restrictions to products
            applyBudgetRestrictions(budget, remaining, budgetInclGst);
        }

        function applyBudgetRestrictions(budget, remaining, inclGst) {
            // Check tier buttons
            Object.entries(originalPrices.tiers).forEach(([product, tiers]) => {
                Object.entries(tiers).forEach(([tierName, originalPrice]) => {
                    const tierBtn = document.querySelector(`[data-product="${product}"][data-tier="${tierName}"]`);
                    if (!tierBtn) return;

                    const discountedPrice = applyDiscount(originalPrice);
                    const priceToCompare = inclGst ? discountedPrice * 1.15 : discountedPrice;
                    const isSelected = selections[product]?.tiers?.[tierName]?.quantity > 0;

                    if (!isSelected && priceToCompare > remaining) {
                        tierBtn.classList.add('budget-exceeded');
                    } else {
                        tierBtn.classList.remove('budget-exceeded');
                    }
                });
            });

            // Check production options
            Object.entries(originalPrices.productions).forEach(([id, originalPrice]) => {
                const opt = document.querySelector(`#qty-${id}`)?.closest('.production-option');
                if (!opt) return;
                
                const discountedPrice = applyDiscount(originalPrice);
                const priceToCompare = inclGst ? discountedPrice * 1.15 : discountedPrice;
                const isSelected = opt.classList.contains('selected');

                if (!isSelected && priceToCompare > remaining) {
                    opt.classList.add('budget-exceeded');
                } else {
                    opt.classList.remove('budget-exceeded');
                }
            });

            // Check sports package
            const sportsActivate = document.querySelector('#sports-activate')?.closest('.sports-activate');
            if (sportsActivate) {
                const sportsMinBase = applyDiscount(350 + 300 + 150);
                const sportsMin = inclGst ? sportsMinBase * 1.15 : sportsMinBase;
                if (!selections['sports'].active && sportsMin > remaining) {
                    sportsActivate.classList.add('budget-exceeded');
                } else {
                    sportsActivate.classList.remove('budget-exceeded');
                }
            }

            // Check arts package
            const artsActivate = document.querySelector('#arts-activate')?.closest('.sports-activate');
            if (artsActivate) {
                const artsMinBase = applyDiscount(350 + 350 + 150);
                const artsMin = inclGst ? artsMinBase * 1.15 : artsMinBase;
                if (!selections['arts'].active && artsMin > remaining) {
                    artsActivate.classList.add('budget-exceeded');
                } else {
                    artsActivate.classList.remove('budget-exceeded');
                }
            }

            // Check training packages
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                const trainActivate = document.querySelector(`#training-${tier}-activate`)?.closest('.sports-activate');
                if (trainActivate) {
                    const minPriceBase = applyDiscount(originalPrices.training[tier].base);
                    const minPrice = inclGst ? minPriceBase * 1.15 : minPriceBase;
                    if (!selections['training'][tier].active && minPrice > remaining) {
                        trainActivate.classList.add('budget-exceeded');
                    } else {
                        trainActivate.classList.remove('budget-exceeded');
                    }
                }
            });

            // Check music video package
            const mvActivate = document.querySelector('#musicvideo-activate')?.closest('.sports-activate');
            if (mvActivate) {
                const mvMinBase = applyDiscount(600 + 375 + 450);
                const mvMin = inclGst ? mvMinBase * 1.15 : mvMinBase;
                if (!selections['musicvideo'].active && mvMin > remaining) {
                    mvActivate.classList.add('budget-exceeded');
                } else {
                    mvActivate.classList.remove('budget-exceeded');
                }
            }

            // Check campaigns (now discountable)
            const intlCampaign = document.querySelector('#campaign-international')?.closest('.campaign-offer');
            if (intlCampaign) {
                const intlPriceBase = applyDiscount(3500);
                const intlPrice = inclGst ? intlPriceBase * 1.15 : intlPriceBase;
                if (!selections['campaigns'].international && intlPrice > remaining) {
                    intlCampaign.classList.add('budget-exceeded');
                } else {
                    intlCampaign.classList.remove('budget-exceeded');
                }
            }

            // Check "Introducing Ourselves" campaign
            const ourselvesCampaign = document.getElementById('campaign-ourselves-offer');
            if (ourselvesCampaign) {
                const ourselvesPriceBase = applyDiscount(800);
                const ourselvesPrice = inclGst ? ourselvesPriceBase * 1.15 : ourselvesPriceBase;
                const ourselvesActive = document.getElementById('campaign-ourselves-activate').checked;
                if (!ourselvesActive && ourselvesPrice > remaining) {
                    ourselvesCampaign.classList.add('budget-exceeded');
                } else {
                    ourselvesCampaign.classList.remove('budget-exceeded');
                }
            }

            // Check "Testimonials" campaign
            const testimonialsCampaign = document.getElementById('campaign-testimonials-offer');
            if (testimonialsCampaign) {
                const testimonialsPriceBase = applyDiscount(150);
                const testimonialsPrice = inclGst ? testimonialsPriceBase * 1.15 : testimonialsPriceBase;
                const testimonialsActive = document.getElementById('campaign-testimonials-activate').checked;
                if (!testimonialsActive && testimonialsPrice > remaining) {
                    testimonialsCampaign.classList.add('budget-exceeded');
                } else {
                    testimonialsCampaign.classList.remove('budget-exceeded');
                }
            }

            // Check if photography would exceed (minimum 1 session)
            const photoActivate = document.querySelector('#photography-activate')?.closest('.sports-activate');
            if (photoActivate) {
                const photoMinBase = applyDiscount(150);
                const photoMin = inclGst ? photoMinBase * 1.15 : photoMinBase;
                if (!selections['photography'].active && photoMin > remaining) {
                    photoActivate.classList.add('budget-exceeded');
                } else {
                    photoActivate.classList.remove('budget-exceeded');
                }
            }

            // Check if posters would exceed (minimum 1 poster)
            const postersActivate = document.querySelector('#posters-activate')?.closest('.sports-activate');
            if (postersActivate) {
                const posterMinBase = applyDiscount(75);
                const posterMin = inclGst ? posterMinBase * 1.15 : posterMinBase;
                if (!selections['posters'].active && posterMin > remaining) {
                    postersActivate.classList.add('budget-exceeded');
                } else {
                    postersActivate.classList.remove('budget-exceeded');
                }
            }

            // Mark sliders red AND their parent sections ONLY if that section is active
            const allSliders = document.querySelectorAll('.sports-slider, .campaign-slider');
            allSliders.forEach(slider => {
                // Only mark slider red if over budget
                if (remaining < 0) {
                    slider.classList.add('over-budget');
                } else {
                    slider.classList.remove('over-budget');
                }
            });

            // Mark active sections' prices red when over budget (only sections with active sliders)
            // Sports
            const sportsBuilder = document.querySelector('#sports-options')?.closest('.sports-builder');
            if (sportsBuilder && selections['sports'].active && remaining < 0) {
                sportsBuilder.classList.add('over-budget');
            } else if (sportsBuilder) {
                sportsBuilder.classList.remove('over-budget');
            }

            // Arts
            const artsBuilder = document.querySelector('#arts-options')?.closest('.sports-builder');
            if (artsBuilder && selections['arts'].active && remaining < 0) {
                artsBuilder.classList.add('over-budget');
            } else if (artsBuilder) {
                artsBuilder.classList.remove('over-budget');
            }

            // Campaigns - only mark the specific active one
            if (ourselvesCampaign) {
                const ourselvesActive = document.getElementById('campaign-ourselves-activate').checked;
                if (ourselvesActive && remaining < 0) {
                    ourselvesCampaign.classList.add('over-budget');
                } else if (!ourselvesCampaign.classList.contains('budget-exceeded')) {
                    ourselvesCampaign.classList.remove('over-budget');
                }
            }
            if (testimonialsCampaign) {
                const testimonialsActive = document.getElementById('campaign-testimonials-activate').checked;
                if (testimonialsActive && remaining < 0) {
                    testimonialsCampaign.classList.add('over-budget');
                } else if (!testimonialsCampaign.classList.contains('budget-exceeded')) {
                    testimonialsCampaign.classList.remove('over-budget');
                }
            }

            // Photography
            const photoBuilder = document.querySelector('#photography-options')?.closest('.sports-builder');
            if (photoBuilder && selections['photography'].active && remaining < 0) {
                photoBuilder.classList.add('over-budget');
            } else if (photoBuilder) {
                photoBuilder.classList.remove('over-budget');
            }

            // Posters
            const postersBuilder = document.querySelector('#posters-options')?.closest('.sports-builder');
            if (postersBuilder && selections['posters'].active && remaining < 0) {
                postersBuilder.classList.add('over-budget');
            } else if (postersBuilder) {
                postersBuilder.classList.remove('over-budget');
            }

            // Training sections
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                const trainBuilder = document.querySelector(`#training-${tier}-options`)?.closest('.sports-builder');
                if (trainBuilder && selections['training'][tier].active && remaining < 0) {
                    trainBuilder.classList.add('over-budget');
                } else if (trainBuilder) {
                    trainBuilder.classList.remove('over-budget');
                }
            });

            // Music video
            const mvBuilder = document.querySelector('#musicvideo-options')?.closest('.sports-builder');
            if (mvBuilder && selections['musicvideo'].active && remaining < 0) {
                mvBuilder.classList.add('over-budget');
            } else if (mvBuilder) {
                mvBuilder.classList.remove('over-budget');
            }

            // Grand total turns red when over budget
            const totalAmount = document.getElementById('total-amount');
            if (totalAmount) {
                if (remaining < 0) {
                    totalAmount.classList.add('over-budget');
                } else {
                    totalAmount.classList.remove('over-budget');
                }
            }
        }

        function clearBudgetRestrictions() {
            document.querySelectorAll('.budget-exceeded').forEach(el => {
                el.classList.remove('budget-exceeded');
            });
            document.querySelectorAll('.sports-slider.over-budget, .campaign-slider.over-budget').forEach(el => {
                el.classList.remove('over-budget');
            });
            document.querySelectorAll('.sports-builder.over-budget, .campaign-offer.over-budget').forEach(el => {
                el.classList.remove('over-budget');
            });
            document.getElementById('total-amount')?.classList.remove('over-budget');
            
            // Reset budget progress bar
            const budgetFill = document.getElementById('budget-progress-fill');
            if (budgetFill) {
                budgetFill.style.width = '0%';
                budgetFill.classList.remove('warning', 'danger');
            }
        }

        function removeTier(product, tierName) {
            delete selections[product].tiers[tierName];
            document.getElementById(`qty-${product}-${tierName}`).textContent = '0';

            const tierBtns = document.querySelectorAll(`[data-product="${product}"][data-tier="${tierName}"]`);
            tierBtns.forEach(btn => btn.classList.remove('selected'));

            updateSummary();
        }

        function removeProduction(itemId) {
            delete selections['school-productions'].components[itemId];
            document.getElementById(`qty-${itemId}`).textContent = '0';
            updateSummary();
        }

        function removeProduct(product) {
            if (product === 'campaigns') {
                selections['campaigns'] = { international: false, ourselves: 0, testimonials: 0 };
                document.getElementById('campaign-international').checked = false;
                document.getElementById('campaign-ourselves-activate').checked = false;
                document.getElementById('campaign-testimonials-activate').checked = false;
                document.getElementById('campaign-ourselves').value = 1;
                document.getElementById('campaign-testimonials').value = 1;
                document.getElementById('campaign-ourselves-value').textContent = '1';
                document.getElementById('campaign-testimonials-value').textContent = '1';
                document.getElementById('campaign-ourselves-total').textContent = '$800';
                document.getElementById('campaign-testimonials-total').textContent = '$150';
                document.getElementById('campaign-ourselves-slider-row').style.display = 'none';
                document.getElementById('campaign-testimonials-slider-row').style.display = 'none';
                document.getElementById('campaign-ourselves-price-hint').style.display = '';
                document.getElementById('campaign-testimonials-price-hint').style.display = '';
            } else if (product === 'sports') {
                selections['sports'] = { active: false, games: 5, videoMins: 1, socialCut: false };
                document.getElementById('sports-activate').checked = false;
                document.getElementById('sports-games').value = 5;
                document.getElementById('sports-video').value = 1;
                document.getElementById('sports-social').checked = false;
                document.getElementById('sports-games-value').textContent = '5 games';
                document.getElementById('sports-video-value').textContent = '1 min';
                document.getElementById('sports-games-total').textContent = '$300';
                document.getElementById('sports-video-total').textContent = '$150';
                document.getElementById('sports-total').textContent = '$800';
                document.getElementById('sports-options').style.display = 'none';
            } else if (product === 'arts') {
                selections['arts'] = { active: false, events: 5, videoMins: 1, socialCut: false };
                document.getElementById('arts-activate').checked = false;
                document.getElementById('arts-events').value = 5;
                document.getElementById('arts-video').value = 1;
                document.getElementById('arts-social').checked = false;
                document.getElementById('arts-events-value').textContent = '5 events';
                document.getElementById('arts-video-value').textContent = '1 min';
                document.getElementById('arts-events-total').textContent = '$350';
                document.getElementById('arts-video-total').textContent = '$150';
                document.getElementById('arts-total').textContent = '$850';
                document.getElementById('arts-options').style.display = 'none';
            } else if (product === 'photography') {
                selections['photography'] = { active: false, sessions: 0 };
                document.getElementById('photography-activate').checked = false;
                document.getElementById('photography-sessions').value = 1;
                document.getElementById('photography-sessions-value').textContent = '1 session';
                document.getElementById('photography-total').textContent = '$150';
                document.getElementById('photography-options').style.display = 'none';
            } else if (product === 'posters') {
                selections['posters'] = { active: false, qty: 0, format1x1: false, format16x9: false, format9x16: false };
                document.getElementById('posters-activate').checked = false;
                document.getElementById('posters-qty').value = 1;
                document.getElementById('posters-1x1').checked = false;
                document.getElementById('posters-16x9').checked = false;
                document.getElementById('posters-9x16').checked = false;
                document.getElementById('posters-qty-value').textContent = '1 poster';
                document.getElementById('posters-base-total').textContent = '$75';
                document.getElementById('posters-total').textContent = '$75';
                document.getElementById('posters-options').style.display = 'none';
            } else if (product.startsWith('training-')) {
                const tier = product.replace('training-', '');
                selections['training'][tier] = { active: false, students: 5, days: 1 };
                document.getElementById(`training-${tier}-activate`).checked = false;
                document.getElementById(`training-${tier}-students`).value = 5;
                document.getElementById(`training-${tier}-days`).value = 1;
                document.getElementById(`training-${tier}-students-value`).textContent = '5 students';
                document.getElementById(`training-${tier}-days-value`).textContent = '1 day';
                document.getElementById(`training-${tier}-students-cost`).textContent = `$${trainingPrices[tier].base}`;
                document.getElementById(`training-${tier}-total`).textContent = `$${trainingPrices[tier].base}`;
                document.getElementById(`training-${tier}-options`).style.display = 'none';
            } else if (product === 'musicvideo') {
                selections['musicvideo'] = { active: false, students: 15, recordingDays: 1, shootDays: 1 };
                document.getElementById('musicvideo-activate').checked = false;
                document.getElementById('musicvideo-students').value = 15;
                document.getElementById('musicvideo-recording').value = 1;
                document.getElementById('musicvideo-shoot').value = 1;
                document.getElementById('musicvideo-students-value').textContent = '15 students';
                document.getElementById('musicvideo-recording-value').textContent = '1 day';
                document.getElementById('musicvideo-shoot-value').textContent = '1 day';
                document.getElementById('musicvideo-recording-total').textContent = '$375';
                document.getElementById('musicvideo-shoot-total').textContent = '$450';
                document.getElementById('musicvideo-total').textContent = '$1,425';
                document.getElementById('musicvideo-options').style.display = 'none';
            }
            updateSummary();
        }

        function clearAll() {
            // Clear standard products
            ['eoy-highlights', 'day-highlights', 'formal-events', 'recap-website', 'pamphlets'].forEach(product => {
                selections[product].tiers = {};

                ['Entry', 'Basic', 'Standard', 'Premium'].forEach(tier => {
                    const el = document.getElementById(`qty-${product}-${tier}`);
                    if (el) el.textContent = '0';
                });

                document.querySelectorAll(`[data-product="${product}"]`).forEach(btn => {
                    btn.classList.remove('selected');
                });
            });

            // Clear productions
            selections['school-productions'].components = {};
            ['recording-basic', 'recording-standard', 'recording-premium', 'highlights-standard', 'highlights-premium', 'documentary', 'full-package'].forEach(id => {
                const el = document.getElementById(`qty-${id}`);
                if (el) {
                    el.textContent = '0';
                    el.closest('.production-option')?.classList.remove('selected');
                }
            });

            // Clear campaigns
            removeProduct('campaigns');

            // Clear sports
            removeProduct('sports');

            // Clear arts
            removeProduct('arts');

            // Clear photography
            removeProduct('photography');

            // Clear posters
            removeProduct('posters');

            // Clear training
            ['entry', 'basic', 'standard', 'premium'].forEach(tier => {
                removeProduct(`training-${tier}`);
            });

            // Clear music video
            removeProduct('musicvideo');

            // Clear web products & dept portal
            ['school-website', 'school-app', 'dept-portal'].forEach(product => {
                selections[product].tiers = {};
                ['Entry', 'Basic', 'Standard', 'Premium'].forEach(tier => {
                    const el = document.getElementById(`qty-${product}-${tier}`);
                    if (el) el.textContent = '0';
                });
                document.querySelectorAll(`[data-product="${product}"]`).forEach(btn => {
                    btn.classList.remove('selected');
                });
            });

            updateSummary();
        }

        // Close lightbox with escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });

// Staggered scroll reveal
function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = document.querySelectorAll('.product-card[data-product]');
    cards.forEach(card => card.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const card = entry.target;
            const grid = card.closest('.card-grid');
            if (!grid) return;
            const siblings = Array.from(grid.querySelectorAll('.reveal:not(.revealed)'));
            const visibleBatch = siblings.filter(sibling => {
                const rect = sibling.getBoundingClientRect();
                return rect.top < window.innerHeight;
            });

            visibleBatch.forEach((sibling, i) => {
                const delay = Math.min(i * 100, 300);
                sibling.style.transitionDelay = `${delay}ms`;
                sibling.classList.add('revealed');
            });

            observer.unobserve(card);
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

// Hero cinematic zoom pull
function initHeroZoom() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.getElementById('hero');
    if (!hero) return;
    const videoWrap = hero.querySelector('.hero__video-wrap');
    const heroContent = hero.querySelector('.hero__content');
    if (!videoWrap || !heroContent) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroHeight = hero.offsetHeight;

                if (scrollY < heroHeight) {
                    const progress = scrollY / heroHeight;
                    const scale = 1 - (progress * 0.15);
                    const opacity = 1 - (progress * 0.8);

                    videoWrap.style.transform = `scale(${scale})`;
                    heroContent.style.opacity = opacity;
                    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                } else {
                    videoWrap.style.transform = 'scale(0.85)';
                    heroContent.style.opacity = '0';
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initHeroZoom);

// Video clip mask - add class when video is playing
function initVideoClipMask() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.getElementById('hero');
    if (!hero) return;
    const video = hero.querySelector('.hero__video');
    if (!video) return;

    video.addEventListener('playing', () => {
        hero.classList.add('video-loaded');
    });
}

document.addEventListener('DOMContentLoaded', initVideoClipMask);

// Magnetic CTA buttons
function initMagneticButtons() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ('ontouchstart' in window) return;

    document.addEventListener('mousemove', (e) => {
        const buttons = document.querySelectorAll('.quote-sidebar__cta, .footer__cta-btn');
        buttons.forEach(btn => {
            const rect = btn.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distX = e.clientX - centerX;
            const distY = e.clientY - centerY;
            const dist = Math.sqrt(distX * distX + distY * distY);

            if (dist < 120) {
                const pull = (120 - dist) / 120;
                btn.style.transform = `translate(${distX * pull * 0.15}px, ${distY * pull * 0.15}px)`;
            } else {
                btn.style.transform = '';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initMagneticButtons);

// Parallax section headings
function initParallaxHeadings() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const headings = document.querySelectorAll('.section-heading');
    if (!headings.length) return;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                headings.forEach(heading => {
                    const rect = heading.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const progress = (window.innerHeight - rect.top) / (window.innerHeight + heading.offsetHeight);
                        heading.style.transform = `translateY(${(progress - 0.5) * -20}px)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initParallaxHeadings);

document.addEventListener('DOMContentLoaded', initScrollReveal);
