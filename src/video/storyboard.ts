import { ChapterMark, ClipSpec, LofiTrackMeta } from './types';

export const LOFI_TRACKS: Record<string, LofiTrackMeta> = {
  'morning-haze': {
    id: 'morning-haze',
    title: '6:30 AM Tea Steam',
    mood: 'Cozy Morning Beat',
    bpm: 82,
    accent: '#E89EB5',
  },
  'bet-bounce': {
    id: 'bet-bounce',
    title: 'Hallway Bet Bounce',
    mood: 'Upbeat Story Groove',
    bpm: 100,
    accent: '#648BE0',
  },
  'kitchen-chill': {
    id: 'kitchen-chill',
    title: 'Honey & Spoons',
    mood: 'Warm Kitchen Keys',
    bpm: 88,
    accent: '#8CB885',
  },
  'glow-groove': {
    id: 'glow-groove',
    title: 'Window Light Groove',
    mood: 'Dreamy Pop Beat',
    bpm: 96,
    accent: '#D885B5',
  },
  'chaos-comedy': {
    id: 'chaos-comedy',
    title: 'Beet Blush Panic',
    mood: 'Quirky Comedy Beat',
    bpm: 116,
    accent: '#E65A8E',
  },
  'day30-triumph': {
    id: 'day30-triumph',
    title: 'Day 30 Golden Hour',
    mood: 'Triumphant Finale',
    bpm: 104,
    accent: '#E8AE4C',
  },
};

