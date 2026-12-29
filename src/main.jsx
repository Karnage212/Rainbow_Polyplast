import './index.css';
import React, { useEffect, useState, useRef, useMemo, createContext, useContext } from 'react';
    import { createRoot } from 'react-dom/client';
    import { useScroll, useTransform, motion, MotionConfig, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
    import { BrowserRouter, HashRouter, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
    import htm from 'htm';
    import { PRODUCT_GROUPS, SITE_COPY, NECK_PAGES } from './data/content.js';
    import { GUIDE_PAGES } from './data/guides.js';
    import {
      TROUBLESHOOTING_CATEGORIES,
      TROUBLESHOOTING_CONTENT,
      TROUBLESHOOTING_ROUTE,
    } from './data/troubleshooting.js';
    import troubleshootingAliases from './data/troubleshootingAliases.json';
    import { COMPANY_INFO, SEO_ROUTES_BY_PATH, buildGraphForRoute } from './data/seoRoutes.js';
    const html = htm.bind(React.createElement);

    function setMetaTag(name, content, isProperty = false) {
      const attr = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    }

    function updateSEO(path) {
      const route = SEO_ROUTES_BY_PATH[path];
      if (!route) return;
      document.title = route.title;
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', route.canonical);
      setMetaTag('description', route.description);
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('og:url', route.canonical, true);
      setMetaTag('og:title', route.title, true);
      setMetaTag('og:description', route.description, true);
      setMetaTag('twitter:url', route.canonical);
      setMetaTag('twitter:title', route.title);
      setMetaTag('twitter:description', route.description);
      let schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(buildGraphForRoute(route));
    }
    const productGroups = PRODUCT_GROUPS;

    const i18nData = {
      en: {
        nav_home: "Home",
        nav_about: "About Us",
        nav_products: "Products",
        nav_sustainability: "Sustainability",
        nav_enquiry: "Enquiry",
        nav_view_catalog: "View Catalog",
        hero_tagline: "High-Performance PET Preforms",
        hero_title_1: "Precision Engineering.",
        hero_title_2: "Flawless Consistency.",
        hero_desc: SITE_COPY.global.hero_desc,
        company_profile: "Company Profile",
        about_title: SITE_COPY.about.h1,
        about_desc_1: SITE_COPY.global.about_desc_1,
        about_desc_2: SITE_COPY.global.about_desc_2,
        b2b_catalog: "B2B Product Catalog",
        sku_weight: "SKU / Weight",
        neck_finish: "Neck Finish",
        optimal_usage: "Optimal Bottle Usage",
        applications: "Applications",
        iv_aa: "Resin Quality",
        action: "Action",
        req_sample: "Request Sample",
        fast_track: "Fast-Track Verification",
        trial_box: "Rainbow Polypack Trial Sample Box",
        trial_desc: SITE_COPY.global.trial_desc,
        claim_kit: "📦 Claim Trial Sample Kit",
        custom_sol: "Need a Custom Solution?",
        tailored_engineering: "Tailored Preform Engineering",
        tailored_desc: "Don't see the exact specifications you need? We provide end-to-end custom preform engineering. From unique neck finishes and specific weights to custom color matching, our technical team can develop a solution tailored to your exact manufacturing requirements.",
        discuss_custom: "Consult Our Engineering Team",
        enquiry_title: "Submit an Enquiry",
        enquiry_desc: "Enter your procurement requirements to access our full technical catalog and receive a prioritized quotation from our engineering team.",
        download_tds: "Download TDS",
        footer_desc: SITE_COPY.global.footer_desc,
        quick_links: "Quick Links",
        headquarters: "Headquarters",
        privacy_policy: "Privacy Policy",
        terms_service: "Terms of Service",
        tds_modal_title: "Access TDS",
        tds_modal_desc: "Please provide your details to download the Technical Data Sheet.",
        tds_error: "All fields are required to access the Technical Data Sheet.",
        tds_unlock: "Request TDS via WhatsApp",
        form_name: "Full Name",
        form_company: "Company Name",
        form_email: "Work Email",
        form_state: "State / Region",
        select_state: "Select State",
        form_city: "City / Hub",
        select_city: "Select City",
        specify_city: "Specify City",
        city_error: "Please specify your city.",
        product_interest: "Product Interest",
        monthly_volume: "Estimated Monthly Volume",
        brand_name: "RAINBOW POLYPACK",
        submit_enquiry: "Request a Technical Quote",
        qc_commitment: "Quality Assurance Commitment",
        qc_protocol_title: "Strict Quality Protocol",
        qc_protocol_desc: "Every batch goes through consistent quality checks to support smooth performance on high-speed blowing lines.",
        qc_structural_title: "Routine Quality Checks",
        qc_structural_desc: "Preform batches are reviewed for clean gate finish, visual clarity, and overall structural consistency before packing.",
        qc_optical_title: "Polariscope & Thickness Checks",
        qc_optical_desc: "Polariscope inspection and wall-thickness checks help catch internal stress and uneven material distribution early.",
        qc_dim_title: "Consistent Tooling Control",
        qc_dim_desc: "100% hot runner moulds help maintain repeatable neck finish geometry and dependable closure fit across production runs.",
        why_partner: "Why Partner With Us",
        startup_agility_title: "The Lean Manufacturing Advantage",
        startup_agility_desc: "We operate on advanced lean manufacturing principles, eliminating legacy bureaucracy. Experience rapid turnarounds, dynamic MOQs, and direct access to our technical engineering team for optimized production scaling.",
        dispatch_title: "48-Hour Sample Dispatch",
        dispatch_desc: "Test our preforms on your lines immediately. We guarantee lightning-fast sample dispatch without multi-week legacy sales cycles.",
        moq_title: "Dynamic & Pilot-Friendly MOQs",
        moq_desc: "Whether you are a growing craft beverage brand or launching a pilot product line, our agile production runs are tailored to your scaling needs.",
        consultation_title: "Direct Technical Consultation",
        consultation_desc: "Bypass bureaucratic sales reps. Speak directly with our founding engineering team to solve your specific blowing and packaging challenges.",
        apps_15g: "Edible Oils, Syrups, Honey, Soy Sauce",
        apps_24g: "Edible Oils, Syrups, Honey, Soy Sauce",
        apps_26g: "Edible Oils, Syrups, Honey, Soy Sauce",
        show_less: "Show Less",
        view_all: "View All",
        profile_title: "CTC 29/21mm Profile",
        bottle_usage: "Bottle Usage",
        iv_level: "IV (Intrinsic Viscosity)",
        aa_level: "Resin Grade",
        resin_type: "Resin",
        home_scroll_desc: "Engineered for high-speed automated blowing lines, ensuring flawless production.",
        home_scroll_neck: "Precision Neck Finishes",
        home_scroll_hot_runner: "100% Hot Runner Systems",
        home_scroll_blow_up: "Blow-Up Ratio Perfection",
        home_scroll_blow_up_desc: "Consistent material distribution supports reliable bottle strength and clear finish.",
        home_scroll_explore: "Scroll to Explore",
        home_scroll_catalog: "View Catalog"
      }
    };

    const LanguageContext = createContext();
    const useLanguage = () => useContext(LanguageContext);

    const LanguageProvider = ({ children }) => {
      const t = (key) => i18nData.en[key] || key;
      return html`
        <${LanguageContext.Provider} value=${{ lang: 'en', t }}>
          ${children}
        <//>
      `;
    };
    function MagneticButton({ children, className, onClick, type = "button", ...props }) {
      return html`
        <${motion.button}
          type=${type}
          onClick=${onClick}
          whileHover=${{ scale: 1.03, y: -2 }}
          whileTap=${{ scale: 0.97 }}
          transition=${{ type: "spring", stiffness: 400, damping: 17 }}
          className=${className}
          aria-label=${props['aria-label'] || props.ariaLabel || undefined}
        >
          ${children}
        <//>
      `;
    }
    function MagneticLink({ children, className, to }) {
      return html`
        <${Link} to=${to} className="inline-block">
          <${motion.div}
            whileHover=${{ scale: 1.03, y: -2 }}
            whileTap=${{ scale: 0.97 }}
            transition=${{ type: "spring", stiffness: 400, damping: 17 }}
            className=${className}
          >
            ${children}
          <//>
        <//>
      `;
    }

    
    function RevealText({ children, className = "", delay = 0 }) {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return html`<div className=${className}>${children}</div>`;
      return html`
        <${motion.div}
          initial=${{ opacity: 0, y: 15 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, amount: 0.2 }}
          transition=${{ duration: 0.6, delay: delay, ease: "easeOut" }}
          className=${className}
        >
          ${children}
        </${motion.div}>
      `;
    }

    function SectionHeaderReveal({ children }) {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return html`<div className="mb-6 relative w-full flex justify-center">${children}</div>`;

      const container = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.05, delayChildren: 0.1 }
        }
      };
      
      const tile = {
        hidden: { opacity: 0, scale: 0.5 },
        visible: { opacity: [0, 1, 0], scale: [0.5, 1, 0.5], transition: { duration: 0.5 } }
      };

      return html`
        <div className="relative mb-6 flex flex-col items-center justify-center overflow-visible">
          <${motion.div} variants=${container} initial="hidden" whileInView="visible" viewport=${{ once: true, amount: 0.2 }} className="absolute inset-0 flex items-center justify-center gap-2 pointer-events-none z-0 mt-6">
            ${[1,2,3,4,5].map(i => html`
              <${motion.div} key=${i} variants=${tile} className="w-5 h-5 opacity-15 border-2 border-brand-green/50 rounded-sm" />
            `)}
          <//>
          <div className="relative z-10 w-full text-center flex justify-center">
            ${children}
          </div>
        </div>
      `;
    }

    function TypewriterReveal({ text, delay = 0 }) {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return html`<span>${text}</span>`;

      return html`
        <${motion.span}
          initial=${{ opacity: 0, y: 12 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, amount: 0.3 }}
          transition=${{ duration: 0.45, delay, ease: "easeOut" }}
          className="inline-block"
        >
          ${text}
        </${motion.span}>
      `;
    }

    function TiltCard({ children, className, style = {} }) {

      const ref = useRef(null);
      const x = useMotionValue(0);
      const y = useMotionValue(0);
      const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
      const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
      const [position, setPosition] = useState({ x: 0, y: 0 });
      const [opacity, setOpacity] = useState(0);
      const rafRef = useRef(null);
      const handleMouseMove = (e) => {
        if (!ref.current) return;
        const clientX = e.clientX;
        const clientY = e.clientY;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          if (!ref.current) return;
          const rect = ref.current.getBoundingClientRect();
          const width = rect.width;
          const height = rect.height;
          const mouseX = clientX - rect.left;
          const mouseY = clientY - rect.top;
          x.set(mouseX / width - 0.5);
          y.set(mouseY / height - 0.5);
          setPosition({ x: mouseX, y: mouseY });
        });
      };
      const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setOpacity(0);
      };
      return html`
        <div className="relative group w-full h-full" onMouseEnter=${() => setOpacity(1)} onMouseLeave=${handleMouseLeave} onMouseMove=${handleMouseMove}>
          <div
            className="absolute inset-0 rounded-[inherit] z-0 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
            style=${{
              background: 'linear-gradient(90deg, #49326B, #039544, #FEF111, #E5332E, #49326B)',
              backgroundSize: '200% 100%',
              animation: opacity > 0 ? 'rainbow-sweep 4s linear infinite' : 'none'
            }}
          ></div>
          <${motion.div}
            ref=${ref}
            style=${style}
            className=${"relative z-10 bg-white/85 backdrop-blur-sm shadow-[0_8px_32px_rgba(11,11,12,0.08)] border border-white/40 overflow-hidden h-full " + className.replace('h-full', '')}
          >
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0 rounded-[inherit]"
              style=${{
                opacity,
                background: 'radial-gradient(600px circle at ' + position.x + 'px ' + position.y + 'px, rgba(255,255,255,0.7), transparent 50%)'
              }}
            ></div>
            <div className="relative z-10 w-full h-full flex flex-col">
              ${children}
            </div>
          <//>
        </div>
      `;
    }
    function Footer() {
      const { t } = useLanguage();
      return html`
        <footer className="bg-brand-black text-slate-300 py-24 relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-4">
                <div className="flex items-center mb-8 relative">
                  <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full scale-150 pointer-events-none"></div>
                  <img src="/assets/optimized/logo-full.webp" width="1000" height="279" loading="lazy" className="w-48 md:w-56 h-auto object-contain drop-shadow-md relative z-10" alt="Rainbow Polypack Logo" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                </div>
                <p className="text-slate-300 mb-8 max-w-md leading-relaxed text-base md:text-lg font-medium">
                  ${t("footer_desc")}
                </p>
                <div className="flex space-x-4">
                  <a aria-label="LinkedIn Profile" href="https://www.linkedin.com/company/rainbow-polypack/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-white transition-colors cursor-pointer text-slate-300">
                    <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                  <a aria-label="Instagram Profile" href="https://www.instagram.com/rainbowpolypack/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-white transition-colors cursor-pointer text-slate-300">
                    <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a aria-label="X Twitter Profile" href="https://x.com/Rainbowpolypack" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-white transition-colors cursor-pointer text-slate-300">
                    <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                </div>
              </div>
              <div className="md:col-span-2">
                <h3 className="text-base md:text-lg font-extrabold text-white uppercase tracking-wider mb-6">${t("quick_links")}</h3>
                <ul className="space-y-3 text-base font-medium text-slate-300">
                  <li><${Link} to="/" onClick=${() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-brand-green transition-colors">${t("nav_home")}<//></li>
                  <li><${Link} to="/about" className="hover:text-brand-green transition-colors">${t("nav_about")}<//></li>
                  <li><${Link} to="/products" className="hover:text-brand-green transition-colors">${t("nav_products")}<//></li>
                  <li><${Link} to="/sustainability" className="hover:text-brand-green transition-colors">Sustainability<//></li>
                  <li><${Link} to="/manufacturing" className="hover:text-brand-green transition-colors">Manufacturing<//></li>
                  <li><${Link} to="/enquiry" className="hover:text-brand-green transition-colors">${t("nav_enquiry")}<//></li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-base md:text-lg font-extrabold text-white uppercase tracking-wider mb-6">Product Series</h3>
                <ul className="space-y-3 text-sm md:text-base font-medium text-slate-300">
                  <li><${Link} to="/ctc-29-21mm-preforms" className="hover:text-brand-green transition-colors">CTC 29/21mm Preforms<//></li>
                  <li><${Link} to="/26-22-short-neck-preforms" className="hover:text-brand-green transition-colors">26/22 Short Neck Preforms<//></li>
                  <li><${Link} to="/82mm-wide-mouth-preforms" className="hover:text-brand-green transition-colors">82mm Wide-Mouth Preforms<//></li>
                  <li><${Link} to="/73mm-wide-mouth-preforms" className="hover:text-brand-green transition-colors">73mm Wide-Mouth Preforms<//></li>
                  <li><${Link} to="/ctc-29-21mm-hdpe-caps" className="hover:text-brand-green transition-colors">CTC 29/21mm HDPE Caps<//></li>
                </ul>
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mt-7 mb-3">Guides</h3>
                <ul className="space-y-2 text-sm font-medium text-slate-300">
                  <li><${Link} to="/edible-oil-pet-preforms" className="hover:text-brand-green transition-colors">Edible Oil Preforms Guide<//></li>
                  <li><${Link} to="/rpet-preforms-india" className="hover:text-brand-green transition-colors">rPET & EPR Guide<//></li>
                  <li><${Link} to="/pet-preform-weight-guide" className="hover:text-brand-green transition-colors">Preform Weight & Neck Guide<//></li>
                  <li><${Link} to=${TROUBLESHOOTING_ROUTE} className="hover:text-brand-green transition-colors">Troubleshooting<//></li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-base md:text-lg font-extrabold text-white uppercase tracking-wider mb-6">${t("headquarters")}</h3>
                <ul className="space-y-4 text-base md:text-lg font-medium text-slate-300">
                  <li className="flex items-start group">
                    <svg className="w-5 h-5 mr-3 text-brand-green shrink-0 mt-1" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-sm mb-1 tracking-wide">Head Office</span>
                      <a href="https://maps.google.com/?q=Salister+Bodakdev+Ahmedabad" target="_blank" rel="noopener noreferrer" className="text-sm group-hover:text-white transition-colors leading-relaxed text-slate-300">
                        A/602, Salister, Bh. Rajpath Club,<br/>Rajpath-Rangoli Road, Bodakdev,<br/>Ahmedabad-380054, Gujarat
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start group mt-5">
                    <svg className="w-5 h-5 mr-3 text-brand-green shrink-0 mt-1" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-sm mb-1 tracking-wide">Manufacturing Unit</span>
                      <a href="https://www.google.com/maps/search/?api=1&query=Dharti+Apollo+Industrial+Park+Chhatral+Kalol+Gandhinagar+Gujarat+382729" target="_blank" rel="noopener noreferrer" className="text-sm group-hover:text-white transition-colors leading-relaxed text-slate-300">
                        Plot No. B-1/1,<br/>Dharti Apollo Industrial Park, Chhatral,<br/>Gandhinagar, Gujarat - 382729
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center group cursor-pointer">
                    <a href="mailto:info@rainbowpolypack.com" target="_blank" rel="noopener noreferrer" className="flex items-center group cursor-pointer text-slate-300" aria-label="Email info@rainbowpolypack.com">
                      <svg className="w-5 h-5 mr-3 text-brand-green" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      <span className="group-hover:text-white transition-colors">info@rainbowpolypack.com</span>
                    </a>
                  </li>
                  <li className="flex items-center group cursor-pointer">
                    <a href="https://wa.me/918735817667" target="_blank" rel="noopener noreferrer" className="flex items-center group cursor-pointer text-slate-300" aria-label="Contact Phone and WhatsApp">
                      <svg className="w-5 h-5 mr-3 text-brand-green" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      <span className="group-hover:text-white transition-colors">+91 87358 17667</span>
                    </a>
                  </li>
                  <li className="flex items-center group cursor-pointer">
                    <a href="https://share.google/04f4z2t1hMWEV6C8B" target="_blank" rel="noopener noreferrer" className="flex items-center group cursor-pointer text-slate-300 text-sm" aria-label="Rainbow Polypack on Google Business Profile">
                      <svg className="w-5 h-5 mr-3 text-brand-green shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      <span className="group-hover:text-white transition-colors">View on Google Business</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-16">
              <div className="h-px w-full brand-hairline opacity-45" aria-hidden="true"></div>
              <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-slate-300">
                <p>© ${new Date().getFullYear()} Rainbow Polypack. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <${Link} to="/privacy" className="hover:text-white transition-colors cursor-pointer">${t("privacy_policy")}<//>
                  <${Link} to="/terms" className="hover:text-white transition-colors cursor-pointer">${t("terms_service")}<//>
                </div>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
    function ScrollProgressBar() {
      const { scrollYProgress } = useScroll();
      const scaleX = useSpring(scrollYProgress, {
        stiffness: 280,
        damping: 36,
        restDelta: 0.001,
      });
      return html`
        <${motion.div}
          aria-hidden="true"
          className="no-print pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] origin-left brand-hairline will-change-transform"
          style=${{ scaleX }}
        />
      `;
    }

    function CustomCursor() {
      const [isVisible, setIsVisible] = useState(false);
      const [isHovering, setIsHovering] = useState(false);
      const [isPressed, setIsPressed] = useState(false);
      const isVisibleRef = useRef(false);
      const isHoveringRef = useRef(false);
      const cursorX = useMotionValue(-100);
      const cursorY = useMotionValue(-100);
      const ringX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
      const ringY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

      useEffect(() => {
        const isDesktopFinePointer = () =>
          window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;

        const moveCursor = (e) => {
          if (!isDesktopFinePointer()) {
            if (isVisibleRef.current) {
              isVisibleRef.current = false;
              setIsVisible(false);
            }
            return;
          }
          cursorX.set(e.clientX);
          cursorY.set(e.clientY);
          if (!isVisibleRef.current) {
            isVisibleRef.current = true;
            setIsVisible(true);
          }
          const hovering = Boolean(e.target?.closest?.('a, button, select, input, textarea, [role="tab"], .cursor-pointer'));
          if (hovering !== isHoveringRef.current) {
            isHoveringRef.current = hovering;
            setIsHovering(hovering);
          }
        };
        const handleDown = () => setIsPressed(true);
        const handleUp = () => setIsPressed(false);
        const handleMouseLeave = () => {
          isVisibleRef.current = false;
          setIsVisible(false);
          setIsPressed(false);
        };
        const handleMouseEnter = () => {
          if (isDesktopFinePointer()) {
            isVisibleRef.current = true;
            setIsVisible(true);
          }
        };
        const handleResize = () => {
          if (!isDesktopFinePointer()) {
            isVisibleRef.current = false;
            isHoveringRef.current = false;
            setIsVisible(false);
            setIsHovering(false);
            setIsPressed(false);
          }
        };
        window.addEventListener('pointermove', moveCursor, { passive: true });
        window.addEventListener('pointerdown', handleDown, { passive: true });
        window.addEventListener('pointerup', handleUp, { passive: true });
        window.addEventListener('resize', handleResize);
        window.addEventListener('blur', handleMouseLeave);
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);
        document.documentElement.addEventListener('mouseenter', handleMouseEnter);
        return () => {
          window.removeEventListener('pointermove', moveCursor);
          window.removeEventListener('pointerdown', handleDown);
          window.removeEventListener('pointerup', handleUp);
          window.removeEventListener('resize', handleResize);
          window.removeEventListener('blur', handleMouseLeave);
          document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
          document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
        };
      }, []);

      const ringScale = isPressed ? 0.85 : (isHovering ? 1.45 : 1);

      return html`
        <div className="no-print hidden lg:block pointer-events-none z-[100] fixed inset-0">
          <${motion.div}
            className="w-2 h-2 bg-white mix-blend-difference rounded-full fixed top-0 left-0 -ml-1 -mt-1 will-change-transform"
            style=${{
              x: cursorX,
              y: cursorY,
              opacity: isVisible ? 1 : 0,
            }}
          />
          <${motion.div}
            className="w-8 h-8 cursor-brand-ring fixed top-0 left-0 -ml-4 -mt-4 will-change-transform"
            style=${{
              x: ringX,
              y: ringY,
              opacity: isVisible ? (isHovering ? 0.95 : 0.72) : 0,
            }}
            animate=${{ scale: ringScale }}
            transition=${{ type: 'spring', stiffness: 460, damping: 30, mass: 0.35 }}
          />
        </div>
      `;
    }
    function Navbar() {
      const { t } = useLanguage();
      const [isOpen, setIsOpen] = useState(false);
      const [productsOpen, setProductsOpen] = useState(false);
      const [scrolled, setScrolled] = useState(false);
      const productsMenuRef = useRef(null);
      const location = useLocation();

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      // Always close menus immediately on route change
      useEffect(() => {
        setProductsOpen(false);
        setIsOpen(false);
      }, [location.pathname, location.search]);

      // Close dropdown & mobile menu on Escape or click outside
      useEffect(() => {
        const handleKeyDown = (e) => {
          if (e.key === 'Escape') {
            setProductsOpen(false);
            setIsOpen(false);
          }
        };
        const handlePointerDown = (e) => {
          if (productsMenuRef.current && !productsMenuRef.current.contains(e.target)) {
            setProductsOpen(false);
          }
        };
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handlePointerDown);
        return () => {
          document.removeEventListener('keydown', handleKeyDown);
          document.removeEventListener('mousedown', handlePointerDown);
        };
      }, []);

      const closeProductsMenu = (e) => {
        setProductsOpen(false);
        if (e && e.currentTarget && typeof e.currentTarget.blur === 'function') {
          e.currentTarget.blur();
        }
        window.scrollTo(0, 0);
      };

      const links = [
        { path: '/', label: t("nav_home") },
        { path: '/about', label: t("nav_about") },
        { path: '/products', label: "Products" },
        { path: '/sustainability', label: "Sustainability" },
        { path: '/manufacturing', label: "Manufacturing" },
        { path: TROUBLESHOOTING_ROUTE, label: "Troubleshooting" }
      ];

      const isProductActive = location.pathname === '/products' || productGroups.some(g => g.path === location.pathname);

      return html`
        <header className=${`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md border-b border-slate-200 py-2' : 'bg-white/90 py-3'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-6 xl:px-8 flex items-center justify-between min-h-[3.5rem] md:min-h-[4.25rem] gap-4">
            <${Link}
              to="/"
              onClick=${() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Rainbow Polypack Home"
              className="cursor-pointer transition-transform duration-300 hover:scale-[1.02] shrink-0"
            >
              <img src="/assets/optimized/logo-full.webp" width="1000" height="279" className=${`hidden md:block w-auto object-contain transition-all duration-300 ${scrolled ? 'h-9' : 'h-10 xl:h-12'}`} alt="Rainbow Polypack Logo" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
              <img src="/assets/optimized/icon-rp-256.webp" width="256" height="162" className=${`block md:hidden w-auto object-contain transition-all duration-300 ${scrolled ? 'h-9' : 'h-11'}`} alt="Rainbow Polypack Logo" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
            <//>

            <!-- Desktop Inline Links -->
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">
              ${links.map(link => {
                const isActive = link.path === '/products'
                  ? isProductActive
                  : (link.path === '/' ? location.pathname === '/' : location.pathname === link.path);
                if (link.path === '/products') {
                  return html`
                    <div
                      key=${link.path}
                      ref=${productsMenuRef}
                      className="relative py-2 shrink-0"
                      onMouseEnter=${() => setProductsOpen(true)}
                      onMouseLeave=${() => setProductsOpen(false)}
                      onBlur=${(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                          setProductsOpen(false);
                        }
                      }}
                    >
                      <${Link}
                        to="/products"
                        onClick=${closeProductsMenu}
                        aria-haspopup="menu"
                        aria-expanded=${productsOpen}
                        className=${`relative inline-flex items-center gap-1 text-xs xl:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${isActive ? 'text-brand-green' : 'text-slate-800 hover:text-slate-900'}`}
                      >
                        ${link.label}
                        <svg className=${`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`} aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                        <div className=${`absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-full bg-brand-green' : (productsOpen ? 'w-full bg-gradient-to-r from-[#49326B] via-[#039544] to-[#fef111]' : 'w-0')}`}></div>
                      <//>
                      <div
                        role="menu"
                        className=${`absolute left-0 top-full pt-2 w-64 transition-all duration-150 z-50 ${productsOpen ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible -translate-y-1 pointer-events-none'}`}
                      >
                        <div className="bg-white border border-slate-200 rounded-xl shadow-2xl py-2">
                          ${productGroups.map(g => html`
                            <${Link} role="menuitem" key=${g.id} to=${g.path} onClick=${closeProductsMenu} className="block px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-green">
                              ${g.name}
                            <//>
                          `)}
                          <${Link} role="menuitem" to="/products" onClick=${closeProductsMenu} className="block px-4 py-2.5 mt-1 text-sm font-extrabold text-brand-black hover:bg-slate-50 hover:text-brand-green border-t border-slate-100">
                            All Products
                          <//>
                        </div>
                      </div>
                    </div>
                  `;
                }
                return html`
                <${Link}
                  key=${link.path}
                  to=${link.path}
                  onClick=${() => { setProductsOpen(false); window.scrollTo(0, 0); }}
                  className=${`group relative text-xs xl:text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${isActive ? 'text-brand-green' : 'text-slate-800 hover:text-slate-900'}`}
                >
                  ${link.label}
                  <div className=${`absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-full bg-brand-green' : 'w-0 group-hover:w-full bg-gradient-to-r from-[#49326B] via-[#039544] to-[#fef111]'}`}></div>
                <//>
              `})}
              <${Link} 
                to="/enquiry" 
                onClick=${() => { setProductsOpen(false); window.scrollTo(0, 0); }}
                className="bg-brand-green text-white rounded-lg px-4 xl:px-6 py-2 xl:py-2.5 font-bold text-xs xl:text-sm tracking-wider uppercase whitespace-nowrap hover:bg-white hover:text-brand-green transition-all shadow-lg shadow-brand-green/30 border border-transparent hover:border-brand-green shrink-0"
              >
                ${t("nav_enquiry")}
              <//>
            </nav>

            <!-- Mobile & Tablet Burger Menu -->
            <div className="flex lg:hidden items-center gap-4">
              <${Link} 
                to="/enquiry" 
                onClick=${() => { setIsOpen(false); window.scrollTo(0, 0); }}
                className="bg-brand-green text-white rounded-lg px-4 py-2 font-bold text-xs tracking-wider uppercase shadow-sm"
              >
                Enquire
              <//>
              <button
                type="button"
                onClick=${() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
                aria-expanded=${isOpen}
                className="text-slate-800 p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d=${isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                </svg>
              </button>
            </div>
          </div>
          <${ScrollProgressBar} />
        </header>

        <!-- Mobile Open Menu Dropdown -->
        <${AnimatePresence}>
          ${isOpen && html`
            <div key="mobile-backdrop" onClick=${() => setIsOpen(false)} className="fixed inset-0 z-[45] lg:hidden bg-black/20" aria-hidden="true"></div>
          `}
          ${isOpen && html`
            <${motion.div}
              key="mobile-drawer"
              initial=${{ opacity: 0, y: -10 }}
              animate=${{ opacity: 1, y: 0 }}
              exit=${{ opacity: 0, y: -10 }}
              className="fixed top-[72px] left-4 right-4 z-[50] lg:hidden bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl max-h-[80vh] overflow-y-auto"
            >
              <nav aria-label="Mobile" className="p-4 space-y-1">
                ${links.map(link => {
                  const isActive = link.path === '/products'
                    ? isProductActive
                    : (link.path === '/' ? location.pathname === '/' : location.pathname === link.path);
                  return html`
                  <div key=${link.path}>
                    <${Link}
                      to=${link.path}
                      onClick=${() => { setIsOpen(false); window.scrollTo(0, 0); }}
                      className=${`block px-4 py-3 rounded-lg text-sm font-bold transition-colors ${isActive ? 'bg-brand-green/10 text-brand-green' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      ${link.label}
                    <//>
                    ${link.path === '/products' && html`
                      <div className="pl-6 pb-2 space-y-1">
                        ${productGroups.map(g => html`
                          <${Link}
                            key=${g.id}
                            to=${g.path}
                            onClick=${() => { setIsOpen(false); window.scrollTo(0, 0); }}
                            className="block px-3 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-brand-green hover:bg-slate-50"
                          >
                            ${g.shortName}
                          <//>
                        `)}
                        <${Link}
                          to="/products"
                          onClick=${() => { setIsOpen(false); window.scrollTo(0, 0); }}
                          className="block px-3 py-1.5 rounded-md text-xs font-extrabold text-brand-black hover:text-brand-green hover:bg-slate-50 border-t border-slate-100 mt-1 pt-2"
                        >
                          All Products
                        <//>
                      </div>
                    `}
                  </div>
                `})}
              </nav>
            <//>
          `}
        <//>
      `;
    }

    function Home() {
      const { t } = useLanguage();
      const mobileVideoRef = useRef(null);
      const videoSectionRef = useRef(null);
      const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
      const { scrollY } = useScroll();
      const videoParallax = useTransform(scrollY, [0, 1000], ['0%', '15%']);
      const [openGroupId, setOpenGroupId] = useState(null);
      const [openFaqIdx, setOpenFaqIdx] = useState(0);
      const waKitText = encodeURIComponent("Hello Rainbow Polypack Team, I am interested in claiming the Rainbow Polypack Trial Sample Box (CTC 29/21mm set: 5 pcs each of 15g, 22.5g, 24g, 26g).");
      const waKitLink = `https://wa.me/918735817667?text=${waKitText}`;

      useEffect(() => {
        window.scrollTo(0, 0);
        updateSEO("/");
      }, []);

      useEffect(() => {
        if (typeof window === 'undefined') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = Boolean(navigator.connection && navigator.connection.saveData);
        if (reduced || saveData) return;

        const el = videoSectionRef.current;
        if (!el || !('IntersectionObserver' in window)) {
          setShouldLoadVideo(true);
          return;
        }
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setShouldLoadVideo(true);
              observer.disconnect();
            }
          },
          { rootMargin: '800px 0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
      }, []);

      useEffect(() => {
        if (!shouldLoadVideo) return;
        const tryPlay = () => {
          const v = mobileVideoRef.current;
          if (v && v.paused) {
            v.play().catch(() => {});
          }
        };
        tryPlay();
        window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
        window.addEventListener('click', tryPlay, { once: true, passive: true });
        return () => {
          window.removeEventListener('touchstart', tryPlay);
          window.removeEventListener('click', tryPlay);
        };
      }, [shouldLoadVideo]);

      return html`
        <div className="bg-slate-50 w-full font-sans text-slate-900">
          
          <!-- Clean & Airy Hero Section (immediate first-paint visibility for LCP) -->
          <div className="relative pt-32 pb-16 md:pt-40 md:pb-40 px-6 max-w-7xl mx-auto text-center flex flex-col items-center justify-center min-h-[50vh] z-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-800 tracking-tight mb-8 leading-[1.1] drop-shadow-sm">
              ${SITE_COPY.home.h1Line1}
              <br className="hidden md:block" />
              ${" " + SITE_COPY.home.h1Line2}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              ${SITE_COPY.home.lead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <${motion.div} whileHover=${{ scale: 1.05 }} whileTap=${{ scale: 0.95 }} className="w-full sm:w-auto">
                <${Link} to="/enquiry" className="px-8 py-4 bg-brand-green text-white rounded-lg font-bold text-base hover:bg-white hover:text-brand-green transition-all shadow-lg shadow-brand-green/30 border border-transparent hover:border-brand-green flex items-center justify-center w-full h-full">
                  Request a Technical Quote
                <//>
              <//>
              <${motion.div} whileHover=${{ scale: 1.05 }} whileTap=${{ scale: 0.95 }} className="w-full sm:w-auto">
                <${Link} to="/ctc-29-21mm-preforms" className="px-8 py-4 bg-white/90 text-slate-800 border border-slate-200 rounded-lg font-bold text-base hover:bg-white transition-all shadow-sm flex items-center justify-center cursor-pointer w-full h-full">
                  Explore CTC 29/21mm
                <//>
              <//>
            </div>
          </div>

          <!-- Cinematic Immersive Parallax Video Transition -->
          <div ref=${videoSectionRef} className="relative w-full min-h-screen overflow-hidden">
            <${motion.div} 
              style=${{ y: videoParallax, transform: 'translateZ(0)' }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              <video 
                ref=${mobileVideoRef}
                src=${shouldLoadVideo ? "/assets/mobile-bg.mp4" : undefined}
                muted 
                autoPlay 
                loop 
                playsInline 
                disablePictureInPicture
                preload=${shouldLoadVideo ? "auto" : "none"}
                poster="/assets/frames/preform_mould_frames_1080p_webp/fram00001.webp"
                aria-hidden="true"
                className="w-full h-full object-cover"
                style=${{ pointerEvents: 'none' }}
              ></video>
            <//>
              
            <!-- Clean Fade Overlays -->
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none z-10"></div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none z-10"></div>
            
            <!-- KPI Enterprise Ribbon -->
            <div className="absolute bottom-0 left-0 right-0 z-20 w-full">
              <div className="max-w-7xl mx-auto px-6 pb-8 md:pb-12">
                <div className="bg-black/65 backdrop-blur-sm border border-white/15 rounded-2xl p-6 flex flex-wrap justify-center md:justify-between items-center shadow-2xl gap-4">
                  <div className="flex-1 min-w-[150px] text-center md:text-left border-r border-white/10 last:border-0 px-4 md:pl-0 md:pr-4 transition-all duration-300 hover:scale-105 cursor-default group">
                    <p className="text-white font-black text-xl md:text-2xl drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">100%</p>
                    <p className="text-slate-100 text-xs uppercase tracking-widest font-bold drop-shadow-sm">Virgin PET</p>
                  </div>
                  <div className="flex-1 min-w-[150px] text-center md:text-left border-r border-white/10 last:border-0 px-4 transition-all duration-300 hover:scale-105 cursor-default group">
                    <p className="text-white font-black text-xl md:text-2xl drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">±0.15g</p>
                    <p className="text-slate-100 text-xs uppercase tracking-widest font-bold drop-shadow-sm">Tolerance</p>
                  </div>
                  <div className="flex-1 min-w-[150px] text-center md:text-left border-r border-white/10 last:border-0 px-4 transition-all duration-300 hover:scale-105 cursor-default group">
                    <p className="text-white font-black text-xl md:text-2xl drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">48h</p>
                    <p className="text-slate-100 text-xs uppercase tracking-widest font-bold drop-shadow-sm">Dispatch</p>
                  </div>
                  <div className="flex-1 min-w-[150px] text-center md:text-left px-4 transition-all duration-300 hover:scale-105 cursor-default group">
                    <p className="text-white font-black text-xl md:text-2xl drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">100%</p>
                    <p className="text-slate-100 text-xs uppercase tracking-widest font-bold drop-shadow-sm">Hot Runner</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Interactive Showcase: Anatomy of Precision -->
          <div className="cv-auto bg-slate-50 w-full py-24 md:py-32 relative overflow-hidden">
            <!-- Full-bleed radial rainbow glow (fades completely before viewport edges on all screen sizes) -->
            <div
              className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-0"
              style=${{ background: 'radial-gradient(ellipse 48% 36% at 50% 45%, rgba(73,50,107,0.7) 0%, rgba(3,149,68,0.55) 36%, rgba(254,241,17,0.28) 66%, transparent 100%)' }}
            ></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16 md:mb-24">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight"><${TypewriterReveal} text="Anatomy of Precision" /></h2>
                <p className="text-slate-700 text-lg max-w-2xl mx-auto">Built for smooth operation on high-speed blowing lines. Review the technical highlights below.</p>
              </div>
              
              <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row md:justify-center md:items-center mt-12 md:mt-24 mb-12 md:mb-24 min-h-[70vh] md:min-h-[85vh]">
                
                <${motion.div} 
                  className="relative z-10 h-[75vh] md:h-[85vh] w-auto mb-4 md:mb-0 origin-center will-change-transform flex justify-center items-center pointer-events-none" 
                  animate=${{ y: [-8, 8, -8], z: 0 }}
                  transition=${{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                  <img 
                    decoding="async"
                    loading="lazy"
                    src="/assets/optimized/pet-preform-hero.webp" 
                    alt=${SITE_COPY.global.anatomy_img_alt} 
                    width="1400"
                    height="781"
                    className="h-full w-auto object-contain scale-[2.97] md:scale-100" 
                  />
                <//>
                
                <div className="flex flex-col gap-6 w-full px-4 md:absolute md:inset-0 md:w-full md:h-full md:px-0 md:pointer-events-none">
                  <!-- Card 1: Neck -->
                  <${motion.div} 
                    initial=${{ opacity: 0, y: 30 }}
                    whileInView=${{ opacity: 1, y: 0 }}
                    viewport=${{ once: true, amount: 0.3 }}
                    transition=${{ duration: 0.6, ease: "easeOut" }}
                    className="relative md:absolute md:top-[10%] md:left-[15%] z-20 w-full md:w-72 md:pointer-events-auto"
                  >
                    <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-6 border-l-4 border-brand-green transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] cursor-default">
                      <p className="font-bold text-lg md:text-xl mb-1 text-slate-900">Precision Threading</p>
                      <p className="text-sm text-slate-700">Flawless sealing and capping consistency.</p>
                    </div>
                  <//>

                  <!-- Card 2: Body -->
                  <${motion.div} 
                    initial=${{ opacity: 0, y: 30 }}
                    whileInView=${{ opacity: 1, y: 0 }}
                    viewport=${{ once: true, amount: 0.3 }}
                    transition=${{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                    className="relative md:absolute md:top-[45%] md:right-[15%] z-20 w-full md:w-72 md:pointer-events-auto"
                  >
                    <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-6 border-l-4 border-brand-yellow transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] cursor-default">
                      <p className="font-bold text-lg md:text-xl mb-1 text-slate-900">100% Virgin PET</p>
                      <p className="text-sm text-slate-700">Clear finish for food and beverage packaging.</p>
                    </div>
                  <//>

                  <!-- Card 3: Base -->
                  <${motion.div} 
                    initial=${{ opacity: 0, y: 30 }}
                    whileInView=${{ opacity: 1, y: 0 }}
                    viewport=${{ once: true, amount: 0.3 }}
                    transition=${{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                    className="relative md:absolute md:bottom-[10%] md:left-[15%] z-20 w-full md:w-72 md:pointer-events-auto"
                  >
                    <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-6 border-l-4 border-brand-red transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] cursor-default">
                      <p className="font-bold text-lg md:text-xl mb-1 text-slate-900">Clean Gate Finish</p>
                      <p className="text-sm text-slate-700">Hot runner injection for consistent clarity.</p>
                    </div>
                  <//>
                </div>
              </div>
            </div>
          </div>

          <!-- Our Core Portfolio -->
          <div className="cv-auto bg-white w-full py-16 md:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight"><${TypewriterReveal} text="Our Core Portfolio" /></h2>
                <p className="text-slate-700 text-lg max-w-2xl mx-auto">Engineered specifically for the food, beverage, and chemical industries.</p>
              </div>
              
              <div className="max-w-4xl mx-auto mb-16 space-y-4">
                ${productGroups.map(group => html`
                  <div key=${group.id} className="bg-slate-50 border border-slate-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                    <button 
                      onClick=${() => setOpenGroupId(openGroupId === group.id ? null : group.id)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/5 to-brand-green/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      <h3 className="text-2xl md:text-3xl font-black text-slate-900 relative z-10">${group.name}</h3>
                      <div className="relative z-10 w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm text-slate-500 group-hover:text-brand-green group-hover:border-brand-green transition-all duration-300">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className=${`transition-transform duration-500 ${openGroupId === group.id ? 'rotate-180' : 'rotate-0'}`}>
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>
                    </button>
                    <${AnimatePresence}>
                      ${openGroupId === group.id && html`
                        <${motion.div}
                          initial=${{ height: 0, opacity: 0 }}
                          animate=${{ height: 'auto', opacity: 1 }}
                          exit=${{ height: 0, opacity: 0 }}
                          transition=${{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="px-8 pb-8 pt-4 border-t border-slate-200 flex flex-col md:flex-row gap-8">
                            <div className="flex-1 overflow-x-auto">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="border-b border-slate-200">
                                    <th className="py-4 px-2 font-bold text-slate-900 text-sm">Weight</th>
                                    <th className="py-4 px-2 font-bold text-slate-900 text-sm">Optimal Bottle Usage</th>
                                    <th className="py-4 px-2 font-bold text-slate-900 text-sm">Applications</th>
                                  </tr>
                                </thead>
                                <tbody className="text-sm">
                                  ${group.variants.map((v, i) => html`
                                    <${motion.tr} key=${i} initial=${{ opacity: 0, x: -10 }} animate=${{ opacity: 1, x: 0 }} transition=${{ delay: 0.1 * (i + 1) }} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                      <td className="py-4 px-3 text-slate-900 font-black text-lg">${v.weight}g</td>
                                      <td className="py-4 px-3 text-slate-700">${v.usage}</td>
                                      <td className="py-4 px-3 text-slate-700">${v.apps}</td>
                                    <//>
                                  `)}
                                </tbody>
                              </table>
                              <div className="mt-5">
                                <${Link} to=${group.path} className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-green hover:underline">
                                  View ${group.shortName} specs & details
                                  <svg className="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                                <//>
                              </div>
                            </div>
                            <div className="w-full md:w-1/3 h-48 bg-slate-100 rounded-xl p-4 flex items-center justify-center border border-slate-200 shadow-inner">
                              ${group.image
                                ? html`<img src=${group.image} alt=${group.imageAlt} width=${group.imgWidth} height=${group.imgHeight} loading="lazy" className="w-full h-full object-contain rounded-lg drop-shadow-md" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />`
                                : html`
                                  <div className="w-full h-full rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-2 text-slate-500 p-4">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    <span className="text-xs font-bold uppercase tracking-wider text-center">Image coming soon</span>
                                  </div>
                                `
                              }
                            </div>
                          </div>
                        <//>
                      `}
                    <//>
                  </div>
                `)}
              </div>

              <div className="text-center">
                <${Link} to="/products" className="inline-block px-10 py-4 bg-brand-green text-white rounded-lg font-bold text-base hover:bg-white hover:text-brand-green transition-all shadow-[0_0_20px_rgba(3,149,68,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] border border-transparent hover:border-brand-green">
                  View Full Specifications
                <//>
              </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 mt-16 space-y-12">
              <!-- Gujarat & Ahmedabad Industrial Supply Section -->
              <section className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-5 tracking-tight">${SITE_COPY.home.gujaratSection.heading}</h2>
                <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed mb-8">
                  ${SITE_COPY.home.gujaratSection.paragraphs.map((p, i) => html`<p key=${i}>${p}</p>`)}
                </div>
                <div className="flex flex-wrap gap-3">
                  ${SITE_COPY.home.gujaratSection.links.map(link => html`
                    <${Link} key=${link.path} to=${link.path} className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-800 hover:border-brand-green hover:text-brand-green transition-colors">
                      ${link.label}
                      <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                    <//>
                  `)}
                </div>
              </section>

              <!-- Frequently Asked Questions -->
              <section className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-3">
                  ${SITE_COPY.home.faqs.map((faq, idx) => html`
                    <div key=${idx} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick=${() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                        aria-expanded=${openFaqIdx === idx}
                      >
                        <span className="font-bold text-slate-900 text-base md:text-lg">${faq.q}</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className=${`shrink-0 text-slate-500 transition-transform duration-300 ${openFaqIdx === idx ? 'rotate-180 text-brand-green' : ''}`}>
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </button>
                      ${openFaqIdx === idx && html`
                        <div className="px-6 pb-5 pt-0 text-slate-700 text-sm md:text-base leading-relaxed border-t border-slate-200/70">
                          <p className="pt-4">${faq.a}</p>
                        </div>
                      `}
                    </div>
                  `)}
                </div>
              </section>

              <!-- Trial Sample Box -->
              <div className="bg-brand-black rounded-2xl p-8 md:p-12 shadow-md relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between border border-white/10 gap-8">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-green/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                <div className="relative z-10 text-left max-w-xl">
                  <h3 className="text-2xl md:text-4xl font-black text-white mb-4 tracking-tight">${t("trial_box")}</h3>
                  <p className="text-slate-300 font-medium text-base md:text-lg leading-relaxed">
                    ${t("trial_desc")}
                  </p>
                </div>
                <div className="relative z-10 w-full md:w-auto shrink-0">
                  <button
                    onClick=${() => window.open(waKitLink, '_blank', 'noopener,noreferrer')}
                    className="w-full md:w-auto px-7 py-4 bg-brand-green text-white rounded-lg font-bold text-base shadow-sm hover:bg-white hover:text-brand-green transition-all cursor-pointer text-center whitespace-nowrap"
                  >
                    ${t("claim_kit")}
                  </button>
                </div>
              </div>

              <!-- Tailored Engineering -->
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-md relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between border border-slate-200 gap-8">
                <div className="relative z-10 text-left max-w-xl">
                  <h3 className="text-2xl md:text-4xl font-black text-brand-black mb-4 tracking-tight">${t("tailored_engineering")}</h3>
                  <p className="text-slate-600 font-medium text-base md:text-lg leading-relaxed">
                    ${t("tailored_desc")}
                  </p>
                </div>
                <div className="relative z-10 w-full md:w-auto shrink-0">
                  <button
                    aria-label=${t("discuss_custom")}
                    onClick=${() => window.open(waKitLink, '_blank', 'noopener,noreferrer')}
                    className="w-full md:w-auto px-7 py-4 bg-brand-black text-white rounded-lg font-bold text-base shadow-sm transition-all cursor-pointer text-center whitespace-nowrap btn-gradient-sweep border border-transparent"
                  >
                    ${t("discuss_custom")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function LeadCaptureModal({ isOpen, onClose, onSuccess }) {
      const { t } = useLanguage();
      const [formData, setFormData] = useState({ name: '', company: '', email: '' });
      const [error, setError] = useState('');

      useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => {
          document.body.style.overflow = prevOverflow;
          document.removeEventListener('keydown', onKey);
        };
      }, [isOpen, onClose]);

      if (!isOpen) return null;

      const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.company || !formData.email) {
          setError(t('tds_error'));
          return;
        }
        setError('');
        onSuccess(formData);
      };

      return html`
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm" onClick=${onClose}></div>
          <${motion.div} 
            initial=${{ opacity: 0, scale: 0.95, y: 20 }}
            animate=${{ opacity: 1, scale: 1, y: 0 }}
            exit=${{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-xl p-8 max-w-md w-full relative z-10 shadow-md border border-slate-100"
          >
            <button onClick=${onClose} aria-label="Close Modal" className="absolute top-4 right-4 p-2 text-slate-600 hover:text-slate-900 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center">
              <svg className="w-6 h-6" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h3 className="text-2xl font-black text-brand-black mb-2">${t("tds_modal_title")}</h3>
            <p className="text-sm text-slate-600 mb-6 font-medium">${t("tds_modal_desc")}</p>
            
            ${error && html`<div className="mb-4 p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100">${error}</div>`}
            
            <form onSubmit=${handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">${t("form_name")}</label>
                <input type="text" autoComplete="name" value=${formData.name} onChange=${e => setFormData({...formData, name: e.target.value})} className="w-full bg-brand-white border border-slate-200 rounded-xl min-h-[44px] px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">${t("form_company")}</label>
                <input type="text" autoComplete="organization" value=${formData.company} onChange=${e => setFormData({...formData, company: e.target.value})} className="w-full bg-brand-white border border-slate-200 rounded-xl min-h-[44px] px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green transition-all" placeholder="Acme Corp" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">${t("form_email")}</label>
                <input type="email" autoComplete="email" value=${formData.email} onChange=${e => setFormData({...formData, email: e.target.value})} className="w-full bg-brand-white border border-slate-200 rounded-xl min-h-[44px] px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green transition-all" placeholder="john@acme.com" />
              </div>
              <button type="submit" className="w-full bg-brand-black text-white font-extrabold text-sm min-h-[44px] py-4 rounded-xl hover:bg-brand-green transition-colors shadow-lg mt-6 flex justify-center items-center btn-gradient-sweep">
                ${t("tds_unlock")}
              </button>
            </form>
          <//>
        </div>
      `;
    }

    function FaqSection({ title = 'Frequently Asked Questions', items }) {
      if (!items || items.length === 0) return null;
      return html`
        <section className="mt-12 md:mt-16 max-w-4xl mx-auto w-full">
          <h2 className="text-2xl md:text-3xl font-black text-brand-black mb-6 tracking-tight text-center">${title}</h2>
          <div className="space-y-3">
            ${items.map((item, idx) => html`
              <details key=${idx} open=${idx === 0} className="group bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <summary className="px-6 py-4 cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-slate-900 text-base md:text-lg">
                  <span>${item.q}</span>
                  <svg className="w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                </summary>
                <div className="px-6 pb-5 text-slate-600 text-sm md:text-base leading-relaxed border-t border-slate-100 pt-3">
                  ${item.a}
                </div>
              </details>
            `)}
          </div>
        </section>
      `;
    }

    function ProductsPage() {
      const { t } = useLanguage();
      const [expandedId, setExpandedId] = useState(null);
      const [modalTDS, setModalTDS] = useState(null);

      const handleTDSDownload = (formData, productInfo) => {
        setModalTDS(null);
        const waTDSText = encodeURIComponent(`Hello Rainbow Polypack Team. \nName: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\n\nPlease share the official Technical Data Sheet (TDS) for the ${productInfo}.`);
        window.open(`https://wa.me/918735817667?text=${waTDSText}`, '_blank', 'noopener,noreferrer');
      };
      
      useEffect(() => {
        window.scrollTo(0, 0);
        updateSEO("/products");
      }, []);
      


      return html`
        <div id="products" className="scroll-mt-32 pb-24 bg-brand-white relative overflow-hidden pt-36 min-h-screen">
          <${AnimatePresence}>
            ${modalTDS && html`
              <${LeadCaptureModal} 
                isOpen=${true} 
                onClose=${() => setModalTDS(null)} 
                onSuccess=${(formData) => handleTDSDownload(formData, modalTDS)}
              />
            `}
          <//>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-10 border-b border-slate-200 pb-8 text-center">
              <${SectionHeaderReveal}><h1 className="text-4xl md:text-5xl font-black text-brand-black tracking-tight">${SITE_COPY.products.h1}</h1><//>
              <p className="text-lg text-slate-700 font-medium max-w-3xl mx-auto mb-3 leading-relaxed">${SITE_COPY.products.lead}</p>
              <p className="text-sm md:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">${SITE_COPY.products.intro}</p>
            </div>

            <!-- Neck-category quick navigation cards -->
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
              ${SITE_COPY.products.categoryLinks.map(cat => html`
                <${Link} key=${cat.path} to=${cat.path} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <h2 className="text-sm font-black text-slate-900 group-hover:text-brand-green transition-colors mb-1.5 leading-snug">${cat.label}</h2>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">${cat.description}</p>
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 group-hover:text-brand-green inline-flex items-center gap-1">
                    ${cat.cta}
                    <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                  </span>
                <//>
              `)}
            </div>

            ${productGroups.map(group => html`
              <div key=${group.id} className="mb-12">
                <!-- Desktop: table + aligned image box -->
                <div className="hidden md:block">
                  <div className="flex flex-col xl:flex-row gap-8 items-start bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                    <div className="flex-1 w-full overflow-x-auto overflow-y-hidden no-scrollbar">
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <h3 className="text-xl font-black text-brand-black">
                          <${Link} to=${group.path} className="hover:text-brand-green transition-colors">${group.name}<//>
                        </h3>
                        <${Link} to=${group.path} className="shrink-0 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-green hover:underline">
                          View Series Details
                          <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                        <//>
                      </div>
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200">
                            <th className="py-3 px-3 font-bold text-slate-900 text-sm">${t("sku_weight")}</th>
                            <th className="py-3 px-3 font-bold text-slate-900 text-sm">${t("optimal_usage")}</th>
                            <th className="py-3 px-3 font-bold text-slate-900 text-sm">${t("applications")}</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          ${group.variants.map((v, idx) => html`
                            <${motion.tr} key=${idx} initial=${{ opacity: 0, x: -10 }} animate=${{ opacity: 1, x: 0 }} transition=${{ delay: 0.05 * (idx + 1) }} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                              <td className="py-3 px-3"><span className="font-black text-lg text-slate-900">${v.weight}g</span></td>
                              <td className="py-3 px-3 text-slate-700">${v.usage}</td>
                              <td className="py-3 px-3 text-slate-700 leading-relaxed">${v.apps}</td>
                            <//>
                          `)}
                        </tbody>
                      </table>
                    </div>
                    <!-- Image box: identical footprint across every group -->
                    <${Link} to=${group.path} aria-label=${`View ${group.name}`} className="w-full xl:w-[280px] shrink-0 bg-slate-100 rounded-xl border border-slate-200 shadow-inner p-4 flex items-center justify-center h-64 hover:border-brand-green transition-colors">
                      ${group.image
                        ? html`<img src=${group.image} alt=${group.imageAlt} width=${group.imgWidth} height=${group.imgHeight} loading="lazy" className="w-full h-full object-contain rounded-lg" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />`
                        : html`
                          <div className="w-full h-full rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-2 text-slate-500 p-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <span className="text-xs font-bold uppercase tracking-wider text-center">Image coming soon</span>
                          </div>
                        `
                      }
                    <//>
                  </div>
                </div>

                <!-- Mobile: header bar + compact table + aligned image -->
                <div className="block md:hidden rounded-xl border border-slate-200 shadow-md overflow-hidden bg-white">
                  <${Link} to=${group.path} className="bg-brand-black p-5 text-center border-b border-brand-black/80 flex items-center justify-center gap-2 px-6">
                    <span className="font-black text-white text-sm uppercase tracking-widest">${group.shortName} SKUs</span>
                    <svg className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                  <//>
                  <div className="w-full aspect-[4/3] bg-slate-100 flex items-center justify-center border-b border-slate-200">
                    ${group.image
                      ? html`<img src=${group.image} alt=${group.imageAlt} width=${group.imgWidth} height=${group.imgHeight} loading="lazy" className="w-full h-full object-contain p-4" onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />`
                      : html`
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500 p-4">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                          <span className="text-xs font-bold uppercase tracking-wider text-center">Image coming soon</span>
                        </div>
                      `
                    }
                  </div>
                  <table className="w-full text-left border-collapse table-fixed">
                    <thead>
                      <tr className="bg-brand-white border-b border-slate-200 text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider">
                        <th className="px-2 py-3 w-3/12 border-r border-slate-200">Weight</th>
                        <th className="px-2 py-3 w-4/12 border-r border-slate-200">Usage</th>
                        <th className="px-2 py-3 w-5/12 text-right">Applications</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      ${group.variants.map((v, idx) => html`
                        <tr key=${idx} className="hover-rainbow-row group">
                          <td className="px-2 py-3 font-black text-brand-green text-sm sm:text-base border-r border-slate-100">${v.weight}g</td>
                          <td className="px-2 py-3 text-[10px] sm:text-xs font-bold text-slate-600 border-r border-slate-100 leading-tight">${v.usage}</td>
                          <td className="px-2 py-3 text-right text-[10px] sm:text-xs font-medium text-slate-700 whitespace-normal break-words leading-tight">${v.apps}</td>
                        </tr>
                      `)}
                    </tbody>
                  </table>
                  <div className="p-4 border-t border-slate-100 text-center">
                    <${Link} to=${group.path} className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-green">
                      View ${group.shortName} specs & details
                      <svg className="w-3.5 h-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                    <//>
                  </div>
                </div>
              </div>
            `)}

            <!-- Shared CTA block for the whole catalog -->
            <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 mt-4">
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-black text-brand-black mb-1">Need a sample or the full spec sheet?</h4>
                <p className="text-sm text-slate-600 font-medium">Resin Base across our standard catalog: <span className="font-black text-brand-black">100% Virgin PET</span></p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                <button aria-label="Request Bulk Sample" onClick=${() => window.open(`https://wa.me/918735817667?text=${encodeURIComponent('Hello Rainbow Polypack Team, I would like to request a bulk sample of your PET Preforms.')}`, '_blank', 'noopener,noreferrer')} className="w-full sm:w-auto min-w-[200px] min-h-[44px] px-6 bg-brand-black hover:bg-brand-black text-white rounded-xl font-bold text-sm flex items-center justify-center transition-colors shadow-lg shadow-brand-black/30 btn-gradient-sweep border border-transparent">
                  Request Bulk Sample
                </button>
                <button aria-label="Download Full Technical Catalog (TDS)" onClick=${() => setModalTDS("Full Technical Catalog")} className="w-full sm:w-auto min-w-[200px] min-h-[44px] px-6 bg-brand-white hover:bg-brand-green hover:text-white text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors btn-gradient-sweep border border-transparent">
                  <svg className="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  Download Full Technical Catalog (TDS)
                </button>
              </div>
            </div>

            <${FaqSection} title="PET Preform Buyer FAQs" items=${SITE_COPY.products.faqs} />
          </div>
        </div>
      `;
    }
    function NeckCategoryPage({ slug }) {
      const page = NECK_PAGES[slug];
      const group = productGroups.find(g => g.id === page.groupId);
      const [openFaqIdx, setOpenFaqIdx] = useState(0);
      const [activeImageIdx, setActiveImageIdx] = useState(0);
      const [modalTDS, setModalTDS] = useState(null);

      useEffect(() => {
        window.scrollTo(0, 0);
        setActiveImageIdx(0);
        setOpenFaqIdx(0);
        updateSEO(page.path);
      }, [slug, page.path]);

      const gallery = group.gallery && group.gallery.length > 0
        ? group.gallery
        : [{ src: group.image, alt: page.imageAlt, width: group.imgWidth, height: group.imgHeight }];
      const currentImage = gallery[activeImageIdx] || gallery[0];
      const waLink = `https://wa.me/918735817667?text=${encodeURIComponent(page.whatsappText)}`;

      const handleTDSDownload = (formData, productInfo) => {
        setModalTDS(null);
        const waTDSText = encodeURIComponent(`Hello Rainbow Polypack Team.\nName: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\n\nPlease share the official Technical Data Sheet (TDS) for the ${productInfo}.`);
        window.open(`https://wa.me/918735817667?text=${waTDSText}`, '_blank', 'noopener,noreferrer');
      };

      return html`
        <div className="pt-32 md:pt-36 pb-24 bg-brand-white min-h-screen relative overflow-hidden">
          <${AnimatePresence}>
            ${modalTDS && html`
              <${LeadCaptureModal}
                isOpen=${true}
                onClose=${() => setModalTDS(null)}
                onSuccess=${(formData) => handleTDSDownload(formData, modalTDS)}
              />
            `}
          <//>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <!-- Breadcrumb -->
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-semibold text-slate-600 mb-8 flex flex-wrap items-center gap-2">
              <${Link} to="/" className="hover:text-brand-green transition-colors">Home<//>
              <span aria-hidden="true">/</span>
              <${Link} to="/products" className="hover:text-brand-green transition-colors">Products<//>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-brand-black font-bold">${page.h1}</span>
            </nav>

            <!-- Hero split -->
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
              <div className="lg:col-span-7">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-black tracking-tight leading-[1.1] mb-6">${page.h1}</h1>
                <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium mb-8 max-w-2xl">${page.lead}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <${Link} to=${`/enquiry?product=${encodeURIComponent(`${group.shortName} - ${group.variants[0].weight}g`)}`} className="px-7 py-3.5 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-brand-black transition-colors shadow-lg shadow-brand-green/20 text-center">
                    Request a Quote
                  <//>
                  <button type="button" onClick=${() => window.open(waLink, '_blank', 'noopener,noreferrer')} className="px-7 py-3.5 bg-white border border-slate-200 text-slate-900 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors text-center">
                    WhatsApp Sales Team
                  </button>
                  <button type="button" onClick=${() => setModalTDS(page.h1)} className="px-6 py-3.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors text-center">
                    Download TDS
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-slate-100 rounded-2xl border border-slate-200 p-6 flex items-center justify-center h-72 sm:h-80 shadow-inner">
                  <img
                    src=${currentImage.src}
                    alt=${currentImage.alt}
                    width=${currentImage.width}
                    height=${currentImage.height}
                    loading="eager"
                    fetchpriority="high"
                    className="w-full h-full object-contain rounded-lg"
                    onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                  />
                </div>
                ${gallery.length > 1 && html`
                  <div className="flex gap-3 mt-4 justify-center">
                    ${gallery.map((img, i) => html`
                      <button
                        key=${img.src}
                        type="button"
                        onClick=${() => setActiveImageIdx(i)}
                        aria-label=${`View product image ${i + 1}`}
                        className=${`w-20 h-20 rounded-xl border p-1.5 bg-white transition-all ${activeImageIdx === i ? 'border-brand-green ring-2 ring-brand-green/30' : 'border-slate-200 hover:border-slate-400'}`}
                      >
                        <img src=${img.src} alt=${img.alt} width=${img.width} height=${img.height} loading="lazy" className="w-full h-full object-contain rounded-md" />
                      </button>
                    `)}
                  </div>
                `}
              </div>
            </div>

            <!-- Grammages Table -->
            <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 mb-12">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                <h2 className="text-2xl font-black text-brand-black tracking-tight">Available Weights</h2>
                <${Link} to="/products" className="text-sm font-bold text-brand-green hover:underline">Compare all neck series<//>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                      <th className="py-3.5 px-3 font-extrabold">Weight</th>
                      <th className="py-3.5 px-3 font-extrabold">Neck Finish</th>
                      <th className="py-3.5 px-3 font-extrabold">Bottle Usage</th>
                      <th className="py-3.5 px-3 font-extrabold">Applications</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm md:text-base">
                    ${group.variants.map((v, idx) => html`
                      <tr key=${idx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-3 font-black text-brand-black">${v.weight}g</td>
                        <td className="py-4 px-3 font-semibold text-slate-700">${group.shortName}</td>
                        <td className="py-4 px-3 text-slate-700">${v.usage}</td>
                        <td className="py-4 px-3 text-slate-700">${v.apps}</td>
                      </tr>
                    `)}
                  </tbody>
                </table>
              </div>
            </section>

            <!-- Technical Specs + Editorial Content -->
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-start">
              <div className="lg:col-span-8 space-y-10">
                ${page.sections.map((section, idx) => html`
                  <section key=${idx}>
                    <h2 className="text-2xl md:text-3xl font-black text-brand-black mb-4 tracking-tight">${section.heading}</h2>
                    <div className="space-y-4 text-slate-700 text-base leading-relaxed font-medium">
                      ${section.paragraphs.map((p, pIdx) => html`<p key=${pIdx}>${p}</p>`)}
                    </div>
                  </section>
                `)}
              </div>
              <aside className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-7">
                <h2 className="text-lg font-black text-brand-black mb-4 uppercase tracking-wider">Technical Specifications</h2>
                <dl className="divide-y divide-slate-200 text-sm">
                  ${page.specs.map((spec, idx) => html`
                    <div key=${idx} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="font-extrabold text-slate-900 mb-1">${spec.label}</dt>
                      <dd className="text-slate-600 leading-relaxed">${spec.value}</dd>
                    </div>
                  `)}
                </dl>
              </aside>
            </div>

            <!-- CTA Banner -->
            <section className="bg-brand-black text-white rounded-2xl p-8 md:p-12 mb-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-2xl md:text-3xl font-black mb-3 tracking-tight">${page.ctaHeading}</h2>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">${page.ctaBody}</p>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                <button type="button" onClick=${() => window.open(waLink, '_blank', 'noopener,noreferrer')} className="px-7 py-4 bg-brand-green text-white rounded-lg font-extrabold text-sm hover:bg-white hover:text-brand-green transition-colors text-center">
                  WhatsApp Enquiry
                </button>
                <${Link} to="/enquiry" className="px-7 py-4 bg-white/10 border border-white/20 text-white rounded-lg font-bold text-sm hover:bg-white hover:text-brand-black transition-colors text-center">
                  Full Enquiry Form
                <//>
              </div>
            </section>

            <!-- FAQs -->
            <section className="max-w-4xl mx-auto mb-14">
              <h2 className="text-2xl md:text-3xl font-black text-brand-black mb-6 text-center tracking-tight">Frequently Asked Questions</h2>
              <div className="space-y-3">
                ${page.faqs.map((faq, idx) => html`
                  <div key=${idx} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick=${() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                      aria-expanded=${openFaqIdx === idx}
                    >
                      <span className="font-bold text-slate-900 text-base">${faq.q}</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className=${`shrink-0 text-slate-500 transition-transform duration-300 ${openFaqIdx === idx ? 'rotate-180 text-brand-green' : ''}`}>
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>
                    ${openFaqIdx === idx && html`
                      <div className="px-6 pb-5 pt-0 text-slate-700 text-sm md:text-base leading-relaxed border-t border-slate-200/70">
                        <p className="pt-4">${faq.a}</p>
                      </div>
                    `}
                  </div>
                `)}
              </div>
            </section>

            <!-- Related Links -->
            <section className="border-t border-slate-200 pt-10">
              <h2 className="text-lg font-black text-brand-black mb-5 uppercase tracking-wider">Related Pages</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                ${page.relatedLinks.map(rel => html`
                  <${Link} key=${rel.path} to=${rel.path} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-brand-green hover:shadow-sm transition-all group">
                    <span className="block font-black text-slate-900 group-hover:text-brand-green mb-1">${rel.label}</span>
                    <span className="block text-sm text-slate-600 leading-relaxed">${rel.note}</span>
                  <//>
                `)}
              </div>
            </section>
          </div>
        </div>
      `;
    }

    function AboutUs() {
      const { t } = useLanguage();
      useEffect(() => { 
        window.scrollTo(0, 0); 
        updateSEO("/about");
      }, []);
      const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
      };
      const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
      };
      return html`
        <div className="pt-24 pb-16 md:pt-28 md:pb-24 bg-brand-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <${motion.div}
              variants=${containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport=${{ once: true, amount: 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <${motion.div}
                variants=${itemVariants}
                className="mb-8 relative w-full flex justify-center"
                animate=${{ y: [0, -10, 0] }}
                transition=${{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <${Link} to="/" aria-label="Rainbow Polypack Home" className="relative z-10 block">
                  <img 
                    src="/assets/optimized/logo-full.webp" 
                    width="1000" 
                    height="279"
                    className="w-72 sm:w-96 md:w-[460px] h-auto object-contain drop-shadow-[0_4px_16px_rgba(255,255,255,0.8)] md:drop-shadow-md opacity-100 hover:scale-105 transition-transform cursor-pointer" 
                    alt="Rainbow Polypack Logo" 
                    onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                <//>
              </${motion.div}>
              <${motion.div} variants=${itemVariants} className="inline-block text-brand-green font-extrabold mb-4 uppercase tracking-widest text-sm">
                ${t("company_profile")}
              </${motion.div}>
              <${motion.h1} variants=${itemVariants} className="text-5xl md:text-6xl font-black text-brand-black mb-8 leading-[1.1] tracking-tight">
                ${t("about_title")}
              </${motion.h1}>
              <${motion.p} variants=${itemVariants} className="text-xl text-slate-800 mb-6 leading-relaxed font-medium max-w-3xl">
                ${t("about_desc_1")}
              </${motion.p}>
              <${motion.p} variants=${itemVariants} className="text-lg text-slate-700 mb-12 leading-relaxed font-medium max-w-3xl">
                ${t("about_desc_2")}
              </${motion.p}>
              <${motion.div} variants=${itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-8 rounded-xl shadow-xl border border-slate-200 w-full max-w-4xl text-left relative overflow-hidden mb-8">
                <div className="border-l-4 border-brand-green pl-5 relative z-10">
                  <div className="text-4xl font-black text-brand-black mb-2">100%</div>
                  <div className="text-sm font-extrabold text-slate-600 uppercase tracking-widest">Virgin PET</div>
                </div>
                <div className="border-l-4 border-brand-black pl-5 relative z-10">
                  <div className="text-4xl font-black text-brand-black mb-2">100%</div>
                  <div className="text-sm font-extrabold text-slate-600 uppercase tracking-widest">Hot Runner</div>
                </div>
                <div className="border-l-4 border-slate-300 pl-5 relative z-10">
                  <div className="text-4xl font-black text-brand-black mb-2">0%</div>
                  <div className="text-sm font-extrabold text-slate-600 uppercase tracking-widest">Runner Waste</div>
                </div>
              </${motion.div}>
              <${motion.div} variants=${itemVariants} className="bg-white text-brand-black p-12 rounded-xl shadow-xl border border-slate-200 flex flex-col md:flex-row items-center justify-center text-center md:text-left w-full max-w-3xl gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                <div className="w-24 h-24 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center shrink-0 border border-brand-green/20 shadow-[0_0_20px_rgba(112,164,67,0.1)] relative z-10">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div className="relative z-10 w-full md:w-auto flex-1">
                  <h3 className="text-sm font-extrabold text-brand-green tracking-widest uppercase mb-6 text-center md:text-left">Our Locations</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
                    <div>
                      <h4 className="text-xl font-black mb-2 text-brand-black">Head Office</h4>
                      <p className="text-xs text-slate-600 font-bold tracking-wide uppercase leading-relaxed">
                        A/602, Salister, Bh. Rajpath Club,<br/>
                        Rajpath-Rangoli Road, Bodakdev,<br/>
                        Ahmedabad-380054, Gujarat
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-2 text-brand-black">Manufacturing Unit</h4>
                      <p className="text-xs text-slate-600 font-bold tracking-wide uppercase leading-relaxed">
                        Plot No. B-1/1,<br/>
                        Dharti Apollo Industrial Park, Chhatral,<br/>
                        Gandhinagar, Gujarat - 382729
                      </p>
                    </div>
                  </div>
                </div>
              </${motion.div}>
              <${motion.div} variants=${itemVariants} className="mt-10 flex flex-wrap justify-center gap-3">
                <${Link} to="/ctc-29-21mm-preforms" className="px-6 py-3 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-brand-black transition-colors">
                  Explore CTC 29/21mm Preforms
                <//>
                <${Link} to="/products" className="px-6 py-3 bg-white border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">
                  View All Products
                <//>
              </${motion.div}>
            </${motion.div}>
          </div>
        </div>
      `;
    }
    const stateCityMap = {
      "Andaman and Nicobar Islands": ["Port Blair", "Other"],
      "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Other"],
      "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Other"],
      "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Other"],
      "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Other"],
      "Chandigarh": ["Chandigarh", "Other"],
      "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Other"],
      "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa", "Other"],
      "Delhi": ["New Delhi", "Other"],
      "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Other"],
      "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Vapi", "Ankleshwar", "Other"],
      "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Rohtak", "Karnal", "Other"],
      "Himachal Pradesh": ["Shimla", "Dharamshala", "Baddi", "Mandi", "Solan", "Other"],
      "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Other"],
      "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Other"],
      "Karnataka": ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Other"],
      "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Palakkad", "Other"],
      "Ladakh": ["Leh", "Kargil", "Other"],
      "Lakshadweep": ["Kavaratti", "Other"],
      "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Other"],
      "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane", "Navi Mumbai", "Kolhapur", "Other"],
      "Manipur": ["Imphal", "Other"],
      "Meghalaya": ["Shillong", "Other"],
      "Mizoram": ["Aizawl", "Other"],
      "Nagaland": ["Dimapur", "Kohima", "Other"],
      "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Other"],
      "Puducherry": ["Puducherry", "Auroville", "Other"],
      "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali", "Bathinda", "Other"],
      "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bhiwadi", "Alwar", "Other"],
      "Sikkim": ["Gangtok", "Other"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Tiruppur", "Salem", "Hosur", "Other"],
      "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Other"],
      "Tripura": ["Agartala", "Other"],
      "Uttar Pradesh": ["Noida", "Kanpur", "Lucknow", "Agra", "Meerut", "Varanasi", "Ghaziabad", "Aligarh", "Other"],
      "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Rudrapur", "Haldwani", "Other"],
      "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Kharagpur", "Other"],
      "Other": ["Other"]
    };

    function EBrochure() {
      const { t } = useLanguage();
      const location = useLocation();
      const defaultProduct = `${productGroups[0].shortName} - ${productGroups[0].variants[0].weight}g`;
      const [selectedProduct, setSelectedProduct] = useState(() => {
        const params = new URLSearchParams(location.search);
        return params.get('product') || defaultProduct;
      });
      useEffect(() => {
        const params = new URLSearchParams(location.search);
        const paramProduct = params.get('product');
        if (paramProduct) setSelectedProduct(paramProduct);
      }, [location.search]);
      useEffect(() => { 
        window.scrollTo(0, 0); 
        updateSEO("/enquiry");
      }, []);
      const [submitted, setSubmitted] = useState(false);
      const [selectedState, setSelectedState] = useState("");
      const [selectedCity, setSelectedCity] = useState("");
      const [customCity, setCustomCity] = useState("");

      const handleSubmit = (e) => {
        e.preventDefault();
        if ((selectedState === 'Other' || selectedCity === 'Other') && !customCity.trim()) {
          alert(t('city_error'));
          return;
        }
        
        const name = document.getElementById('enq_name')?.value || '';
        const email = document.getElementById('enq_email')?.value || '';
        const company = document.getElementById('enq_company')?.value || '';
        const product = document.getElementById('enq_product')?.value || '';
        const volume = document.getElementById('enq_volume')?.value || '';
        const message = document.getElementById('enq_message')?.value || '';
        const finalCity = (selectedCity === 'Other' || selectedState === 'Other') ? customCity : selectedCity;
        
        const text = encodeURIComponent(`Hello Rainbow Polypack Team, I have a new enquiry:
Name: ${name}
Company: ${company}
Email: ${email}
Location: ${finalCity}, ${selectedState}
Product Interest: ${product}
Monthly Volume: ${volume}

Requirements:
${message}`);
        
        window.open(`https://wa.me/918735817667?text=${text}`, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
      };

      const handleStateChange = (e) => {
        setSelectedState(e.target.value);
        setSelectedCity("");
        setCustomCity("");
      };

      const handleCityChange = (e) => {
        setSelectedCity(e.target.value);
        if(e.target.value !== "Other") {
          setCustomCity("");
        }
      };

      const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } }
      };
      const childVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
      };
      return html`
        <div className="pt-40 pb-24 min-h-screen bg-brand-white flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none"></div>
          <${motion.div}
            variants=${containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-3xl mx-auto px-4 relative z-10"
          >
            <${motion.div} variants=${childVariants} className="text-center mb-16">
              <${SectionHeaderReveal}><h1 className="text-4xl md:text-5xl font-black text-brand-black tracking-tight">${SITE_COPY.enquiry.h1}</h1><//>
              <p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto font-medium">${SITE_COPY.enquiry.lead}</p>
            <//>
            <${motion.div} variants=${childVariants} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-slate-200 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-black to-brand-green"></div>
              <div className="p-10 md:p-14">
                ${!submitted ? html`
                  <form onSubmit=${handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("form_name")} <span className="text-brand-green">*</span></label>
                        <input id="enq_name" type="text" autoComplete="name" required className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all font-bold text-brand-black shadow-sm focus-gradient-ring" />
                      </div>
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("form_email")} <span className="text-brand-green">*</span></label>
                        <input id="enq_email" type="email" inputMode="email" autoComplete="email" required className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all font-bold text-brand-black shadow-sm focus-gradient-ring" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("form_company")} <span className="text-brand-green">*</span></label>
                        <input id="enq_company" type="text" autoComplete="organization" required className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all font-bold text-brand-black shadow-sm focus-gradient-ring" />
                      </div>
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("form_state")} <span className="text-brand-green">*</span></label>
                        <select required value=${selectedState} onChange=${handleStateChange} className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all appearance-none font-bold text-brand-black shadow-sm">
                          <option value="" disabled>${t("select_state")}</option>
                          ${Object.keys(stateCityMap).map(state => html`<option key=${state} value=${state}>${state}</option>`)}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("form_city")} <span className="text-brand-green">*</span></label>
                        <select required disabled=${!selectedState} value=${selectedCity} onChange=${handleCityChange} className=${"w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all appearance-none font-bold text-brand-black shadow-sm " + (!selectedState ? "opacity-50 cursor-not-allowed" : "")}>
                          <option value="" disabled>${t("select_city")}</option>
                          ${selectedState && stateCityMap[selectedState].map(city => html`<option key=${city} value=${city}>${city}</option>`)}
                        </select>
                      </div>
                      ${(selectedCity === "Other" || selectedState === "Other") ? html`
                        <div>
                          <label className="block text-sm font-extrabold text-brand-black mb-3">${t("specify_city")} <span className="text-brand-green">*</span></label>
                          <input type="text" required value=${customCity} onChange=${(e) => setCustomCity(e.target.value)} className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all font-bold text-brand-black shadow-sm" placeholder="Please specify your city..." />
                        </div>
                      ` : html`<div className="hidden md:block"></div>`}
                    </div>

                    <div className="border-t border-slate-200 my-10"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("product_interest")}</label>
                        <select id="enq_product" value=${selectedProduct} onChange=${(e) => setSelectedProduct(e.target.value)} className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all appearance-none font-bold text-brand-black shadow-sm">
                          ${productGroups.map(group => group.variants.map(v => html`
                            <option key=${`${group.id}-${v.weight}`}>${group.shortName} - ${v.weight}g</option>
                          `))}
                          <option>Multiple / Undecided</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-extrabold text-brand-black mb-3">${t("monthly_volume")}</label>
                        <select id="enq_volume" className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all appearance-none font-bold text-brand-black shadow-sm">
                          <option>${"<"} 50,000 units</option>
                          <option>50,000 - 200,000 units</option>
                          <option>200,000 - 500,000 units</option>
                          <option>500,000+ units</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-extrabold text-brand-black mb-3">Custom Technical Requirements</label>
                      <textarea id="enq_message" rows="4" className="w-full px-5 py-4 bg-brand-white rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green focus:bg-white outline-none transition-all font-bold text-brand-black shadow-sm resize-none focus-gradient-ring" placeholder="Any specific requirements regarding resin tint, packaging configurations, etc."></textarea>
                    </div>
                    <${MagneticButton} type="submit" className="w-full py-5 bg-brand-black text-white rounded-lg font-black text-xl shadow-xl shadow-brand-black/20 mt-4 border border-brand-black/50 hover:bg-brand-green transition-colors">
                      Submit Enquiry
                    <//>
                    <p className="text-center text-xs font-extrabold text-slate-600 mt-6 uppercase tracking-wider font-mono">Confidential Technical Inquiry</p>
                  </form>
                ` : html`
                  <${motion.div}
                    initial=${{ opacity: 0, scale: 0.9 }}
                    animate=${{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-28 h-28 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-brand-green/20">
                      <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 className="text-4xl font-black text-brand-black mb-4 tracking-tight">Request Received</h3>
                    <p className="text-xl text-slate-700 mb-10 max-w-md mx-auto font-medium">Thank you for your interest. Our technical sales team will review your requirements and respond within 24 hours.</p>
                    <${MagneticLink} to="/products" className="inline-flex items-center px-10 py-5 bg-brand-green text-white rounded-lg font-black text-xl shadow-xl shadow-brand-green/20 hover:bg-brand-black transition-colors">
                      Browse Full Product Catalog
                    <//>
                  <//>
                `}
              </div>
            <//>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-brand-green mb-2">Head Office (Ahmedabad)</h2>
                <p className="text-sm text-slate-700 font-medium leading-relaxed mb-3">
                  A/602, Salister, Bh. Rajpath Club, Rajpath-Rangoli Road, Bodakdev, Ahmedabad-380054, Gujarat
                </p>
                <a href="https://maps.google.com/?q=Salister+Bodakdev+Ahmedabad" target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold uppercase tracking-wider text-brand-black hover:text-brand-green transition-colors">Open in Google Maps</a>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-brand-green mb-2">Manufacturing Unit (Chhatral, Gandhinagar)</h2>
                <p className="text-sm text-slate-700 font-medium leading-relaxed mb-3">
                  Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729
                </p>
                <a href="https://www.google.com/maps/search/?api=1&query=Dharti+Apollo+Industrial+Park+Chhatral+Kalol+Gandhinagar+Gujarat+382729" target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold uppercase tracking-wider text-brand-black hover:text-brand-green transition-colors">Open in Google Maps</a>
              </div>
            </div>
            <div className="mt-6 text-center text-sm font-medium text-slate-600 flex flex-wrap justify-center gap-x-5 gap-y-2">
              <a href="tel:+918735817667" className="hover:text-brand-green transition-colors font-bold text-slate-800">+91 87358 17667</a>
              <a href="mailto:info@rainbowpolypack.com" className="hover:text-brand-green transition-colors font-bold text-slate-800">info@rainbowpolypack.com</a>
              <a href="https://share.google/04f4z2t1hMWEV6C8B" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors font-bold text-brand-green">Google Business Profile</a>
            </div>
          <//>
        </div>
      `;
    }

    function PrivacyPolicy() {
      React.useEffect(() => { window.scrollTo(0, 0); updateSEO("/privacy"); }, []);
      return html`
        <div className="pt-40 pb-24 min-h-screen bg-brand-white text-slate-800 font-sans px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl border border-slate-200 p-8 md:p-14">
            <h1 className="text-4xl font-black text-brand-black mb-4 tracking-tight">Privacy Policy</h1>
            <p className="text-xs text-slate-700 font-bold tracking-wider uppercase mb-8">Effective Date: July 7, 2026</p>
            <div className="space-y-6 text-sm font-medium leading-relaxed text-slate-600">
              <p>At Rainbow Polypack Private Limited ("Rainbow Polypack"), we prioritize the confidentiality of our B2B procurement partners and technical inquiries. This Privacy Policy outlines how we collect, store, and safeguard your corporate data and structural requirements.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">1. Information Collection</h2>
              <p>We collect operational data provided explicitly through our Smart RFQ system and direct communications, including your full name, corporate email address, company registration indicators, logistical dispatch addresses, and custom structural or resin specifications.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">2. Technical Data Utilization</h2>
              <p>Collected corporate metrics are utilized strictly to formulate prioritized manufacturing quotations, evaluate processing compatibility with our hot runner moulds, arrange fast-track dispatch of sample trial kits, and coordinate production scheduling.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">3. Data Integrity & Confidentiality</h2>
              <p>All custom blueprints, technical parameters, and proprietary structural requests are treated as strictly confidential under industry-standard industrial data guidelines. Your specifications are never sold, leased, or distributed to adjacent trade firms, unverified logistics vendors, or third parties.</p>
            </div>
          </div>
        </div>
      `;
    }

    function TermsOfService() {
      React.useEffect(() => { window.scrollTo(0, 0); updateSEO("/terms"); }, []);
      return html`
        <div className="pt-40 pb-24 min-h-screen bg-brand-white text-slate-800 font-sans px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl border border-slate-200 p-8 md:p-14">
            <h1 className="text-4xl font-black text-brand-black mb-4 tracking-tight">Terms of Service</h1>
            <p className="text-xs text-slate-700 font-bold tracking-wider uppercase mb-8">Last Updated: July 7, 2026</p>
            <div className="space-y-6 text-sm font-medium leading-relaxed text-slate-600">
              <p>Welcome to the official business-to-business digital portal of Rainbow Polypack Private Limited ("Rainbow Polypack"). By interacting with our technical interfaces, transmitting manufacturing blueprints, or requesting batch sample testing kits, you agree to comply with the industrial terms outlined below.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">1. Industrial Quotations & Orders</h2>
              <p>All manufacturing price estimates provided via our technical team or automated tools remain valid for exactly 30 calendar days due to raw PET resin price volatility. Formal purchase orders (PO) are subject to material availability and final production queue approval at our Chhatral, Kalol, Gandhinagar, Gujarat facility.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">2. Quality Standards & Tolerances</h2>
              <p>Batches are supplied against standard hot runner manufacturing tolerances confirmed in your quotation or order confirmation.</p>
              
              <h2 className="text-xl font-black text-brand-black pt-4">3. Tooling & Proprietary Design</h2>
              <p>Any proprietary custom moulds or tooling modifications financed or supplied by a procurement partner remain the strict intellectual property of that partner. Rainbow Polypack guarantees separate facility custody and zero third-party cross-utilization of custom molds.</p>
            </div>
          </div>
        </div>
      `;
    }

    
    
    function Sustainability() {
      const { t } = useLanguage();
      useEffect(() => { 
        window.scrollTo(0, 0); 
        updateSEO("/sustainability");
      }, []);
      
      const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
      };
      const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
      };

      return html`
        <div className="pt-40 pb-24 min-h-screen bg-brand-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-black mb-6 tracking-tight leading-[1.1]">
                ${SITE_COPY.sustainability.h1}
              </h1>
              <p className="text-lg text-slate-700 max-w-2xl mx-auto font-medium leading-relaxed">
                ${SITE_COPY.sustainability.lead}
              </p>
            </div>

            <${motion.div} variants=${containerVariants} initial="hidden" whileInView="visible" viewport=${{ once: true, amount: 0.1 }} className="space-y-12 md:space-y-16 mb-20">
              
              <${motion.div} variants=${itemVariants} className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-black text-brand-black mb-6">India's Recycled-Content Mandate Is Rolling Out in Phases</h2>
                <div className="space-y-4 text-lg text-slate-700 font-medium leading-relaxed">
                  <p>Under the Plastic Waste Management (Amendment) Rules, brand owners and packaging producers in India are now required to include a minimum share of recycled content in rigid plastic packaging, which is the category that covers PET bottles, jars, and containers. The requirement started at roughly 30% for the 2025-26 financial year and is scheduled to rise in stages toward 60% by 2028-29. Food-contact PET packaging follows a similar, separately timed path, with its own phased increase and additional food-safety requirements administered by the FSSAI.</p>
                  <p>This isn't a single switch that flips; it's a multi-year transition. The rules themselves have already been revised and clarified more than once since they were first introduced. The supporting infrastructure, including collection networks, sorting capacity, and food-grade-certified recycling plants, is still being built out to keep pace with the targets.</p>
                  <p>Exact thresholds and deadlines are set and updated by the Ministry of Environment, Forest and Climate Change (MoEFCC) and the Central Pollution Control Board (CPCB). We'd always recommend confirming the current figures with your own compliance team rather than relying on any single source, including this page.</p>
                </div>
              <//>

              <${motion.div} variants=${itemVariants} className="max-w-5xl mx-auto">
                <${TiltCard} className="p-8 md:p-12 rounded-xl border border-slate-200 shadow-lg bg-white">
                  <h3 className="text-2xl font-black text-brand-black mb-4">What rPET Actually Is</h3>
                  <div className="space-y-4 text-base text-slate-600 font-medium leading-relaxed">
                    <p>rPET is recycled PET resin. It is plastic reclaimed from used PET packaging, most commonly post-consumer bottles, which is collected, sorted, cleaned, and reprocessed into flake or pellet form. That reprocessed resin is then blended with, or used in place of, virgin PET resin when manufacturing new preforms.</p>
                    <p>Not all rPET is equal. The resin's quality depends heavily on how clean and consistent the input material was. For food-contact packaging specifically, recycled resin has to meet dedicated food-grade safety standards before it can be used, meaning it isn't simply a matter of substituting one resin for another on the production line.</p>
                  </div>
                <//>
              <//>

              <${motion.div} variants=${itemVariants} className="max-w-5xl mx-auto">
                <${TiltCard} className="p-8 md:p-12 rounded-xl border border-slate-200 shadow-lg bg-white">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-black text-brand-black mb-4">Our Position on rPET</h3>
                      <div className="space-y-4 text-base text-slate-600 font-medium leading-relaxed">
                        <p>Our standard catalog runs on 100% virgin PET. We've built our process around it because it gives us consistent optical clarity and dimensional precision, batch after batch, without depending on the variability of external recycled-resin supply.</p>
                        <p>We also have the processing capability to run food-grade rPET blends for customers who need them. This flexibility helps you meet an approaching EPR recycled-content requirement or advance your own brand's sustainability commitments. Because rPET output depends on the specific recycled resin available at the time, we run it as a <strong className="text-brand-black">made-to-order production batch rather than a standing catalog item</strong>. If you have an rPET requirement, we'll work with you upfront on resin sourcing, minimum order quantities, and lead times before committing to a production slot.</p>
                      </div>
                    </div>
                    <div className="relative h-64 md:h-full min-h-[250px] w-full flex items-center justify-center mix-blend-multiply mt-6 md:mt-0">
                      <img 
                        src="/assets/optimized/rpet-recycling.webp" 
                        alt="Food-grade rPET recycling process for recycled PET bottle preforms in India" 
                        width="1376"
                        height="768"
                        loading="lazy"
                        className="w-full h-full object-contain rounded-xl contrast-[1.05] brightness-[1.02] [mask-image:radial-gradient(ellipse_at_center,_black_80%,_transparent_100%)] transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                <//>
              <//>

              <${motion.div} variants=${itemVariants} className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="border-l-4 border-brand-green pl-6 py-2">
                  <p className="text-3xl font-black text-brand-black mb-1">FY25-29</p>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Phased EPR Rollout</p>
                </div>
                <div className="border-l-4 border-brand-green pl-6 py-2">
                  <p className="text-3xl font-black text-brand-black mb-1">Made-to-Order</p>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Food-grade rPET production</p>
                </div>
                <div className="border-l-4 border-brand-green pl-6 py-2">
                  <p className="text-3xl font-black text-brand-black mb-1">100%</p>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Virgin PET (our standard catalog)</p>
                </div>
              <//>

            <//>

            <${motion.div} variants=${itemVariants} initial="hidden" whileInView="visible" viewport=${{ once: true, amount: 0.2 }} className="bg-brand-black text-white rounded-xl p-10 md:p-14 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
              <div className="relative z-10 max-w-2xl">
                <h3 className="text-3xl font-black mb-4">Have an EPR deadline coming up, or need to discuss an rPET production run?</h3>
                <p className="text-slate-300 font-medium text-lg">Talk to our engineering team about resin options, compliance timing, and lead times before you commit to a batch.</p>
              </div>
              <div className="relative z-10 mt-8 md:mt-0 w-full md:w-auto shrink-0">
                <${MagneticLink} to="/enquiry" className="block w-full">
                  <div className="w-full md:w-auto px-8 py-4 bg-brand-green text-white rounded-xl font-extrabold text-lg shadow-[0_10px_20px_rgba(112,164,67,0.3)] hover:bg-white hover:text-brand-green transition-all cursor-pointer text-center">
                    Consult Our Engineers
                  </div>
                <//>
              </div>
            <//>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <${Link} to="/rpet-preforms-india" className="px-5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-800 hover:border-brand-green hover:text-brand-green transition-colors">rPET & EPR Guide<//>
              <${Link} to="/ctc-29-21mm-preforms" className="px-5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-800 hover:border-brand-green hover:text-brand-green transition-colors">CTC 29/21mm Oil Bottle Preforms<//>
              <${Link} to="/26-22-short-neck-preforms" className="px-5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-800 hover:border-brand-green hover:text-brand-green transition-colors">26/22 Water Bottle Preforms<//>
              <${Link} to="/products" className="px-5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-800 hover:border-brand-green hover:text-brand-green transition-colors">All Products<//>
            </div>

            <${FaqSection} title="rPET & EPR FAQs" items=${SITE_COPY.sustainability.faqs} />
          </div>
        </div>
      `;
    }

    function ManufacturingPage() {
      useEffect(() => {
        window.scrollTo(0, 0);
        updateSEO("/manufacturing");
      }, []);

      const sections = [
        {
          id: 'step-1',
          title: "Injection Molding",
          subtitle: "100% Hot Runner Systems",
          desc: "Our injection molding lines run on 100% hot runner moulds using virgin PET resin. Eliminating cold runners keeps shot-to-shot consistency tight, removes gate waste, and supports clean optical clarity from the very first step.",
          media: html`<div className="w-full h-full bg-white flex items-center justify-center text-slate-500 font-bold text-xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 relative p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#49326B]/20 to-transparent z-10 pointer-events-none"></div>
            <img key="img-inj" src="/assets/optimized/injection-moulding-process.webp" alt="PET preform injection molding on 100% hot runner moulds" width="1400" height="1015" loading="lazy" className="w-full h-full object-contain bg-white relative z-20" />
          </div>`
        },
        {
          id: 'step-2',
          title: "The Core Preform",
          subtitle: "±0.15g Tolerances",
          desc: "Each preform is moulded to exact dimensional specifications. We hold weight variances within ±0.15g for even wall distribution so high-speed blowing lines run smoothly. Consistent wall distribution also supports uniform reheating and predictable cycle times across commercial runs.",
          media: html`<div className="w-full h-full bg-white flex items-center justify-center text-slate-500 font-bold text-xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 relative p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#039544]/10 to-transparent z-10 pointer-events-none"></div>
            <img key="img-pref" src="/assets/optimized/pet-preform-hero.webp" alt="Precision PET preform core geometry" width="1400" height="781" loading="lazy" className="w-full h-full object-contain scale-[1.3] md:scale-[1.5] mix-blend-multiply bg-white relative z-20 pointer-events-none" />
          </div>`
        },
        {
          id: 'step-3',
          title: "Stretch Blow Molding",
          subtitle: "High-Speed Efficiency",
          desc: "The stretch blow molding phase forms each preform into the finished container. Controlled preform heating helps keep reject rates low and bottle weights steady at commercial line speeds.",
          media: html`<div className="w-full h-full bg-white flex items-center justify-center text-slate-500 font-bold text-xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 relative p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#fef111]/20 to-transparent z-10 pointer-events-none"></div>
            <img key="img-blow" src="/assets/optimized/blow-molding-process.webp" alt="Stretch blow molding process turning PET preforms into bottles" width="1400" height="788" loading="lazy" className="w-full h-full object-contain bg-white relative z-20" />
          </div>`
        }
      ];

      const [activeStep, setActiveStep] = useState(0);

      useEffect(() => {
        const stepElements = document.querySelectorAll('.manufacturing-step');
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const idx = parseInt(entry.target.getAttribute('data-step-index'), 10);
              if (!isNaN(idx)) setActiveStep(idx);
            }
          });
        }, {
          rootMargin: '-50% 0px -50% 0px'
        });

        stepElements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
      }, []);

      return html`
        <div className="bg-slate-50 w-full min-h-screen pt-32 pb-24 md:pt-40 font-sans">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">${SITE_COPY.manufacturing.h1}</h1>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Last updated: December 29, 2026 | Reviewed by Rainbow Polypack Technical Team</p>
              <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">${SITE_COPY.manufacturing.lead}</p>
            </div>

            <div className="flex flex-col md:flex-row gap-12 lg:gap-24 relative items-start">
              <!-- Left Column: Scrolling Text -->
              <div className="w-full md:w-1/2 flex flex-col pt-12 md:pb-[50vh]">
                ${sections.map((step, idx) => html`
                  <div key=${step.id} data-step-index=${idx} className="manufacturing-step min-h-[100vh] flex flex-col justify-center">
                    <div
                      className=${`transition-all duration-700 transform ${activeStep === idx ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-8'}`}
                    >
                      <span className="text-brand-green font-black text-6xl opacity-20 mb-4 block">0${idx + 1}</span>
                      <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">${step.title}</h2>
                      <h3 className="text-xl font-bold text-brand-green mb-6">${step.subtitle}</h3>
                      <div className="block md:hidden w-full h-[40vh] rounded-2xl overflow-hidden relative mb-8 shadow-inner border border-slate-100">
                        ${step.media}
                      </div>
                      <p className="text-slate-600 text-lg leading-relaxed">${step.desc}</p>
                    </div>
                  </div>
                `)}
              </div>

              <!-- Right Column: Sticky Media -->
              <div className="hidden md:flex w-full md:w-1/2 md:sticky md:top-[20vh] h-[50vh] md:h-[60vh] rounded-2xl overflow-hidden relative mb-12 md:mb-0 items-center justify-center">
                ${sections.map((step, index) => html`
                  <div 
                    key=${step.id + "-media"}
                    className=${`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${activeStep === index ? 'opacity-100 z-20' : 'opacity-0 z-10 pointer-events-none'}`}
                  >
                    ${step.media}
                  </div>
                `)}
              </div>
            </div>

            <div className="mt-16 bg-white border border-slate-200 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Explore Our Flagship CTC 29/21mm Range</h2>
                <p className="text-slate-600 text-base">Inspect weights, neck dimensions, quality checks, and 48-hour trial sample box details.</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <${Link} to="/ctc-29-21mm-preforms" className="px-6 py-3 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-brand-black transition-colors">CTC 29/21mm Preforms<//>
                <${Link} to="/pet-preform-blow-molding-troubleshooting" className="px-6 py-3 bg-white border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">Blow Molding Troubleshooting<//>
                <${Link} to="/products" className="px-6 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">All Products<//>
              </div>
            </div>

            <${FaqSection} title="Manufacturing & Quality FAQs" items=${SITE_COPY.manufacturing.faqs} />
          </div>
        </div>
      `;
    }

    function GuidePage({ slug }) {
      const guide = GUIDE_PAGES[slug];
      useEffect(() => {
        window.scrollTo(0, 0);
        updateSEO(guide.path);
      }, [slug, guide.path]);

      return html`
        <div className="pt-28 pb-20 md:pt-36 bg-brand-white min-h-screen">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-600 mb-6 flex flex-wrap items-center gap-2 font-medium">
              <${Link} to="/" className="hover:text-brand-green transition-colors">Home<//>
              <span aria-hidden="true">/</span>
              <${Link} to=${guide.parentCrumb ? guide.parentCrumb.path : '/products'} className="hover:text-brand-green transition-colors">${guide.parentCrumb ? guide.parentCrumb.label : 'Products'}<//>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-slate-900 font-bold">${guide.h1}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
              <div className="lg:col-span-7">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-black tracking-tight leading-[1.12] mb-4">${guide.h1}</h1>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Last updated: ${guide.lastUpdated || 'December 26, 2026'} | Reviewed by Rainbow Polypack Technical Team</p>
                <p className="direct-answer-summary text-base md:text-lg text-slate-700 leading-relaxed font-medium mb-7">${guide.lead}</p>
                <div className="flex flex-wrap gap-3">
                  <${Link} to="/enquiry" className="px-7 py-3.5 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-brand-black transition-colors shadow-lg shadow-brand-green/20">Request a Quote<//>
                  <${Link} to="/ctc-29-21mm-preforms" className="px-6 py-3.5 bg-white border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">CTC 29/21mm Preforms<//>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-slate-100 rounded-2xl border border-slate-200 p-5 flex items-center justify-center h-64 sm:h-72 shadow-inner">
                  <img
                    src=${guide.image}
                    alt=${guide.imageAlt}
                    width=${guide.imageWidth}
                    height=${guide.imageHeight}
                    loading="eager"
                    fetchpriority="high"
                    className="w-full h-full object-contain rounded-lg"
                    onError=${(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                  />
                </div>
              </div>
            </div>

            <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 mb-12">
              <h2 className="text-2xl font-black text-brand-black mb-5 tracking-tight">${guide.tableHeading}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                      ${guide.tableHeaders.map((h, i) => html`<th key=${i} className="py-3 px-3 font-extrabold">${h}</th>`)}
                    </tr>
                  </thead>
                  <tbody className="text-sm md:text-base">
                    ${guide.tableRows.map((row, rIdx) => html`
                      <tr key=${rIdx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                        ${row.map((cell, cIdx) => html`<td key=${cIdx} className=${cIdx === 0 ? 'py-3.5 px-3 font-black text-brand-black' : 'py-3.5 px-3 text-slate-700'}>${cell}</td>`)}
                      </tr>
                    `)}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="space-y-10 mb-12">
              ${guide.sections.map((section, idx) => html`
                <section key=${idx}>
                  <h2 className="text-2xl md:text-3xl font-black text-brand-black mb-4 tracking-tight">${section.heading}</h2>
                  <div className="space-y-4 text-slate-700 text-base leading-relaxed font-medium">
                    ${section.paragraphs.map((p, pIdx) => html`<p key=${pIdx}>${p}</p>`)}
                  </div>
                </section>
              `)}
            </div>

            ${guide.references && guide.references.length > 0 && html`
              <section className="mb-12 bg-slate-50 border border-slate-200 rounded-xl p-6">
                <h2 className="text-lg font-black text-brand-black mb-3">Official References</h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  ${guide.references.map((ref) => html`
                    <li key=${ref.url}>
                      <a href=${ref.url} target="_blank" rel="noopener noreferrer" className="text-brand-green font-bold underline underline-offset-2 hover:text-brand-black transition-colors">${ref.label}</a>
                      ${ref.note ? html`<span>: ${ref.note}</span>` : null}
                    </li>
                  `)}
                </ul>
              </section>
            `}

            <div className="bg-brand-black text-white rounded-2xl p-8 md:p-10 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black mb-2">${guide.ctaHeading}</h2>
                <p className="text-slate-300 text-base font-medium">${guide.ctaBody}</p>
              </div>
              <${Link} to="/enquiry" className="px-7 py-3.5 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-white hover:text-brand-green transition-colors shrink-0">
                Enquire Now
              <//>
            </div>

            <section className="mb-12">
              <h2 className="text-xl font-black text-brand-black mb-5">Related Pages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${guide.relatedLinks.map((link) => html`
                  <${Link} key=${link.path} to=${link.path} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-brand-green transition-colors shadow-sm block">
                    <p className="font-black text-slate-900 mb-1">${link.label}</p>
                    <p className="text-sm text-slate-600">${link.note}</p>
                  <//>
                `)}
              </div>
            </section>

            <${FaqSection} title="Frequently Asked Questions" items=${guide.faqs} />
          </div>
        </div>
      `;
    }

    // Internal technical synonyms are kept in troubleshootingAliases.json (not scanned by Tailwind)
    // so operators can search technical terms without changing visible copy or UI.
    const tokenizeSearchWords = (value) =>
      value
        .toLowerCase()
        .replace(/(\d)mm\b/g, '$1 mm')
        .replace(/[-_]+/g, ' ')
        .split(/[^a-z0-9]+/)
        .filter(Boolean);

    const stemSearchWord = (word) => {
      if (word.length <= 3) return word;
      return word
        .replace(/(ization|isation|izing|ising|ized|ised|ize|ise)$/, 'iz')
        .replace(/(ies)$/, 'y')
        .replace(/(ing|es|ed|s)$/, '')
        .replace(/e$/, '');
    };

    const containsPhrase = (haystack, needle) => {
      const len = needle.length;
      for (let i = 0; i <= haystack.length - len; i += 1) {
        let allMatch = true;
        for (let j = 0; j < len; j += 1) {
          if (haystack[i + j] !== needle[j]) {
            allMatch = false;
            break;
          }
        }
        if (allMatch) return true;
      }
      return false;
    };

    const TROUBLESHOOTING_SEARCH_INDEX = TROUBLESHOOTING_CONTENT.defects.map((d) => {
      const rawText = `${d.number} ${d.defect} ${d.category} ${d.rootCauses} ${d.correctiveActions} ${d.qualityCheck}`.toLowerCase();
      const visibleStemSeq = tokenizeSearchWords(rawText).map(stemSearchWord);
      const visibleStems = new Set(visibleStemSeq);
      const aliasPhrases = (troubleshootingAliases[d.number] || [])
        .map((alias) => tokenizeSearchWords(alias).map(stemSearchWord))
        .filter((tokens) => tokens.length > 0)
        .sort((a, b) => b.length - a.length);
      return { defect: d, rawText, visibleStemSeq, visibleStems, aliasPhrases };
    });

    const MULTIWORD_ALIAS_PHRASES = (() => {
      const seen = new Set();
      const list = [];
      for (const entry of TROUBLESHOOTING_SEARCH_INDEX) {
        for (const phrase of entry.aliasPhrases) {
          if (phrase.length < 2) continue;
          const key = phrase.join(' ');
          if (seen.has(key)) continue;
          seen.add(key);
          list.push(phrase);
        }
      }
      return list.sort((a, b) => b.length - a.length);
    })();

    const matchesTroubleshootingEntry = (entry, normalizedQuery, queryStems) => {
      if (entry.rawText.includes(normalizedQuery)) return true;
      if (queryStems.length === 0) return false;
      const locked = new Array(queryStems.length).fill(false);
      const covered = new Array(queryStems.length).fill(false);

      // Treat known multi-word technical phrases (e.g. "blow-out", "top-load") as contiguous
      // so separate words like "pre-blow" + "puffs out" do not cause false positives.
      for (const phrase of MULTIWORD_ALIAS_PHRASES) {
        const len = phrase.length;
        for (let i = 0; i <= queryStems.length - len; i += 1) {
          let overlapsLocked = false;
          let allMatch = true;
          for (let j = 0; j < len; j += 1) {
            if (locked[i + j]) {
              overlapsLocked = true;
              break;
            }
            if (queryStems[i + j] !== phrase[j]) {
              allMatch = false;
              break;
            }
          }
          if (overlapsLocked || !allMatch) continue;
          for (let j = 0; j < len; j += 1) locked[i + j] = true;
          const phraseKey = phrase.join(' ');
          const hasPhrase =
            entry.aliasPhrases.some((ap) => ap.length === len && ap.join(' ') === phraseKey) ||
            containsPhrase(entry.visibleStemSeq, phrase);
          if (hasPhrase) {
            for (let j = 0; j < len; j += 1) covered[i + j] = true;
          }
        }
      }

      for (let i = 0; i < queryStems.length; i += 1) {
        if (locked[i]) continue;
        const token = queryStems[i];
        const hasSingleAlias = entry.aliasPhrases.some((ap) => ap.length === 1 && ap[0] === token);
        if (hasSingleAlias || entry.visibleStems.has(token)) {
          covered[i] = true;
        }
      }
      return covered.every(Boolean);
    };

    function TroubleshootingPage() {
      const tc = TROUBLESHOOTING_CONTENT;
      const [query, setQuery] = useState('');
      const [activeCategory, setActiveCategory] = useState('All');

      useEffect(() => {
        window.scrollTo(0, 0);
        updateSEO(TROUBLESHOOTING_ROUTE);
      }, []);

      const normalizedQuery = query.trim().toLowerCase();

      const searchMatchedDefects = useMemo(() => {
        if (!normalizedQuery) return tc.defects;
        const queryStems = tokenizeSearchWords(normalizedQuery).map(stemSearchWord);
        return TROUBLESHOOTING_SEARCH_INDEX
          .filter((entry) => matchesTroubleshootingEntry(entry, normalizedQuery, queryStems))
          .map((entry) => entry.defect);
      }, [normalizedQuery]);

      const categoryCounts = useMemo(() => {
        const counts = { All: searchMatchedDefects.length };
        for (const cat of TROUBLESHOOTING_CATEGORIES) {
          if (cat !== 'All') counts[cat] = 0;
        }
        for (const d of searchMatchedDefects) {
          counts[d.category] = (counts[d.category] || 0) + 1;
        }
        return counts;
      }, [searchMatchedDefects]);

      const filteredDefects = useMemo(() => {
        if (activeCategory === 'All') return searchMatchedDefects;
        return searchMatchedDefects.filter((d) => d.category === activeCategory);
      }, [searchMatchedDefects, activeCategory]);

      const categoryDotColor = (category) => {
        if (category === 'Wall & Clarity') return '#039544';
        if (category === 'Base & Gate') return '#D4A800';
        if (category === 'Neck & Shoulder') return '#49326B';
        return '#E5332E';
      };

      return html`
        <div className="troubleshooting-print-shell pt-28 pb-24 md:pt-36 bg-white min-h-screen overflow-x-clip">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

            <!-- Print-Only Header (A4 Shop-Floor PDF) -->
            <div className="print-only pb-3 mb-4">
              <div className="brand-hairline" style=${{ height: '3px', width: '100%', marginBottom: '10px' }}></div>
              <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', paddingBottom: '10px', borderBottom: '1.5px solid #0B0B0C' }}>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src="/assets/optimized/logo-full.webp" alt="Rainbow Polypack" width="1000" height="279" loading="eager" decoding="sync" style=${{ height: '34px', width: 'auto', display: 'block' }} />
                  <div style=${{ borderLeft: '1px solid #cbd5e1', paddingLeft: '12px' }}>
                    <h2 style=${{ fontSize: '13pt', fontWeight: 800, margin: 0, color: '#0B0B0C' }}>${tc.h1}</h2>
                    <p style=${{ fontSize: '8pt', margin: '2px 0 0', color: '#475569' }}>${tc.subtitle}</p>
                  </div>
                </div>
                <div style=${{ fontSize: '7.5pt', lineHeight: 1.45, textAlign: 'right', color: '#1e293b', maxWidth: '330px' }}>
                  <div><strong>Factory:</strong> ${COMPANY_INFO.factory.full}</div>
                  <div><strong>Head Office:</strong> ${COMPANY_INFO.headOffice.full}</div>
                  <div><strong>Phone:</strong> ${COMPANY_INFO.telephone} | <strong>Email:</strong> ${COMPANY_INFO.email}</div>
                </div>
              </div>
            </div>

            <!-- Screen View -->
            <div className="no-print">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-5 flex items-center gap-2 font-medium">
                <${Link} to="/" className="hover:text-brand-black transition-colors">Home<//>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-slate-800">Troubleshooting</span>
              </nav>

              <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200 mb-8">
                <div className="max-w-2xl">
                  <div className="w-10 h-[3px] brand-hairline mb-4" aria-hidden="true"></div>
                  <h1 className="text-3xl sm:text-4xl font-black text-brand-black tracking-tight leading-[1.15] mb-3">${tc.h1}</h1>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-2">${tc.subtitle}</p>
                  <p className="direct-answer-summary text-sm sm:text-base text-slate-600 leading-relaxed">${tc.summary}</p>
                </div>
                <button
                  type="button"
                  onClick=${() => window.print()}
                  className="group inline-flex items-center justify-center gap-2 self-start sm:self-end px-4 py-2.5 bg-white border border-slate-300 rounded-md text-sm font-semibold text-brand-black hover:border-brand-black hover:bg-slate-50 transition-colors cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-brand-green focus:ring-offset-2"
                >
                  <svg className="w-4 h-4 text-slate-600 group-hover:text-brand-green transition-colors" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 10v6m0 0l-3-3m3 3l3-3M5 20h14a1 1 0 001-1v-4H4v4a1 1 0 001 1zM17 4H7a2 2 0 00-2 2v5h14V6a2 2 0 00-2-2z"></path></svg>
                  ${tc.printButton}
                </button>
              </header>

              <!-- Plain Underline Tabs & Minimal Search Line -->
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:border-b lg:border-slate-200 mb-6">
                <div className="flex flex-nowrap overflow-x-auto no-scrollbar lg:overflow-visible items-center gap-x-5 sm:gap-x-6 border-b border-slate-200 lg:border-b-0" role="tablist" aria-label="Filter defects by area">
                  ${TROUBLESHOOTING_CATEGORIES.map((cat) => {
                    const isSelected = activeCategory === cat;
                    const count = categoryCounts[cat] ?? 0;
                    return html`
                      <button
                        key=${cat}
                        type="button"
                        role="tab"
                        aria-selected=${isSelected}
                        onClick=${() => setActiveCategory(cat)}
                        className=${`relative shrink-0 pb-3 -mb-px text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:text-brand-green ${
                          isSelected ? 'text-brand-black' : 'text-slate-500 hover:text-brand-black'
                        }`}
                      >
                        ${cat} <span className="font-mono text-xs text-slate-400 ml-0.5">${count}</span>
                        ${isSelected && html`
                          <${motion.span}
                            layoutId="ts-tab-underline"
                            transition=${{ type: 'spring', stiffness: 460, damping: 38 }}
                            className="absolute left-0 right-0 bottom-0 h-[2px] brand-hairline"
                            aria-hidden="true"
                          />
                        `}
                      </button>
                    `;
                  })}
                </div>

                <div className="ts-search-line w-full lg:w-64 pb-2.5 border-b border-slate-200 lg:border-b-0">
                  <svg className="w-4 h-4 text-slate-400 absolute left-0 top-1.5 pointer-events-none" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <input
                    type="search"
                    value=${query}
                    onInput=${(e) => setQuery(e.currentTarget.value)}
                    onChange=${(e) => setQuery(e.currentTarget.value)}
                    placeholder=${tc.searchPlaceholder}
                    aria-label="Search defects"
                    className="w-full pl-6 pr-6 py-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  ${query && html`
                    <button
                      type="button"
                      onClick=${() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-0 top-0.5 text-slate-400 hover:text-brand-black text-base leading-none cursor-pointer px-1"
                    >
                      ×
                    </button>
                  `}
                </div>
              </div>

              <!-- Results -->
              <h2 className="sr-only">Common blowing defects and fixes</h2>
              ${filteredDefects.length === 0 ? html`
                <div className="py-16 text-center border-b border-slate-200">
                  <p className="text-base font-semibold text-brand-black mb-1">No matching defects found.</p>
                  <p className="text-sm text-slate-500 mb-4">Try a simpler word like white, bottom, neck, or smell.</p>
                  <button
                    type="button"
                    onClick=${() => { setQuery(''); setActiveCategory('All'); }}
                    className="text-sm font-semibold text-brand-green underline underline-offset-4 cursor-pointer"
                  >
                    Show all 15 defects
                  </button>
                </div>
              ` : html`
                <!-- Desktop Hairline Ledger Table -->
                <div className="hidden md:block">
                  <table className="w-full table-fixed text-left border-collapse">
                    <thead>
                      <tr className="text-[11px] uppercase tracking-wider text-slate-500">
                        <th className="sticky top-[85px] z-20 bg-white/95 backdrop-blur-sm w-[5%] py-3 pl-3 pr-3 font-semibold border-b-2 border-brand-black">#</th>
                        <th className="sticky top-[85px] z-20 bg-white/95 backdrop-blur-sm w-[22%] py-3 px-3 font-semibold border-b-2 border-brand-black">Defect</th>
                        <th className="sticky top-[85px] z-20 bg-white/95 backdrop-blur-sm w-[26%] py-3 px-3 font-semibold border-b-2 border-brand-black">Why it happens</th>
                        <th className="sticky top-[85px] z-20 bg-slate-50/95 backdrop-blur-sm w-[25%] py-3 px-3.5 font-semibold border-b-2 border-brand-black text-slate-800">How to fix it</th>
                        <th className="sticky top-[85px] z-20 bg-white/95 backdrop-blur-sm w-[22%] py-3 pl-3 font-semibold border-b-2 border-brand-black">Preform check</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm leading-relaxed align-top divide-y divide-slate-200 border-b border-slate-200">
                      ${filteredDefects.map((item) => html`
                        <tr key=${item.number} className="group hover:bg-slate-50/60 transition-colors duration-150">
                          <td className="py-5 pr-3 pl-3 font-mono text-xs text-slate-400 border-l-2 border-transparent group-hover:border-brand-green transition-colors duration-150">${item.number}</td>
                          <td className="py-5 px-3">
                            <p className="font-bold text-brand-black leading-snug">${item.defect}</p>
                            <p className="text-xs text-slate-500 mt-1.5 inline-flex items-center gap-1.5">
                              <span className="inline-block w-1.5 h-1.5 rounded-full shrink-0" style=${{ backgroundColor: categoryDotColor(item.category) }} aria-hidden="true"></span>
                              <span>${item.category}</span>
                            </p>
                          </td>
                          <td className="py-5 px-3 text-slate-700">${item.rootCauses}</td>
                          <td className="py-5 px-3.5 text-slate-900 bg-slate-50/55 group-hover:bg-emerald-50/35 transition-colors duration-150">${item.correctiveActions}</td>
                          <td className="py-5 pl-3 text-slate-600">${item.qualityCheck}</td>
                        </tr>
                      `)}
                    </tbody>
                  </table>
                </div>

                <!-- Mobile Flat Hairline List -->
                <div className="md:hidden divide-y divide-slate-200 border-t border-b border-slate-200">
                  ${filteredDefects.map((item) => html`
                    <article key=${item.number} className="py-5">
                      <div className="flex items-baseline gap-2.5 mb-2.5">
                        <span className="font-mono text-xs text-slate-400 shrink-0">${item.number}</span>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-brand-black leading-snug">${item.defect}</h3>
                          <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 rounded-full shrink-0" style=${{ backgroundColor: categoryDotColor(item.category) }} aria-hidden="true"></span>
                            <span>${item.category}</span>
                          </p>
                        </div>
                      </div>
                      <dl className="pl-7 space-y-2.5 text-[15px] leading-relaxed">
                        <div>
                          <dt className="text-xs font-semibold text-slate-500">Why it happens</dt>
                          <dd className="text-slate-700">${item.rootCauses}</dd>
                        </div>
                        <div className="bg-slate-50/80 border-l-2 border-brand-green pl-3 py-2 pr-2">
                          <dt className="text-xs font-semibold text-slate-700">How to fix it</dt>
                          <dd className="text-slate-900">${item.correctiveActions}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-500">Preform check</dt>
                          <dd className="text-slate-600">${item.qualityCheck}</dd>
                        </div>
                      </dl>
                    </article>
                  `)}
                </div>
              `}

              <!-- Plain Hairline FAQ Section -->
              <section className="mt-16 max-w-3xl">
                <div className="w-8 h-[3px] brand-hairline mb-3" aria-hidden="true"></div>
                <h2 className="text-2xl font-black text-brand-black tracking-tight mb-6">Common questions</h2>
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  ${tc.faqs.map((faq, idx) => html`
                    <div key=${idx} className="py-5 flex gap-4 items-baseline">
                      <span className="font-mono text-xs text-slate-400 shrink-0">0${idx + 1}</span>
                      <div>
                        <h3 className="text-base font-bold text-brand-black mb-1.5">${faq.q}</h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">${faq.a}</p>
                      </div>
                    </div>
                  `)}
                </div>
              </section>
            </div>

            <!-- Print-Only Full 15-Defect Matrix + FAQs -->
            <div className="print-only">
              <table className="print-table">
                <thead>
                  <tr>
                    <th style=${{ width: '4%' }}>#</th>
                    <th style=${{ width: '21%' }}>Defect</th>
                    <th style=${{ width: '27%' }}>Why it happens</th>
                    <th style=${{ width: '26%' }}>How to fix it</th>
                    <th style=${{ width: '22%' }}>Preform check</th>
                  </tr>
                </thead>
                <tbody>
                  ${tc.defects.map((item) => html`
                    <tr key=${'print-' + item.number}>
                      <td style=${{ fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>${item.number}</td>
                      <td>
                        <div style=${{ fontWeight: 700, marginBottom: '2px' }}>${item.defect}</div>
                        <div style=${{ fontSize: '7pt', color: '#475569', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span style=${{ display: 'inline-block', width: '5px', height: '5px', borderRadius: '9999px', backgroundColor: categoryDotColor(item.category) }}></span>
                          <span>${item.category}</span>
                        </div>
                      </td>
                      <td>${item.rootCauses}</td>
                      <td style=${{ backgroundColor: '#f8fafc' }}>${item.correctiveActions}</td>
                      <td>${item.qualityCheck}</td>
                    </tr>
                  `)}
                </tbody>
              </table>

              <div style=${{ marginTop: '14px' }}>
                <div style=${{ fontSize: '10pt', fontWeight: 800, borderBottom: '1px solid #0B0B0C', paddingBottom: '3px', marginBottom: '8px' }}>Common questions</div>
                ${tc.faqs.map((faq, idx) => html`
                  <div key=${'pfaq-' + idx} className="print-keep-together" style=${{ marginBottom: '7px' }}>
                    <div style=${{ fontSize: '8.5pt', fontWeight: 700 }}>0${idx + 1}. ${faq.q}</div>
                    <div style=${{ fontSize: '8pt', lineHeight: 1.4, color: '#334155', marginTop: '1px' }}>${faq.a}</div>
                  </div>
                `)}
              </div>

              <div className="print-keep-together" style=${{ marginTop: '16px', paddingTop: '8px', borderTop: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '7pt', color: '#475569' }}>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <img src="/assets/optimized/icon-rp-256.webp" alt="RP" width="256" height="162" loading="eager" decoding="sync" style=${{ height: '14px', width: 'auto', display: 'block' }} />
                  <strong style=${{ color: '#0B0B0C' }}>Rainbow Polypack</strong>
                  <span>| rainbowpolypack.com</span>
                </div>
                <div>${COMPANY_INFO.telephone} | ${COMPANY_INFO.email}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function NotFoundPage() {
      useEffect(() => {
        window.scrollTo(0, 0);
        const notFoundTitle = 'Page Not Found | Rainbow Polypack';
        const notFoundDesc = 'The page you requested could not be found on rainbowpolypack.com.';
        document.title = notFoundTitle;
        setMetaTag('robots', 'noindex, follow');
        setMetaTag('description', notFoundDesc);
        setMetaTag('og:title', notFoundTitle, true);
        setMetaTag('og:description', notFoundDesc, true);
        setMetaTag('twitter:title', notFoundTitle);
        setMetaTag('twitter:description', notFoundDesc);
        document.querySelector('link[rel="canonical"]')?.remove();
        document.querySelector('meta[property="og:url"]')?.remove();
        document.querySelector('meta[name="twitter:url"]')?.remove();
        document.querySelector('meta[property="twitter:url"]')?.remove();
        document.querySelector('script[type="application/ld+json"]')?.remove();
      }, []);
      return html`
        <div className="pt-40 pb-24 min-h-[70vh] bg-brand-white flex items-center justify-center px-6">
          <div className="max-w-xl text-center">
            <p className="text-6xl font-black text-brand-green mb-4">404</p>
            <h1 className="text-3xl md:text-4xl font-black text-brand-black mb-4">Page Not Found</h1>
            <p className="text-slate-600 text-base md:text-lg mb-8">The page you are looking for does not exist or has moved.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <${Link} to="/" className="px-6 py-3 bg-brand-green text-white rounded-lg font-bold text-sm hover:bg-brand-black transition-colors">Go Home<//>
              <${Link} to="/products" className="px-6 py-3 bg-white border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">All Products<//>
              <${Link} to="/ctc-29-21mm-preforms" className="px-6 py-3 bg-white border border-slate-200 text-slate-800 rounded-lg font-bold text-sm hover:border-brand-green hover:text-brand-green transition-colors">CTC 29/21mm Preforms<//>
            </div>
          </div>
        </div>
      `;
    }

    function App() {
      const RouterComponent = window.location.protocol === 'file:' ? HashRouter : BrowserRouter;
      const waText = encodeURIComponent("Hello Rainbow Polypack Team, I am interested in requesting samples/quotation for your PET preforms.");
      const waLink = `https://wa.me/918735817667?text=${waText}`;
      return html`
        <${MotionConfig} reducedMotion="user">
          <${RouterComponent}>
            <a href="#main-content" className="skip-link">Skip to main content</a>
            <div className="flex flex-col min-h-screen selection:bg-brand-green/20 selection:text-brand-black">
              <${CustomCursor} />
              <${Navbar} />
              <main id="main-content" className="flex-grow">
                <${Routes}>
                  <${Route} path="/" element=${html`<${Home} />`} />
                  <${Route} path="/products" element=${html`<${ProductsPage} />`} />
                  <${Route} path="/ctc-29-21mm-preforms" element=${html`<${NeckCategoryPage} slug="ctc-29-21mm-preforms" />`} />
                  <${Route} path="/26-22-short-neck-preforms" element=${html`<${NeckCategoryPage} slug="26-22-short-neck-preforms" />`} />
                  <${Route} path="/82mm-wide-mouth-preforms" element=${html`<${NeckCategoryPage} slug="82mm-wide-mouth-preforms" />`} />
                  <${Route} path="/73mm-wide-mouth-preforms" element=${html`<${NeckCategoryPage} slug="73mm-wide-mouth-preforms" />`} />
                  <${Route} path="/ctc-29-21mm-hdpe-caps" element=${html`<${NeckCategoryPage} slug="ctc-29-21mm-hdpe-caps" />`} />
                  <${Route} path="/edible-oil-pet-preforms" element=${html`<${GuidePage} slug="edible-oil-pet-preforms" />`} />
                  <${Route} path="/rpet-preforms-india" element=${html`<${GuidePage} slug="rpet-preforms-india" />`} />
                  <${Route} path="/pet-preform-weight-guide" element=${html`<${GuidePage} slug="pet-preform-weight-guide" />`} />
                  <${Route} path=${TROUBLESHOOTING_ROUTE} element=${html`<${TroubleshootingPage} />`} />
                  <${Route} path="/troubleshooting" element=${html`<${Navigate} to=${TROUBLESHOOTING_ROUTE} replace />`} />
                  <${Route} path="/guides/pet-preform-blow-molding-troubleshooting" element=${html`<${Navigate} to=${TROUBLESHOOTING_ROUTE} replace />`} />
                  <${Route} path="/pet-blow-moulding-troubleshooting" element=${html`<${Navigate} to=${TROUBLESHOOTING_ROUTE} replace />`} />
                  <${Route} path="/manufacturing" element=${html`<${ManufacturingPage} />`} />
                  <${Route} path="/about" element=${html`<${AboutUs} />`} />
                  <${Route} path="/sustainability" element=${html`<${Sustainability} />`} />
                  <${Route} path="/enquiry" element=${html`<${EBrochure} />`} />
                  <${Route} path="/brochure" element=${html`<${Navigate} to="/enquiry" replace />`} />
                  <${Route} path="/quote" element=${html`<${Navigate} to="/enquiry" replace />`} />
                  <${Route} path="/privacy" element=${html`<${PrivacyPolicy} />`} />
                  <${Route} path="/terms" element=${html`<${TermsOfService} />`} />
                  <${Route} path="*" element=${html`<${NotFoundPage} />`} />
                <//>
              </main>
              <${Footer} />
              <${MagneticButton} aria-label="Contact us on WhatsApp" onClick=${() => window.open(waLink, '_blank', 'noopener,noreferrer')} className="no-print fixed bottom-6 md:bottom-8 right-6 md:right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] group border border-[#25D366]/20 cursor-pointer">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              <//>
            </div>
          <//>
        <//>
      `;
    }
    const root = createRoot(document.getElementById('root'));
    root.render(html`
      <${LanguageProvider}>
        <${App} />
      <//>
    `);