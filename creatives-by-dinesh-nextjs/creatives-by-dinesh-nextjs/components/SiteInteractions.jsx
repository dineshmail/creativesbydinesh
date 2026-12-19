"use client";

import { useEffect } from "react";
import { siteConfig } from "../content/site-config";

export default function SiteInteractions() {
  useEffect(() => {
  const controller = new AbortController();
  const signal = controller.signal;
  let io;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header: subtle background once scrolled, plus progress bar
  const top = document.getElementById('top');
  const bar = document.getElementById('progress');
  function onScroll() {
    top.classList.toggle('scrolled', scrollY > 8);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  }
  addEventListener('scroll', onScroll, { passive: true, signal });
  onScroll();

  // mobile menu
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  }, { signal });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }, { signal }));

  // scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
  }

  // work filters
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.work');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    cards.forEach(card => { card.hidden = !(f === 'all' || card.dataset.cat === f); });
  }, { signal }));

  // case study viewer
  const cases = [
    { title: 'Brand Identity System', tag: 'Branding', img: 'https://images.pexels.com/photos/8490097/pexels-photo-8490097.jpeg', alt: 'Brand identity stationery on a dark desk',
      brief: 'A small studio needed an identity that felt premium without becoming cold. I built a flexible mark, a two-colour system and a type pairing that works from a business card to a shop front.',
      result: 'One consistent look across print, social and signage, with a guideline sheet the team uses every week.',
      deliv: 'Logo, colour system, type, guidelines', formats: 'Print, screen, signage', time: '3 weeks' },
    { title: 'Social Campaign Kit', tag: 'Social Media', img: 'https://images.pexels.com/photos/20046367/pexels-photo-20046367.jpeg', alt: 'Social media feed on a laptop',
      brief: 'A launch campaign across feed, reels and stories with a tight deadline. I designed a modular template set so the team could publish daily without a designer in the loop.',
      result: 'A repeatable template system that kept one visual voice across every post and story.',
      deliv: '40+ templates, story and reel covers', formats: 'Feed, story, reel cover', time: '2 weeks' },
    { title: 'Product Packaging Series', tag: 'Packaging', img: 'https://images.pexels.com/photos/8015895/pexels-photo-8015895.jpeg', alt: 'Minimal product packaging mockup',
      brief: 'A range of skincare products needed packaging that read clearly on a crowded shelf. I built a shared system: one colour per product family, one clean information panel and a consistent label grid.',
      result: 'A family of packs that is easy to recognise from across the shop floor.',
      deliv: 'Packaging layouts, label system, print files', formats: 'Print-ready PDF, dielines', time: '4 weeks' },
    { title: 'Website Interface Concept', tag: 'Website UI/UX', img: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg', alt: 'Workspace with design software open on screen',
      brief: 'A landing page that had too many competing buttons. I simplified the hierarchy, gave the primary action one clear colour and rebuilt the layout around the visitor journey.',
      result: 'A calmer, single-goal page layout ready for the developer, with a component set for future pages.',
      deliv: 'Wireframes, UI screens, component set', formats: 'Figma-ready screens, web specs', time: '2 weeks' },
    { title: 'Magazine Layout Design', tag: 'Editorial', img: 'https://images.pexels.com/photos/7787200/pexels-photo-7787200.jpeg', alt: 'Minimal magazine layouts on a dark table',
      brief: 'An independent magazine wanted a confident, editorial feel across its features. I built a modular grid and a type scale that let long reads and bold image spreads sit together.',
      result: 'A repeatable layout system that the editor now uses for every issue.',
      deliv: 'Grid, type scale, feature layouts', formats: 'Print PDF, digital edition', time: '3 weeks' },
    { title: 'Logo Exploration', tag: 'Logo Design', img: 'https://images.pexels.com/photos/9849312/pexels-photo-9849312.jpeg', alt: 'Designer sketching logo ideas on paper',
      brief: 'A new brand needed a mark that could stand alone as an icon. I sketched dozens of routes, tested them at small sizes and narrowed the field to one mark with a clear story.',
      result: 'A final mark that works at favicon size and at full poster scale.',
      deliv: 'Concept sketches, final logo, usage rules', formats: 'SVG, PNG, print vector', time: '1–2 weeks' }
  ];
  const dlg = document.getElementById('case');
  const $ = id => document.getElementById(id);
  document.querySelectorAll('.work').forEach(card => card.addEventListener('click', () => {
    const c = cases[+card.dataset.case];
    $('case-img').src = c.img; $('case-img').alt = c.alt;
    $('case-tag').textContent = c.tag; $('case-title').textContent = c.title;
    $('case-brief').textContent = c.brief; $('case-result').textContent = 'Result: ' + c.result;
    $('case-deliv').textContent = c.deliv; $('case-formats').textContent = c.formats; $('case-time').textContent = c.time;
    dlg.showModal();
  }, { signal }));
  $('case-close').addEventListener('click', () => dlg.close(), { signal });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }, { signal });
  dlg.querySelector('#case-cta').addEventListener('click', () => dlg.close(), { signal });

  // enquiry form: opens the visitor's email app with the brief filled in
  const form = $('enquiry');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = new FormData(form);
    const body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nService: ' + d.get('service') + '\n\n' + d.get('brief');
    location.href = 'mailto:' + siteConfig.contactEmail + '?subject=' + encodeURIComponent('Project enquiry: ' + d.get('service')) + '&body=' + encodeURIComponent(body);
    $('form-note').textContent = 'Your email app should open with the brief ready to send. If it didn\u2019t, write to ' + siteConfig.contactEmail + ' directly.';
  }, { signal });

    return () => {
      controller.abort();
      io?.disconnect();
    };
  }, []);

  return null;
}