// Pure cinematic movie-style directing:
// - Wide establishing shots show full rooms/perspective hallways with living background extras
// - Shot / reverse-shot MCU & CU cuts frame the speaker cleanly with soft lens bokeh
// - Zero tutorial boxes, lecture slides, or noisy floating stickers blocking the actors
// - Only rare earned cards: Day 30 Cheat Sheet, Comment Poll, and Outro CTA
export const CLIPS: ClipSpec[] = [
  // ═══════════════════════════════════════════════════════════
  // CLIP 1 (0:00 – 0:32.15) — FRONT DOOR RULE
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-1',
    index: 0,
    code: 'Req 1A',
    title: 'The Front Door Rule',
    actLabel: 'Act 1 • The Hook',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_1_eabf908b.wav',
    duration: 32.15,
    trackId: 'morning-haze',
    subtitles: [
      { start: 0.0, end: 5.0, speaker: 'momo', text: 'On Day 1 of school, I was half-asleep at the front door, rubbing my puffy eyes,' },
      { start: 5.0, end: 8.65, speaker: 'momo', text: 'when my mom gently reached out and took the tinted lip gloss right out of my hand.' },
      { start: 9.4, end: 11.15, speaker: 'mom', text: 'Momo, we already talked about this.' },
      { start: 11.6, end: 12.8, speaker: 'mom', text: 'No makeup for school,' },
      { start: 13.15, end: 15.05, speaker: 'mom', text: "and I'm not buying $30 serums either." },
      { start: 15.4, end: 18.0, speaker: 'mom', text: 'Wash your face, grab your bag, and go learn.' },
      { start: 18.85, end: 20.65, speaker: 'momo', text: "I wasn't trying to argue." },
      { start: 21.05, end: 24.4, speaker: 'momo', text: "She just wanted me focused on class, not spending money I didn't have." },
      { start: 25.25, end: 29.8, speaker: 'momo', text: 'Still, sitting under harsh yellow classroom lights with tired eyes and messy hair' },
      { start: 30.3, end: 32.15, speaker: 'momo', text: 'made me feel completely invisible.' },
    ],
    shots: [
      // 1. Wide Entryway — Day 1 Momo shuffles half-asleep with messy hair
      {
        id: 'c1-s1a', start: 0.0, end: 2.5, bg: 'front-door', transition: 'fade',
        shotFocus: 'wide', foreground: 'front-door-trim', timeTag: 'DAY 1  •  7:10 AM', vignette: 'warm',
        camera: { zoom: 1.0, zoomEnd: 1.04 },
        chars: [{ id: 'momo', x: 380, endX: 520, y: 664, scale: 1.04, expr: 'tired', glowState: 'day1', outfit: 'hoodie', prop: 'lipgloss', pose: 'rub-eyes', sweatDrops: true }],
        sfx: [{ at: 0.08, id: 'door-latch', volume: 0.55 }],
      },
      // 2. Extreme CU sleepy face — clean cinematic framing
      {
        id: 'c1-s1b', start: 2.5, end: 5.0, bg: 'front-door', transition: 'cut',
        shotFocus: 'extreme', focusX: 520, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 520, y: 632, scale: 1.08, expr: 'tired', glowState: 'day1', outfit: 'hoodie', prop: 'lipgloss', pose: 'rub-eyes', sweatDrops: true }],
      },
      // 3a. Medium Two-Shot — Mom reaches out for the lip gloss
      {
        id: 'c1-s2a', start: 5.0, end: 7.2, bg: 'front-door', transition: 'cut',
        shotFocus: 'wide', foreground: 'front-door-trim', vignette: 'warm',
        chars: [
          { id: 'momo', x: 430, y: 664, scale: 1.04, expr: 'shock', glowState: 'day1', outfit: 'hoodie', prop: 'lipgloss', pose: 'hold-up' },
          { id: 'mom', x: 1000, endX: 770, y: 664, scale: 1.06, expr: 'sweet', momOutfit: 'sage-cardi', prop: 'none', flipX: true, pose: 'reach-out' },
        ],
        sfx: [{ at: 0.15, id: 'whoosh', volume: 0.35 }],
      },
      // 3b. Medium handoff — lip gloss banned slash!
      {
        id: 'c1-s2b', start: 7.2, end: 9.4, bg: 'front-door', transition: 'cut',
        shotFocus: 'medium', focusX: 610, vignette: 'warm',
        chars: [
          { id: 'momo', x: 430, y: 642, scale: 1.02, expr: 'shock', glowState: 'day1', outfit: 'hoodie', prop: 'none', pose: 'panic', sweatDrops: true },
          { id: 'mom', x: 760, y: 642, scale: 1.04, expr: 'sweet', momOutfit: 'sage-cardi', prop: 'lipgloss', flipX: true, pose: 'hold-up' },
        ],
        sfx: [{ at: 0.1, id: 'boing', volume: 0.4 }],
      },
      // 4. Reverse CU Mom — crisp banned lipgloss icon right as she says "No makeup for school"
      {
        id: 'c1-s3a', start: 9.4, end: 13.0, bg: 'front-door', transition: 'cut',
        shotFocus: 'closeup', focusX: 790, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'mom', x: 790, y: 632, scale: 1.08, expr: 'sweet', momOutfit: 'sage-cardi', prop: 'lipgloss', flipX: true, pose: 'hold-up' }],
        popups: [
          { kind: 'icon', icon: 'lipgloss', crossed: true, x: 265, y: 245, at: 1.9, color: '#FFF0F5', size: 1.18 },
        ],
        sfx: [{ at: 1.9, id: 'buzz-no', volume: 0.35 }],
      },
      // 5. Visual Cutaway — pink $30 SERUM bottle stamped with clean red X beside wincing Day 1 Momo!
      {
        id: 'c1-s3b', start: 13.0, end: 15.3, bg: 'front-door', transition: 'diag-wipe',
        shotFocus: 'wide', bgBlur: true, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 350, y: 660, scale: 1.06, expr: 'shock', glowState: 'day1', outfit: 'hoodie', prop: 'none', pose: 'shrug', sweatDrops: true }],
        overlay: { type: 'serum-no' },
        sfx: [{ at: 0.2, id: 'buzz-no', volume: 0.5 }],
      },
      // 6. Medium Two-Shot — 3 crisp icon bubbles (water → bag → book) synced to Mom's line!
      {
        id: 'c1-s3c', start: 15.3, end: 18.85, bg: 'front-door', transition: 'cut',
        shotFocus: 'medium', focusX: 615, vignette: 'warm',
        chars: [
          { id: 'momo', x: 420, y: 642, scale: 1.02, expr: 'tired', glowState: 'day1', outfit: 'hoodie', prop: 'lunchbag', pose: 'idle' },
          { id: 'mom', x: 800, y: 642, scale: 1.04, expr: 'sweet', momOutfit: 'sage-cardi', prop: 'mug', flipX: true, pose: 'point-right' },
        ],
        popups: [
          { kind: 'icon', icon: 'water-drops', x: 255, y: 185, at: 0.15, color: '#EEF8FF' },
          { kind: 'icon', icon: 'backpack', x: 640, y: 145, at: 1.05, color: '#FFF0F5' },
          { kind: 'icon', icon: 'book', x: 1025, y: 185, at: 2.0, color: '#EEF4FF' },
        ],
        sfx: [{ at: 0.18, id: 'ding-yes', volume: 0.28 }, { at: 1.08, id: 'ding-yes', volume: 0.28 }, { at: 2.02, id: 'ding-yes', volume: 0.32 }],
      },
      // 7. Intimate CU Momo — empty wallet ($0) when she mentions money she didn't have
      {
        id: 'c1-s4', start: 18.85, end: 25.25, bg: 'front-door', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        camera: { zoom: 1.0, zoomEnd: 1.055 },
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.08, expr: 'sweet', glowState: 'day1', outfit: 'hoodie', prop: 'lunchbag', pose: 'idle' }],
        popups: [
          { kind: 'icon', icon: 'wallet-empty', x: 1020, y: 245, at: 3.85, color: '#F1FAF3', size: 1.1 },
          { kind: 'icon', icon: 'dollar', crossed: true, x: 1020, y: 390, at: 4.75, color: '#FFF2F4', size: 0.96 },
        ],
        sfx: [{ at: 3.85, id: 'chime', volume: 0.35 }],
      },
      // 8. Wide SEATED Harsh Yellow Classroom flashback — smooth wave-wipe into memory!
      {
        id: 'c1-s5a', start: 25.25, end: 29.8, bg: 'classroom-harsh', transition: 'wave-wipe',
        shotFocus: 'wide', foreground: 'classroom-desk', filmstrip: true, timeTag: 'PERIOD 1  •  8:05 AM', vignette: 'cool',
        camera: { zoom: 1.0, zoomEnd: 1.04 },
        chars: [{ id: 'momo', x: 640, y: 690, scale: 1.04, expr: 'tired', glowState: 'day1', seated: true, outfit: 'hoodie', prop: 'none', pose: 'chin-rest', sweatDrops: true }],
        sfx: [{ at: 0.1, id: 'swoosh-soft', volume: 0.45 }],
      },
      // 9. Slow moody pull-back — clean breathing shot
      {
        id: 'c1-s5b', start: 29.8, end: 32.15, bg: 'classroom-harsh', transition: 'cut',
        shotFocus: 'wide', foreground: 'classroom-desk', filmstrip: true, vignette: 'cool',
        camera: { zoom: 1.04, zoomEnd: 0.96 },
        chars: [{ id: 'momo', x: 640, y: 694, scale: 0.96, expr: 'tired', glowState: 'day1', seated: true, outfit: 'hoodie', prop: 'none', pose: 'chin-rest' }],
        sfx: [{ at: 0.2, id: 'record-scratch', volume: 0.3 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 2 (0:32.15 – 1:29.93) — THE 30-DAY BET & PROMISE
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-2',
    index: 1,
    code: 'Req 1B',
    title: 'The 30-Day Bet & Promise',
    actLabel: 'Act 1 • The Hook',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_2_de7ada0c.wav',
    duration: 57.78,
    trackId: 'bet-bounce',
    subtitles: [
      { start: 0.0, end: 5.0, speaker: 'momo', text: 'So at lunch, I complained to my best friend Tori, and she immediately turned it into a challenge.' },
      { start: 5.85, end: 9.05, speaker: 'tori', text: 'Wait, zero makeup and zero allowance?' },
      { start: 9.5, end: 16.7, speaker: 'tori', text: "Okay, 30-day bet right now. Let's see if you can actually glow up by next month without spending a single cent or breaking any of your mom's rules." },
      { start: 17.45, end: 18.75, speaker: 'momo', text: 'Challenge accepted.' },
      { start: 19.7, end: 23.5, speaker: 'momo', text: 'Fast forward 30 days, and Tori grabbed my shoulder right before first period.' },
      { start: 24.3, end: 28.1, speaker: 'tori', text: 'Okay, pause. Did you sneak highlighter into your bag or something?' },
      { start: 28.1, end: 31.95, speaker: 'tori', text: 'How are you glowing like this during first period when everyone else looks half-asleep?' },
      { start: 32.7, end: 33.85, speaker: 'momo', text: "I didn't sneak anything." },
      { start: 34.2, end: 40.35, speaker: 'momo', text: "In the next 9 minutes, I'm taking you inside the exact seven $0 beauty tricks I used to win that 30-day bet." },
      { start: 40.85, end: 43.1, speaker: 'momo', text: 'Hacks that work for every hair texture and skin tone,' },
      { start: 43.4, end: 47.5, speaker: 'momo', text: 'the Day 5 blush disaster that had Tori dragging me into the bathroom before the bell rang,' },
      { start: 47.9, end: 49.5, speaker: 'momo', text: 'and a screenshot cheat sheet at the end.' },
      { start: 49.95, end: 54.0, speaker: 'momo', text: 'Whether your parents banned makeup completely, you have zero allowance right now,' },
      { start: 54.35, end: 57.78, speaker: 'momo', text: "or you're just tired of looking worn out by lunch, let's fix it together." },
    ],
    shots: [
      // 1. Wide SEATED Cafeteria — iris transition into lunch!
      {
        id: 'c2-s1a', start: 0.0, end: 5.0, bg: 'lunch-table', transition: 'iris',
        shotFocus: 'wide', foreground: 'cafeteria-table', timeTag: 'DAY 1  •  LUNCH', vignette: 'warm',
        camera: { zoom: 1.0, zoomEnd: 1.035 },
        chars: [
          { id: 'momo', x: 430, y: 688, scale: 1.02, expr: 'tired', glowState: 'day1', seated: true, outfit: 'hoodie', prop: 'none', pose: 'shrug' },
          { id: 'tori', x: 850, y: 688, scale: 1.02, expr: 'sweet', seated: true, toriOutfit: 'day1-vest', prop: 'none', flipX: true, pose: 'wave' },
        ],
        sfx: [{ at: 0.12, id: 'pop', volume: 0.3 }],
      },
      // 2. Reverse CU Tori shocked — banned lipgloss + $0 coin when she says "zero makeup and zero allowance"
      {
        id: 'c2-s2a', start: 5.0, end: 9.05, bg: 'lunch-table', transition: 'cut',
        shotFocus: 'closeup', focusX: 830, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'tori', x: 830, y: 632, scale: 1.08, expr: 'shock', toriOutfit: 'day1-vest', prop: 'none', flipX: true, pose: 'shrug' }],
        popups: [
          { kind: 'icon', icon: 'lipgloss', crossed: true, x: 265, y: 215, at: 0.75, color: '#FFF2F4', size: 1.12 },
          { kind: 'icon', icon: 'dollar-zero', x: 265, y: 375, at: 2.05, color: '#E8F9EE', size: 1.12 },
        ],
        sfx: [{ at: 0.12, id: 'boing', volume: 0.38 }, { at: 0.75, id: 'buzz-no', volume: 0.32 }, { at: 2.05, id: 'pop', volume: 0.35 }],
      },
      // 3. Tori sparks the 30-day bet + sleek animated calendar flip (no extra filler icons!)
      {
        id: 'c2-s2b', start: 9.05, end: 16.7, bg: 'lunch-table', transition: 'cut',
        shotFocus: 'wide', vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'tori', x: 880, y: 660, scale: 1.08, expr: 'laugh', toriOutfit: 'day1-vest', prop: 'none', flipX: true, pose: 'celebrate', floatingStars: true }],
        overlay: { type: 'calendar-flip' },
        sfx: [{ at: 0.2, id: 'chime', volume: 0.5 }, { at: 1.5, id: 'sparkle', volume: 0.45 }],
      },
      // 4. Fantasy daydream confetti burst: "Challenge accepted."
      {
        id: 'c2-s3a', start: 16.7, end: 19.7, bg: 'dream-confetti', transition: 'flash',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.1, expr: 'laugh', glowState: 'day1', outfit: 'hoodie', prop: 'notebook', pose: 'celebrate', floatingStars: true }],
        sfx: [{ at: 0.08, id: 'victory-chord', volume: 0.6 }],
      },
      // 5. DAY 30 Perspective Hallway — gorgeous wave-wipe time jump!
      {
        id: 'c2-s3b', start: 19.7, end: 23.5, bg: 'hallway-perspective', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'DAY 30  •  7:55 AM', vignette: 'glow', moodSparkles: true,
        camera: { zoom: 1.0, zoomEnd: 1.06 },
        chars: [
          { id: 'momo', x: 470, endX: 525, y: 666, scale: 1.02, expr: 'laugh', glowState: 'day30', outfit: 'cardigan', prop: 'notebook', pose: 'walk', floatingStars: true },
          { id: 'tori', x: 830, endX: 740, y: 666, scale: 1.0, expr: 'shock', toriOutfit: 'day30-peach', prop: 'none', flipX: true, pose: 'reach-out' },
        ],
        sfx: [{ at: 0.1, id: 'sparkle', volume: 0.55 }, { at: 0.5, id: 'footstep', volume: 0.25 }, { at: 0.9, id: 'chime', volume: 0.4 }],
      },
      // 6. CU Tori stunned + floating highlighter thought bubble (clean, zero extra clutter!)
      {
        id: 'c2-s4a', start: 23.5, end: 28.1, bg: 'hallway-angle-right', transition: 'cut',
        shotFocus: 'wide', bgBlur: true, vignette: 'glow',
        chars: [{ id: 'tori', x: 820, y: 660, scale: 1.08, expr: 'shock', toriOutfit: 'day30-peach', prop: 'none', flipX: true, pose: 'reach-out' }],
        overlay: { type: 'highlighter-thought' },
        sfx: [{ at: 0.12, id: 'boing', volume: 0.45 }, { at: 0.25, id: 'record-scratch', volume: 0.3 }],
      },
      // 7. CU Day 30 Momo glowing softly — clean breathing shot
      {
        id: 'c2-s4b', start: 28.1, end: 32.0, bg: 'hallway-angle-left', transition: 'cut',
        shotFocus: 'closeup', focusX: 520, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 520, y: 632, scale: 1.08, expr: 'laugh', glowState: 'day30', outfit: 'cardigan', prop: 'notebook', pose: 'idle', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.5 }],
      },
      // 8. Tight extreme CU Day 30 Momo — highlighter X on "I didn't sneak anything"
      {
        id: 'c2-s5a', start: 32.0, end: 34.2, bg: 'hallway-angle-left', transition: 'cut',
        shotFocus: 'extreme', focusX: 520, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 520, y: 634, scale: 1.08, expr: 'laugh', glowState: 'day30', outfit: 'cardigan', prop: 'none', pose: 'shrug', blushGlow: true, floatingStars: true }],
        popups: [
          { kind: 'icon', icon: 'highlighter', crossed: true, x: 245, y: 245, at: 0.15, color: '#FFF2F4', size: 1.08 },
        ],
        sfx: [{ at: 0.18, id: 'ding-yes', volume: 0.38 }],
      },
      // ── 9. FAST 7-HACK RAPID-FIRE MONTAGE (34.2 – 40.85) — PURE ICONS + SNAP WIPES! ──
      {
        id: 'c2-m1', start: 34.2, end: 35.15, bg: 'bathroom-vanity', transition: 'flash',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'cool',
        chars: [{ id: 'momo', x: 640, y: 634, scale: 1.08, expr: 'sweet', glowState: 'day1', outfit: 'pajamas', prop: 'spoons', pose: 'spoon-eyes' }],
        propShowcase: 'spoons-eye',
        popups: [{ kind: 'icon', icon: 'spoon-ice', text: '1/7', x: 210, y: 185, at: 0.04, color: '#EDF7FD' }],
        sfx: [{ at: 0.05, id: 'spoon-clink', volume: 0.55 }],
      },
      {
        id: 'c2-m2', start: 35.15, end: 36.1, bg: 'kitchen', transition: 'push-left', chars: [],
        overlay: { type: 'macro-demo', demo: 'oat-mix', kicker: 'HACK 2/7  •  $0', title: 'Oat & Honey Mask', accent: '#E8AE4C' },
        popups: [{ kind: 'icon', icon: 'oat-bowl', text: '2/7', x: 1070, y: 185, at: 0.05, color: '#FFF7E8' }],
        sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }],
      },
      {
        id: 'c2-m3', start: 36.1, end: 37.05, bg: 'bathroom-vanity', transition: 'diag-wipe',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'glow',
        chars: [{ id: 'momo', x: 640, y: 634, scale: 1.08, expr: 'sweet', glowState: 'day30', outfit: 'pajamas', prop: 'toothbrush', pose: 'brush-brows' }],
        popups: [{ kind: 'icon', icon: 'vaseline', text: '3/7', x: 210, y: 185, at: 0.04, color: '#EEF5FF' }],
        sfx: [{ at: 0.05, id: 'whoosh', volume: 0.3 }],
      },
      {
        id: 'c2-m4', start: 37.05, end: 38.0, bg: 'bathroom-vanity', transition: 'push-left',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 634, scale: 1.08, expr: 'sweet', glowState: 'day30', outfit: 'pajamas', prop: 'washcloth', pose: 'washcloth-lips' }],
        propShowcase: 'steam-lip',
        popups: [{ kind: 'icon', icon: 'beet', text: '4/7', x: 1070, y: 185, at: 0.04, color: '#FFEBF3' }],
        sfx: [{ at: 0.05, id: 'swoosh-soft', volume: 0.35 }],
      },
      {
        id: 'c2-m5', start: 38.0, end: 38.95, bg: 'bedroom-desk', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'hair-part', kicker: 'HACK 5/7  •  $0', title: '3-Way Hair Upgrade', accent: '#A882D6' },
        popups: [{ kind: 'icon', icon: 'scarf', text: '5/7', x: 1070, y: 185, at: 0.05, color: '#F6EEFF' }],
        sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }],
      },
      {
        id: 'c2-m6', start: 38.95, end: 39.9, bg: 'bedroom-closet', transition: 'push-left', chars: [],
        overlay: { type: 'macro-demo', demo: 'lotion-mist', kicker: 'HACK 6/7  •  $0', title: 'Zero-Perfume Scent Lock', accent: '#5BA99E' },
        popups: [{ kind: 'icon', icon: 'lotion', text: '6/7', x: 1070, y: 185, at: 0.05, color: '#EBF8F5' }],
        sfx: [{ at: 0.05, id: 'sparkle', volume: 0.42 }],
      },
      {
        id: 'c2-m7', start: 39.9, end: 40.85, bg: 'bedroom-closet', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'window-rack', kicker: 'HACK 7/7  •  $0', title: 'Window-Light Capsule', accent: '#E89B62' },
        popups: [{ kind: 'icon', icon: 'hanger', text: '7/7', x: 1070, y: 185, at: 0.05, color: '#FFF5EB' }],
        sfx: [{ at: 0.05, id: 'chime', volume: 0.45 }],
      },
      // 10. Unified-style 3-panel hair diversity split
      {
        id: 'c2-s6a', start: 40.85, end: 43.4, bg: 'scrapbook-card', transition: 'wipe', chars: [],
        overlay: { type: 'hair-diversity' },
        sfx: [{ at: 0.08, id: 'whoosh', volume: 0.4 }],
      },
      // 11. DAY 5 DISASTER TEASER — zooming crash cut + ringing school bell icon
      {
        id: 'c2-s6b', start: 43.4, end: 47.9, bg: 'hallway-perspective', transition: 'zoom',
        shotFocus: 'wide', filmstrip: true, timeTag: 'TEASER  •  DAY 5', vignette: 'dramatic',
        camera: { zoom: 1.0, zoomEnd: 1.08, shake: 4 },
        chars: [
          { id: 'tori', x: 540, endX: 300, y: 664, scale: 1.02, expr: 'shock', toriOutfit: 'day5-coral', prop: 'none', flipX: true, pose: 'run', motionLines: true },
          { id: 'momo', x: 820, endX: 580, y: 664, scale: 1.04, expr: 'beet', glowState: 'day5', outfit: 'butter-knit', prop: 'beet', flipX: true, pose: 'run', sweatDrops: true, motionLines: true },
        ],
        popups: [
          { kind: 'icon', icon: 'bell', x: 1035, y: 195, at: 2.75, color: '#FFF8DF', size: 1.08 },
        ],
        sfx: [{ at: 0.15, id: 'splat-beet', volume: 0.65 }, { at: 2.75, id: 'school-bell', volume: 0.35 }],
      },
      // 12. Brief 2s cheat-sheet flash preview + camera icon
      {
        id: 'c2-s7a', start: 47.9, end: 49.95, bg: 'scrapbook-card', transition: 'flash', chars: [],
        overlay: { type: 'cheat-sheet', highlightStep: -1 },
        popups: [
          { kind: 'icon', icon: 'camera', x: 1095, y: 112, at: 0.18, color: '#FFF0F5', size: 1.02 },
        ],
        sfx: [{ at: 0.1, id: 'camera-shutter', volume: 0.55 }],
      },
      // 13a. Closing 3-beat visual strip
      {
        id: 'c2-s7b', start: 49.95, end: 54.35, bg: 'scrapbook-card', transition: 'push-left', chars: [],
        overlay: { type: 'three-reasons-strip' },
        sfx: [{ at: 0.1, id: 'pop', volume: 0.35 }],
      },
      // 13b. Warm sunlit CU Day 30 Momo waving — clean breathing movie frame!
      {
        id: 'c2-s7c', start: 54.35, end: 57.78, bg: 'bedroom-desk', transition: 'iris',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        camera: { zoom: 1.0, zoomEnd: 1.06 },
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.08, expr: 'laugh', glowState: 'day30', outfit: 'cardigan', prop: 'notebook', pose: 'wave', floatingStars: true }],
        sfx: [{ at: 0.18, id: 'chime', volume: 0.45 }, { at: 1.4, id: 'sparkle', volume: 0.45 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 3 (1:29.93 – 2:33.50) — HABIT 1/7: CHILLED METAL SPOONS
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-3',
    index: 2,
    code: 'Req 2A',
    title: 'Habit 1/7: Chilled Metal Spoons',
    actLabel: 'Act 2 • Habits 1–3',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_3_b6a462d3.wav',
    duration: 63.57,
    trackId: 'kitchen-chill',
    subtitles: [
      { start: 0.0, end: 9.05, speaker: 'momo', text: 'Day 1 started at 6:30 in the morning in the kitchen, because the fastest way to look tired at school is puffy morning eyes, and I needed a 60-second fix before leaving the house.' },
      { start: 9.45, end: 13.95, speaker: 'momo', text: 'Quick warning: the internet loves telling people to rub a bare ice cube straight across their face.' },
      { start: 14.4, end: 15.0, speaker: 'momo', text: "Don't do that." },
      { start: 15.4, end: 18.9, speaker: 'momo', text: 'Bare ice right on bare skin can irritate your cheeks and leave red marks,' },
      { start: 19.25, end: 22.1, speaker: 'momo', text: 'plus it melts everywhere and drips cold water all down your shirt.' },
      { start: 22.65, end: 29.45, speaker: 'momo', text: 'Instead, I opened the utensil drawer, grabbed two clean metal teaspoons, and popped them in the freezer for five minutes while I brushed my teeth.' },
      { start: 30.0, end: 40.85, speaker: 'momo', text: 'Once I rinsed, I touched the back of a spoon to my wrist first so it was cool, not freezing-sticky, and gently held the smooth rounded back under each eye for 20 seconds, gliding softly outward toward my temples.' },
      { start: 41.25, end: 45.85, speaker: 'momo', text: 'It shrunk my morning puffiness fast, just in time for my mom to walk in holding her coffee mug.' },
      { start: 46.5, end: 50.25, speaker: 'mom', text: 'Momo... why are you standing by the fridge holding two spoons up to your face?' },
      { start: 50.8, end: 54.2, speaker: 'momo', text: 'Waking up my eyes before school, Mom! Zero products, zero dollars.' },
      { start: 54.7, end: 57.35, speaker: 'mom', text: "Huh. Well, at least it's free." },
      { start: 58.1, end: 59.4, speaker: 'mom', text: 'Eat your breakfast before you miss the bus.' },
      { start: 59.95, end: 63.57, speaker: 'momo', text: 'Rule-safe, free, and your eyes actually look awake before first period.' },
    ],
    shots: [
      {
        id: 'c3-s1a', start: 0.0, end: 4.8, bg: 'kitchen', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'DAY 1  •  6:30 AM', vignette: 'warm',
        chars: [{ id: 'momo', x: 420, endX: 600, y: 664, scale: 1.02, expr: 'tired', outfit: 'pajamas', prop: 'spoons', pose: 'rub-eyes' }],
        sfx: [{ at: 0.1, id: 'chime', volume: 0.45 }, { at: 0.6, id: 'footstep', volume: 0.25 }],
      },
      {
        id: 'c3-s1b', start: 4.8, end: 9.45, bg: 'kitchen-angle', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'tired', outfit: 'pajamas', prop: 'spoons', pose: 'hold-up' }],
        sfx: [{ at: 0.6, id: 'spoon-clink', volume: 0.55 }],
      },
      {
        id: 'c3-s2a', start: 9.45, end: 15.4, bg: 'kitchen-angle', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'shock', outfit: 'pajamas', prop: 'icecube', pose: 'hold-up', sweatDrops: true }],
        propShowcase: 'ice-drip',
        popups: [
          { kind: 'icon', icon: 'ice-cube', crossed: true, x: 250, y: 235, at: 1.6, color: '#E9F7FF', angle: -0.06, size: 1.1 },
        ],
        sfx: [{ at: 0.2, id: 'buzz-no', volume: 0.45 }],
      },
      {
        id: 'c3-s2b', start: 15.4, end: 22.65, bg: 'kitchen', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'ice-burn', kicker: 'WARNING  •  NO BARE ICE', title: 'Irritates Cheeks & Drips Water', accent: '#D83B63' },
        sfx: [{ at: 0.12, id: 'buzz-no', volume: 0.4 }],
      },
      {
        id: 'c3-s3a', start: 22.65, end: 24.3, bg: 'kitchen', transition: 'push-left',
        shotFocus: 'wide', vignette: 'cool',
        chars: [{ id: 'momo', x: 540, endX: 390, y: 664, scale: 1.02, expr: 'sweet', outfit: 'pajamas', prop: 'spoons', pose: 'walk' }],
        sfx: [{ at: 0.15, id: 'spoon-clink', volume: 0.6 }],
      },
      // ACTUAL SPOONS DROPPING INTO THE FROSTY OPEN FREEZER!
      {
        id: 'c3-s3a2', start: 24.3, end: 26.8, bg: 'kitchen', transition: 'zoom', chars: [],
        overlay: { type: 'macro-demo', demo: 'spoons-freezer', kicker: 'HABIT 1/7  •  STEP 1', title: 'Pop Two Spoons in the Freezer', accent: '#2E7DB8' },
        sfx: [{ at: 0.48, id: 'spoon-clink', volume: 0.68 }, { at: 0.56, id: 'freezer-chill', volume: 0.55 }],
      },
      {
        id: 'c3-s3b', start: 26.8, end: 30.0, bg: 'bathroom-vanity', transition: 'push-left',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'cool',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'pajamas', prop: 'toothbrush', pose: 'brush-brows' }],
      },
      // ACTUAL WRIST TEMPERATURE TEST BEFORE EYES!
      {
        id: 'c3-s4a', start: 30.0, end: 34.4, bg: 'bathroom-vanity', transition: 'wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'spoon-wrist', kicker: 'SAFETY CHECK', title: 'Test on Your Wrist First', accent: '#2B7EC1' },
        sfx: [{ at: 0.25, id: 'spoon-clink', volume: 0.45 }, { at: 1.2, id: 'ding-yes', volume: 0.35 }],
      },
      {
        id: 'c3-s4b', start: 34.4, end: 37.8, bg: 'bathroom-vanity', transition: 'iris',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'pajamas', prop: 'spoons', pose: 'spoon-eyes', floatingStars: true }],
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.5 }],
      },
      // MACRO OUTWARD GLIDE TO TEMPLES (20s)!
      {
        id: 'c3-s4b2', start: 37.8, end: 41.25, bg: 'bathroom-vanity', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'spoons-glide', kicker: '20 SECONDS EACH EYE', title: 'Glide Gently Out to Temples', accent: '#2B7EC1' },
        sfx: [{ at: 0.15, id: 'swoosh-soft', volume: 0.42 }, { at: 1.5, id: 'sparkle', volume: 0.45 }],
      },
      {
        id: 'c3-s4c', start: 41.25, end: 46.5, bg: 'kitchen-angle', transition: 'push-right',
        shotFocus: 'medium', focusX: 520, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 520, y: 632, scale: 1.04, expr: 'laugh', outfit: 'pajamas', prop: 'spoons', pose: 'spoon-eyes', floatingStars: true }],
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.45 }],
      },
      // Wide comedic kitchen beat: Mom walks in with mug!
      {
        id: 'c3-s5', start: 46.5, end: 50.8, bg: 'kitchen', transition: 'cut',
        shotFocus: 'wide', vignette: 'warm',
        chars: [
          { id: 'momo', x: 420, y: 664, scale: 1.02, expr: 'shock', outfit: 'pajamas', prop: 'spoons', pose: 'spoon-eyes', sweatDrops: true },
          { id: 'mom', x: 1060, endX: 820, y: 664, scale: 1.04, expr: 'shock', momOutfit: 'sage-cardi', prop: 'mug', flipX: true, pose: 'walk' },
        ],
        sfx: [{ at: 0.25, id: 'boing', volume: 0.5 }],
      },
      // Reverse shot CU Momo explaining happily
      {
        id: 'c3-s6a', start: 50.8, end: 54.7, bg: 'kitchen-angle', transition: 'cut',
        shotFocus: 'closeup', focusX: 460, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 460, y: 626, scale: 1.06, expr: 'laugh', outfit: 'pajamas', prop: 'spoons', pose: 'wave' }],
        popups: [
          { kind: 'icon', icon: 'dollar-zero', x: 1015, y: 245, at: 1.4, color: '#E8FBF0', angle: 0.05, size: 1.1 },
        ],
      },
      // Reverse shot CU Mom warming up with mug
      {
        id: 'c3-s6b', start: 54.7, end: 59.95, bg: 'kitchen', transition: 'cut',
        shotFocus: 'closeup', focusX: 830, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'mom', x: 830, y: 626, scale: 1.06, expr: 'sweet', momOutfit: 'sage-cardi', prop: 'mug', flipX: true, pose: 'shrug' }],
        sfx: [{ at: 0.4, id: 'victory-chord', volume: 0.45 }],
      },
      // Dreamy triumphant glow CU Momo
      {
        id: 'c3-s7', start: 59.95, end: 63.57, bg: 'dream-confetti', transition: 'iris',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'pajamas', prop: 'spoons', pose: 'celebrate', floatingStars: true }],
        sfx: [{ at: 0.15, id: 'sparkle', volume: 0.55 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 4 (2:33.50 – 5:14.60) — HABITS 2 & 3: OATS + LASHES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-4',
    index: 3,
    code: 'Req 2B',
    title: 'Habits 2 & 3: Oat Mask + Lashes',
    actLabel: 'Act 2 • Habits 1–3',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_4_cb9780cc.wav',
    duration: 161.1,
    trackId: 'kitchen-chill',
    subtitles: [
      { start: 0.0, end: 8.6, speaker: 'momo', text: 'By Day 3, my eyes looked brighter, and I started noticing why my bare skin still looked dull and bumpy, especially around my chin and cheeks.' },
      { start: 8.6, end: 13.2, speaker: 'momo', text: "Since buying fancy skincare bottles wasn't an option, I checked the kitchen pantry after school." },
      { start: 13.2, end: 22.1, speaker: 'momo', text: 'Look, stay far away from harsh home mixes like lemon juice, baking soda, or raw toothpaste on your skin. Those sting and wreck your skin barrier.' },
      { start: 22.1, end: 28.3, speaker: 'momo', text: 'Instead, Habit 2 is a gentle 10-minute oat and honey mask twice a week.' },
      { start: 28.3, end: 39.2, speaker: 'momo', text: 'Take one tablespoon of plain rolled oats, crush them fine with the back of a spoon or soak them in two tablespoons of warm water until the water turns milky, then stir in half a teaspoon of plain honey.' },
      { start: 39.2, end: 46.4, speaker: 'momo', text: 'Smooth a thin layer onto clean damp skin while you do homework, wait 10 minutes, and rinse gently with lukewarm water.' },
      { start: 46.4, end: 56.0, speaker: 'momo', text: 'Oats calm redness fast, honey pulls moisture right into the surface of your skin, and when you rinse it off, your cheeks look naturally smooth and dewy in daylight, not greasy.' },
      { start: 56.6, end: 65.9, speaker: 'momo', text: 'And at school the next day, Tori accidentally helped me unlock the second half of clear skin without even trying. During math, she literally tapped my elbow right off the desk.' },
      { start: 66.45, end: 73.85, speaker: 'tori', text: "Stop resting your chin in your hand! You've been touching desks, lockers, and your phone all morning, and then pressing it straight onto your cheek." },
      { start: 74.6, end: 81.9, speaker: 'momo', text: 'She was right. Keeping my hands off my face in class, plus that twice-a-week oat mask, calmed half my stubborn bumps down within two weeks.' },
      { start: 82.6, end: 90.75, speaker: 'momo', text: 'When week two started, Tori still doubted I could win our bet, especially when it came to making my eyes look done without mascara or an eyelash curler.' },
      { start: 91.45, end: 94.9, speaker: 'tori', text: "Girl, straight lashes don't just curl themselves because you're eating oatmeal." },
      { start: 95.55, end: 107.3, speaker: 'momo', text: "She wasn't wrong. So I tested Habit 3 using something almost every household already has on the bathroom shelf: plain Vaseline. Parents never treat regular petroleum jelly like makeup." },
      { start: 108.0, end: 120.9, speaker: 'momo', text: "Here is the trick most people miss: right after washing your face, press a clean dry tissue over your eyebrows first. If leftover lotion or natural oil is sitting on your brows, the hairs slide straight back down in five minutes." },
      { start: 120.9, end: 130.8, speaker: 'momo', text: "Once they're completely dry, take a clean unused toothbrush you keep strictly for beauty, and brush your brows upward and slightly outward—instant neat lifted shape." },
      { start: 130.8, end: 145.2, speaker: 'momo', text: "Then keep it microscopic: tap the tiniest pinpoint of Vaseline onto clean fingertips, rub your fingers together for 5 seconds so they're warm from your body heat, and gently press your eyelashes upward against your lid for 10 seconds." },
      { start: 145.2, end: 152.0, speaker: 'momo', text: 'Separate any two stuck hairs with that clean dry toothbrush. Do not glob it on, and never go to sleep with it on your eyes.' },
      { start: 152.3, end: 161.1, speaker: 'momo', text: 'Just a whisper-thin touch at the tips. It holds the upward lift, gives lashes a darker glossy sheen, and catches classroom light like clear mascara.' },
    ],
    shots: [
      // Day 3: BRIGHT non-puffy eyes, but CLEAR visible dull tone & chin/cheek blemishes!
      {
        id: 'c4-s1a', start: 0.0, end: 8.6, bg: 'bathroom-vanity', transition: 'diag-wipe',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, timeTag: 'DAY 3', vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.08, expr: 'sweet', glowState: 'day3', outfit: 'plaid', prop: 'none', pose: 'rub-eyes' }],
        sfx: [{ at: 0.2, id: 'swoosh-soft', volume: 0.35 }],
      },
      {
        id: 'c4-s1b', start: 8.6, end: 13.2, bg: 'kitchen', transition: 'push-left',
        shotFocus: 'wide', vignette: 'warm',
        chars: [{ id: 'momo', x: 420, endX: 640, y: 664, scale: 1.02, expr: 'laugh', glowState: 'day3', outfit: 'plaid', prop: 'oatbowl', pose: 'walk' }],
      },
      {
        id: 'c4-s2a', start: 13.2, end: 22.1, bg: 'kitchen-angle', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'shock', glowState: 'day3', outfit: 'plaid', prop: 'none', pose: 'hold-up', sweatDrops: true }],
        popups: [
          { kind: 'icon', icon: 'lemon', crossed: true, x: 245, y: 220, at: 2.2, color: '#FFFBE6', angle: -0.06, size: 1.08 },
          { kind: 'icon', icon: 'baking-soda', crossed: true, x: 1035, y: 220, at: 3.4, color: '#FFF3E8', angle: 0.06, size: 1.08 },
          { kind: 'icon', icon: 'toothpaste', crossed: true, x: 270, y: 390, at: 4.7, color: '#ECF7FF', angle: -0.04, size: 1.08 },
        ],
        sfx: [{ at: 2.2, id: 'buzz-no', volume: 0.4 }, { at: 3.4, id: 'buzz-no', volume: 0.35 }, { at: 4.7, id: 'buzz-no', volume: 0.35 }],
      },
      {
        id: 'c4-s2b', start: 22.1, end: 28.3, bg: 'kitchen', transition: 'cut',
        shotFocus: 'medium', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'laugh', glowState: 'day3', outfit: 'plaid', prop: 'oatbowl', pose: 'mix-oat', floatingStars: true }],
        popups: [
          { kind: 'icon', icon: 'honey-dipper', x: 1030, y: 240, at: 2.1, color: '#FFF5DA', angle: 0.05 },
        ],
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.5 }],
      },
      // STEP 1: CRUSHING 1 TBSP ROLLED OATS WITH THE BACK OF A SPOON!
      {
        id: 'c4-s3a', start: 28.3, end: 32.0, bg: 'kitchen', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'oat-crush', kicker: 'HABIT 2/7  •  STEP 1', title: 'Crush Rolled Oats Fine', accent: '#C88E3C' },
        sfx: [{ at: 0.2, id: 'scrub', volume: 0.42 }, { at: 1.3, id: 'scrub', volume: 0.42 }, { at: 2.3, id: 'scrub', volume: 0.38 }],
      },
      // STEP 2: SOAKING IN 2 TBSP WARM WATER UNTIL MILKY!
      {
        id: 'c4-s3a2', start: 32.0, end: 35.8, bg: 'kitchen', transition: 'push-left', chars: [],
        overlay: { type: 'macro-demo', demo: 'oat-soak', kicker: 'HABIT 2/7  •  STEP 2', title: 'Soak in Warm Water Until Milky', accent: '#4A9AD0' },
        sfx: [{ at: 0.2, id: 'swoosh-soft', volume: 0.45 }, { at: 1.8, id: 'bubble-pop', volume: 0.45 }],
      },
      // STEP 3: DRIZZLING & STIRRING IN ½ TSP PLAIN HONEY!
      {
        id: 'c4-s3b', start: 35.8, end: 39.2, bg: 'kitchen', transition: 'push-left', chars: [],
        overlay: { type: 'macro-demo', demo: 'honey-stir', kicker: 'HABIT 2/7  •  STEP 3', title: 'Stir in ½ Tsp Plain Honey', accent: '#E39D1E' },
        sfx: [{ at: 0.2, id: 'chime', volume: 0.42 }, { at: 1.6, id: 'bubble-pop', volume: 0.4 }],
      },
      // ACTUAL PHYSICAL RUBBING OF OAT & HONEY MASK ON BLEMISHED CHEEKS!
      {
        id: 'c4-s3c', start: 39.2, end: 46.4, bg: 'bedroom-desk', transition: 'wave-wipe',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', glowState: 'day3', outfit: 'plaid', prop: 'none', pose: 'rub-mask' }],
        sfx: [{ at: 0.5, id: 'swoosh-soft', volume: 0.4 }],
      },
      // ACTUAL RINSING/SPLASHING WATER AT BATHROOM VANITY!
      {
        id: 'c4-s4a', start: 46.4, end: 51.5, bg: 'bathroom-vanity', transition: 'push-right',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'plaid', prop: 'none', pose: 'splash-water', floatingStars: true }],
      },
      {
        id: 'c4-s4b', start: 51.5, end: 56.6, bg: 'dream-confetti', transition: 'iris',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'plaid', prop: 'none', pose: 'celebrate', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.25, id: 'victory-chord', volume: 0.45 }],
      },
      // Day 4: NEW casual outfits (Momo coral-tee, Tori day4-yellow!)
      {
        id: 'c4-s5a', start: 56.6, end: 66.45, bg: 'classroom-angle', transition: 'wipe',
        shotFocus: 'wide', timeTag: 'DAY 4  •  MATH CLASS', vignette: 'warm',
        chars: [
          { id: 'momo', x: 430, y: 664, scale: 1.02, expr: 'shock', glowState: 'day3', outfit: 'coral-tee', prop: 'pencil', pose: 'chin-rest' },
          { id: 'tori', x: 960, endX: 770, y: 664, scale: 1.02, expr: 'sweet', toriOutfit: 'day4-yellow', prop: 'none', flipX: true, pose: 'tap-elbow' },
        ],
        sfx: [{ at: 6.4, id: 'tap-desk', volume: 0.75 }, { at: 6.45, id: 'boing', volume: 0.45 }],
      },
      // Reverse shot CU Tori scolding gently about germs
      {
        id: 'c4-s5b', start: 66.45, end: 69.2, bg: 'classroom-glow', transition: 'cut',
        shotFocus: 'closeup', focusX: 790, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'tori', x: 790, y: 626, scale: 1.06, expr: 'shock', toriOutfit: 'day4-yellow', prop: 'phone', flipX: true, pose: 'point-right' }],
        popups: [
          { kind: 'icon', icon: 'germ-hand', crossed: true, x: 255, y: 245, at: 0.6, color: '#FFF0F3', angle: -0.06, size: 1.1 },
        ],
      },
      // MACRO: Desks + Lockers + Phone germs jumping onto cheek!
      {
        id: 'c4-s5b2', start: 69.2, end: 74.6, bg: 'classroom-glow', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'desk-germs', kicker: 'CLASSROOM RULE', title: 'Hands Off Your Face!', accent: '#2B56C6' },
        sfx: [{ at: 0.2, id: 'buzz-no', volume: 0.38 }, { at: 1.5, id: 'pop', volume: 0.35 }],
      },
      // Reaction CU Momo smiling weeks later
      {
        id: 'c4-s6', start: 74.6, end: 82.6, bg: 'classroom-angle', transition: 'cut',
        shotFocus: 'closeup', focusX: 520, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 520, y: 626, scale: 1.06, expr: 'laugh', outfit: 'coral-tee', prop: 'notebook', pose: 'celebrate', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.4, id: 'sparkle', volume: 0.45 }],
      },
      // Week 2: NEW casual outfits (Momo sage-sweat, Tori week2-mint — NO uniform!)
      {
        id: 'c4-s7a', start: 82.6, end: 91.45, bg: 'hallway-perspective', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'WEEK 2', vignette: 'warm',
        chars: [
          { id: 'momo', x: 470, endX: 520, y: 666, scale: 0.98, expr: 'sweet', outfit: 'sage-sweat', prop: 'none', pose: 'walk' },
          { id: 'tori', x: 790, y: 666, scale: 0.98, expr: 'laugh', toriOutfit: 'week2-mint', prop: 'none', flipX: true, pose: 'shrug' },
        ],
        sfx: [{ at: 0.5, id: 'footstep', volume: 0.25 }],
      },
      // Reverse angle CU Tori teasing about oatmeal lashes!
      {
        id: 'c4-s7b', start: 91.45, end: 95.55, bg: 'hallway-angle-right', transition: 'cut',
        shotFocus: 'closeup', focusX: 760, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'tori', x: 760, y: 626, scale: 1.06, expr: 'laugh', toriOutfit: 'week2-mint', prop: 'none', flipX: true, pose: 'point-right' }],
        sfx: [{ at: 0.2, id: 'bubble-pop', volume: 0.45 }],
      },
      {
        id: 'c4-s8a', start: 95.55, end: 108.0, bg: 'bathroom-vanity', transition: 'push-left',
        shotFocus: 'medium', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'sweet', outfit: 'sage-sweat', prop: 'vaseline', pose: 'hold-up', floatingStars: true }],
        sfx: [{ at: 0.15, id: 'chime', volume: 0.5 }],
      },
      {
        id: 'c4-s9a', start: 108.0, end: 114.5, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'sage-sweat', prop: 'tissue', pose: 'hold-up' }],
        sfx: [{ at: 0.35, id: 'page-flip', volume: 0.4 }],
      },
      {
        id: 'c4-s9b', start: 114.5, end: 120.9, bg: 'bathroom-vanity', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'brow-tissue', kicker: 'HABIT 3/7  •  BROWS', title: 'Dry-Blot Then Brush Upward', accent: '#5B9A77' },
        sfx: [{ at: 0.25, id: 'page-flip', volume: 0.42 }],
      },
      {
        id: 'c4-s9c', start: 120.9, end: 130.8, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'sage-sweat', prop: 'toothbrush', pose: 'brush-brows', floatingStars: true }],
        sfx: [{ at: 0.35, id: 'sparkle', volume: 0.45 }],
      },
      {
        id: 'c4-s10a', start: 130.8, end: 139.0, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'medium', focusX: 640, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'sweet', outfit: 'sage-sweat', prop: 'vaseline', pose: 'press-lashes' }],
      },
      {
        id: 'c4-s10b', start: 139.0, end: 145.2, bg: 'bathroom-vanity', transition: 'zoom', chars: [],
        overlay: { type: 'macro-demo', demo: 'lash-press', kicker: 'HABIT 3/7  •  LASHES', title: 'Warm Finger Press • 10 Seconds', accent: '#2F65B8' },
        sfx: [{ at: 0.25, id: 'sparkle', volume: 0.48 }],
      },
      {
        id: 'c4-s11', start: 145.2, end: 152.3, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'sage-sweat', prop: 'toothbrush', pose: 'hold-up' }],
      },
      {
        id: 'c4-s12', start: 152.3, end: 161.1, bg: 'dream-confetti', transition: 'iris',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'sage-sweat', prop: 'toothbrush', pose: 'celebrate', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.15, id: 'victory-chord', volume: 0.5 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 5 (5:14.60 – 7:06.95) — HABIT 4: BEET BLUSH DISASTER & POLL
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-5',
    index: 4,
    code: 'Req 3A',
    title: 'Habit 4/7: Beet Blush Disaster & Poll',
    actLabel: 'Act 3 • Habit 4 & Poll',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_5_0b70462f.wav',
    duration: 112.35,
    trackId: 'chaos-comedy',
    subtitles: [
      { start: 0.0, end: 9.8, speaker: 'momo', text: 'Okay, Habit 4 is how you get soft, naturally rosy lips and cheeks with zero lipstick or blush. It is also the exact reason I almost forfeited the bet on Day 5.' },
      { start: 9.8, end: 16.3, speaker: 'momo', text: 'First, for flaky lips, never scrub them raw with sugar or pick at them because that hurts and makes them darker.' },
      { start: 16.3, end: 25.8, speaker: 'momo', text: 'Right after a warm shower, press a warm damp washcloth softly over your lips for 30 seconds. Loose flakes melt away gently, leaving your natural lip color smoother and brighter.' },
      { start: 25.8, end: 34.2, speaker: 'momo', text: 'For that soft rosy tint, check the kitchen fridge for a slice of fresh or cooked beetroot, a crushed strawberry, or a dark raspberry.' },
      { start: 34.2, end: 42.4, speaker: 'momo', text: 'Tap one tiny drop of juice onto your lips and one tiny dot on the top of each cheek, blend it within 3 seconds with clean fingertips, then blot with tissue.' },
      { start: 42.4, end: 46.2, speaker: 'momo', text: 'Emphasis on within 3 seconds.' },
      { start: 46.2, end: 55.8, speaker: 'momo', text: 'Because on Day 5, I woke up 6 minutes late, tapped beet juice onto both cheeks, got distracted hunting for my left shoe, forgot to blend it, and sprinted straight to school.' },
      { start: 56.25, end: 64.7, speaker: 'tori', text: 'Momo! Did you run a marathon to homeroom? Why do you have two giant neon pink circles stamped on your face?' },
      { start: 65.15, end: 69.8, speaker: 'momo', text: 'Wait, what? Oh no, I forgot to blend the beet juice before putting my shoes on!' },
      { start: 70.25, end: 73.9, speaker: 'tori', text: 'Come on, bathroom right now, two minutes till the bell!' },
      { start: 74.5, end: 81.8, speaker: 'momo', text: 'Natural berry and beet pigment sets fast once it dries, so I spent 90 seconds scrubbing my cheeks with wet paper towels before attendance.' },
      { start: 82.4, end: 93.4, speaker: 'momo', text: "Lesson learned: blend immediately, and always test a tiny dot on your wrist first if your skin gets sensitive easily. Done right, it fades into the prettiest natural flush, and it won't even smudge on your water bottle." },
      { start: 94.1, end: 103.5, speaker: 'momo', text: 'Quick tiebreaker before I show you the hair trick, because Tori and I always argue about this: which one ruins a school morning faster for you?' },
      { start: 103.5, end: 112.35, speaker: 'momo', text: 'Option A: fixing your hair at home only for outside humidity to puff it up before first period, or Option B: oversleeping and running out with puffy eyes and zero prep? Drop A or B in the comments!' },
    ],
    shots: [
      {
        id: 'c5-s1', start: 0.0, end: 9.8, bg: 'bathroom-vanity', transition: 'diag-wipe',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'butter-knit', prop: 'beet', pose: 'hold-up' }],
      },
      {
        id: 'c5-s2a', start: 9.8, end: 16.3, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'shock', outfit: 'butter-knit', prop: 'none', pose: 'hold-up' }],
        popups: [
          { kind: 'icon', icon: 'sugar-jar', crossed: true, x: 250, y: 240, at: 2.2, color: '#FFF4F6', angle: -0.06, size: 1.1 },
        ],
        sfx: [{ at: 0.2, id: 'buzz-no', volume: 0.4 }],
      },
      {
        id: 'c5-s2b', start: 16.3, end: 20.6, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'butter-knit', prop: 'washcloth', pose: 'washcloth-lips' }],
        sfx: [{ at: 0.25, id: 'swoosh-soft', volume: 0.45 }],
      },
      {
        id: 'c5-s2b2', start: 20.6, end: 25.8, bg: 'bathroom-vanity', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'lip-steam', kicker: 'HABIT 4/7  •  SMOOTH LIPS', title: 'Warm Damp Washcloth • 30s', accent: '#D85A8B' },
        sfx: [{ at: 0.15, id: 'swoosh-soft', volume: 0.42 }, { at: 1.4, id: 'sparkle', volume: 0.4 }],
      },
      {
        id: 'c5-s3a', start: 25.8, end: 34.2, bg: 'kitchen-angle', transition: 'push-left',
        shotFocus: 'wide', vignette: 'warm',
        chars: [{ id: 'momo', x: 420, endX: 600, y: 664, scale: 1.02, expr: 'laugh', outfit: 'butter-knit', prop: 'beet', pose: 'walk' }],
        popups: [
          { kind: 'icon', icon: 'strawberry', x: 1020, y: 225, at: 4.5, color: '#FFEDF0', angle: 0.06 },
        ],
      },
      // MACRO: One tiny beet drop + 3s blend timer!
      {
        id: 'c5-s3b', start: 34.2, end: 38.6, bg: 'bathroom-vanity', transition: 'zoom', chars: [],
        overlay: { type: 'macro-demo', demo: 'beet-drop', kicker: '1 TINY DOT ONLY', title: 'Blend Within 3 Seconds!', accent: '#FF2D78' },
        sfx: [{ at: 0.2, id: 'bubble-pop', volume: 0.5 }, { at: 1.8, id: 'pop', volume: 0.4 }],
      },
      // ACTUAL FINGERTIP DABBING & BLENDING BERRY TINT ON LIPS & CHEEKS!
      {
        id: 'c5-s3b2', start: 38.6, end: 42.4, bg: 'bathroom-vanity', transition: 'push-right',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'butter-knit', prop: 'none', pose: 'dab-lips', blushGlow: true }],
        sfx: [{ at: 0.25, id: 'bubble-pop', volume: 0.45 }],
      },
      // Freeze tension line: "Emphasis on within 3 seconds."
      {
        id: 'c5-s4a', start: 42.4, end: 46.2, bg: 'starburst-pink', transition: 'flash',
        shotFocus: 'extreme', focusX: 640, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 640, y: 628, scale: 1.06, expr: 'shock', outfit: 'butter-knit', prop: 'beet', pose: 'hold-up', sweatDrops: true }],
        sfx: [{ at: 0.1, id: 'record-scratch', volume: 0.55 }],
      },
      // 6:36 AM Alarm Snooze panic!
      {
        id: 'c5-s4b', start: 46.2, end: 48.5, bg: 'bedroom-desk', transition: 'wave-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'alarm-snooze', kicker: 'DAY 5  •  UH OH', title: '6 Minutes Late!', accent: '#E6387A' },
        sfx: [{ at: 0.1, id: 'bell-ring', volume: 0.6 }],
      },
      // Flashback Day 5 bedroom sprint hunting for left shoe!
      {
        id: 'c5-s4b2', start: 48.5, end: 50.8, bg: 'bedroom-desk', transition: 'push-left',
        shotFocus: 'wide', filmstrip: true, timeTag: 'DAY 5  •  6 MIN LATE', vignette: 'dramatic',
        camera: { zoom: 1.0, zoomEnd: 1.08, shake: 4 },
        chars: [{ id: 'momo', x: 240, endX: 980, y: 664, scale: 1.02, expr: 'beet', outfit: 'butter-knit', prop: 'shoe', pose: 'run', sweatDrops: true, motionLines: true, blushGlow: true }],
        popups: [
          { kind: 'icon', icon: 'bell', x: 235, y: 205, at: 0.35, color: '#FFF6E0', angle: -0.07 },
        ],
        sfx: [{ at: 0.25, id: 'footstep', volume: 0.38 }, { at: 0.9, id: 'footstep', volume: 0.35 }],
      },
      // Sprinting down the perspective school hallway!
      {
        id: 'c5-s4c', start: 50.8, end: 56.25, bg: 'hallway-perspective', transition: 'push-left',
        shotFocus: 'wide', filmstrip: true, vignette: 'dramatic',
        camera: { zoom: 1.0, zoomEnd: 1.06, shake: 4 },
        chars: [{ id: 'momo', x: 640, y: 666, scale: 1.0, expr: 'beet', outfit: 'butter-knit', prop: 'shoe', pose: 'run', sweatDrops: true, motionLines: true, blushGlow: true }],
        sfx: [{ at: 0.2, id: 'splat-beet', volume: 0.65 }],
      },
      // Shot/reverse-shot comedy: Tori in Day 5 coral stripe!
      {
        id: 'c5-s5a', start: 56.25, end: 60.5, bg: 'hallway-angle-right', transition: 'cut',
        shotFocus: 'closeup', focusX: 760, bgBlur: true, vignette: 'dramatic',
        camera: { zoom: 1.0, zoomEnd: 1.08, shake: 4 },
        chars: [{ id: 'tori', x: 760, y: 626, scale: 1.06, expr: 'shock', toriOutfit: 'day5-coral', prop: 'none', flipX: true, pose: 'point-right' }],
        sfx: [{ at: 0.12, id: 'boing', volume: 0.5 }],
      },
      // Reverse extreme CU Momo with glowing neon pink circles!
      {
        id: 'c5-s5b', start: 60.5, end: 65.15, bg: 'hallway-angle-left', transition: 'cut',
        shotFocus: 'extreme', focusX: 520, bgBlur: true, vignette: 'dramatic',
        camera: { zoom: 1.0, zoomEnd: 1.1, shake: 4 },
        chars: [{ id: 'momo', x: 520, y: 628, scale: 1.06, expr: 'beet', outfit: 'butter-knit', prop: 'none', pose: 'panic', sweatDrops: true, blushGlow: true }],
        sfx: [{ at: 0.15, id: 'splat-beet', volume: 0.6 }],
      },
      {
        id: 'c5-s6a', start: 65.15, end: 70.25, bg: 'hallway-angle-left', transition: 'cut',
        shotFocus: 'closeup', focusX: 520, bgBlur: true, vignette: 'dramatic',
        chars: [{ id: 'momo', x: 520, y: 626, scale: 1.06, expr: 'beet', outfit: 'butter-knit', prop: 'beet', pose: 'panic', sweatDrops: true, blushGlow: true }],
      },
      // Wide perspective hallway dash to bathroom before the bell!
      {
        id: 'c5-s6b', start: 70.25, end: 74.5, bg: 'hallway-perspective', transition: 'zoom',
        shotFocus: 'wide', vignette: 'dramatic',
        chars: [
          { id: 'momo', x: 520, endX: 200, y: 666, scale: 0.98, expr: 'beet', outfit: 'butter-knit', prop: 'none', pose: 'run', sweatDrops: true, motionLines: true },
          { id: 'tori', x: 780, endX: 430, y: 666, scale: 0.98, expr: 'shock', toriOutfit: 'day5-coral', prop: 'none', flipX: true, pose: 'run', motionLines: true },
        ],
        sfx: [{ at: 0.25, id: 'school-bell', volume: 0.6 }],
      },
      // Bathroom vanity emergency scrub — BOTH HANDS SCRUBBING + macro soap-bubble scrub!
      {
        id: 'c5-s7', start: 74.5, end: 78.2, bg: 'bathroom-vanity', transition: 'wipe',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'shock', outfit: 'butter-knit', prop: 'washcloth', pose: 'scrub-cheeks', sweatDrops: true }],
        sfx: [{ at: 0.3, id: 'scrub', volume: 0.55 }],
      },
      {
        id: 'c5-s7b', start: 78.2, end: 82.4, bg: 'bathroom-vanity', transition: 'flash', chars: [],
        overlay: { type: 'macro-demo', demo: 'beet-scrub', kicker: 'EMERGENCY FIX', title: '90s Wet Paper Towel Scrub!', accent: '#E6387A' },
        sfx: [{ at: 0.2, id: 'scrub', volume: 0.55 }, { at: 1.8, id: 'bubble-pop', volume: 0.45 }],
      },
      // Warm calm soft rosy flush afterwards
      {
        id: 'c5-s8', start: 82.4, end: 94.1, bg: 'bathroom-vanity', transition: 'fade',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'butter-knit', prop: 'none', pose: 'dab-lips', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.4, id: 'sparkle', volume: 0.5 }],
      },
      // Earned interactive viewer poll card (script literally asks "Option A or Option B")
      {
        id: 'c5-s9', start: 94.1, end: 112.35, bg: 'hallway-perspective', transition: 'iris', bgBlur: true, chars: [],
        overlay: {
          type: 'poll-card',
          question: 'Which one ruins a school morning faster for you?',
          optionA: 'Fixing your hair at home, only for humidity to puff it up before 1st period',
          optionB: 'Oversleeping and running out with puffy eyes & zero prep',
          cta: 'DROP  A  OR  B  IN THE COMMENTS!',
        },
        sfx: [{ at: 0.15, id: 'chime', volume: 0.5 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 6 (7:06.95 – 9:46.65) — HABITS 5, 6 & 7: HAIR, SCENT, OUTFITS
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-6',
    index: 5,
    code: 'Req 3B',
    title: 'Habits 5, 6 & 7: Hair, Scent & Outfits',
    actLabel: 'Act 3 • Habits 5–7',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_6_2cb40b92.wav',
    duration: 159.7,
    trackId: 'glow-groove',
    subtitles: [
      { start: 0.0, end: 13.9, speaker: 'momo', text: 'Week 3 was all about fixing school hair, and I wanted tricks that genuinely work whether your hair is straight, wavy, curly, 4C coils, or in braids. Three $0 upgrades change almost every hair type.' },
      { start: 14.2, end: 28.5, speaker: 'momo', text: 'First, stop forcing a flat awkward hair part out of habit. Stand in front of a mirror, shift your part slightly off-center, or pull out two thin soft face-framing strands around your cheekbones, and your whole face immediately looks softer and more balanced.' },
      { start: 29.05, end: 48.05, speaker: 'momo', text: "Second, tame the crown halo. Dip that clean beauty toothbrush in plain water with one tiny drop of regular hair conditioner or a speck of Vaseline, and lightly smooth down flyaways or neat edges along your hairline. Whether you're wearing loose hair, curls, a puff, or box braids, clean edges make the whole style look brand new." },
      { start: 48.8, end: 68.6, speaker: 'momo', text: "Third, stop fighting your pillow at night. Regular cotton pillowcases rub moisture out of hair while you sleep and cause morning frizz. You don't need a fancy silk pillowcase—wrap your hair gently in a clean satin scarf if there's one at home, or loosely tie an old soft cotton T-shirt around your hair before bed. Waking up takes 2 minutes instead of 20." },
      { start: 69.1, end: 80.05, speaker: 'momo', text: "Habit 6, because looking fresh doesn't feel complete after gym class, and buying expensive perfume wasn't in the budget—and no, nobody wants to walk into science class smelling like a bar of bath soap." },
      { start: 80.7, end: 85.45, speaker: 'momo', text: 'Instead, use two things already sitting in your bathroom: damp skin and conditioner water.' },
      { start: 85.45, end: 97.0, speaker: 'momo', text: 'Right out of the shower, before your skin dries all the way, smooth your regular family body lotion onto your neck, arms, and wrists. Slightly damp skin locks in that clean lotion scent twice as long as dry skin.' },
      { start: 97.0, end: 107.6, speaker: 'momo', text: 'And bonus: if your kitchen happens to have vanilla extract in the cupboard, one tiny drop mixed into the lotion on your wrists—never on light shirts—smells softly like warm vanilla.' },
      { start: 108.2, end: 119.8, speaker: 'momo', text: 'Then mix a pea-sized drop of your nicest-smelling hair conditioner with a splash of water in your palm and lightly smooth it over just the ends of your hair. Hair holds soft clean scent all school day way longer than skin.' },
      { start: 121.1, end: 132.5, speaker: 'momo', text: 'Finally, Habit 7—and honestly this stopped my 6:45 morning closet meltdowns completely. On Sunday afternoon, I pulled my clothes onto my bed—no shopping—and stood by my bedroom window in natural daylight.' },
      { start: 132.5, end: 142.2, speaker: 'momo', text: 'I held tops up near my face, set aside the colors that made me look washed out, and picked five tops and three bottoms that actually brightened my face and mixed and matched cleanly. Then I hung all five school outfits in order for Monday through Friday.' },
      { start: 142.7, end: 159.7, speaker: 'momo', text: 'Two tiny free styling tweaks pull everything together even under strict dress codes: do a neat loose front tuck at your waistband, and roll long sleeves neatly up twice so your wrists show. Suddenly your basic clothes look totally intentional.' },
    ],
    shots: [
      {
        id: 'c6-s1a', start: 0.0, end: 6.8, bg: 'bedroom-desk', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'WEEK 3', vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 664, scale: 1.02, expr: 'laugh', outfit: 'lavender-knit', prop: 'toothbrush', pose: 'wave', floatingStars: true }],
      },
      {
        id: 'c6-s1b', start: 6.8, end: 14.2, bg: 'hallway-perspective', transition: 'push-left',
        shotFocus: 'wide', vignette: 'warm', moodSparkles: true,
        chars: [
          { id: 'momo', x: 470, y: 666, scale: 0.98, expr: 'laugh', outfit: 'lavender-knit', prop: 'none', pose: 'wave' },
          { id: 'tori', x: 800, y: 666, scale: 0.98, expr: 'laugh', toriOutfit: 'week3-lavender', prop: 'none', flipX: true, pose: 'celebrate' },
        ],
      },
      {
        id: 'c6-s2a', start: 14.2, end: 21.5, bg: 'bathroom-vanity', transition: 'diag-wipe',
        shotFocus: 'medium', focusX: 640, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'sweet', outfit: 'lavender-knit', prop: 'none', pose: 'smooth-hair' }],
      },
      {
        id: 'c6-s2b', start: 21.5, end: 29.05, bg: 'bathroom-vanity', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'hair-part', kicker: 'HABIT 5/7  •  UPGRADE 1', title: 'Off-Center Part + Soft Strands', accent: '#A784D4' },
        sfx: [{ at: 0.25, id: 'sparkle', volume: 0.48 }],
      },
      {
        id: 'c6-s3a', start: 29.05, end: 39.0, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'extreme', focusX: 640, bgBlur: true, vignette: 'soft',
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'lavender-knit', prop: 'toothbrush', pose: 'brush-brows', floatingStars: true }],
        propShowcase: 'hair-edges',
        popups: [
          { kind: 'icon', icon: 'conditioner', x: 1030, y: 240, at: 4.1, color: '#F3EEFF', angle: 0.05 },
        ],
      },
      {
        id: 'c6-s3b', start: 39.0, end: 48.8, bg: 'hallway-angle-left', transition: 'wipe',
        shotFocus: 'closeup', focusX: 520, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 520, y: 626, scale: 1.06, expr: 'laugh', outfit: 'lavender-knit', prop: 'none', pose: 'smooth-hair', floatingStars: true }],
        sfx: [{ at: 0.25, id: 'sparkle', volume: 0.45 }],
      },
      {
        id: 'c6-s4a', start: 48.8, end: 59.0, bg: 'bedroom-desk', transition: 'push-right',
        shotFocus: 'medium', focusX: 640, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'sweet', outfit: 'pajamas', prop: 'scarf', pose: 'wrap-hair' }],
        popups: [
          { kind: 'icon', icon: 'pillow', crossed: true, x: 250, y: 240, at: 1.8, color: '#F4F2FF', angle: -0.06, size: 1.1 },
        ],
        sfx: [{ at: 0.2, id: 'swoosh-soft', volume: 0.45 }],
      },
      {
        id: 'c6-s4b', start: 59.0, end: 69.1, bg: 'bedroom-desk', transition: 'wave-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'satin-sleep', kicker: 'HABIT 5/7  •  OVERNIGHT', title: 'Cotton Frizz vs Scarf / Soft Tee', accent: '#5DA886' },
        sfx: [{ at: 0.2, id: 'chime', volume: 0.42 }, { at: 1.6, id: 'sparkle', volume: 0.4 }],
      },
      {
        id: 'c6-s5', start: 69.1, end: 80.7, bg: 'hallway-angle-right', transition: 'diag-wipe',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'lavender-knit', prop: 'lotion', pose: 'apply-lotion', floatingStars: true }],
        popups: [
          { kind: 'icon', icon: 'perfume', crossed: true, x: 250, y: 240, at: 3.4, color: '#FFF0F6', angle: -0.06, size: 1.1 },
        ],
        sfx: [{ at: 0.15, id: 'chime', volume: 0.45 }],
      },
      {
        id: 'c6-s6a', start: 80.7, end: 85.45, bg: 'bathroom-vanity', transition: 'push-left',
        shotFocus: 'medium', focusX: 640, vignette: 'warm',
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'laugh', outfit: 'lavender-knit', prop: 'lotion', pose: 'hold-up' }],
      },
      {
        id: 'c6-s6b', start: 85.45, end: 97.0, bg: 'bathroom-vanity', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'sweet', outfit: 'lavender-knit', prop: 'lotion', pose: 'apply-lotion', floatingStars: true }],
        propShowcase: 'scent-mist',
      },
      {
        id: 'c6-s6c', start: 97.0, end: 108.2, bg: 'kitchen-angle', transition: 'wipe',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'lavender-knit', prop: 'lotion', pose: 'apply-lotion', floatingStars: true }],
        propShowcase: 'scent-mist',
        popups: [
          { kind: 'icon', icon: 'vanilla', x: 250, y: 240, at: 1.4, color: '#FFF6E8', angle: -0.06 },
        ],
        sfx: [{ at: 0.4, id: 'sparkle', volume: 0.45 }],
      },
      {
        id: 'c6-s7', start: 108.2, end: 113.8, bg: 'bathroom-vanity', transition: 'push-right',
        shotFocus: 'medium', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'laugh', outfit: 'lavender-knit', prop: 'lotion', pose: 'smooth-hair', floatingStars: true }],
        popups: [
          { kind: 'icon', icon: 'conditioner', x: 250, y: 240, at: 1.4, color: '#F3EEFF', angle: -0.05 },
        ],
      },
      {
        id: 'c6-s7b', start: 113.8, end: 121.1, bg: 'bathroom-vanity', transition: 'diag-wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'lotion-mist', kicker: 'HABIT 6/7  •  SCENT LOCK', title: 'Lotion + Vanilla + Cond. Water', accent: '#3E968B' },
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.48 }],
      },
      // Sunlit bedroom closet wide establishing shot
      {
        id: 'c6-s8', start: 121.1, end: 132.5, bg: 'bedroom-closet', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'SUNDAY AFTERNOON', vignette: 'warm', moodSparkles: true,
        chars: [{ id: 'momo', x: 350, endX: 620, y: 664, scale: 1.02, expr: 'sweet', outfit: 'coral-tee', prop: 'hanger', pose: 'walk' }],
        sfx: [{ at: 0.1, id: 'chime', volume: 0.45 }, { at: 0.6, id: 'footstep', volume: 0.25 }],
      },
      {
        id: 'c6-s9', start: 132.5, end: 136.5, bg: 'bedroom-closet', transition: 'cut',
        shotFocus: 'medium', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 632, scale: 1.04, expr: 'laugh', outfit: 'coral-tee', prop: 'hanger', pose: 'hold-up', floatingStars: true }],
      },
      {
        id: 'c6-s9b', start: 136.5, end: 142.7, bg: 'bedroom-closet', transition: 'wipe', chars: [],
        overlay: { type: 'macro-demo', demo: 'window-rack', kicker: 'HABIT 7/7  •  MINI CAPSULE', title: '5 Tops × 3 Bottoms (Mon–Fri)', accent: '#E68A57' },
        sfx: [{ at: 0.2, id: 'chime', volume: 0.45 }, { at: 1.8, id: 'pop', volume: 0.35 }],
      },
      {
        id: 'c6-s10a', start: 142.7, end: 151.0, bg: 'bedroom-closet', transition: 'cut',
        shotFocus: 'closeup', focusX: 640, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'cardigan', prop: 'hanger', pose: 'hold-up', floatingStars: true }],
      },
      {
        id: 'c6-s10b', start: 151.0, end: 159.7, bg: 'dream-confetti', transition: 'iris',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'cardigan', prop: 'hanger', pose: 'celebrate', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.2, id: 'victory-chord', volume: 0.5 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 7 (9:46.65 – 10:07.93) — DAY 30: MOM'S COMPLIMENT
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-7',
    index: 6,
    code: 'Req 4A',
    title: 'Day 30: Mom’s Compliment',
    actLabel: 'Act 4 • Payoff & Cheat Sheet',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_7_b33793f4.wav',
    duration: 21.28,
    trackId: 'day30-triumph',
    subtitles: [
      { start: 0.0, end: 8.45, speaker: 'momo', text: "By Day 30, I hadn't spent a dollar, hadn't broken a single rule, and still passed my mom's front door check every morning." },
      { start: 8.75, end: 14.35, speaker: 'momo', text: 'In fact, on Friday of Week 4, my mom actually paused with a smile while handing me my lunch.' },
      { start: 15.25, end: 19.25, speaker: 'mom', text: 'Okay, Momo, you look so rested and put together this whole month.' },
      { start: 19.75, end: 21.28, speaker: 'mom', text: "Whatever you're doing, keep it up." },
    ],
    shots: [
      // Bookend callback wide shot to Clip 1 front door — Day 30 new outfits (Mom terracotta!)
      {
        id: 'c7-s1', start: 0.0, end: 8.75, bg: 'front-door', transition: 'wave-wipe',
        shotFocus: 'wide', timeTag: 'DAY 30  •  7:10 AM', vignette: 'glow', moodSparkles: true,
        chars: [
          { id: 'momo', x: 260, endX: 485, y: 664, scale: 1.02, expr: 'laugh', outfit: 'cardigan', prop: 'notebook', pose: 'walk', blushGlow: true, floatingStars: true },
          { id: 'mom', x: 820, y: 664, scale: 1.04, expr: 'sweet', momOutfit: 'terracotta', prop: 'lunchbag', flipX: true, pose: 'wave' },
        ],
        popups: [
          { kind: 'icon', icon: 'dollar-zero', x: 1030, y: 205, at: 1.6, color: '#E8FBF0', angle: 0.05, size: 1.06 },
        ],
        sfx: [{ at: 0.15, id: 'sparkle', volume: 0.5 }, { at: 0.6, id: 'footstep', volume: 0.25 }],
      },
      // Warm reverse shot CU Mom smiling proudly
      {
        id: 'c7-s2a', start: 8.75, end: 15.25, bg: 'front-door', transition: 'cut',
        shotFocus: 'closeup', focusX: 820, bgBlur: true, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'mom', x: 820, y: 626, scale: 1.06, expr: 'laugh', momOutfit: 'terracotta', prop: 'lunchbag', flipX: true, pose: 'reach-out' }],
      },
      // Warm two-shot Mom & Momo
      {
        id: 'c7-s2b', start: 15.25, end: 19.75, bg: 'front-door', transition: 'cut',
        shotFocus: 'medium', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [
          { id: 'momo', x: 440, y: 632, scale: 1.02, expr: 'laugh', outfit: 'cardigan', prop: 'lunchbag', pose: 'hold-up', blushGlow: true, floatingStars: true },
          { id: 'mom', x: 820, y: 632, scale: 1.04, expr: 'laugh', momOutfit: 'terracotta', prop: 'none', flipX: true, pose: 'wave' },
        ],
        sfx: [{ at: 0.2, id: 'sparkle', volume: 0.45 }],
      },
      // Magical glow payoff CU Momo
      {
        id: 'c7-s2c', start: 19.75, end: 21.28, bg: 'dream-confetti', transition: 'zoom',
        shotFocus: 'closeup', focusX: 640, vignette: 'glow', moodSparkles: true,
        chars: [{ id: 'momo', x: 640, y: 626, scale: 1.06, expr: 'laugh', outfit: 'cardigan', prop: 'lunchbag', pose: 'celebrate', blushGlow: true, floatingStars: true }],
        sfx: [{ at: 0.1, id: 'victory-chord', volume: 0.6 }],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // CLIP 8 (10:07.93 – 11:09.11) — PENCIL DROP, CHEAT SHEET & FINALE
  // ═══════════════════════════════════════════════════════════
  {
    id: 'clip-8',
    index: 7,
    code: 'Req 4C',
    title: '7-Step Cheat Sheet & Finale',
    actLabel: 'Act 4 • Payoff & Cheat Sheet',
    audioUrl: '/assets/aistudio/Secret_Glow_Tips_Audio_8_477f5ba4.wav',
    duration: 61.18,
    trackId: 'day30-triumph',
    subtitles: [
      { start: 0.0, end: 4.45, speaker: 'momo', text: 'And later that morning, Tori practically threw her pencil down during homeroom.' },
      { start: 5.1, end: 13.75, speaker: 'tori', text: 'All right, you officially won the 30-day bet! Now write down all seven steps before the bell rings so I can stop looking half-asleep too.' },
      { start: 14.2, end: 21.5, speaker: 'momo', text: 'Here is the exact 7-step $0 school glow-up cheat sheet—pause and screenshot this right now!' },
      { start: 22.0, end: 26.2, speaker: 'momo', text: '1. Two chilled metal spoons for 60-second morning eye depuffing.' },
      { start: 26.45, end: 30.8, speaker: 'momo', text: '2. Twice-a-week oat and honey mask plus hands off your face at your desk.' },
      { start: 31.05, end: 36.5, speaker: 'momo', text: '3. Dry-blotted brows brushed up plus pinpoint Vaseline warm-finger lash lift.' },
      { start: 36.8, end: 41.2, speaker: 'momo', text: '4. Warm washcloth lip smooth plus fast-blended berry or beet tint.' },
      { start: 41.45, end: 46.3, speaker: 'momo', text: '5. Flattering part, toothbrush flyaway control, and overnight scarf or T-shirt wrap.' },
      { start: 46.55, end: 50.5, speaker: 'momo', text: '6. Damp-skin lotion lock plus conditioner water on hair ends.' },
      { start: 50.75, end: 55.55, speaker: 'momo', text: '7. Window-light mini capsule hung Sunday night plus front tuck and rolled sleeves.' },
      { start: 55.85, end: 61.18, speaker: 'momo', text: "Comment READY below if you're testing these before school starts back, and tell me which of the seven tricks you're trying first!" },
    ],
    shots: [
      {
        id: 'c8-s1', start: 0.0, end: 2.2, bg: 'classroom-angle', transition: 'diag-wipe',
        shotFocus: 'medium', focusX: 790, vignette: 'warm',
        chars: [{ id: 'tori', x: 790, y: 632, scale: 1.06, expr: 'shock', toriOutfit: 'day30-peach', prop: 'pencil', flipX: true, pose: 'drop-pencil' }],
        sfx: [{ at: 0.9, id: 'pencil-drop', volume: 0.75 }],
      },
      {
        id: 'c8-s1b', start: 2.2, end: 5.1, bg: 'classroom-angle', transition: 'flash', chars: [],
        overlay: { type: 'macro-demo', demo: 'pencil-clatter', kicker: 'HOMEROOM REACTION', title: 'Tori Dropped Her Pencil!', accent: '#FF457A' },
        sfx: [{ at: 0.45, id: 'pencil-drop', volume: 0.72 }, { at: 0.55, id: 'boing', volume: 0.45 }],
      },
      {
        id: 'c8-s2', start: 5.1, end: 14.2, bg: 'dream-confetti', transition: 'iris',
        shotFocus: 'wide', vignette: 'glow', moodSparkles: true,
        chars: [
          { id: 'momo', x: 430, y: 664, scale: 1.02, expr: 'laugh', outfit: 'cardigan', prop: 'notebook', pose: 'celebrate', blushGlow: true, floatingStars: true },
          { id: 'tori', x: 850, y: 664, scale: 1.02, expr: 'laugh', toriOutfit: 'day30-peach', prop: 'none', flipX: true, pose: 'celebrate' },
        ],
        sfx: [{ at: 0.2, id: 'victory-chord', volume: 0.6 }, { at: 0.5, id: 'sparkle', volume: 0.55 }],
      },
      { id: 'c8-cs-all', start: 14.2, end: 22.0, bg: 'scrapbook-card', transition: 'flash', vignette: 'glow', moodSparkles: true, chars: [], overlay: { type: 'cheat-sheet', highlightStep: -1 }, popups: [{ kind: 'icon', icon: 'camera', x: 1095, y: 112, at: 1.4, color: '#EEF5FF', angle: 0.06, size: 0.94 }], sfx: [{ at: 0.1, id: 'camera-shutter', volume: 0.55 }] },
      { id: 'c8-cs-1', start: 22.0, end: 26.45, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 0 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-2', start: 26.45, end: 31.05, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 1 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-3', start: 31.05, end: 36.8, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 2 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-4', start: 36.8, end: 41.45, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 3 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-5', start: 41.45, end: 46.55, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 4 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-6', start: 46.55, end: 50.75, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 5 }, sfx: [{ at: 0.05, id: 'pop', volume: 0.4 }] },
      { id: 'c8-cs-7', start: 50.75, end: 55.85, bg: 'scrapbook-card', transition: 'cut', chars: [], overlay: { type: 'cheat-sheet', highlightStep: 6 }, sfx: [{ at: 0.05, id: 'sparkle', volume: 0.55 }] },
      {
        id: 'c8-outro', start: 55.85, end: 61.18, bg: 'dream-confetti', transition: 'zoom', vignette: 'glow', moodSparkles: true,
        chars: [
          { id: 'momo', x: 155, y: 656, scale: 0.98, expr: 'laugh', outfit: 'cardigan', prop: 'notebook', pose: 'celebrate', floatingStars: true },
          { id: 'tori', x: 1125, y: 656, scale: 0.98, expr: 'laugh', toriOutfit: 'day30-peach', prop: 'none', flipX: true, pose: 'wave' },
        ],
        overlay: { type: 'outro-cta', keyword: 'READY', line1: 'Testing these before school starts?', line2: "Comment READY below & tell me which trick you're trying first! ✨" },
        sfx: [{ at: 0.12, id: 'victory-chord', volume: 0.6 }, { at: 0.35, id: 'chime', volume: 0.5 }],
      },
    ],
  },
];

export const CLIP_OFFSETS: number[] = [];
export const TOTAL_DURATION: number = (() => {
  let sum = 0;
  for (const c of CLIPS) {
    CLIP_OFFSETS.push(sum);
    sum += c.duration;
  }
  return sum;
})();

export function globalToClip(globalSec: number): { clipIndex: number; offsetSec: number } {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION - 0.01, globalSec));
  for (let i = CLIPS.length - 1; i >= 0; i--) {
    if (clamped >= CLIP_OFFSETS[i]) {
      return {
        clipIndex: i,
        offsetSec: Math.min(CLIPS[i].duration, clamped - CLIP_OFFSETS[i]),
      };
    }
  }
  return { clipIndex: 0, offsetSec: 0 };
}

