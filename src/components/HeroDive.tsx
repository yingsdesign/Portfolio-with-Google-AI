import { useEffect, useRef } from 'react';
import { DIVE_CASE_STUDIES, DIVE_ASSETS, type CaseStudy } from '../data/portfolio';
import ParticleField from './ParticleField';

const HERO_SCRIPTS = ['product-design', 'ai-native-ux', 'motion-design', 'graphic-design'] as const;

interface HeroDiveProps {
  visible: boolean;
  inputEnabled: boolean;
  onExitToPortfolio: (sectionId?: string, fromMode?: 'hero' | 'case') => void;
  onOpenVisual?: (filter?: 'all' | 'motion' | 'graphic') => void;
  onInspectCase: (study: CaseStudy) => void;
  replayMode: 'hero' | 'case-last' | null;
  replayNonce: number;
}

export default function HeroDive({
  visible,
  inputEnabled,
  onExitToPortfolio,
  onOpenVisual,
  onInspectCase,
  replayMode,
  replayNonce,
}: HeroDiveProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const casePlateRef = useRef<HTMLDivElement>(null);
  const wmRef = useRef<SVGSVGElement>(null);
  const maskGroupRef = useRef<SVGGElement>(null);
  const scriptRef = useRef<HTMLDivElement>(null);
  const scriptTextRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const transRef = useRef<HTMLVideoElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const screenHitRef = useRef<HTMLButtonElement>(null);

  const mWmRef = useRef<SVGSVGElement>(null);
  const mScriptRef = useRef<HTMLDivElement>(null);
  const mScriptTextRef = useRef<HTMLSpanElement>(null);
  const mBadgeBoxRef = useRef<HTMLDivElement>(null);
  const mBadgeInnerRef = useRef<HTMLDivElement>(null);

  const ticketRef = useRef<HTMLElement>(null);
  const ticketH2Ref = useRef<HTMLHeadingElement>(null);
  const ticketRowsRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const descKeyRef = useRef<HTMLDivElement>(null);
  const descPRef = useRef<HTMLParagraphElement>(null);
  const descNumRef = useRef<HTMLDivElement>(null);
  const openCaseBtnRef = useRef<HTMLButtonElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const logoBtnRef = useRef<HTMLButtonElement>(null);
  const caseContinueRef = useRef<HTMLButtonElement>(null);

  const stateRef = useRef({
    mode: 'hero' as 'hero' | 'case',
    cur: 0,
    busy: false,
    transReady: false,
    swayAnims: [] as Animation[],
    heroAnims: [] as Animation[],
    inputEnabled: true,
    toHeroFn: () => {},
    toCaseFn: () => {},
    enterHeroFn: () => {},
    enterCaseLastFn: () => {},
    placeFn: (_m: 'hero' | 'case', _caseIdx?: number) => {},
  });

  useEffect(() => {
    stateRef.current.inputEnabled = inputEnabled;
  }, [inputEnabled]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const rootEl = rootRef.current;
    if (rootEl) {
      rootEl.inert = !visible;
    }
    if (visible) {
      html.classList.add('dive-locked');
      body.classList.add('dive-locked');
    } else {
      html.classList.remove('dive-locked');
      body.classList.remove('dive-locked');
    }
    return () => {
      html.classList.remove('dive-locked');
      body.classList.remove('dive-locked');
    };
  }, [visible]);

  useEffect(() => {
    if (replayNonce === 0) return;
    const st = stateRef.current;
    if (replayMode === 'hero') {
      st.enterHeroFn();
    } else if (replayMode === 'case-last') {
      st.enterCaseLastFn();
    }
  }, [replayNonce, replayMode]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const frameEl = frameRef.current;
    const plateImg = plateRef.current;
    const casePlateEl = casePlateRef.current;
    const wmEl = wmRef.current;
    const maskGroup = maskGroupRef.current;
    const scriptEl = scriptRef.current;
    const scriptTextEl = scriptTextRef.current;
    const badgeEl = badgeRef.current;
    const transVid = transRef.current;
    const screenEl = screenRef.current;
    const flashEl = flashRef.current;
    const screenHitEl = screenHitRef.current;

    const mWmEl = mWmRef.current;
    const mScriptEl = mScriptRef.current;
    const mScriptTextEl = mScriptTextRef.current;
    const mBadgeBox = mBadgeBoxRef.current;
    const mBadgeInner = mBadgeInnerRef.current;

    const ticketEl = ticketRef.current;
    const ticketH2 = ticketH2Ref.current;
    const ticketRowsContainer = ticketRowsRef.current;
    const descEl = descRef.current;
    const descKey = descKeyRef.current;
    const descP = descPRef.current;
    const descNum = descNumRef.current;
    const openCaseBtn = openCaseBtnRef.current;
    const prevBtn = prevBtnRef.current;
    const nextBtn = nextBtnRef.current;
    const hintEl = hintRef.current;
    const logoBtn = logoBtnRef.current;
    const caseContinueBtn = caseContinueRef.current;

    if (
      !rootEl ||
      !frameEl ||
      !plateImg ||
      !casePlateEl ||
      !wmEl ||
      !maskGroup ||
      !scriptEl ||
      !scriptTextEl ||
      !badgeEl ||
      !transVid ||
      !screenEl ||
      !flashEl ||
      !screenHitEl ||
      !mWmEl ||
      !mScriptEl ||
      !mScriptTextEl ||
      !mBadgeBox ||
      !mBadgeInner ||
      !ticketEl ||
      !ticketH2 ||
      !ticketRowsContainer ||
      !descEl ||
      !descKey ||
      !descP ||
      !descNum ||
      !openCaseBtn ||
      !prevBtn ||
      !nextBtn ||
      !hintEl ||
      !logoBtn ||
      !caseContinueBtn
    ) {
      return;
    }

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dur = (ms: number) => (RM ? 0 : ms);
    const EASE_OUT = 'cubic-bezier(.2,.8,.2,1)';
    const EASE_IN = 'cubic-bezier(.5,0,.75,0)';
    const EASE_GLIDE = 'cubic-bezier(.65,0,.35,1)';
    const rootStyle = document.documentElement.style;

    const slides = Array.from(screenEl.querySelectorAll<HTMLDivElement>('.case-slide'));
    const ticketRows = Array.from(ticketRowsContainer.querySelectorAll<HTMLDivElement>('div'));
    const topbarItems = Array.from(rootEl.querySelectorAll<HTMLElement>('.hero-topbar .pre'));

    const st = stateRef.current;
    const isMob = () =>
      window.innerWidth <= 960 || (window.innerWidth <= 1120 && window.innerHeight > window.innerWidth);

    // Preload local video transition clip
    transVid.src = DIVE_ASSETS.trans;
    const onTransLoaded = () => {
      st.transReady = true;
    };
    if (transVid.readyState >= 2) {
      st.transReady = true;
    }
    transVid.addEventListener('loadeddata', onTransLoaded);

    const DEVICE_BOUNDS: Record<CaseStudy['device'], { w: number; top: number; bot: number }> = {
      laptop: { w: 988, top: 82, bot: 711 },
      pad: { w: 372, top: 82, bot: 718 },
      phone: { w: 298, top: 90, bot: 718 },
    };

    function pose(targetMode: 'hero' | 'case', caseIdx = st.cur) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mob = isMob();
      if (!mob) {
        const cover = Math.max(W / 1440, H / 810);
        const u = Math.min(W / 1440, H / 900);
        if (targetMode === 'hero') {
          return { s: cover, x: (W - 1440 * cover) / 2, y: 0, mob: false };
        }
        const study = DIVE_CASE_STUDIES[caseIdx] || DIVE_CASE_STUDIES[0];
        const bounds = DEVICE_BOUNDS[study.device];
        const topClear = 96;
        const botClear = Math.max(88, 92 * u);
        const availH = Math.max(240, H - topClear - botClear);
        const fitH = availH / (bounds.bot - bounds.top);
        const ticketW = Math.min(280, Math.max(210, 0.185 * W));
        const sideReserve = 0.045 * W + ticketW + 32;
        const fitW = Math.max(0.42, (W - sideReserve * 2) / bounds.w);
        const s = Math.min(cover, fitH, fitW);
        const midY = topClear + availH / 2;
        const y = midY - ((bounds.top + bounds.bot) / 2) * s;
        return { s, x: (W - 1440 * s) / 2, y, mob: false };
      }
      if (targetMode === 'hero') {
        const s = Math.min(W / 650, (0.62 * H) / 810);
        const x = W / 2 - 805 * s;
        const y = H - 790 * s;
        return { s, x, y, mob: true };
      }
      const study = DIVE_CASE_STUDIES[caseIdx] || DIVE_CASE_STUDIES[0];
      const bounds = DEVICE_BOUNDS[study.device];
      const navH = 0.022 * H + 46 + 24;
      const ticketH = ticketEl!.offsetHeight || 168;
      const descH = descEl!.offsetHeight || 72;
      const uiBottom = 78 + ticketH + 14 + Math.max(72, descH) + 14;
      const availH = Math.max(120, H - navH - uiBottom);
      const s = Math.min((W - 28) / bounds.w, Math.max(0.2, availH / (bounds.bot - bounds.top)));
      const x = W / 2 - 720 * s;
      const midY = uiBottom + availH / 2;
      const y = midY - ((bounds.top + bounds.bot) / 2) * s;
      return { s, x, y, mob: true };
    }

    function fitHero(p: { s: number; x: number; y: number; mob: boolean }) {
      if (p.mob) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const { s, x, y } = p;
      const vl = Math.max(0, -x / s);
      const vr = Math.min(1440, (W - x) / s);
      const pad = 18 / s;

      const wLeft = vl + 0.6 * pad;
      const wWidth = vr - vl - 1.2 * pad;
      wmEl!.style.left = wLeft + 'px';
      wmEl!.style.width = wWidth + 'px';

      // Keep person-head SVG mask aligned to hero_plate frame coordinates (compensating +58px top offset on .wm)
      const scaleX = 1440 / wWidth;
      const tx = -wLeft * scaleX;
      maskGroup!.setAttribute('transform', `translate(${tx.toFixed(2)}, -58) scale(${scaleX.toFixed(4)}, 1)`);

      badgeEl!.style.left = Math.min(986, vr - pad - 417) + 'px';
      const vb = Math.min(810, (H - y) / s);
      badgeEl!.style.top = Math.min(-165, vb - 56 / s - 935) + 'px';

      // Align script discipline tags horizontally with the 4.5vw left nav/content rail
      scriptEl!.style.left = vl + (0.045 * W) / s + 'px';
    }

    function place(targetMode: 'hero' | 'case', caseIdx = st.cur) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mob = isMob();
      const desktopScale = Math.min(1.2, Math.max(0.9, Math.min(W / 1440, H / 900)));
      const mobScale = Math.min(1.35, Math.max(0.88, W / 430));
      rootStyle.setProperty('--n', (mob ? mobScale : desktopScale) + 'px');

      const p = pose(targetMode, caseIdx);
      frameEl!.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;
      frameEl!.classList.toggle('m-case', targetMode === 'case');
      rootEl!.classList.toggle('m-case', targetMode === 'case');
      const isCase = targetMode === 'case';
      [prevBtn!, nextBtn!, openCaseBtn!, caseContinueBtn!, screenHitEl!].forEach((btn) => {
        btn.tabIndex = isCase ? 0 : -1;
        btn.setAttribute('aria-hidden', isCase ? 'false' : 'true');
      });
      frameEl!.classList.toggle('d-fade', !p.mob);
      frameEl!.classList.toggle('m-fade', p.mob);
      if (!p.mob && targetMode === 'hero') fitHero(p);
      if (p.mob) {
        const mbW = mBadgeBox!.offsetWidth || Math.min(W * 0.27, 190);
        rootStyle.setProperty('--mbs', (mbW / 582).toFixed(6));
        rootStyle.setProperty('--th', (ticketEl!.offsetHeight || 0) + 'px');
      }
    }
    st.placeFn = place;

    function stopSway() {
      st.swayAnims.forEach((a) => a.cancel());
      st.swayAnims = [];
    }

    function startSway() {
      stopSway();
      if (RM || st.mode !== 'hero' || st.busy) return;
      [badgeEl!, mBadgeInner!].forEach((el) => {
        st.swayAnims.push(
          el.animate([{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }], {
            duration: 3200,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out',
          })
        );
      });
    }

    function swingBadge(el: HTMLElement) {
      if (RM || st.mode !== 'hero' || st.busy) return;
      el.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-6deg)' },
          { transform: 'rotate(4deg)' },
          { transform: 'rotate(-2deg)' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: 1400, easing: 'ease-out', composite: 'add' }
      );
    }

    const desktopHit = badgeEl.querySelector('.hit');
    const mobileHit = mBadgeInner.querySelector('.hit');
    const onDesktopHit = () => swingBadge(badgeEl);
    const onMobileHit = () => swingBadge(mBadgeInner);
    desktopHit?.addEventListener('pointerenter', onDesktopHit);
    mobileHit?.addEventListener('pointerenter', onMobileHit);

    function clearHeroAnims() {
      st.heroAnims.forEach((a) => a.cancel());
      st.heroAnims = [];
      stopSway();
    }

    let scriptIdx = 0;
    let scriptCycleTimer: ReturnType<typeof setInterval> | null = null;
    let scriptSwapTimeout: ReturnType<typeof setTimeout> | null = null;
    let scriptStartTimeout: ReturnType<typeof setTimeout> | null = null;

    function stopScriptCycle() {
      if (scriptCycleTimer) {
        clearInterval(scriptCycleTimer);
        scriptCycleTimer = null;
      }
      if (scriptSwapTimeout) {
        clearTimeout(scriptSwapTimeout);
        scriptSwapTimeout = null;
      }
      if (scriptStartTimeout) {
        clearTimeout(scriptStartTimeout);
        scriptStartTimeout = null;
      }
      [scriptTextEl!, mScriptTextEl!].forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.filter = 'none';
      });
    }

    function startScriptCycle(delayMs = 0) {
      stopScriptCycle();
      const begin = () => {
        scriptCycleTimer = setInterval(() => {
          if (st.mode !== 'hero' || st.busy || !st.inputEnabled) return;
          scriptIdx = (scriptIdx + 1) % HERO_SCRIPTS.length;
          const nextLabel = HERO_SCRIPTS[scriptIdx];

          if (RM) {
            scriptTextEl!.textContent = nextLabel;
            mScriptTextEl!.textContent = nextLabel;
            return;
          }

          [scriptTextEl!, mScriptTextEl!].forEach((el) => {
            el.getAnimations().forEach((a) => a.cancel());
            el.animate(
              [
                { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
                { opacity: 0, transform: 'translateY(-10px)', filter: 'blur(6px)' },
              ],
              { duration: 300, easing: EASE_IN, fill: 'forwards' }
            );
          });

          scriptSwapTimeout = setTimeout(() => {
            if (st.mode !== 'hero') return;
            scriptTextEl!.textContent = nextLabel;
            mScriptTextEl!.textContent = nextLabel;
            [scriptTextEl!, mScriptTextEl!].forEach((el) => {
              el.getAnimations().forEach((a) => a.cancel());
              el.animate(
                [
                  { opacity: 0, transform: 'translateY(12px)', filter: 'blur(6px)' },
                  { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
                ],
                { duration: 520, easing: EASE_OUT, fill: 'forwards' }
              );
            });
          }, 310);
        }, 3200);
      };

      if (delayMs > 0) {
        scriptStartTimeout = setTimeout(begin, delayMs);
      } else {
        begin();
      }
    }

    function runEntrance() {
      if (rootEl!.dataset.in) return;
      rootEl!.dataset.in = '1';

      requestAnimationFrame(() => {
        rootEl!.querySelectorAll('.pre').forEach((el) => el.classList.remove('pre'));
        if (RM) {
          hintEl!.style.opacity = '0.85';
          return;
        }

        topbarItems.forEach((item, i) => {
          item.animate(
            [
              { opacity: 0, transform: 'translateY(-16px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 650, delay: 120 + i * 70, easing: EASE_OUT, fill: 'both' }
          );
        });

        [wmEl!, mWmEl!].forEach((el) => {
          st.heroAnims.push(
            el.animate(
              [
                { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
                { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
              ],
              { duration: 1100, delay: 260, easing: EASE_OUT, fill: 'both' }
            )
          );
        });

        [scriptEl!, mScriptEl!].forEach((el) => {
          st.heroAnims.push(
            el.animate(
              [
                { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                { opacity: 1, clipPath: 'inset(0)' },
              ],
              { duration: 900, delay: 1050, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }
            )
          );
        });

        let badgeDoneCount = 0;
        [badgeEl!, mBadgeInner!].forEach((el) => {
          const anim = el.animate(
            [
              { opacity: 0, transform: 'translateY(-120%) rotate(8deg)' },
              { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
              { opacity: 1, transform: 'rotate(1.6deg)', offset: 0.8 },
              { opacity: 1, transform: 'rotate(0deg)' },
            ],
            { duration: 1500, delay: 700, easing: EASE_OUT, fill: 'both' }
          );
          st.heroAnims.push(anim);
          anim.finished
            .then(() => {
              badgeDoneCount++;
              if (badgeDoneCount === 2) startSway();
            })
            .catch(() => {});
        });

        hintEl!.animate([{ opacity: 0 }, { opacity: 0.85 }], {
          duration: 600,
          delay: 1800,
          easing: EASE_OUT,
          fill: 'both',
        });

        startScriptCycle(2100);
      });
    }

    const plateReady = plateImg.complete
      ? Promise.resolve()
      : new Promise<void>((res) => {
          plateImg.addEventListener('load', () => res(), { once: true });
          plateImg.addEventListener('error', () => res(), { once: true });
        });
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const cap = new Promise<void>((res) => setTimeout(res, 2500));
    Promise.race([Promise.all([fontsReady, plateReady]), cap]).then(runEntrance);
    const failTimer = setTimeout(runEntrance, 4000);

    place('hero');

    function fillCase(i: number) {
      const c = DIVE_CASE_STUDIES[i];
      ticketH2!.textContent = c.ticketTitle;
      c.ticketRows.forEach((r, idx) => {
        if (ticketRows[idx]) ticketRows[idx].textContent = r;
      });
      descKey!.textContent = c.diveKey;
      descP!.textContent = c.diveDesc;
      descNum!.textContent = `FEATURED ${String(i + 1).padStart(2, '0')} / 0${DIVE_CASE_STUDIES.length} · ${c.deviceLabel}`;
      prevBtn!.classList.toggle('dim', i === 0);
    }

    function setSlide(idx: number) {
      slides.forEach((sl, i) => {
        if (i !== idx) {
          sl.getAnimations().forEach((a) => a.cancel());
          sl.style.opacity = '0';
          sl.style.filter = 'none';
          sl.style.zIndex = '0';
        } else {
          sl.style.zIndex = '1';
          sl.style.filter = 'none';
        }
      });
    }

    function caseIn(idx: number, first: boolean) {
      fillCase(idx);
      if (isMob()) place('case', idx);

      const descTargets = [descKey!, descP!, descNum!, openCaseBtn!];
      if (RM) {
        ticketEl!.getAnimations().forEach((a) => a.cancel());
        ticketEl!.style.opacity = '1';
        ticketEl!.style.transform = 'none';
        descTargets.forEach((el) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
        return;
      }

      ticketEl!.animate(
        [
          { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)' },
          { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 800, delay: first ? 150 : 0, easing: EASE_OUT, fill: 'forwards' }
      );

      descTargets.forEach((el, k) => {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, delay: (first ? 250 : 80) + k * 70, easing: EASE_OUT, fill: 'forwards' }
        );
      });
    }

    function caseOut() {
      const descTargets = [descKey!, descP!, descNum!, openCaseBtn!];
      if (RM) {
        ticketEl!.getAnimations().forEach((a) => a.cancel());
        ticketEl!.style.opacity = '0';
        descTargets.forEach((el) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '0';
        });
        return Promise.resolve();
      }

      const tAnim = ticketEl!.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
        ],
        { duration: 380, easing: EASE_IN, fill: 'forwards' }
      );

      const dAnims = descTargets.map((el, k) =>
        el.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          { duration: 300, delay: k * 40, easing: EASE_IN, fill: 'forwards' }
        )
      );

      return Promise.all([tAnim.finished, ...dAnims.map((a) => a.finished)]).catch(() => {});
    }

    function heroOut() {
      clearHeroAnims();
      stopScriptCycle();
      if (RM) {
        [wmEl!, mWmEl!, scriptEl!, mScriptEl!, badgeEl!, mBadgeInner!].forEach((el) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '0';
        });
        return;
      }

      [wmEl!, mWmEl!].forEach((el) => {
        st.heroAnims.push(
          el.animate(
            [
              { opacity: 1, transform: 'none' },
              { opacity: 0, transform: 'translateY(-40px)' },
            ],
            { duration: 380, easing: EASE_IN, fill: 'forwards' }
          )
        );
      });

      [scriptEl!, mScriptEl!].forEach((el) => {
        st.heroAnims.push(
          el.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 380,
            easing: EASE_IN,
            fill: 'forwards',
          })
        );
      });

      [badgeEl!, mBadgeInner!].forEach((el) => {
        st.heroAnims.push(
          el.animate(
            [
              { opacity: 1, transform: 'none' },
              { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
            ],
            { duration: 380, easing: EASE_IN, fill: 'forwards' }
          )
        );
      });
    }

    function heroIn() {
      clearHeroAnims();
      stopScriptCycle();
      scriptIdx = 0;
      scriptTextEl!.textContent = HERO_SCRIPTS[0];
      mScriptTextEl!.textContent = HERO_SCRIPTS[0];

      if (RM) {
        [wmEl!, mWmEl!, scriptEl!, mScriptEl!, badgeEl!, mBadgeInner!].forEach((el) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '1';
          el.style.transform = 'none';
          el.style.clipPath = 'none';
        });
        startScriptCycle(500);
        return;
      }

      [wmEl!, mWmEl!].forEach((el) => {
        st.heroAnims.push(
          el.animate(
            [
              { opacity: 0, transform: 'translateY(40px)', clipPath: 'inset(0)' },
              { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
            ],
            { duration: 700, easing: EASE_OUT, fill: 'forwards' }
          )
        );
      });

      [scriptEl!, mScriptEl!].forEach((el) => {
        st.heroAnims.push(
          el.animate(
            [
              { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
              { opacity: 1, clipPath: 'inset(0)' },
            ],
            { duration: 700, delay: 250, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
          )
        );
      });

      let doneCount = 0;
      [badgeEl!, mBadgeInner!].forEach((el) => {
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translateY(-110%) rotate(6deg)' },
            { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
            { opacity: 1, transform: 'rotate(0deg)' },
          ],
          { duration: 1100, easing: EASE_OUT, fill: 'forwards' }
        );
        st.heroAnims.push(anim);
        anim.finished
          .then(() => {
            doneCount++;
            if (doneCount === 2) startSway();
          })
          .catch(() => {});
      });

      startScriptCycle(1100);
    }

    let flashTimer: ReturnType<typeof setTimeout> | null = null;
    function triggerFlash(peak = 0.3) {
      if (RM) return;
      if (flashTimer) clearTimeout(flashTimer);
      flashEl!.style.setProperty('--flash-peak', String(peak));
      flashEl!.classList.remove('is-flashing');
      void flashEl!.offsetWidth;
      flashEl!.classList.add('is-flashing');
      flashTimer = setTimeout(() => {
        flashEl!.classList.remove('is-flashing');
      }, 95);
    }

    function arriveCase(first: boolean) {
      st.mode = 'case';
      st.cur = 0;
      rootEl!.classList.add('is-case');
      [prevBtn!, nextBtn!, openCaseBtn!, caseContinueBtn!, screenHitEl!].forEach((btn) => {
        btn.tabIndex = 0;
        btn.setAttribute('aria-hidden', 'false');
      });
      plateImg!.style.visibility = 'hidden';

      screenHitEl!.style.display = 'block';
      screenEl!.getAnimations().forEach((a) => a.cancel());
      screenEl!.style.opacity = '1';

      setSlide(0);
      if (!RM) {
        triggerFlash(0.42);
        slides[0].animate(
          [
            { opacity: 0, transform: 'scale(1.06)', filter: 'blur(3px)' },
            { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 700, easing: EASE_OUT, fill: 'forwards' }
        );
      } else {
        slides[0].getAnimations().forEach((a) => a.cancel());
        slides[0].style.opacity = '1';
        slides[0].style.transform = 'none';
        slides[0].style.filter = 'none';
      }

      caseIn(0, first);

      setTimeout(() => {
        st.busy = false;
        rootEl!.classList.remove('busy');
        frameEl!.classList.remove('glide');
      }, dur(700));
    }

    function toCase() {
      if (st.busy || st.mode !== 'hero') return;
      st.busy = true;
      rootEl!.classList.add('busy');

      heroOut();

      setTimeout(() => {
        frameEl!.classList.remove('device-morph');
        frameEl!.dataset.device = DIVE_CASE_STUDIES[0].device;
        fillCase(0);

        if (RM || !st.transReady) {
          frameEl!.classList.remove('glide');
          place('case', 0);
          plateImg!.style.visibility = 'hidden';
          if (RM) {
            casePlateEl!.getAnimations().forEach((a) => a.cancel());
            casePlateEl!.style.opacity = '1';
            arriveCase(true);
          } else {
            casePlateEl!
              .animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: 500,
                easing: EASE_OUT,
                fill: 'forwards',
              })
              .finished.then(() => arriveCase(true))
              .catch(() => arriveCase(true));
          }
          return;
        }

        // Play the 3s interaction video while zooming smoothly toward the laptop in her left hand
        transVid!.getAnimations().forEach((a) => a.cancel());
        transVid!.currentTime = 0;
        transVid!.playbackRate = 1.55;
        transVid!.style.opacity = '1';
        transVid!.style.transformOrigin = '1065px 515px';

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            plateImg!.style.visibility = 'hidden';
          });
        });

        transVid!.play().catch(() => {});

        transVid!.animate(
          [
            { transform: 'scale(1)', filter: 'blur(0px)' },
            { transform: 'scale(2.25)', filter: 'blur(5px)' },
          ],
          { duration: 1800, easing: EASE_GLIDE, fill: 'forwards' }
        );

        rootStyle.setProperty('--glide', '1.6s');
        frameEl!.classList.add('glide');
        place('case', 0);

        // Cross-dissolve smoothly from the laptop zoom into the studio-lit brushed-aluminum laptop chassis
        setTimeout(() => {
          casePlateEl!.getAnimations().forEach((a) => a.cancel());
          casePlateEl!.animate(
            [
              { opacity: 0, transform: 'scale(0.96)', filter: 'blur(6px)' },
              { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
            ],
            { duration: 600, easing: EASE_OUT, fill: 'forwards' }
          );

          transVid!.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 500,
            easing: 'ease-out',
            fill: 'forwards',
          });
        }, 1250);

        setTimeout(() => {
          transVid!.pause();
          transVid!.getAnimations().forEach((a) => a.cancel());
          transVid!.style.opacity = '0';
          transVid!.style.transform = 'none';
          transVid!.style.filter = 'none';
          casePlateEl!.getAnimations().forEach((a) => a.cancel());
          casePlateEl!.style.opacity = '1';
          casePlateEl!.style.transform = 'none';
          casePlateEl!.style.filter = 'none';
          arriveCase(true);
        }, 1860);
      }, dur(330));
    }
    st.toCaseFn = toCase;

    let morphTimer: ReturnType<typeof setTimeout> | null = null;
    let crossFadeTimer: ReturnType<typeof setTimeout> | null = null;
    let swapFinishTimer: ReturnType<typeof setTimeout> | null = null;

    function clearSwapTimers() {
      if (morphTimer) clearTimeout(morphTimer);
      if (crossFadeTimer) clearTimeout(crossFadeTimer);
      if (swapFinishTimer) clearTimeout(swapFinishTimer);
      if (flashTimer) clearTimeout(flashTimer);
      morphTimer = null;
      crossFadeTimer = null;
      swapFinishTimer = null;
      flashTimer = null;
    }

    function swapTo(n: number) {
      if (st.busy || st.mode !== 'case') return;
      if (n < 0) {
        toHero();
        return;
      }
      if (n >= DIVE_CASE_STUDIES.length) {
        onExitToPortfolio('work', 'case');
        return;
      }

      st.busy = true;
      rootEl!.classList.add('busy');
      const oldIdx = st.cur;
      st.cur = n;
      const nextStudy = DIVE_CASE_STUDIES[n];
      const prevStudy = DIVE_CASE_STUDIES[oldIdx];
      const deviceChanged = prevStudy.device !== nextStudy.device;

      clearSwapTimers();

      if (RM) {
        slides.forEach((sl, i) => {
          sl.getAnimations().forEach((a) => a.cancel());
          sl.style.opacity = i === n ? '1' : '0';
          sl.style.transform = 'none';
          sl.style.filter = 'none';
          sl.style.zIndex = i === n ? '1' : '0';
        });
        frameEl!.dataset.device = nextStudy.device;
        if (isMob()) place('case', n);
        caseOut().then(() => {
          caseIn(n, false);
          st.busy = false;
          rootEl!.classList.remove('busy');
        });
        return;
      }

      frameEl!.classList.add('device-morph');
      if (deviceChanged) {
        rootStyle.setProperty('--glide', '0.62s');
        frameEl!.classList.add('glide');
        place('case', n);
      }

      slides.forEach((sl, i) => {
        if (i === n) {
          sl.getAnimations().forEach((a) => a.cancel());
          sl.style.opacity = '0';
          sl.style.zIndex = '2';
        } else if (i === oldIdx) {
          sl.style.zIndex = '1';
        } else {
          sl.getAnimations().forEach((a) => a.cancel());
          sl.style.opacity = '0';
          sl.style.zIndex = '0';
        }
      });

      const outPromise = caseOut();

      // Gentle optical fade-out of the previous project UI while chassis starts morphing
      slides[oldIdx].animate(
        [
          { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
          { opacity: 0, transform: 'scale(0.985)', filter: 'blur(2px)' },
        ],
        {
          duration: 360,
          delay: 60,
          easing: 'ease-out',
          fill: 'forwards',
        }
      );

      // Start the 620ms device-morph CSS transition immediately after swap begins
      morphTimer = setTimeout(() => {
        frameEl!.dataset.device = nextStudy.device;
      }, 40);

      // Overlapping cross-fade of the new project UI + crisp .flash pulse
      crossFadeTimer = setTimeout(() => {
        triggerFlash(0.3);
        slides[n].animate(
          [
            { opacity: 0, transform: 'scale(1.028)', filter: 'blur(3px)' },
            { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        );
      }, 150);

      outPromise.then(() => {
        if (st.mode === 'case' && st.cur === n) {
          caseIn(n, false);
        }
      });

      swapFinishTimer = setTimeout(() => {
        slides[oldIdx].getAnimations().forEach((a) => a.cancel());
        slides[oldIdx].style.opacity = '0';
        slides[oldIdx].style.transform = 'none';
        slides[oldIdx].style.filter = 'none';
        slides[oldIdx].style.zIndex = '0';
        slides[n].style.zIndex = '1';
        frameEl!.classList.remove('device-morph');
        frameEl!.classList.remove('glide');
        st.busy = false;
        rootEl!.classList.remove('busy');
      }, 760);
    }

    function toHero() {
      if (st.busy || st.mode !== 'case') return;
      st.busy = true;
      rootEl!.classList.add('busy');

      clearSwapTimers();
      flashEl!.classList.remove('is-flashing');
      frameEl!.classList.remove('device-morph');
      caseOut();
      screenHitEl!.style.display = 'none';

      if (!RM) {
        screenEl!.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 300,
          easing: 'ease-out',
          fill: 'forwards',
        });
      } else {
        screenEl!.getAnimations().forEach((a) => a.cancel());
        screenEl!.style.opacity = '0';
      }

      st.mode = 'hero';
      rootEl!.classList.remove('is-case');

      rootStyle.setProperty('--glide', RM ? '0s' : '.9s');
      if (!RM) frameEl!.classList.add('glide');
      place('hero');

      plateImg!.style.visibility = 'visible';

      if (RM) {
        casePlateEl!.getAnimations().forEach((a) => a.cancel());
        casePlateEl!.style.opacity = '0';
        casePlateEl!.style.filter = 'none';
        plateImg!.getAnimations().forEach((a) => a.cancel());
        plateImg!.style.transform = 'none';
        plateImg!.style.filter = 'none';
      } else {
        casePlateEl!.animate(
          [
            { opacity: 1, filter: 'blur(0px)' },
            { opacity: 0, filter: 'blur(12px)' },
          ],
          { duration: 800, easing: EASE_GLIDE, fill: 'forwards' }
        );
        plateImg!.animate(
          [
            { transform: 'scale(1.12)', filter: 'blur(8px)' },
            { transform: 'scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 900, easing: EASE_OUT, fill: 'forwards' }
        );
      }

      setTimeout(() => {
        heroIn();
      }, dur(250));

      setTimeout(() => {
        slides.forEach((sl) => {
          sl.getAnimations().forEach((a) => a.cancel());
          sl.style.opacity = '0';
        });
        casePlateEl!.getAnimations().forEach((a) => a.cancel());
        casePlateEl!.style.opacity = '0';
        casePlateEl!.style.filter = 'none';
        plateImg!.getAnimations().forEach((a) => a.cancel());
        plateImg!.style.transform = 'none';
        plateImg!.style.filter = 'none';
        frameEl!.classList.remove('device-morph');
        frameEl!.dataset.device = DIVE_CASE_STUDIES[0].device;
        st.busy = false;
        rootEl!.classList.remove('busy');
        frameEl!.classList.remove('glide');
      }, dur(1000));
    }
    st.toHeroFn = toHero;

    let wheelLockUntil = 0;

    st.enterHeroFn = () => {
      st.busy = false;
      wheelLockUntil = performance.now() + 750;
      rootEl!.classList.remove('busy');
      if (st.mode === 'case') {
        toHero();
      } else {
        frameEl!.classList.remove('glide');
        frameEl!.classList.remove('device-morph');
        frameEl!.dataset.device = DIVE_CASE_STUDIES[0].device;
        place('hero');
        plateImg!.style.visibility = 'visible';
        casePlateEl!.style.opacity = '0';
        screenEl!.style.opacity = '0';
        heroIn();
      }
    };

    st.enterCaseLastFn = () => {
      st.busy = false;
      wheelLockUntil = performance.now() + 900;
      rootEl!.classList.remove('busy');
      clearHeroAnims();
      stopScriptCycle();
      [wmEl!, mWmEl!, scriptEl!, mScriptEl!, badgeEl!, mBadgeInner!].forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = '0';
      });
      const lastIdx = DIVE_CASE_STUDIES.length - 1;
      st.mode = 'case';
      st.cur = lastIdx;
      rootEl!.classList.add('is-case');
      frameEl!.classList.remove('glide');
      frameEl!.classList.remove('device-morph');
      frameEl!.dataset.device = DIVE_CASE_STUDIES[lastIdx].device;
      place('case', lastIdx);
      plateImg!.style.visibility = 'hidden';
      casePlateEl!.getAnimations().forEach((a) => a.cancel());
      casePlateEl!.style.opacity = '1';
      screenEl!.getAnimations().forEach((a) => a.cancel());
      screenEl!.style.opacity = '1';
      screenHitEl!.style.display = 'block';
      setSlide(lastIdx);
      slides[lastIdx].getAnimations().forEach((a) => a.cancel());
      slides[lastIdx].style.opacity = '1';
      slides[lastIdx].style.transform = 'scale(1)';
      slides[lastIdx].style.filter = 'none';
      triggerFlash(0.28);
      caseIn(lastIdx, false);
    };

    const onResize = () => {
      if (!st.inputEnabled) return;
      frameEl.classList.remove('glide');
      place(st.mode, st.cur);
    };

    const onWheel = (e: WheelEvent) => {
      if (!st.inputEnabled) return;
      e.preventDefault();
      const now = performance.now();
      if (now < wheelLockUntil || st.busy) return;
      if (Math.abs(e.deltaY) < 18) return;
      wheelLockUntil = now + 900;
      if (e.deltaY > 0) {
        if (st.mode === 'hero') toCase();
        else swapTo(st.cur + 1);
      } else if (st.mode === 'case') {
        swapTo(st.cur - 1);
      }
    };

    let tx = 0;
    let ty = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (!st.inputEnabled || e.touches.length !== 1) return;
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!st.inputEnabled) return;
      e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!st.inputEnabled || e.changedTouches.length !== 1 || st.busy) return;
      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;

      if (st.mode === 'hero') {
        if (dy <= -40 && Math.abs(dy) >= Math.abs(dx)) toCase();
      } else if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy <= -40) swapTo(st.cur + 1);
        else if (dy >= 40) swapTo(st.cur - 1);
      } else {
        if (dx <= -40) swapTo(st.cur + 1);
        else if (dx >= 40) swapTo(st.cur - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!st.inputEnabled) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        if (st.mode === 'hero') toCase();
        else swapTo(st.cur + 1);
      } else if (e.key === 'ArrowRight') {
        if (st.mode === 'case') {
          e.preventDefault();
          swapTo(st.cur + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        if (st.mode === 'case') {
          e.preventDefault();
          swapTo(st.cur - 1);
        }
      }
    };

    const onOpenCase = () => {
      const target = DIVE_CASE_STUDIES[st.cur];
      if (target) onInspectCase(target);
    };
    const onScreenClick = () => {
      const target = DIVE_CASE_STUDIES[st.cur];
      if (target) onInspectCase(target);
    };
    const onPrev = () => swapTo(st.cur - 1);
    const onNext = () => swapTo(st.cur + 1);
    const onContinue = () => onExitToPortfolio('work', 'case');

    window.addEventListener('resize', onResize);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    logoBtn.addEventListener('click', toHero);
    prevBtn.addEventListener('click', onPrev);
    nextBtn.addEventListener('click', onNext);
    screenHitEl.addEventListener('click', onScreenClick);
    openCaseBtn.addEventListener('click', onOpenCase);
    caseContinueBtn.addEventListener('click', onContinue);

    return () => {
      clearTimeout(failTimer);
      clearSwapTimers();
      stopScriptCycle();
      clearHeroAnims();
      transVid.removeEventListener('loadeddata', onTransLoaded);
      desktopHit?.removeEventListener('pointerenter', onDesktopHit);
      mobileHit?.removeEventListener('pointerenter', onMobileHit);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      logoBtn.removeEventListener('click', toHero);
      prevBtn.removeEventListener('click', onPrev);
      nextBtn.removeEventListener('click', onNext);
      screenHitEl.removeEventListener('click', onScreenClick);
      openCaseBtn.removeEventListener('click', onOpenCase);
      caseContinueBtn.removeEventListener('click', onContinue);
    };
  }, [onExitToPortfolio, onInspectCase]);

  return (
    <div ref={rootRef} className={`dive-root ${visible ? '' : 'is-exited'}`} aria-hidden={!visible}>
      <div ref={frameRef} className="frame d-fade" data-device="laptop">
        <img
          ref={plateRef}
          className="plate"
          src={DIVE_ASSETS.plate}
          alt="Ying Lai in dark architectural studio holding retro phone and silver laptop"
        />
        <ParticleField variant="studio" className="dive-particles" />
        <svg ref={wmRef} className="wm pre" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="wmGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.52" stopColor="#f3f4f6" stopOpacity="0.92" />
              <stop offset="1" stopColor="#d1d5db" stopOpacity="0.28" />
            </linearGradient>
            <filter id="maskFeather">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
            <mask id="yingHeadMask">
              <rect x="-200" y="-100" width="1840" height="460" fill="white" />
              <g ref={maskGroupRef} filter="url(#maskFeather)">
                {/* Brick phone antenna + handset + hand + Ying's hair/head silhouette */}
                <path
                  d="M746,268 L742,202 L750,175 L764,154 L764,112 L772,112 L774,152 L794,154 L795,88 C806,52 844,28 892,28 C948,28 994,62 1012,114 C1018,136 1006,166 986,188 C978,208 964,236 948,268 Z"
                  fill="black"
                />
              </g>
            </mask>
          </defs>
          <text
            x="14"
            y="206"
            textLength="1412"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wmGrad)"
            mask="url(#yingHeadMask)"
          >
            YING LAI
          </text>
        </svg>

        <div ref={badgeRef} className="badge pre">
          <img src={DIVE_ASSETS.badge} alt="Designer ID lanyard" referrerPolicy="no-referrer" />
          <div className="card">
            <h4>
              DESIGNER
              <br />
              CARD
            </h4>
            <span className="yr">2026</span>
            <div className="role">SR. PRODUCT // AI · SAAS · 0→1</div>
            <div className="ph" style={{ backgroundImage: `url("${DIVE_ASSETS.plate}")` }} />
            <div className="row">
              <span>NAME</span>
              <b>YING LAI</b>
            </div>
            <div className="row">
              <span>STATUS</span>
              <b>OPEN TO ROLES</b>
            </div>
            <div className="row">
              <span>IMPACT</span>
              <b>+11% · 90% SUS</b>
            </div>
            <div className="row">
              <span>BASE</span>
              <b>VANCOUVER, BC, CANADA &amp; SAN RAFAEL, CA, USA</b>
            </div>
          </div>
          <div className="hit" aria-hidden="true" />
        </div>

        <div ref={scriptRef} className="script pre">
          <span ref={scriptTextRef} className="script-text">
            {HERO_SCRIPTS[0]}
          </span>
        </div>

        <video ref={transRef} className="trans" muted playsInline preload="auto" />

        <div ref={casePlateRef} className="caseplate" aria-hidden="true">
          <div className="laptop-lid">
            <span className="laptop-cam" />
            <span className="device-earpiece" />
            <span className="device-side-btn" />
          </div>
          <div className="laptop-base">
            <span className="laptop-notch" />
          </div>
        </div>

        <div ref={screenRef} className="screen">
          {DIVE_CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="case-slide"
              data-fit={study.device === 'laptop' ? 'cover-top' : 'cover'}
            >
              <img src={study.diveImage || study.detailImage} alt={study.imageAlt} referrerPolicy="no-referrer" />
            </div>
          ))}
          <div ref={flashRef} className="flash" />
        </div>
        <button ref={screenHitRef} className="screen-hit" type="button" aria-label="Open case study" />
      </div>

      <div className="ui">
        <header className="hero-topbar">
          <button ref={logoBtnRef} className="hero-wordmark pre" type="button" aria-label="Ying Lai studio home">
            YL<span>®</span>
          </button>
          <nav className="hero-nav" aria-label="Main navigation">
            <button
              className="hero-nav-link is-work pre"
              type="button"
              onClick={() => {
                if (stateRef.current.mode === 'hero') stateRef.current.toCaseFn();
                else onExitToPortfolio('work', 'case');
              }}
            >
              WORK
            </button>
            {onOpenVisual && (
              <button
                className="hero-nav-link is-visual pre"
                type="button"
                onClick={() => onOpenVisual('all')}
              >
                VISUAL
              </button>
            )}
            <button
              className="hero-nav-link pre"
              type="button"
              onClick={() => onExitToPortfolio('play', stateRef.current.mode)}
            >
              PLAY
            </button>
            <button
              className="hero-nav-link pre"
              type="button"
              onClick={() => onExitToPortfolio('about', stateRef.current.mode)}
            >
              ABOUT
            </button>
            <button
              className="hero-nav-contact pre"
              type="button"
              onClick={() => onExitToPortfolio('contact', stateRef.current.mode)}
            >
              LET’S TALK <span>↗</span>
            </button>
          </nav>
        </header>

        <svg ref={mWmRef} className="m-only m-wm pre" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="wmGradM" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.52" stopColor="#f3f4f6" stopOpacity="0.92" />
              <stop offset="1" stopColor="#d1d5db" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <text x="10" y="196" textLength="1420" lengthAdjust="spacingAndGlyphs" fill="url(#wmGradM)">
            YING LAI
          </text>
        </svg>
        <div ref={mScriptRef} className="m-only m-script pre">
          <span ref={mScriptTextRef} className="script-text">
            {HERO_SCRIPTS[0]}
          </span>
        </div>
        <div ref={mBadgeBoxRef} className="m-only m-badge">
          <div ref={mBadgeInnerRef} className="badge pre">
            <img src={DIVE_ASSETS.badge} alt="Designer ID lanyard" referrerPolicy="no-referrer" />
            <div className="card">
              <h4>
                DESIGNER
                <br />
                CARD
              </h4>
              <span className="yr">2026</span>
              <div className="role">SR. PRODUCT // AI · SAAS · 0→1</div>
              <div className="ph" style={{ backgroundImage: `url("${DIVE_ASSETS.plate}")` }} />
              <div className="row">
                <span>NAME</span>
                <b>YING LAI</b>
              </div>
              <div className="row">
                <span>STATUS</span>
                <b>OPEN TO ROLES</b>
              </div>
              <div className="row">
                <span>IMPACT</span>
                <b>+11% · 90% SUS</b>
              </div>
              <div className="row">
                <span>BASE</span>
                <b>VANCOUVER, BC, CANADA &amp; SAN RAFAEL, CA, USA</b>
              </div>
            </div>
            <div className="hit" aria-hidden="true" />
          </div>
        </div>

        <article ref={ticketRef} className="ticket" aria-live="polite">
          <span className="hole h-tl" aria-hidden="true" />
          <span className="hole h-tr" aria-hidden="true" />
          <span className="hole h-bl" aria-hidden="true" />
          <span className="hole h-br" aria-hidden="true" />
          <h2 ref={ticketH2Ref}></h2>
          <div ref={ticketRowsRef} className="rows">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </article>

        <div ref={descRef} className="desc" aria-live="polite">
          <div ref={descKeyRef} className="k"></div>
          <p ref={descPRef}></p>
          <div ref={descNumRef} className="num"></div>
          <button ref={openCaseBtnRef} className="open-case-btn" type="button">
            Read Case Study ↗
          </button>
        </div>

        <button ref={prevBtnRef} className="nav-case prev" type="button">
          <span className="c" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span>
            previous <br />
            case
          </span>
        </button>
        <button ref={nextBtnRef} className="nav-case next" type="button">
          <span className="c" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span>
            next <br />
            case
          </span>
        </button>

        <button ref={caseContinueRef} className="case-continue" type="button">
          <span>Explore full portfolio</span>
          <span aria-hidden="true">↓</span>
        </button>

        <div ref={hintRef} className="hint pre">
          <span className="line" aria-hidden="true" />
          <span>scroll into the work</span>
        </div>
      </div>
    </div>
  );
}
