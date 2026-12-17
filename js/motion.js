/* Homepage motion: letterhead opening, sections easing in, job list filter. Off for visitors who ask for reduced motion. */
{
  if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const root = document.documentElement;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Letterhead opening (only when the page opens at the top)
    if (!location.hash && window.scrollY < 40) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(root, { '--vline': 0 }, { '--vline': 1, duration: 1.1, ease: 'power2.inOut' })
        .fromTo(root, { '--hline': 0 }, { '--hline': 1, duration: 0.8, ease: 'power2.inOut' }, 0.35)
        .from('.lock .name', { autoAlpha: 0, y: 14, duration: 0.7 }, 0.55)
        .from('.lock .lic', { autoAlpha: 0, y: 10, duration: 0.6 }, 0.7)
        .from('header nav a', { autoAlpha: 0, y: 8, duration: 0.5, stagger: 0.04 }, 0.85)
        .from('.open h1', { autoAlpha: 0, y: 28, duration: 0.9 }, 0.95)
        .from('.open p, .open .acts', { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.12 }, 1.15)
        .fromTo('.hstack', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' }, 1.1);
    }

    // 2. Sections ease in as they reach the screen
    const sel = 'main section h2, .facts > div, .creds, .letter > p, .leads article, .team > div, .work figure, .clients li, .build > div, .quotes figure, #contact .in > *';
    ScrollTrigger.batch(sel, {
      start: 'top 92%', once: true,
      onEnter: els => gsap.fromTo(els, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true })
    });
    gsap.utils.toArray(sel).forEach(el => { if (el.getBoundingClientRect().top > innerHeight * 0.92) gsap.set(el, { autoAlpha: 0, y: 26 }); });

    // 3. Job list rows settle in after filtering
    const play = () => {
      const rows = [...document.querySelectorAll('#jobrows tr')].filter(r => !r.hidden);
      gsap.fromTo(rows, { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out', stagger: 0.05, overwrite: true });
    };
    document.querySelectorAll('.types button').forEach(b => b.addEventListener('click', play));
    document.getElementById('ownsel')?.addEventListener('change', play);
  }
}