export const CHAPTERS: ChapterMark[] = [
  { id: 'ch-intro', label: 'The Front Door Rule', shortLabel: 'Intro', clipIndex: 0, offsetSec: 0, globalSec: CLIP_OFFSETS[0], accent: '#D85A8B' },
  { id: 'ch-bet', label: 'The 30-Day Bet', shortLabel: '30-Day Bet', clipIndex: 1, offsetSec: 0, globalSec: CLIP_OFFSETS[1], accent: '#2B56C6' },
  { id: 'ch-h1', label: 'Habit 1: Chilled Spoons', shortLabel: '1. Spoons', clipIndex: 2, offsetSec: 0, globalSec: CLIP_OFFSETS[2], accent: '#63A8D1' },
  { id: 'ch-h2', label: 'Habit 2: Oat & Honey Mask', shortLabel: '2. Oats', clipIndex: 3, offsetSec: 0, globalSec: CLIP_OFFSETS[3], accent: '#D89E4A' },
  { id: 'ch-h3', label: 'Habit 3: Vaseline Lashes', shortLabel: '3. Lashes', clipIndex: 3, offsetSec: 95.55, globalSec: CLIP_OFFSETS[3] + 95.55, accent: '#5B9A77' },
  { id: 'ch-h4', label: 'Habit 4: Beet Blush Disaster', shortLabel: '4. Beet Tint', clipIndex: 4, offsetSec: 0, globalSec: CLIP_OFFSETS[4], accent: '#E05788' },
  { id: 'ch-poll', label: 'Morning Tiebreaker Poll', shortLabel: 'Poll', clipIndex: 4, offsetSec: 94.1, globalSec: CLIP_OFFSETS[4] + 94.1, accent: '#7B69D4' },
  { id: 'ch-h5', label: 'Habit 5: 3-Way Hair', shortLabel: '5. Hair', clipIndex: 5, offsetSec: 0, globalSec: CLIP_OFFSETS[5], accent: '#A784D4' },
  { id: 'ch-h6', label: 'Habit 6: Scent Lock', shortLabel: '6. Scent', clipIndex: 5, offsetSec: 69.1, globalSec: CLIP_OFFSETS[5] + 69.1, accent: '#5CAFA4' },
  { id: 'ch-h7', label: 'Habit 7: Mini Capsule', shortLabel: '7. Outfits', clipIndex: 5, offsetSec: 121.1, globalSec: CLIP_OFFSETS[5] + 121.1, accent: '#E69163' },
  { id: 'ch-d30', label: 'Day 30 Mom Check', shortLabel: 'Day 30', clipIndex: 6, offsetSec: 0, globalSec: CLIP_OFFSETS[6], accent: '#5C8258' },
  { id: 'ch-cs', label: '7-Step Cheat Sheet', shortLabel: 'Cheat Sheet', clipIndex: 7, offsetSec: 14.2, globalSec: CLIP_OFFSETS[7] + 14.2, accent: '#E8AE4C' },
];
