/* Druckaufträge: Seitenleisten-Panel für Home Assistant. */
const CSS = `:host {
  --bg: var(--primary-background-color, #edf0f4); --surface: var(--card-background-color, #fff); --surface2: var(--secondary-background-color, #f5f7fa);
  --line: var(--divider-color, #dde3ea); --fg: var(--primary-text-color, #19222d); --muted: var(--secondary-text-color, #637083);
  --accent: var(--primary-color, #03a9f4); --on-accent: #fff; --accent-soft: color-mix(in srgb, var(--accent) 16%, transparent);
  --open: #b86e00; --open-bg: #fff1d6; --pay: #0b6fa8; --pay-bg: #dff1fb; --done: #1e7d3a; --done-bg: #dff3e4; --bad: #c62828; --bad-bg: #fde4e4;
  --shadow: 0 1px 2px rgba(20,30,45,.06), 0 6px 18px rgba(20,30,45,.06);
  --font-body: var(--paper-font-body1_-_font-family, "Roboto", "Noto", sans-serif); --font-head: var(--font-body);
}
:host(.dark) { --open: #ffb53d; --open-bg: #3a2c0e; --pay: #5cc6f8; --pay-bg: #10334a; --done: #5fd07f; --done-bg: #12361e; --bad: #ff7b7b; --bad-bg: #3d1818; --shadow: 0 1px 2px rgba(0,0,0,.4), 0 8px 24px rgba(0,0,0,.35) }
.menu { display: none; width: 42px; height: 42px; border: 0; border-radius: 14px; background: transparent; color: var(--fg); place-items: center; flex: none }
.menu:hover { background: var(--surface2) }
:host(.narrow) .menu { display: grid }
:host(.card) { height: auto; overflow: visible; background: var(--ha-card-background, var(--card-background-color, #fff)); border-radius: var(--ha-card-border-radius, 12px); border: 1px solid var(--line); isolation: isolate }
:host(.card.scroll) { overflow: auto }
:host(.card) .bar { position: static; border-radius: var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0; border-top: 0 }
:host(.card) .page { padding-top: 16px; padding-bottom: 20px }
* { box-sizing: border-box }
:host { display: block; height: 100%; overflow: auto; background: var(--bg); color: var(--fg); font-family: var(--font-body); font-size: 14px; line-height: 1.45 }
button, input, select { font: inherit; color: inherit }
button { cursor: pointer }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }
.num { font-variant-numeric: tabular-nums }

/* ---------- Kopfleiste ---------- */
.bar { position: sticky; top: 0; z-index: 20; background: var(--surface); border-bottom: 1px solid var(--line) }
.bar-in { max-width: 1120px; margin: 0 auto; height: 64px; display: flex; align-items: center; gap: 14px;
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)) }
.bar h1 { font: 600 19px/1 var(--font-head); letter-spacing: -.01em; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0 }
.spacer { flex: 1 }
.add { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border: 0; border-radius: 14px;
  background: var(--accent); color: var(--on-accent); flex: none; transition: transform .12s }
.add:hover { transform: scale(1.06) }
.tabs { display: flex; gap: 6px }
.tab { position: relative; height: 42px; min-width: 42px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  background: transparent; border: 1px solid transparent; border-radius: 14px; color: var(--muted); font-weight: 600 }
.tab:hover { background: var(--surface2); color: var(--fg) }
.tab[aria-current="page"] { background: var(--accent-soft); color: var(--accent) }
.tab .amt { font-size: 13px }
.tab .dot { position: absolute; top: 7px; right: 7px; width: 8px; height: 8px; border-radius: 50%; background: var(--pay) }
svg.i { width: 22px; height: 22px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round }

/* ---------- Seite ---------- */
.page { container-type: inline-size; max-width: 1120px; margin: 0 auto; padding-block: 22px 60px;
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)) }
.head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px }
.head h2 { font: 600 24px/1.1 var(--font-head); letter-spacing: -.02em; margin: 0 }
.head p { margin: 4px 0 0; color: var(--muted) }
.seg { display: inline-flex; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 3px; gap: 2px }
.seg button { border: 0; background: transparent; padding: 7px 14px; border-radius: 9px; color: var(--muted); font-weight: 600 }
.seg button[aria-pressed="true"], .seg button[aria-checked="true"] { background: var(--accent-soft); color: var(--accent) }

/* Laufender Druck */
.live { display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: center; background: var(--surface); border: 1px solid var(--line);
  border-radius: 18px; padding: 16px 18px; margin-bottom: 18px; box-shadow: var(--shadow) }
.live .ring { width: 52px; height: 52px; border-radius: 16px; background: var(--accent-soft); color: var(--accent); display: grid; place-items: center }
.live .t { font: 600 17px/1.2 var(--font-head) }
.live .s { color: var(--muted); margin-top: 2px }
.prog { height: 8px; border-radius: 6px; background: var(--surface2); margin-top: 10px; overflow: hidden; border: 1px solid var(--line) }
.prog > i { display: block; height: 100%; background: var(--accent); border-radius: 6px }
.live .pct { font: 600 26px/1 var(--font-head); text-align: right }
.live .pct small { display: block; font: 500 12px/1.3 var(--font-body); color: var(--muted); margin-top: 4px }

/* Liste */
.list { display: flex; flex-direction: column; gap: 8px }
.row { display: flex; flex-direction: column; gap: 16px; width: 100%; text-align: left; background: var(--surface); border: 1px solid var(--line); border-radius: 18px; padding: 18px 22px; transition: border-color .12s, transform .12s; cursor: pointer; color: inherit }
.r-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px }
.r-top .obj { align-items: center; gap: 14px }
.who-badge { display: inline-flex; align-items: center; gap: 10px; flex: none; max-width: 46%; padding: 6px 18px 6px 6px; border-radius: 999px; background: color-mix(in srgb, var(--pc) 20%, transparent); color: color-mix(in srgb, var(--pc) 72%, var(--fg)); font: 700 18px/1.2 var(--font-head) }
.who-badge .av { width: 34px; height: 34px; font-size: 16px; background: var(--pc); color: #fff }
.who-badge span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.r-bot { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px 24px; flex-wrap: wrap; padding-top: 14px; border-top: 1px solid var(--line) }
.r-links .chips { margin: 0 }
.facts { display: flex; align-items: center; flex-wrap: wrap; gap: 14px 28px; margin-left: auto }
.fact small { display: block; font-size: 11px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--muted) }
.fact b { font-size: 15px; font-weight: 600 }
.fact.cost { font: 700 20px var(--font-head); text-align: right; min-width: 74px }
.row:hover { border-color: var(--accent); transform: translateY(-1px) }
.row3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px }
.chip { display: inline-flex; align-items: center; gap: 5px; height: 22px; padding: 0 8px; border-radius: 7px; border: 1px solid var(--line); background: var(--surface2); color: var(--accent); font: 600 12px var(--font-body); text-decoration: none; cursor: pointer }
.chip:hover { border-color: var(--accent) }
.chip svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round }
.fcard .top .x { width: 30px; height: 30px; margin-left: auto; border-radius: 9px }
.fcard .top .x svg { width: 16px; height: 16px }
.fcard { display: flex; flex-direction: column; gap: 8px }
.fcard .top { margin-bottom: 2px }
.fcard.fnew { border-style: dashed }
.bk { display: flex; flex-wrap: wrap; gap: 10px }
.panel .fil { display: flex; flex-direction: column; align-items: stretch; gap: 16px }
.fgroup { display: flex; flex-direction: column }
.fgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); gap: 12px; align-items: start }
.fsubs { margin: 10px 0 0 14px }
.gtoggle { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; padding: 6px 10px; border: 0; border-radius: 10px; background: transparent; color: var(--muted); font: 600 13px var(--font-body); cursor: pointer }
.gtoggle:hover { background: var(--surface2); color: var(--fg) }
.gtoggle .chev { width: 16px; height: 16px }
.gtoggle.open .chev { transform: rotate(180deg) }
.phead { display: flex; align-items: center; gap: 12px; width: 100%; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; font: inherit; cursor: pointer }
.pt { flex: 1; min-width: 0 }
.pt h3 { margin: 0 }
.pt small { display: block; color: var(--muted); font-size: 12.5px; margin-top: 2px }
.cpanel.open > .phead .chev { transform: rotate(180deg) }
.pbody { margin-top: 14px }
.subpanels { display: flex; flex-direction: column; gap: 12px }
.subpanels .cpanel { margin: 0; box-shadow: none; background: var(--bg, transparent); border: 1px solid var(--line) }
.pdesc { margin: 0 0 16px; color: var(--muted) }
#btn-fminus { background: var(--bad); color: #fff }
.ltabs, .lsubs { display: flex; flex-wrap: wrap; margin-bottom: 12px; max-width: 100% }
.lsubs { margin-top: -2px }
.lsubs small { opacity: .7 }
.badge { display: inline-block; min-width: 18px; padding: 0 6px; margin-left: 4px; border-radius: 9px; background: var(--pay); color: #fff; font-size: 11px; line-height: 18px; text-align: center }
.lbulk { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 12px; color: var(--muted) }
.lsearch { margin: 0 0 12px }
.lfoot { margin-top: 14px; display: flex; justify-content: center }
.lre { margin-left: auto }
.lsearch .inp { width: 100% }
.iedit { padding: 0 10px }
.nonum { border: 0; background: none; padding: 0; font: inherit; color: var(--accent); text-decoration: underline dotted; cursor: pointer }
input[type=color].inp { padding: 3px; height: 44px; cursor: pointer }
.ilist { display: flex; flex-direction: column; gap: 8px }
.irow { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: var(--surface); border: 1px solid var(--line); border-left: 4px solid transparent; flex-wrap: wrap }
.irow.reorder { border-left-color: var(--pay) }
.irow.off .iname { opacity: .6 }
.iname { flex: 1; min-width: 130px }
.iname b { display: block; font-weight: 600 }
.iname small { color: var(--muted) }
.ictl { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-end }
.ig { display: flex; flex-direction: column; gap: 3px }
.ig > span { font-size: 11.5px; font-weight: 600; color: var(--muted) }
.seg.yn button { padding: 6px 12px }
.qty { display: inline-flex; align-items: center; gap: 4px }
.qty button { width: 32px; height: 36px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface2); color: var(--fg); font-size: 18px; cursor: pointer }
.qty button:hover { border-color: var(--accent) }
.qty .inp { width: 58px; height: 36px; text-align: center; padding: 0 4px }
.bform { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-top: 14px }
.chk { display: flex; align-items: center; gap: 10px; font-weight: 600; cursor: pointer }
.chk input { width: 18px; height: 18px; accent-color: var(--accent) }
.bstat { margin-top: 14px; padding: 10px 12px; border-radius: 12px; background: var(--surface2); border: 1px solid var(--line); color: var(--muted); line-height: 1.5 }
.bstat.err { border-color: #e5484d; color: #e5484d }
.btn[disabled] { opacity: .6; cursor: progress }
.impbody { padding: 6px 20px 20px; display: flex; flex-direction: column; gap: 10px }
.impbody .acts { flex-wrap: wrap }
.impbody .btn { white-space: nowrap }
.impbody p { margin: 0; color: var(--muted) }
.impbody b { color: var(--fg) }
.fcard.sub { border-left: 3px solid var(--accent) }
.fsug small { color: var(--muted); font-size: 12px }
[hidden] { display: none !important }
.fcard { gap: 0; padding: 0 }
.fhead { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer; border-radius: 14px; font: inherit }
.fhead:hover { background: color-mix(in srgb, var(--accent) 6%, transparent) }
.fn { flex: 1; min-width: 0 }
.fn b { display: block; font: 600 15px var(--font-head) }
.fn small { display: block; color: var(--muted); font-size: 12.5px }
.chev { width: 20px; height: 20px; fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .15s }
.fcard.open .chev { transform: rotate(180deg) }
.fbody { display: flex; flex-direction: column; gap: 8px; padding: 0 12px 12px }
.fl { display: flex; flex-direction: column; gap: 4px; font-size: 12.5px; font-weight: 600; color: var(--muted) }
.spool.plus { display: grid; place-items: center; background: var(--accent-soft); color: var(--accent) }
.spool.plus svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round }
.cdot { display: inline-block; width: 12px; height: 12px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(128,128,128,.55); margin-right: 3px; vertical-align: -1px; flex: none }
.cdots { display: inline-flex; flex-wrap: wrap; gap: 3px; vertical-align: middle; align-items: center }
.cdots .cdot { margin: 0; width: 14px; height: 14px; cursor: help }
.obj span.cdots { display: inline-flex }
.obj span.cname { display: inline-block }
.cname { font-size: 12px; padding: 0 6px; border-radius: 8px; border: 1px solid var(--line) }
.cdot.big { width: 28px; height: 28px; margin: 0 }
.selchips:empty { display: none }
.selchips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 28px; align-items: center }
.selchip { display: inline-flex; align-items: center; gap: 2px; padding: 4px 2px 4px 6px; border-radius: 999px; background: var(--surface2); border: 1px solid var(--line); font-size: 12.5px; font-weight: 600; color: var(--fg) }
.selchip .lbl { padding: 0 2px }
.selchip button { border: 0; background: transparent; color: var(--muted); font-size: 16px; line-height: 1; padding: 0 6px; cursor: pointer }
.ctabs { align-self: flex-start; margin-top: 6px }
.ctabs small { opacity: .7 }
.cgrid { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px }
.ctile { width: 40px; height: 40px; padding: 0; display: grid; place-items: center; border: 2px solid transparent; border-radius: 50%; background: transparent; cursor: pointer }
.ctile:hover { border-color: var(--line) }
.ctile[aria-pressed="true"] { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent) }
.ccap { min-height: 20px; margin-top: 6px; font-size: 12.5px; color: var(--muted) }
.matrow { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px }
.ownbtn { height: 38px; padding: 0 14px; font-size: 13.5px; white-space: nowrap }
.ownc { display: flex; gap: 8px; margin-top: 8px }
.ownc .inp { flex: 1 }
.obj { display: flex; align-items: center; gap: 12px; min-width: 0 }
.sw { width: 46px; height: 46px; border-radius: 14px; flex: none; display: grid; place-items: center; background: color-mix(in srgb, var(--pc, var(--accent)) 20%, transparent); color: color-mix(in srgb, var(--pc, var(--accent)) 78%, var(--fg)) }
.sw .fig .fill { fill: color-mix(in srgb, currentColor 18%, transparent) }
.sw .fig { width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round }
.obj b { display: block; font-size: 17px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.obj span { display: block; color: var(--muted); font-size: 12.5px }
.av { width: 26px; height: 26px; border-radius: 50%; background: color-mix(in srgb, var(--pc, var(--accent)) 22%, transparent); color: color-mix(in srgb, var(--pc, var(--accent)) 75%, var(--fg)); display: grid; place-items: center; font-size: 12px; font-weight: 700; flex: none }
.muted { color: var(--muted) }
.pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; font-size: 12.5px; font-weight: 600; white-space: nowrap }
.pill::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor }
.st-offen { background: var(--open-bg); color: var(--open) }
.st-pay { background: var(--pay-bg); color: var(--pay) }
.st-done { background: var(--done-bg); color: var(--done) }
.st-bad { background: var(--bad-bg); color: var(--bad) }
.empty { text-align: center; color: var(--muted); padding: 48px 16px; background: var(--surface); border: 1px dashed var(--line); border-radius: 16px }
.hint { margin-top: 16px; color: var(--muted); font-size: 12.5px }

/* Zahlungen */
.pf { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px }
.pf button { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px 0 8px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); font-weight: 600 }
.pf button:first-child { padding-left: 16px }
.pf button:hover { border-color: var(--accent) }
.pf button[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent) }
.pf .av { width: 24px; height: 24px }
.pf .num { color: var(--muted); font-weight: 500; font-size: 13px }
.pf button[aria-pressed="true"] .num { color: inherit }
.total { background: var(--accent); color: var(--on-accent); border-radius: 20px; padding: 22px 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; box-shadow: var(--shadow) }
.total small { display: block; font-size: 13px; opacity: .85; font-weight: 500 }
.total .big { font: 700 40px/1.05 var(--font-head); letter-spacing: -.02em }
.total .split { display: flex; gap: 22px; font-size: 13px }
.total .split b { display: block; font: 600 18px/1.2 var(--font-head) }
.grid2 { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 14px }
.pcard { background: var(--surface); border: 1px solid var(--line); border-radius: 18px; padding: 16px 18px; box-shadow: var(--shadow); min-width: 0 }
.pcard header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px }
.pcard header b { font: 600 16px var(--font-head); flex: 1; min-width: 0 }
.pcard header .sum { font: 700 18px var(--font-head) }
.pline { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--line) }
.pline .n { flex: 1; min-width: 0 }
.pline .n b { display: block; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.pline .n span { color: var(--muted); font-size: 12.5px }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 38px; padding: 0 16px; border-radius: 11px; border: 1px solid var(--line); background: var(--surface2); font-weight: 600 }
.btn:hover { border-color: var(--accent) }
.btn.pri { background: var(--accent); color: var(--on-accent); border-color: transparent }
.btn.sm { height: 32px; padding: 0 11px; font-size: 13px }
.btn.danger { color: var(--bad) }
.btn svg.i { width: 17px; height: 17px }

/* Einstellungen */
.panel { background: var(--surface); border: 1px solid var(--line); border-radius: 18px; padding: 20px; box-shadow: var(--shadow); margin-bottom: 16px }
.panel h3 { font: 600 17px var(--font-head); margin: 0 0 4px }
.panel > p { margin: 0 0 16px; color: var(--muted) }
.fil { align-items: start; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); gap: 12px }
.field { display: flex; flex-direction: column; gap: 6px; min-width: 0 }
.field label { font-size: 12.5px; font-weight: 600; color: var(--muted) }
.inp { width: 100%; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface2); min-width: 0 }
.inp.notes { height: auto; min-height: 96px; padding: 10px 12px; resize: vertical; font: inherit; line-height: 1.4 }
.inp:focus { border-color: var(--accent); outline: none; box-shadow: 0 0 0 3px var(--accent-soft) }
.unit { position: relative }
.unit .inp { padding-right: 62px }
.unit i { position: absolute; right: 12px; top: 0; height: 44px; display: flex; align-items: center; color: var(--muted); font-style: normal; font-size: 13px; pointer-events: none }
.fcard { background: var(--surface2); border: 1px solid var(--line); border-radius: 14px; padding: 12px }
.fcard .top { display: flex; align-items: center; gap: 10px; margin-bottom: 10px }
.fcard .top b { font: 600 15px var(--font-head) }
.spool { width: 22px; height: 22px; border-radius: 50%; flex: none; border: 5px solid var(--c, transparent); background: var(--surface2); box-shadow: inset 0 0 0 1px rgba(128,128,128,.4), 0 0 0 1px rgba(128,128,128,.25) }
.foot { display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px }

/* Dialog */
.scrim { position: fixed; inset: 0; z-index: 40; background: rgba(5,10,16,.55); display: flex; align-items: flex-start; justify-content: center; overflow-y: auto;
  padding: 28px max(14px, env(safe-area-inset-right, 0px)) 28px max(14px, env(safe-area-inset-left, 0px)) }
.dlg { width: 100%; max-width: 640px; background: var(--surface); border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 24px 60px rgba(0,0,0,.35); margin: auto 0 }
.dlg > header { display: flex; align-items: center; gap: 12px; padding: 18px 20px 6px }
.dlg > header h3 { font: 600 20px var(--font-head); margin: 0; flex: 1; letter-spacing: -.01em }
.x { width: 38px; height: 38px; border-radius: 12px; border: 0; background: transparent; color: var(--muted); display: grid; place-items: center }
.x:hover { background: var(--surface2); color: var(--fg) }
.dlg form { padding: 8px 20px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px }
.full { grid-column: 1 / -1 }
.mats { display: flex; flex-wrap: wrap; gap: 8px }
.mats label { cursor: pointer }
.mats input { position: absolute; opacity: 0; pointer-events: none }
.mats span { display: inline-flex; align-items: center; height: 38px; padding: 0 14px; border-radius: 11px; border: 1px solid var(--line); background: var(--surface2); font-weight: 600; font-size: 13.5px }
.mats input:checked + span { background: var(--accent-soft); border-color: var(--accent); color: var(--accent) }
.mats input:focus-visible + span { outline: 2px solid var(--accent); outline-offset: 2px }
.swatches { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px }
.swatches button { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--surface); box-shadow: 0 0 0 1px rgba(128,128,128,.5); padding: 0 }
.swatches button[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--accent) }
.stat { display: flex; flex-wrap: wrap; gap: 8px }
.stat button { border: 1px solid var(--line); background: var(--surface2); border-radius: 11px; height: 38px; padding: 0 12px; font-weight: 600; font-size: 13.5px; display: inline-flex; align-items: center; gap: 7px }
.stat button::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: currentColor }
.stat button[aria-pressed="true"].st-offen { background: var(--open-bg); color: var(--open); border-color: currentColor }
.stat button[aria-pressed="true"].st-pay { background: var(--pay-bg); color: var(--pay); border-color: currentColor }
.stat button[aria-pressed="true"].st-done { background: var(--done-bg); color: var(--done); border-color: currentColor }
.stat button[aria-pressed="true"].st-bad { background: var(--bad-bg); color: var(--bad); border-color: currentColor }
.stat button[aria-pressed="false"] { color: var(--muted) }
.pbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px }
.ptabs { flex-wrap: wrap }
.clrow { display: flex; gap: 8px }
.readybtn { flex: none; height: 44px; padding: 0 14px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface2); color: var(--muted); font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer }
.readybtn .i { width: 18px; height: 18px; opacity: .35 }
.readybtn[aria-pressed="true"] { background: #1f9d55; border-color: #1f9d55; color: #fff }
.readybtn[aria-pressed="true"] .i { opacity: 1; stroke: #fff }
.chip.ok { background: rgba(31, 157, 85, .16); color: #1f9d55; border-color: transparent }
.eurbtn { flex: none; width: 44px; height: 44px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface2); position: relative; font: 700 22px var(--font-head); color: #d4a017; cursor: pointer; padding: 0 }
.eurbtn[aria-pressed="true"] { background: rgba(212, 160, 23, .16); border-color: #d4a017 }
.eurbtn[aria-pressed="false"] { color: var(--muted) }
.eurbtn[aria-pressed="false"]::after { content: ''; position: absolute; left: 9px; right: 9px; top: 50%; height: 2.5px; border-radius: 2px; background: var(--muted); transform: rotate(-45deg) }
.calc.total { border-color: var(--accent); margin-top: -4px }
.calc.total .sum { color: var(--accent); border-top: 0; margin-top: 0; padding-top: 0 }
.calc.total[hidden] { display: none }
.calc { background: var(--surface2); border: 1px solid var(--line); border-radius: 14px; padding: 14px 16px; display: grid; grid-template-columns: 1fr auto; gap: 4px 12px }
.calc div:nth-child(even) { text-align: right }
.calc .sum { font: 700 20px var(--font-head); padding-top: 6px; margin-top: 4px; border-top: 1px solid var(--line) }
.note { font-size: 12.5px; color: var(--muted) }
.acts { display: flex; gap: 10px; justify-content: flex-end; align-items: center }
.toast { position: fixed; left: 50%; bottom: calc(22px + env(safe-area-inset-bottom, 0px)); transform: translate(-50%, 30px); opacity: 0; z-index: 60; background: var(--fg); color: var(--bg);
  padding: 11px 18px; border-radius: 12px; font-weight: 500; box-shadow: var(--shadow); transition: all .25s; pointer-events: none; max-width: calc(100vw - 32px); text-align: center }
.toast.on { transform: translate(-50%, 0); opacity: 1 }

@container (max-width: 780px) {
  .row { padding: 14px 16px; gap: 14px }
  .who-badge { max-width: 52%; font-size: 15px; padding-right: 14px }
  .who-badge .av { width: 30px; height: 30px; font-size: 14px }
  .obj b, .obj span { white-space: normal }
  .facts { margin-left: 0; width: 100%; justify-content: space-between; gap: 12px }
  .live { grid-template-columns: auto 1fr }
  .live .pct { grid-column: 1 / -1; display: flex; align-items: baseline; gap: 8px; text-align: left }
  .live .pct small { margin: 0 }
}
@media (max-width: 560px) {
  .tab .amt { display: none }
  .bar-in { gap: 8px }
  .tabs { gap: 0 }
  .tab { min-width: 40px; padding: 0 8px }
  .bar h1 { font-size: 17px }
  .dlg form { grid-template-columns: 1fr }
  .row3 { grid-template-columns: 1fr }
  .total .big { font-size: 34px }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important } }
`;
const HEADER = `<header class="bar">
  <div class="bar-in">
    <button class="menu" id="btn-menu" aria-label="Menü"><svg class="i" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    <button class="add" id="btn-add" aria-label="Neuen Auftrag anlegen" title="Neuer Auftrag"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
    <button class="add" id="btn-fplus" aria-label="Filament hinzufügen" title="Filament hinzufügen" hidden><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
    <button class="add" id="btn-fminus" aria-label="Filament austragen" title="Filament austragen" hidden><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
    <h1 id="title">Druckaufträge</h1>
    <div class="spacer"></div>
    <nav class="tabs" aria-label="Ansicht">
      <button class="tab" data-view="list" aria-label="Aufträge" title="Aufträge"><svg class="i" viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg></button>
      <button class="tab" data-view="pay" aria-label="Offene Zahlungen" title="Offene Zahlungen"><svg class="i" viewBox="0 0 24 24"><path d="M17.5 6.5A6.5 6.5 0 1 0 17.5 17.5M5 10h9M5 14h9"/></svg><span class="amt num" id="bar-amt"></span><span class="dot" id="bar-dot"></span></button>
      <button class="tab" data-view="lager" aria-label="Lager" title="Lager"><svg class="i" viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/></svg><span class="dot" id="lager-dot" hidden></span></button>
      <button class="tab" data-view="set" aria-label="Einstellungen" title="Einstellungen"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
    </nav>
  </div>
</header>

`;

function init(root, api, host) {

  // Beispieldaten. "Jetzt" ist für die Vorschau fest: So 15.11.2026, 20:39
  var NOW = new Date();
  var mats = function () { return Object.keys(settings.prices) };
  var SPOOL = { 'PLA': '#e0603f', 'PETG': '#4b8fd8', 'ASA': '#3b3f45', 'PLA-Wood': '#a9794a', 'PLA-Glow': '#9be85a', 'PLA-Transl': '#a9d8e8' };
  function spoolColor(n) { if (SPOOL[n]) return SPOOL[n]; var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 360; return 'hsl(' + h + ',55%,52%)' }
  var num = function (v) { return parseFloat(String(v).replace(',', '.')) };
  var dec = function (v) { return String(v).replace('.', ',') };
  var ICON_LINK = '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
  var ICON_PATH = '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  function webUrl(l) { l = (l || '').trim(); if (!l) return null; if (/^https?:\/\//i.test(l)) return l; if (/^[a-z][a-z0-9+.-]*:/i.test(l)) return null; return 'https://' + l }
  function plateOptions(cur) {
    var list = ['', 'Platte 1', 'Platte 2', 'Platte 3', 'Platte 4', 'Platte 5', 'Platte 6', 'Platte 7', 'Platte 8'];
    if (cur && list.indexOf(cur) < 0) list.push(cur);
    return list.map(function (p) { return '<option value="' + esc(p) + '"' + (p === (cur || '') ? ' selected' : '') + '>' + (p || '– keine –') + '</option>' }).join('');
  }
  var ICON_OK = '<svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function links(o) {
    var u = webUrl(o.link), h = '';
    if (u) h += '<a class="chip" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer" title="' + esc(u) + '">' + ICON_LINK + 'Link</a>';
    if ((o.path || '').trim()) h += '<button type="button" class="chip" data-copy="' + esc(o.path) + '" title="' + esc(o.path) + ' (Klick kopiert den Pfad)">' + ICON_PATH + 'Pfad</button>';
    if (o.ready && o.status === 'offen') h += '<span class="chip ok" title="Druckdatei ist fertig bearbeitet">' + ICON_OK + 'Druckbereit</span>';
    return h ? '<div class="chips">' + h + '</div>' : '';
  }
  function copyText(txt, msg) {
    var done = function () { toast(msg || 'Pfad kopiert') };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0'; root.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done() } catch (e) { toast('Kopieren nicht möglich: ' + txt) }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  }
  var settings = { kwh: 0.35, prices: { 'PLA': 13 }, watts: { 'PLA': 120 } };
  var COLORS = { 'weiß': '#f4f4f0', 'schwarz': '#222426', 'grau': '#8d9298', 'rot': '#d93a3a', 'orange': '#f08a24', 'gelb': '#f3cf3a', 'grün': '#3fae5a',
    'türkis': '#27b5a6', 'blau': '#2f6fd6', 'lila': '#8a55d1', 'pink': '#ec6fa5', 'braun': '#8a5a3c', 'natur': '#d9bf8f', 'transparent': '#cfe6ee' };
  var STATUS = { offen: ['Offen', 'st-offen'], pay: ['Bezahlung offen', 'st-pay'], done: ['Abgeschlossen', 'st-done'], bad: ['Fehlerhaft', 'st-bad'] };
    var orders = [], loaded = false;
  var view = 'list', filter = 'now', payFilter = null;
  var PALETTE = ['#e5484d', '#f76b15', '#d9a300', '#30a46c', '#12a594', '#0091ff', '#6e56cf', '#d6409f', '#8d6e4f', '#00a2c7', '#7f9d1d', '#6b7a99'];
  var colorMap = {};
  function buildColors() {
    var first = {}, used = {}, res = {};
    orders.forEach(function (o) { if (!(o.client in first) || o.id < first[o.client]) first[o.client] = o.id });
    Object.keys(first).sort(function (a, b) { return first[a] - first[b] }).forEach(function (n) {
      var h = 7, i; for (i = 0; i < n.length; i++) h = (h * 31 + n.toLowerCase().charCodeAt(i)) >>> 0;
      var idx = h % PALETTE.length, tries = 0;
      while (used[idx] && tries < PALETTE.length) { idx = (idx + 1) % PALETTE.length; tries++ }
      used[idx] = 1; res[n] = PALETTE[idx];
    });
    colorMap = res;
  }
  var pcol = function (n) { return colorMap[n] || PALETTE[5] };
  var av = function (n) { return '<i class="av" style="--pc:' + pcol(n) + '">' + ini(n) + '</i>' };
  function fmt(dt) { return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()) + 'T' + pad(dt.getHours()) + ':' + pad(dt.getMinutes()) }
  function parseCat(s) { return s.split(';').map(function (r) { var p = r.split('|'); return { n: p[0], c: p[1], h: p[2] } }) }
  var CAT = {
    'PLA': [{ t: 'Basic', items: parseCat('Bambu-Grün|10501|#00AE42;Beige|10201|#F7E6DE;Schwarz|10101|#000000;Blau|10600|#0A2989;Blau|10601|#0A2989;Blaugrau|10602|#5B6579;Hellgrün|10503|#BECF00;Bronze|10801|#847D48;Braun|10800|#9D432C;Kobaltblau|10604|#0056B8;Kakaobraun|10802|#6F5034;Cyan|10603|#0086D6;Dunkelgrau|10105|#545454;Gold|10401|#E4BD68;Grau|10103|#8E9089;Grün|10500|#002914;Knallpink|10204|#F5547C;Indigolila|10701|#482960;Jadeweiß|10100|#FFFFFF;Hellgrau|10104|#D1D3D5;Magenta|10202|#EC008C;Kastanienrot|10205|#9D2235;Mistelgrün|10502|#3F8E43;Orange|10300|#FF6A13;Rosa|10203|#F55A74;Kürbisorange|10301|#FF9016;Lila|10700|#5E43B7;Rot|10200|#C12E1F;Silber|10102|#A6A9AA;Sonnenblumengelb|10402|#FEC600;Türkis|10605|#00B1B7;Gelb|10400|#F4EE2A') },
      { t: 'Matt', items: parseCat('Elfenbeinweiß|11100|#FFFFFF;Knochenweiß||#CBC6B8;Wüstensand|11401|#E8DBB7;Latte-Braun|11800|#D3B7A7;Karamell|11803|#AE835B;Terrakotta|11203|#B15533;Flieder|11700|#AE96D4;Sakura-Rosa|11201|#E8AFCF;Mandarinenorange|11300|#F99963;Zitronengelb|11400|#F7D959;Pflaume|11204|#950051;Scharlachrot|11200|#DE4343;Dunkelrot|11202|#BB3D43;Dunkelbraun|11801|#7D6556;Dunkle Schokolade||#4D3324;Dunkelgrün|11501|#68724D;Grasgrün|11500|#61C680;Apfelgrün|11502|#C2E189;Eisblau|11601|#A3D8E1;Himmelblau|11603|#56B7E6;Marineblau|11600|#0078BF;Dunkelblau|11602|#042F56;Aschgrau|11102|#9B9EA0;Nardograu||#757575;Anthrazit|11101|#000000') },
      { t: 'Pure', items: parseCat('Reinweiß|17100|#F5F5F2;Tiefschwarz|17101|#0A0A0A;Milchrosa|17200|#F4C8D4;Babyblau|17600|#A9CDEB;Aprikose|17300|#F6B98A') },
      { t: 'Translucent', items: parseCat('Rot|13210|#E0474C;Kirschrosa|13211|#F28BB0;Orange|13301|#FF9A3C;Sanftgelb|13410|#F5E26B;Hell-Jade|13510|#A9E3C4;Eisblau|13610|#A9D8F0;Blau|13611|#4A8FE0;Petrol|13612|#4CC9C0;Lila|13710|#9B6FD0;Lavendel|13711|#C9B3E8') },
      { t: 'Wood', items: parseCat('Schwarznuss|13107|#4F3F24;Palisander|13204|#4C241C;Lehmbraun|13801|#995F11;Klassische Birke|13505|#918669;Weißeiche|13106|#D6CCA3;Ockergelb|13403|#C98935') },
      { t: 'Glow', items: parseCat('Orange|15300|#FF9F40;Blau|15600|#6FA8F0;Grün|15500|#A8E86A;Rosa|15200|#F9A8C8;Gelb|15400|#F5ED7A') },
      { t: 'Metal', items: parseCat('Eisengrau Metallic|13100|#5C5F63;Iridiumgold Metallic|13400|#B89B5E;Oxidgrün Metallic|13500|#5E8B6E;Kobaltblau Metallic|13600|#3B5F9E;Kupferbraun Metallic|13800|#9A5B3A') },
      { t: 'CF', items: parseCat('Königsblau|14601|#2A4BA0;Jeansblau|14600|#4A6FA5;Lavagrau|14101|#4A4A4C;Matchagrün|14500|#7A9A5A;Schwarz|14100|#1A1A1A;Irislila|14700|#6B4F9E;Burgunderrot|14200|#6D1F2B') },
      { t: 'Galaxy', items: parseCat('Lila|13602|#5B3C8C;Grün|13503|#1E6B4A;Nebel|13504|#3A3F7A;Braun|13203|#6B4A3A') }],
    'PETG': [{ t: 'Basic', items: parseCat('Schwarz|30105|#000000;Weiß|30106|#FFFFFF;Grau|30107|#8E9089;Gelb|30402|#F4D02A;Rot|30201|#C12E1F;Reflexblau|30603|#0A2A9C;Dunkelbraun|30800|#5C4033;Grün|30502|#1F8A4C;Orange|30301|#FF6A13;Tannengrün|30503|#1E5B45;Marineblau|30604|#1B2A4A;Nebelblau|30108|#9FB4C4;Dunkelbeige|30403|#C2A878;Limettengrün|30404|#A4D233') },
      { t: 'HF', items: parseCat('Schwarz|33102|#000000;Blau|33600|#002E96;Creme|33401|#F9DFB9;Dunkelgrau|33103|#515151;Waldgrün|33502|#39541A;Grau|33101|#ADB1B2;Grün|33500|#00AE42;Seeblau|33601|#1F79E5;Limettengrün|33501|#6EE53C;Orange|33300|#F75403;Erdnussbraun|33801|#875718;Rot|33200|#EB3A3A;Weiß|33100|#FFFFFF;Gelb|33400|#FFD00B') },
      { t: 'Matt', items: parseCat('Weiß||#F2F2F0;Violett||#7B4FB0;Schwarz||#1A1A1A;Rosa||#F29DB8;Babyblau||#A7CBEA;Grau||#8A8D8F;Limette||#A8D13A;Avocadogrün||#7D9A3C') },
      { t: 'Translucent', items: parseCat('Orange|32300|#FF911A;Hellblau|32600|#61B0FF;Klar|32101|#E8F0F2;Grau|32100|#8E8E8E;Oliv|32500|#748C45;Petrol|32501|#77EDD7;Braun|32800|#C9A381;Lila|32700|#D6ABFF;Rosa|32200|#F9C1BD') }],
    'ASA': [{ t: 'ASA', items: parseCat('Blau|45600|#2140B4;Grau|45102|#8A949E;Grün|45500|#00A6A0;Schwarz|45101|#000000;Rot|45200|#E02928;Weiß|45100|#FFFAF2') }],
    'TPU': [{ t: 'TPU 90A', items: parseCat('Schwarz||#000000;Blaze (Farbverlauf)||#D21B3C;Kakaobraun||#6F5034;Kristallblau||#6EC1E4;Frozen (Farbverlauf)||#40B6E4;Traubengelee||#6A3D8F;Quecksilber||#A9ADB1;Weiß||#FFFFFF') }]
  };
  var GENERIC = function () { return Object.keys(COLORS).map(function (k) { return { n: k.charAt(0).toUpperCase() + k.slice(1), c: '', h: COLORS[k] } }) };
  var CODEMAP = {};
  Object.keys(CAT).forEach(function (k) { CAT[k].forEach(function (tb) { tb.items.forEach(function (it) { if (it.c) CODEMAP[it.c] = it }) }) });
  /* Familien: PLA-Wood, PLA-Glow, PLA-Transl gehören zu PLA (Variante = Rest hinter dem Bindestrich) */
  function fams() {
    var ms = mats(), out = [];
    ms.forEach(function (m) { var i = m.indexOf('-'); if (i > 0 && ms.indexOf(m.slice(0, i)) >= 0) return; out.push({ base: m, variants: [] }) });
    ms.forEach(function (m) {
      var i = m.indexOf('-'); if (i < 1) return;
      var f = out.filter(function (x) { return x.base === m.slice(0, i) })[0], l = m.slice(i + 1);
      if (f) f.variants.push({ name: m, label: l === 'Transl' ? 'Translucent' : l });
    });
    return out;
  }
  function famOf(mat) { var all = fams(); return all.filter(function (f) { return f.base === mat || f.variants.some(function (v) { return v.name === mat }) })[0] || all[0] }
  var matLabel = function (m) { var i = (m || '').indexOf('-'); if (i < 1) return m; var l = m.slice(i + 1); return m.slice(0, i) + '-' + (l === 'Transl' ? 'Translucent' : l) };
  function tabsFor(f) {
    var tabs = (CAT[f.base] || []).map(function (tb) { return { t: tb.t, label: tb.t, items: tb.items, mat: null, cat: true } });
    f.variants.forEach(function (v) {
      var tb = tabs.filter(function (x) { return x.t === v.label || x.t === f.base + ' ' + v.label })[0];
      if (tb) tb.mat = v.name; else tabs.push({ t: v.label, label: v.label, items: GENERIC(), mat: v.name });
    });
    return tabs.length ? tabs : [{ t: '', label: 'Allgemein', items: GENERIC(), mat: null }];
  }
  var colorLabel = function (c) { return (c.t && c.t !== 'Basic' && c.t !== 'ASA' && c.t !== 'TPU 90A' ? c.t + ' ' : '') + c.n + (c.c ? ' ' + c.c : '') };
  function colorList(o) {
    var l = (o.colors && o.colors.length) ? o.colors : (o.color ? [{ n: o.color, c: '', h: COLORS[(o.color || '').toLowerCase()] || '', t: '' }] : []);
    return l.map(function (c) { var m = c.c && CODEMAP[c.c]; return m ? { n: m.n, c: c.c, h: m.h, t: c.t } : c });
  }
  var colorText = function (o) { return colorList(o).map(colorLabel).join(', ') || '–' };
  var dots = function (o) {
    return '<span class="cdots">' + colorList(o).slice(0, 8).map(function (c) {
      return c.h ? '<i class="cdot" tabindex="0" style="background:' + c.h + '" title="' + esc(colorLabel(c)) + '" aria-label="' + esc(colorLabel(c)) + '"></i>' : '<span class="cname">' + esc(colorLabel(c)) + '</span>';
    }).join('') + '</span>';
  };
  var gid = function (o) { return o.group || o.id };
  function platesOf(o) { var g = gid(o); return orders.filter(function (x) { return gid(x) === g }).sort(function (a, b) { return a.id - b.id }) }
  function payPlates() { var busy = {}; orders.forEach(function (o) { if (o.status === 'offen') busy[gid(o)] = 1 }); return orders.filter(function (o) { return o.status === 'pay' && !busy[gid(o)] }) }
  function plateTag(o) { var ps = platesOf(o); return ps.length > 1 ? 'Platte ' + (ps.indexOf(o) + 1) + '/' + ps.length : '' }
  function groups() { var m = {}, out = []; orders.forEach(function (o) { var g = gid(o); if (!m[g]) { m[g] = []; out.push(m[g]) } m[g].push(o) }); out.forEach(function (a) { a.sort(function (x, y) { return x.id - y.id }) }); return out }
  function serPlate(p) { return { id: p.id, plate: p.plate || '', dur: p.dur, mat: p.mat, color: colorList(p).map(function (c) { return c.n }).join(', ') || 'weiß', colors: colorList(p), grams: p.grams, status: p.status, start: p.start ? fmt(p.start) : null } }
  function projectPayload(ps, fn) { var o = ps[0]; return { group: gid(o), bill: o.bill !== false, ready: !!o.ready, name: o.name, client: o.client, link: o.link, path: o.path || '', notes: o.notes || '', plates: ps.map(function (p) { return serPlate(fn ? fn(p) : p) }) } }
  function ser(o) { return { id: o.id, name: o.name, client: o.client, link: o.link, path: o.path || '', plate: o.plate || '', notes: o.notes || '', group: o.group || undefined, bill: o.bill !== false, ready: !!o.ready, dur: o.dur, mat: o.mat, color: colorList(o).map(function (c) { return c.n }).join(', ') || 'weiß', colors: colorList(o), grams: o.grams, status: o.status, start: o.start ? fmt(o.start) : null } }
  function apply(res) {
    orders = res.orders.map(function (o) { return Object.assign({}, o, { start: o.start ? new Date(o.start) : null }) });
    settings = res.settings; if (res.backup) backupCfg = res.backup; if (res.inventory) inventory = res.inventory; if (res.catalog) { catalog = res.catalog; rebuildCatalog() } loaded = true; render();
  }
  function call(cmd, payload) {
    return api(Object.assign({ type: 'druckauftraege/' + cmd }, payload)).then(function (res) { apply(res); return true }, function (e) { toast((e && e.message) || 'Speichern fehlgeschlagen'); return false });
  }


  var $ = function (s, r) { return (r || root).querySelector(s) };
  var eur = function (n) { return n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' };
  function parts(o) {
    var strom = o.dur / 60 * ((settings.watts || {})[o.mat] || 0) / 1000 * (settings.kwh || 0);
    var mat = (o.grams || 0) / 1000 * (settings.prices[o.mat] || 0);
    return { strom: strom, mat: mat, sum: strom + mat };
  }
  var cost = function (o) { return parts(o).sum };
  function hhmm(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60) }
  function pad(n) { return (n < 10 ? '0' : '') + n }
  function end(o) { return o.start ? new Date(o.start.getTime() + o.dur * 60000) : null }
  var clock = function (dt) { return dt ? pad(dt.getHours()) + ':' + pad(dt.getMinutes()) : '–' };
  var DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var day = function (dt) { return dt ? DAYS[dt.getDay()] + ' ' + dt.getDate() + '.' + (dt.getMonth() + 1) + '.' : 'offen' };
  function dayLong(dt) {
    var a = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()), b = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
    var diff = Math.round((a - b) / 864e5);
    return diff === 0 ? 'Heute' : diff === 1 ? 'Morgen' : diff === -1 ? 'Gestern' : day(dt);
  }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
  var hex = function (c) { return COLORS[(c || '').toLowerCase()] || '#b8c0ca' };
  var FIGURE = '<svg class="fig" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 21h17"/><path class="fill" d="M6.5 21c0-4.8 2-8.2 5.5-8.2s5.5 3.4 5.5 8.2z"/><circle class="fill" cx="12" cy="7" r="3.6"/><path d="M7.6 17.6h8.8M6.9 19.4h10.2M8.6 15.4h6.8" opacity=".5"/><path d="M10.9 6.4v.01M13.1 6.4v.01"/></svg>';
  var sw = function () { return '<span class="sw">' + FIGURE + '</span>' };
  var pill = function (s) { return '<span class="pill ' + STATUS[s][1] + '">' + STATUS[s][0] + '</span>' };
  var ini = function (n) { return esc((n || '?').trim().charAt(0).toUpperCase()) };
  function sorted(list) {
    return list.slice().sort(function (a, b) {
      if (a.start && b.start) return a.start - b.start;
      if (a.start) return -1; if (b.start) return 1; return a.id - b.id;
    });
  }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove('on') }, msg.length > 60 ? 7000 : 2800) }

  /* ---------- Ansichten ---------- */
  function renderBar() {
    var open = payPlates();
    var sum = open.reduce(function (a, o) { return a + cost(o) }, 0);
    $('#bar-amt').textContent = open.length ? eur(sum) : '';
    $('#bar-dot').hidden = !open.length;
    root.querySelectorAll('.tab').forEach(function (b) { b.setAttribute('aria-current', b.dataset.view === view ? 'page' : 'false') });
    $('#title').textContent = view === 'pay' ? 'Offene Zahlungen' : view === 'set' ? 'Einstellungen' : view === 'lager' ? 'Lager' : 'Druckaufträge';
    $('#btn-add').hidden = view !== 'list';
    $('#btn-fplus').hidden = $('#btn-fminus').hidden = view !== 'lager';
    $('#lager-dot').hidden = !INV.some(function (r) { return rec(r.key).r });
  }

  function viewList() {
    var cur = orders.filter(function (o) { return o.status === 'offen' });
    var list = filter === 'now' ? cur : filter === 'ready' ? cur.filter(function (o) { return o.ready }) : orders;
    list = sorted(list);
    var run = cur.filter(function (o) { return o.start && o.start <= NOW && end(o) > NOW })[0];
    var next = sorted(cur).filter(function (o) { return o.start && o.start > NOW })[0];
    var h = '<div class="head"><div><h2>' + (filter === 'now' ? 'Aktuelle Aufträge' : filter === 'ready' ? 'Druckbereite Aufträge' : 'Alle Aufträge') + '</h2><p>' +
      cur.length + ' offen · ' + cur.filter(function (o) { return !o.start }).length + ' ohne Starttermin' + (next ? ' · nächster Druck ' + dayLong(next.start) + ', ' + clock(next.start) + ' Uhr' : '') + '</p></div>' +
      '<div class="seg" role="group" aria-label="Filter"><button data-f="now" aria-pressed="' + (filter === 'now') + '">Aktuell</button><button data-f="ready" aria-pressed="' + (filter === 'ready') + '">Druckbereit</button><button data-f="all" aria-pressed="' + (filter === 'all') + '">Alle</button></div></div>';
    if (run && filter === 'now') {
      var pct = Math.round((NOW - run.start) / (run.dur * 60000) * 100), left = Math.round((end(run) - NOW) / 60000);
      h += '<div class="live"><div class="ring"><svg class="i" viewBox="0 0 24 24"><path d="M6 3h12v5H6zM4 8h16v6H4zM8 14v4l4 3 4-3v-4"/></svg></div>' +
        '<div><div class="t">Druckt gerade: ' + esc(run.name) + '</div><div class="s">für ' + esc(run.client) + ' · ' + esc(matLabel(run.mat)) + ' ' + dots(run) + ' · fertig um ' + clock(end(run)) + ' Uhr</div>' +
        '<div class="prog"><i style="width:' + pct + '%"></i></div></div>' +
        '<div class="pct num">' + pct + ' %<small>noch ' + hhmm(left) + ' h</small></div></div>';
    }
    h += '<div class="list">';
    if (!list.length) h += '<div class="empty">' + (filter === 'ready' ? 'Keine druckbereiten Aufträge. Im Auftrag „Druckbereit“ anklicken, sobald die Datei fertig bearbeitet ist.' : 'Keine offenen Aufträge. Mit dem Plus oben links legst du einen neuen an.') + '</div>';
    var items;
    if (filter !== 'all') items = list.map(function (o) { return { o: o, ps: [o], title: o.name + (plateTag(o) ? ' · ' + plateTag(o) : '') } });
    else {
      items = groups().map(function (ps) {
        var o = ps[0], starts = ps.filter(function (p) { return p.start }).map(function (p) { return p.start.getTime() }), ends = ps.filter(function (p) { return p.start }).map(function (p) { return end(p).getTime() });
        return { o: o, ps: ps, title: o.name, first: starts.length ? new Date(Math.min.apply(null, starts)) : null, last: ps.every(function (p) { return p.start }) && ends.length ? new Date(Math.max.apply(null, ends)) : null };
      });
      items.sort(function (x, y) { var a = x.first, b = y.first; if (a && b) return a - b; if (a) return -1; if (b) return 1; return x.o.id - y.o.id });
    }
    items.forEach(function (it) {
      var o = it.o, ps = it.ps, multi = ps.length > 1 && filter === 'all';
      var st0 = o.start, e = multi ? it.last : end(o), has = multi ? !!it.first : !!o.start;
      var grams = ps.reduce(function (a, p) { return a + p.grams }, 0), dur = ps.reduce(function (a, p) { return a + p.dur }, 0), sum = ps.reduce(function (a, p) { return a + cost(p) }, 0);
      var stat = ps.some(function (p) { return p.status === 'offen' }) ? 'offen' : ps.some(function (p) { return p.status === 'pay' }) ? 'pay' : ps.some(function (p) { return p.status === 'bad' }) && !ps.every(function (p) { return p.status === 'done' || p.status === 'bad' }) ? 'bad' : ps.every(function (p) { return p.status === 'done' }) ? 'done' : ps.some(function (p) { return p.status === 'bad' }) ? 'bad' : 'done';
      var fact = function (label, val) { return '<div class="fact"><small>' + label + '</small><b class="num' + (has ? '' : ' muted') + '">' + val + '</b></div>' };
      var sub = multi ? ps.length + ' Platten · ' + Math.round(grams) + ' g · ' + hhmm(dur) + ' h' : matLabel(o.mat) + ' · ' + dots(o) + ' · ' + Math.round(o.grams) + ' g · ' + hhmm(o.dur) + ' h';
      h += '<div class="row" role="button" tabindex="0" data-id="' + o.id + '" style="--pc:' + pcol(o.client) + '">' +
        '<div class="r-top"><div class="obj">' + sw(o) + '<div style="min-width:0"><b>' + esc(it.title) + '</b><span>' + (multi ? esc(ps.map(function (p) { return matLabel(p.mat) }).filter(function (v, i, a) { return a.indexOf(v) === i }).join(', ')) + ' · ' + sub : sub) + '</span></div></div>' +
        '<div class="who-badge" title="Auftraggeber">' + av(o.client) + '<span>' + esc(o.client) + '</span></div></div>' +
        '<div class="r-bot"><div class="r-links">' + links(o) + '</div><div class="facts">' +
        fact('Starttag', has ? day(multi ? it.first : st0) : 'offen') + fact('Start', clock(multi ? it.first : st0)) + fact('Ende', clock(e)) +
        '<div class="fact">' + pill(multi ? stat : o.status) + '</div><div class="fact cost num">' + eur(sum) + '</div></div></div></div>';
    });
    h += '</div><p class="hint">Sortiert nach Startzeit. Unter „Aktuell“ und „Druckbereit“ steht jede offene Platte einzeln, unter „Alle“ jeder Auftrag einmal mit Gesamtsumme. Klick zum Bearbeiten.</p>';
    return h;
  }

  function viewPay() {
    var allOpen = payPlates();
    var names = {}; allOpen.forEach(function (o) { names[o.client] = (names[o.client] || 0) + cost(o) });
    if (payFilter !== null && !(payFilter in names)) payFilter = null;
    var open = payFilter === null ? allOpen : allOpen.filter(function (o) { return o.client === payFilter });
    var t = open.reduce(function (a, o) { var p = parts(o); a.s += p.strom; a.m += p.mat; a.t += p.sum; return a }, { s: 0, m: 0, t: 0 });
    var gm = {}, gl = [];
    open.forEach(function (o) { var g = gid(o); if (!gm[g]) { gm[g] = []; gl.push(gm[g]) } gm[g].push(o) });
    var by = {}; gl.forEach(function (ps) { (by[ps[0].client] = by[ps[0].client] || []).push(ps) });
    var h = '<div class="head"><div><h2>Offene Zahlungen</h2><p>' + gl.length + (gl.length === 1 ? ' Auftrag bei ' : ' Aufträge bei ') + Object.keys(by).length + (Object.keys(by).length === 1 ? ' Person' : ' Personen') + '</p></div></div>';
    if (allOpen.length) {
      h += '<div class="pf" role="group" aria-label="Nach Person filtern"><button type="button" data-pf="" aria-pressed="' + (payFilter === null) + '">Alle</button>';
      Object.keys(names).sort().forEach(function (n) {
        h += '<button type="button" data-pf="' + esc(n) + '" aria-pressed="' + (payFilter === n) + '">' + av(n) + esc(n) + '<span class="num">' + eur(names[n]) + '</span></button>';
      });
      h += '</div>';
    }
    h += '<div class="total"><div><small>' + (payFilter === null ? 'Noch zu bekommen' : 'Noch zu bekommen von ' + esc(payFilter)) + '</small><div class="big num">' + eur(t.t) + '</div></div><div class="split num"><div><small>Strom</small><b>' + eur(t.s) + '</b></div><div><small>Filament</small><b>' + eur(t.m) + '</b></div></div></div>';
    if (!open.length) return h + '<div class="empty">Alles bezahlt.</div>';
    h += '<div class="grid2">';
    Object.keys(by).sort().forEach(function (c) {
      var s = by[c].reduce(function (a, ps) { return a + ps.reduce(function (x, o) { return x + cost(o) }, 0) }, 0);
      h += '<section class="pcard"><header>' + av(c) + '<b>' + esc(c) + '</b><span class="sum num">' + eur(s) + '</span></header>';
      by[c].forEach(function (ps) {
        var o = ps[0], all = platesOf(o), st = 0, ma = 0, du = 0, gr = 0;
        ps.forEach(function (x) { var p = parts(x); st += p.strom; ma += p.mat; du += x.dur; gr += x.grams });
        var mt = ps.map(function (x) { return matLabel(x.mat) }).filter(function (v, i, a) { return a.indexOf(v) === i }).join(', ');
        var part = all.length > 1 ? (ps.length === all.length ? all.length + ' Platten · ' : 'Platte ' + ps.map(function (x) { return all.indexOf(x) + 1 }).join(', ') + ' von ' + all.length + ' · ') : '';
        h += '<div class="pline"><div class="n"><b>' + esc(o.name) + '</b><span class="num">' + part + hhmm(du) + ' h · ' + Math.round(gr) + ' g ' + esc(mt) + ' · ' + eur(st) + ' + ' + eur(ma) + '</span></div>' +
          '<b class="num">' + eur(st + ma) + '</b><button class="btn sm" data-paid="' + o.id + '" title="Als bezahlt markieren"><svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Bezahlt</button></div>';
      });
      h += '</section>';
    });
    return h + '</div>';
  }

  /* ---------- Lager ---------- */
  var inventory = {}, lagerTab = '', lagerSub = {}, lagerQ = '';
  var normQ = function (x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim() };
  var INV_FAMS = ['PLA', 'PETG', 'ASA', 'TPU'];
  var catalog = { custom: [], names: {}, codes: {} };
  var invKey = function (base, t, it) { return base + '|' + t + '|' + (it.k0 !== undefined ? it.k0 : (it.c || it.n)) };
  var invLabel = function (base, t, it) { return base + (t && t !== base && t !== 'ASA' && t !== 'TPU 90A' ? ' ' + t : '') + ' · ' + it.n + (it.c ? ' ' + it.c : '') };
  var INV = [], INV_BY = {};
  function buildInv() {
    INV = []; INV_BY = {};
    INV_FAMS.forEach(function (base) { (CAT[base] || []).forEach(function (tb) { tb.items.forEach(function (it) {
      var r = { base: base, t: tb.t, it: it, key: invKey(base, tb.t, it), lbl: invLabel(base, tb.t, it) }; INV.push(r); INV_BY[r.key] = r }) }) });
  }
  /* eigene Farben + umbenannte Farben in den Katalog einarbeiten */
  function rebuildCatalog() {
    Object.keys(CAT).forEach(function (b) { CAT[b].forEach(function (tb) {
      tb.items = tb.items.filter(function (it) { return !it.custom });
      tb.items.forEach(function (it) { if (it.n0 === undefined) { it.n0 = it.n; it.c0 = it.c || ''; it.k0 = it.c0 || it.n0 } it.n = it.n0; it.c = it.c0 });
    }) });
    (catalog.custom || []).forEach(function (c) {
      var tb = (CAT[c.base] || []).filter(function (x) { return x.t === c.t })[0]; if (!tb) return;
      tb.items.push({ n: c.n, n0: c.n, c: c.c, h: c.h, custom: true });
    });
    INV_FAMS.forEach(function (b) { (CAT[b] || []).forEach(function (tb) { tb.items.forEach(function (it) {
      if (it.custom) return; var k = invKey(b, tb.t, it), nn = catalog.names && catalog.names[k], cc = catalog.codes && catalog.codes[k]; if (nn) it.n = nn; if (cc) it.c = cc;
    }) }) });
    Object.keys(CAT).forEach(function (k) { CAT[k].forEach(function (tb) { sortByHue(tb.items) }) });
    CODEMAP = {};
    Object.keys(CAT).forEach(function (k) { CAT[k].forEach(function (tb) { tb.items.forEach(function (it) { if (it.c) CODEMAP[it.c] = it }) }) });
    buildInv();
  }
  /* Sortierung nach Farbton: Regenbogen (Rot, Orange, Gelb, Grün, Blau, Lila, Rosa), danach Neutrale von hell nach dunkel */
  function hueKey(hex) {
    var m = /^#([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return [2, 0, 0];
    var v = parseInt(m[1], 16), r = (v >> 16 & 255) / 255, g = (v >> 8 & 255) / 255, b = (v & 255) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360 }
    if (sat < 0.14 || l > 0.96 || l < 0.06) return [1, -l, 0];
    return [0, Math.round(h / 8), -l];
  }
  function sortByHue(items) {
    var idx = items.map(function (it, i) { return { it: it, i: i, k: hueKey(it.h) } });
    idx.sort(function (x, y) { return x.k[0] - y.k[0] || x.k[1] - y.k[1] || x.k[2] - y.k[2] || x.i - y.i });
    idx.forEach(function (e, i) { items[i] = e.it });
  }
  rebuildCatalog();
  var rec = function (key) { return inventory[key] || { s: false, q: 0, r: false } };
  function setInv(changes) {
    var items = {};
    changes.forEach(function (c) {
      var r = c.rec, isDef = !r.s && !r.r && !r.q;
      if (isDef) delete inventory[c.key]; else inventory[c.key] = { s: !!r.s, q: r.q, r: !!r.r, l: INV_BY[c.key].lbl };
      items[c.key] = isDef ? null : { s: !!r.s, q: r.q, r: !!r.r, l: INV_BY[c.key].lbl };
    });
    render();
    api({ type: 'druckauftraege/save_inventory', items: items }).then(apply, function (e) {
      toast((e && e.message) || 'Speichern fehlgeschlagen');
      api({ type: 'druckauftraege/get' }).then(apply);
    });
  }
  function invChange(key, fn) { var r = Object.assign({}, rec(key)); fn(r); setInv([{ key: key, rec: r }]) }
  var yn = function (what, on, label) {
    return '<div class="ig"><span>' + label + '</span><div class="seg yn" role="group" aria-label="' + label + '"><button type="button" data-inv="' + what + '1" aria-pressed="' + (!!on) + '">Ja</button><button type="button" data-inv="' + what + '0" aria-pressed="' + (!on) + '">Nein</button></div></div>';
  };
  function invRow(r, showCat) {
    var x = rec(r.key);
    return '<div class="irow' + (x.r ? ' reorder' : '') + (x.s ? '' : ' off') + '" data-k="' + esc(r.key) + '"><i class="cdot big" style="background:' + r.it.h + '"></i>' +
      '<div class="iname"><b>' + esc(r.it.n) + '</b><small>' + (r.it.c ? esc(r.it.c) : '<button type="button" class="nonum" data-iedit title="Nummer eintragen">ohne Nummer</button>') + (showCat ? ' · ' + esc(r.base + (r.t !== r.base && r.t !== 'ASA' && r.t !== 'TPU 90A' ? ' ' + r.t : '')) : '') + (r.it.custom ? ' · eigene Farbe' : '') + '</small></div>' +
      '<button type="button" class="btn sm iedit" data-iedit title="Farbe bearbeiten" aria-label="' + esc(r.it.n) + ' bearbeiten"><svg class="i" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg></button>' +
      '<div class="ictl">' + yn('s', x.s, 'Auf Lager') +
      '<div class="ig"><span>Vorrat</span><div class="qty"><button type="button" data-inv="q-" aria-label="Vorrat verringern">−</button><input class="inp num" data-iq inputmode="numeric" value="' + x.q + '" aria-label="Vorrat (Anzahl)"><button type="button" data-inv="q+" aria-label="Vorrat erhöhen">+</button></div></div>' +
      yn('r', x.r, 'Nachbestellen') + '</div></div>';
  }
  function viewLager() {
    var re = INV.filter(function (r) { return rec(r.key).r }), stock = INV.filter(function (r) { return rec(r.key).s }).length;
    var h = '<div class="head"><div><h2>Lager</h2><p>' + stock + (stock === 1 ? ' Farbe' : ' Farben') + ' auf Lager</p></div><button type="button" class="btn lre" data-lt="reorder" aria-pressed="' + (lagerTab === 'reorder') + '">Nachbestellen' + (re.length ? ' <span class="badge">' + re.length + '</span>' : '') + '</button></div>';
    h += '<div class="lsearch"><input class="inp" id="lq" type="search" autocomplete="off" placeholder="Farbnummer oder Name suchen" aria-label="Farbe suchen" value="' + esc(lagerQ) + '"></div>';
    var q = normQ(lagerQ);
    if (q) {
      var hits = INV.filter(function (r) { return normQ(r.it.n).indexOf(q) >= 0 || (r.it.c && String(r.it.c).toLowerCase().indexOf(q) >= 0) || normQ(r.lbl).indexOf(q) >= 0 });
      return h + '<div class="lbulk"><span>' + (hits.length === 1 ? '1 Treffer' : hits.length + ' Treffer') + ' für „' + esc(lagerQ.trim()) + '“</span></div>' +
        (hits.length ? '<div class="ilist">' + hits.map(function (r) { return invRow(r, true) }).join('') + '</div>' : '<div class="empty">Keine Farbe gefunden.</div>');
    }
    h += '<div class="seg ltabs" role="group" aria-label="Lager">' + INV_FAMS.map(function (f) { return '<button type="button" data-lt="' + f + '" aria-pressed="' + (lagerTab === f) + '">' + f + '</button>' }).join('') + '</div>';
    if (lagerTab === 'reorder') {
      if (!re.length) return h + '<div class="empty">Nichts zum Nachbestellen. Setze bei einer Farbe „Nachbestellen“ auf Ja, dann erscheint sie hier.</div>';
      return h + '<div class="ilist">' + re.map(function (r) { return invRow(r, true) }).join('') + '</div>';
    }
    if (!lagerTab) return h + '<div class="empty">Wähle oben eine Filamentart (PLA, PETG, ASA oder TPU), um die Farben zu sehen.</div>';
    var tabs = CAT[lagerTab], cur = lagerSub[lagerTab] || tabs[0].t, tb = tabs.filter(function (t) { return t.t === cur })[0] || tabs[0];
    var rows = INV.filter(function (r) { return r.base === lagerTab && r.t === tb.t });
    if (tabs.length > 1) {
      h += '<div class="seg lsubs" role="group" aria-label="Unterkategorie">' + tabs.map(function (t) {
        var n = INV.filter(function (r) { return r.base === lagerTab && r.t === t.t && rec(r.key).s }).length;
        return '<button type="button" data-ls="' + esc(t.t) + '" aria-pressed="' + (t.t === tb.t) + '">' + esc(t.t) + ' <small>' + n + '/' + t.items.length + '</small></button>';
      }).join('') + '</div>';
    }
    h += '<div class="lbulk"><span>' + esc(lagerTab + (tabs.length > 1 ? ' ' + tb.t : '')) + ': ' + rows.filter(function (r) { return rec(r.key).s }).length + ' von ' + rows.length + ' auf Lager</span></div>';
    return h + '<div class="ilist">' + rows.map(function (r) { return invRow(r, false) }).join('') + '</div>' +
      '<div class="lfoot"><button type="button" class="btn" data-cadd>+ Farbe hinzufügen</button></div>';
  }


  /* ---------- Farben bearbeiten / hinzufügen ---------- */
  function findCode(code, exceptKey) {
    var lc = String(code).trim().toLowerCase(), hit = null;
    if (!lc) return null;
    INV.forEach(function (r) { if (r.it.c && String(r.it.c).toLowerCase() === lc && r.key !== exceptKey) hit = r });
    return hit;
  }
  function saveCatalog(next, done, fail) {
    api({ type: 'druckauftraege/save_catalog', catalog: next }).then(function (res) { apply(res); if (done) done() }, function (e) { if (fail) fail((e && e.message) || 'Speichern fehlgeschlagen') });
  }
  function colorDialog(key) {
    var r = key ? INV_BY[key] : null, add = !r, tabs = CAT[lagerTab] || [], cur = lagerSub[lagerTab] || (tabs[0] && tabs[0].t), tbName = add ? cur : r.t, base = add ? lagerTab : r.base;
    var it = r ? r.it : { n: '', c: '', h: '#888888' }, custom = !add && it.custom, fixed = !add && !custom, codeEdit = add || (fixed && !it.c0);
    var where = base + (tbName && tbName !== base && tbName !== 'ASA' && tbName !== 'TPU 90A' ? ' ' + tbName : '');
    $('#modal').innerHTML = '<div class="scrim" id="scrim"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><header><h3 id="dt">' + (add ? 'Farbe hinzufügen' : 'Farbe bearbeiten') + '</h3><button class="x" id="dlg-x" aria-label="Schließen"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<form id="cd" novalidate><div class="field full"><label>Filament</label><div class="note">' + esc(where) + '</div></div>' +
      '<div class="field"><label for="cd-n">Farbname</label><input class="inp" id="cd-n" maxlength="40" value="' + esc(it.n) + '" placeholder="z. B. Himmelblau"></div>' +
      '<div class="field"><label for="cd-c">Farbnummer</label><input class="inp" id="cd-c" maxlength="12" value="' + esc(it.c || '') + '" placeholder="z. B. 10999"' + (codeEdit ? '' : ' readonly') + '></div>' +
      (fixed ? '' : '<div class="field"><label for="cd-h">Farbe</label><input class="inp" id="cd-h" type="color" value="' + esc(/^#[0-9a-f]{6}$/i.test(it.h) ? it.h : '#888888') + '"></div>') +
      '<div class="note full" id="cd-err" role="alert" style="color:var(--bad);display:none"></div>' +
      (fixed && codeEdit ? '<div class="note full">Diese Farbe hat ab Werk keine Nummer. Du kannst eine eintragen, sie muss eindeutig sein.</div>' : '') +
      '<div class="acts full">' + (custom ? '<button type="button" class="btn danger" id="cd-del">Farbe löschen</button>' : '') + (fixed && (catalog.names[key] || (catalog.codes || {})[key]) ? '<button type="button" class="btn" id="cd-reset">Original wiederherstellen</button>' : '') + '<span class="spacer"></span><button type="button" class="btn" id="cd-cancel">Abbrechen</button><button type="submit" class="btn pri">Speichern</button></div></form></div></div>';
    var close = function () { $('#modal').innerHTML = '' }, err = function (m) { var e = $('#cd-err'); e.textContent = m; e.style.display = 'block'; toast(m) };
    $('#dlg-x').onclick = close; $('#cd-cancel').onclick = close;
    $('#scrim').addEventListener('mousedown', function (ev) { if (ev.target.id === 'scrim') close() });
    setTimeout(function () { var f = $('#cd-n'); if (f) f.focus() }, 30);
    var next = function () { return { custom: (catalog.custom || []).map(function (c) { return Object.assign({}, c) }), names: Object.assign({}, catalog.names), codes: Object.assign({}, catalog.codes) } };
    $('#cd').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var n = $('#cd-n').value.trim(); if (!n) { err('Bitte einen Farbnamen eingeben'); return }
      var nc = next();
      if (add) {
        var c = $('#cd-c').value.trim();
        if (!c) { err('Bitte eine Farbnummer eingeben'); return }
        if (/[^0-9A-Za-z\-_.]/.test(c)) { err('Die Farbnummer darf nur Buchstaben, Ziffern, - _ . enthalten'); return }
        var dup = findCode(c); if (dup) { err('Die Farbe mit der Nummer ' + c + ' ist schon angelegt (' + dup.it.n + ', ' + dup.base + (dup.t !== dup.base && dup.t !== 'ASA' && dup.t !== 'TPU 90A' ? ' ' + dup.t : '') + ')'); return }
        nc.custom.push({ base: base, t: tbName, n: n, c: c, h: $('#cd-h').value });
      } else if (custom) {
        nc.custom.forEach(function (x) { if (x.c === it.c) { x.n = n; x.h = $('#cd-h').value } });
      } else {
        if (n === it.n0) delete nc.names[key]; else nc.names[key] = n;
        if (codeEdit) {
          var c2 = $('#cd-c').value.trim();
          if (!c2) delete nc.codes[key];
          else {
            if (/[^0-9A-Za-z\-_.]/.test(c2)) { err('Die Farbnummer darf nur Buchstaben, Ziffern, - _ . enthalten'); return }
            var d2 = findCode(c2, key); if (d2) { err('Die Farbe mit der Nummer ' + c2 + ' ist schon angelegt (' + d2.it.n + ', ' + d2.base + (d2.t !== d2.base && d2.t !== 'ASA' && d2.t !== 'TPU 90A' ? ' ' + d2.t : '') + ')'); return }
            nc.codes[key] = c2;
          }
        }
      }
      saveCatalog(nc, function () { close(); toast(add ? '„' + n + '“ hinzugefügt' : 'Gespeichert') }, err);
    });
    if ($('#cd-del')) $('#cd-del').onclick = function () {
      if (this.dataset.sure !== '1') { this.dataset.sure = '1'; this.textContent = 'Wirklich löschen?'; return }
      var nc = next(); nc.custom = nc.custom.filter(function (x) { return x.c !== it.c });
      saveCatalog(nc, function () {
        if (inventory[key]) { delete inventory[key]; var o = {}; o[key] = null; api({ type: 'druckauftraege/save_inventory', items: o }).then(apply) }
        close(); render(); toast('Farbe gelöscht');
      }, err);
    };
    if ($('#cd-reset')) $('#cd-reset').onclick = function () { var nc = next(); delete nc.names[key]; delete nc.codes[key]; saveCatalog(nc, function () { close(); toast('Original wiederhergestellt') }, err) };
  }

  /* ---------- Filament hinzufügen / ausbuchen (Plus/Minus oben) ---------- */
  function artName(base, t) { return base + (t && t !== base && t !== 'ASA' && t !== 'TPU 90A' ? '-' + t : '') }
  function stockDialog(mode) {
    var add = mode === 'in';
    $('#modal').innerHTML = '<div class="scrim" id="scrim"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><header><h3 id="dt">' + (add ? 'Filament hinzufügen' : 'Filament austragen') + '</h3><button class="x" id="dlg-x" aria-label="Schließen"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<form id="sd" novalidate><div class="field"><label for="sd-c">Farbnummer</label><input class="inp" id="sd-c" maxlength="12" autocomplete="off" placeholder="z. B. 10101"></div>' +
      (add ? '<div class="field"><label for="sd-q">Anzahl</label><input class="inp" id="sd-q" type="number" inputmode="numeric" min="1" max="9999" step="1" value="1"></div>' : '<div class="field"><label>Bestand</label><div class="note" id="sd-stock">–</div></div>') +
      '<div class="field" id="sd-art"></div><div class="field" id="sd-name"></div>' +
      '<div class="note full" id="sd-msg"></div><div class="note full" id="sd-err" role="alert" style="color:var(--bad);display:none"></div>' +
      '<div class="acts full"><span class="spacer"></span><button type="button" class="btn" id="sd-cancel">Abbrechen</button><button type="submit" class="btn pri" id="sd-ok">' + (add ? 'Hinzufügen' : 'Austragen') + '</button></div></form></div></div>';
    var close = function () { $('#modal').innerHTML = '' }, err = function (m) { var e = $('#sd-err'); e.textContent = m; e.style.display = 'block'; toast(m) };
    $('#dlg-x').onclick = close; $('#sd-cancel').onclick = close;
    $('#scrim').addEventListener('mousedown', function (ev) { if (ev.target.id === 'scrim') close() });
    setTimeout(function () { var f = $('#sd-c'); if (f) f.focus() }, 30);
    var arts = '';
    INV_FAMS.forEach(function (b) { (CAT[b] || []).forEach(function (tb) { arts += '<option value="' + esc(b + '|' + tb.t) + '">' + esc(artName(b, tb.t)) + '</option>' }) });
    var state = '', hit = null;
    function upd() {
      var c = $('#sd-c').value.trim(), row = c ? findCode(c) : null, st = !c ? 'empty' : row ? 'hit:' + row.key : 'new';
      hit = row; $('#sd-err').style.display = 'none';
      $('#sd-ok').disabled = !c || (!add && (!row || rec(row.key).q <= 0));
      if (!add) {
        $('#sd-stock').textContent = row ? String(rec(row.key).q) : '–';
        $('#sd-msg').textContent = !c ? '' : !row ? 'Keine Farbe mit dieser Nummer gefunden.' : rec(row.key).q <= 0 ? 'Der Bestand ist schon 0.' : '';
      } else $('#sd-msg').textContent = !c ? '' : row ? 'Farbe ist schon angelegt, der Bestand wird erhöht.' : 'Neue Farbe: bitte Filamentart und Farbname eintragen.';
      if (st === state) return; state = st;
      var nm = row ? row.it.n : '', ar = row ? artName(row.base, row.t) : '';
      if (row || !add || !c) {
        $('#sd-art').innerHTML = '<label>Filamentart</label><input class="inp" id="sd-a" readonly tabindex="-1" value="' + esc(ar) + '">';
        $('#sd-name').innerHTML = '<label>Farbname</label><input class="inp" id="sd-n" readonly tabindex="-1" value="' + esc(nm) + '">';
      } else {
        $('#sd-art').innerHTML = '<label for="sd-a">Filamentart</label><select class="inp" id="sd-a">' + arts + '</select>';
        $('#sd-name').innerHTML = '<label for="sd-n">Farbname</label><input class="inp" id="sd-n" maxlength="40" placeholder="z. B. Himmelblau">';
      }
    }
    $('#sd-c').addEventListener('input', upd); upd();
    $('#sd').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var c = $('#sd-c').value.trim(); if (!c) { err('Bitte eine Farbnummer eingeben'); return }
      var row = findCode(c);
      if (!add) {
        if (!row) { err('Keine Farbe mit dieser Nummer gefunden'); return }
        if (rec(row.key).q <= 0) { err('Der Bestand ist schon 0'); return }
        invChange(row.key, function (r) { r.q = Math.max(0, r.q - 1); if (r.q === 0) r.s = false });
        close(); toast(artName(row.base, row.t) + ' ' + row.it.n + ': Bestand ' + rec(row.key).q); return;
      }
      var n = parseInt($('#sd-q').value, 10); if (!(n >= 1)) { err('Bitte eine Anzahl von mindestens 1 eingeben'); return }
      n = Math.min(n, 9999);
      var put = function (key, label) { invChange(key, function (r) { r.q = Math.min(9999, (r.q || 0) + n); r.s = true }); close(); toast(label + ': Bestand ' + rec(key).q) };
      if (row) { put(row.key, artName(row.base, row.t) + ' ' + row.it.n); return }
      var name = $('#sd-n').value.trim(); if (!name) { err('Bitte einen Farbnamen eingeben'); return }
      if (/[^0-9A-Za-z\-_.]/.test(c)) { err('Die Farbnummer darf nur Buchstaben, Ziffern, - _ . enthalten'); return }
      var ab = $('#sd-a').value.split('|'), nc = { custom: (catalog.custom || []).map(function (x) { return Object.assign({}, x) }), names: Object.assign({}, catalog.names), codes: Object.assign({}, catalog.codes) };
      nc.custom.push({ base: ab[0], t: ab[1], n: name, c: c, h: '#888888' });
      saveCatalog(nc, function () { var k = ab[0] + '|' + ab[1] + '|' + c; if (INV_BY[k]) put(k, artName(ab[0], ab[1]) + ' ' + name); else close() }, err);
    });
  }

  /* ---------- Datensicherung ---------- */
  function backupData() {
    return { format: 'druckauftraege-backup', version: 1, exported: new Date().toISOString(), settings: settings, orders: orders.map(ser), inventory: inventory, catalog: catalog };
  }
  function exportBackup() {
    var d = new Date(), name = 'druckauftraege-backup-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '.json';
    var url = URL.createObjectURL(new Blob([JSON.stringify(backupData(), null, 2)], { type: 'application/json' }));
    var a = document.createElement('a'); a.href = url; a.download = name; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url) }, 1000);
    toast('Backup exportiert: ' + name);
  }
  function importDialog(text, fileName) {
    var data;
    try { data = JSON.parse(text) } catch (e) { data = null }
    if (!data || data.format !== 'druckauftraege-backup' || !Array.isArray(data.orders)) { toast('Das ist keine gültige Backup-Datei'); return }
    var nf = Object.keys((data.settings && data.settings.prices) || {}).length;
    var when = data.exported ? ' vom ' + new Date(data.exported).toLocaleString('de-DE') : '';
    $('#modal').innerHTML = '<div class="scrim" id="scrim"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><header><h3 id="dt">Backup einspielen</h3><button class="x" id="dlg-x" aria-label="Schließen"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="impbody"><p>' + esc(fileName || 'Zwischenablage') + esc(when) + ': <b>' + (data.orders.length === 1 ? '1 Auftrag' : data.orders.length + ' Aufträge') + '</b> und <b>' + (nf === 1 ? '1 Filament' : nf + ' Filamente') + '</b>.</p>' +
      '<p><b>Zusammenführen</b> behält deine aktuellen Daten und fügt nur neue Aufträge und Filamente hinzu. Doppelte Aufträge werden übersprungen.</p>' +
      '<p><b>Alles ersetzen</b> überschreibt alle Aufträge und Einstellungen mit dem Inhalt der Datei.</p>' +
      '<div class="acts"><button type="button" class="btn" id="imp-pre">Aktuelle Daten zuerst sichern</button><span class="spacer"></span><button type="button" class="btn" id="imp-cancel">Abbrechen</button><button type="button" class="btn" id="imp-merge">Zusammenführen</button><button type="button" class="btn danger" id="imp-replace">Alles ersetzen</button></div></div></div></div>';
    var close = function () { $('#modal').innerHTML = '' };
    var run = function (mode) {
      api({ type: 'druckauftraege/import', data: data, mode: mode }).then(function (res) {
        close(); apply(res); draft = null; fopen = {}; render();
        toast((res.imported === 1 ? '1 Auftrag' : res.imported + ' Aufträge') + ' übernommen' + (res.skipped ? ', ' + res.skipped + ' übersprungen' : ''));
      }, function (e) { toast((e && e.message) || 'Einspielen fehlgeschlagen') });
    };
    $('#dlg-x').onclick = close; $('#imp-cancel').onclick = close;
    $('#scrim').addEventListener('mousedown', function (ev) { if (ev.target.id === 'scrim') close() });
    $('#imp-pre').onclick = exportBackup;
    $('#imp-merge').onclick = function () { run('merge') };
    $('#imp-replace').onclick = function () { run('replace') };
  }
  /* ---------- Automatisches Backup (FTP) ---------- */
  var backupCfg = { enabled: false, host: '', port: 21, user: '', path: '/', tls: false, verify: false, freq: 'daily', time: '03:00', keep: 14, last: null, has_password: false };
  var bdraft = null, bbusy = '';
  function captureB() {
    if (!$('#b-host')) return;
    bdraft = {
      enabled: $('#b-enabled').checked, host: $('#b-host').value, port: $('#b-port').value, user: $('#b-user').value, password: $('#b-pass').value,
      path: $('#b-path').value, tls: $('#b-tls').value === '1', verify: $('#b-verify') ? $('#b-verify').checked : (bdraft ? bdraft.verify : backupCfg.verify),
      freq: $('#b-freq').value, time: $('#b-time').value, keep: $('#b-keep').value
    };
  }
  function bPayload() {
    var b = bdraft || backupCfg, out = { enabled: !!b.enabled, host: String(b.host || '').trim(), port: parseInt(b.port, 10) || 21, user: String(b.user || '').trim(), path: b.path || '/', tls: !!b.tls, verify: !!b.verify, freq: b.freq, time: b.time || '03:00', keep: parseInt(b.keep, 10) || 14 };
    if (b.password) out.password = b.password;
    return out;
  }
  function bRequest(kind) {
    captureB(); bbusy = kind; render();
    var cfg = bPayload();
    var done = function (res) { bbusy = ''; if (res && res.backup) { backupCfg = res.backup; if (kind !== 'test') bdraft = null } render(); toast(res && res.message || 'Fertig') };
    var fail = function (e) { bbusy = ''; render(); toast((e && e.message) || 'Fehlgeschlagen') };
    if (kind === 'save') return api({ type: 'druckauftraege/backup_save', config: cfg }).then(done, fail);
    if (kind === 'test') return api({ type: 'druckauftraege/backup_test', config: cfg }).then(done, fail);
    return api({ type: 'druckauftraege/backup_save', config: cfg }).then(function (res) { backupCfg = res.backup; bdraft = null; return api({ type: 'druckauftraege/backup_run' }) }).then(done, fail);
  }
  function viewBackup() {
    var b = Object.assign({}, backupCfg, bdraft || {}), last = backupCfg.last, busy = !!bbusy;
    var o = function (v, cur, l) { return '<option value="' + v + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + l + '</option>' };
    var h = '<p class="pdesc">Sichert Aufträge und Einstellungen regelmäßig als Datei auf einen FTP-Server im Netzwerk (z. B. Synology, QNAP, Fritz!NAS). Alte Backups werden automatisch gelöscht. Nur für Administratoren.</p>' +
      '<label class="chk"><input type="checkbox" id="b-enabled"' + (b.enabled ? ' checked' : '') + '> Automatisches Backup aktiv</label>' +
      '<div class="bform"><div class="field"><label for="b-host">Server (IP oder Name)</label><input class="inp" id="b-host" value="' + esc(b.host) + '" placeholder="192.168.1.20" autocomplete="off"></div>' +
      '<div class="field"><label for="b-port">Port</label><input class="inp num" id="b-port" inputmode="numeric" value="' + esc(b.port) + '"></div>' +
      '<div class="field"><label for="b-user">Benutzer</label><input class="inp" id="b-user" value="' + esc(b.user) + '" autocomplete="off"></div>' +
      '<div class="field"><label for="b-pass">Passwort</label><input class="inp" id="b-pass" type="password" value="' + esc(b.password || '') + '" placeholder="' + (backupCfg.has_password ? '•••••• (gespeichert, leer lassen = unverändert)' : '') + '" autocomplete="new-password"></div>' +
      '<div class="field"><label for="b-path">Zielordner auf dem Server</label><input class="inp" id="b-path" value="' + esc(b.path) + '" placeholder="/Backups/3D-Druck" autocomplete="off"></div>' +
      '<div class="field"><label for="b-tls">Verbindung</label><select class="inp" id="b-tls">' + o('0', b.tls ? 1 : 0, 'FTP (unverschlüsselt)') + o('1', b.tls ? 1 : 0, 'FTPS (verschlüsselt)') + '</select></div>' +
      '<div class="field"><label for="b-freq">Häufigkeit</label><select class="inp" id="b-freq">' + o('daily', b.freq, 'Täglich') + o('weekly', b.freq, 'Wöchentlich (montags)') + '</select></div>' +
      '<div class="field"><label for="b-time">Uhrzeit</label><input class="inp" id="b-time" type="time" value="' + esc(b.time) + '"></div>' +
      '<div class="field"><label for="b-keep">Backups aufbewahren</label><div class="unit"><input class="inp num" id="b-keep" inputmode="numeric" value="' + esc(b.keep) + '"><i>Stück</i></div></div></div>' +
      (b.tls ? '<label class="chk" style="margin-top:12px"><input type="checkbox" id="b-verify"' + (b.verify ? ' checked' : '') + '> Zertifikat des Servers prüfen (bei selbstsignierten NAS-Zertifikaten aus lassen)</label>' : '') +
      '<div class="bk" style="margin-top:14px"><button type="button" class="btn pri" data-b="save"' + (busy ? ' disabled' : '') + '>' + (bbusy === 'save' ? 'Speichere …' : 'Backup-Einstellungen speichern') + '</button>' +
      '<button type="button" class="btn" data-b="test"' + (busy ? ' disabled' : '') + '>' + (bbusy === 'test' ? 'Teste …' : 'Verbindung testen') + '</button>' +
      '<button type="button" class="btn" data-b="run"' + (busy ? ' disabled' : '') + '>' + (bbusy === 'run' ? 'Sichere …' : 'Jetzt sichern') + '</button></div>';
    var st = last ? (last.ok ? 'Letztes Backup: ' + new Date(last.ts).toLocaleString('de-DE') + ' · erfolgreich · ' + esc(last.msg) : 'Letztes Backup fehlgeschlagen (' + new Date(last.ts).toLocaleString('de-DE') + '): ' + esc(last.msg)) : 'Noch kein Backup durchgeführt.';
    if (backupCfg.enabled && backupCfg.host) st += '<br>Nächstes automatisches Backup: ' + (backupCfg.freq === 'weekly' ? 'montags' : 'täglich') + ' um ' + esc(backupCfg.time) + ' Uhr.';
    h += '<div class="bstat' + (last && !last.ok ? ' err' : '') + '">' + st + '</div>' +
      '<p class="note" style="margin:10px 0 0">Hinweis: Das Passwort wird in Home Assistant gespeichert (nicht im Backup selbst). Reines FTP überträgt es unverschlüsselt im Heimnetz, nutze FTPS, wenn dein NAS es kann.</p>';
    var sum = backupCfg.enabled && backupCfg.host ? 'Aktiv · ' + (backupCfg.freq === 'weekly' ? 'montags' : 'täglich') + ' um ' + esc(backupCfg.time) + ' Uhr · ' + esc(backupCfg.host) : 'Aus';
    if (last && !last.ok) sum += ' · letztes Backup fehlgeschlagen';
    return collapsible('auto', 'Automatisches Backup auf FTP / NAS', sum, h);
  }
  var draft = null, fopen = {}, gopen = {}, popen = {};
  function collapsible(key, title, sum, body) {
    var o = !!popen[key];
    return '<section class="panel cpanel' + (o ? ' open' : '') + '"><button type="button" class="phead" data-ptoggle="' + key + '" aria-expanded="' + o + '"><span class="pt"><h3>' + title + '</h3><small>' + sum + '</small></span>' + CHEV + '</button>' +
      (o ? '<div class="pbody">' + body + '</div>' : '') + '</section>';
  }
  var CHEV = '<svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function newDraft() { return { kwh: dec(settings.kwh), prices: Object.keys(settings.prices).map(function (n) { return [n, dec(settings.prices[n]), dec((settings.watts || {})[n] != null ? settings.watts[n] : 120)] }) } }
  function capture() {
    if (!draft) return;
    var p = $('#s-kwh'); if (p) draft.kwh = p.value;
    root.querySelectorAll('[data-fp]').forEach(function (i) { draft.prices[+i.dataset.fp][1] = i.value });
    root.querySelectorAll('[data-fw]').forEach(function (i) { draft.prices[+i.dataset.fw][2] = i.value });
    if ($('#n-name')) draft.newf = { name: $('#n-name').value, price: $('#n-price').value, watt: $('#n-watt').value };
  }
  function usedBy(name) { return orders.filter(function (o) { return o.mat === name }).length }
  function addFilament() {
    capture();
    var name = ($('#n-name').value || '').trim(), price = num($('#n-price').value), watt = num($('#n-watt').value);
    if (!name) { toast('Bitte einen Namen eingeben'); $('#n-name').focus(); return }
    if (isNaN(price) || price < 0) { toast('Bitte einen Kilopreis eingeben'); $('#n-price').focus(); return }
    if (isNaN(watt) || watt < 0) { toast('Bitte die Leistung in Watt eingeben'); $('#n-watt').focus(); return }
    if (draft.prices.some(function (p) { return p[0].toLowerCase() === name.toLowerCase() })) { toast('„' + name + '“ gibt es schon'); return }
    draft.prices.push([name, dec(price), dec(watt)]); draft.newf = null; if (name.indexOf('-') > 0) gopen[name.slice(0, name.indexOf('-'))] = true; fopen.__new = false; fopen[name] = true; render();
  }
  function viewSet() {
    if (!draft) draft = newDraft();
    var h = '<div class="head"><div><h2>Einstellungen</h2><p>Grundlage für die Kostenberechnung</p></div></div>';
    h += '<form id="set-form">' + collapsible('strom', 'Strom', esc(draft.kwh) + ' € / kWh', '<p class="pdesc">Stromkosten = Druckdauer in Stunden × Leistung des Filaments (Watt ÷ 1000) × Preis pro kWh. Die Leistung trägst du unten bei jedem Filament ein.</p><div class="field" style="max-width:300px"><label for="s-kwh">Strompreis pro kWh</label><div class="unit"><input class="inp num" id="s-kwh" inputmode="decimal" value="' + esc(draft.kwh) + '"><i>€ / kWh</i></div></div>');
    var hOuter = h; h = '<p class="pdesc">Lege Kilopreis und Leistung pro Art fest (PLA, PETG, ASA). Wenn du willst, kannst du zusätzlich eine Unterkategorie mit eigenen Werten anlegen, z. B. PLA-Basic oder PLA-Matt; ohne eigenen Eintrag gelten die Werte der Art. Filamente, die noch in Aufträgen verwendet werden, lassen sich nicht löschen.</p><div class="fil">';
    var P = draft.prices, isVar = function (n) { var i = n.indexOf('-'); return i > 0 && P.some(function (x) { return x[0] === n.slice(0, i) }) };
    var ord = [];
    P.forEach(function (p, i) { if (isVar(p[0])) return; ord.push(i); P.forEach(function (q, k) { if (isVar(q[0]) && q[0].indexOf(p[0] + '-') === 0) ord.push(k) }) });
    var subCount = function (b) { return P.filter(function (x) { return x[0].indexOf(b + '-') === 0 && isVar(x[0]) }).length };
    var inGroup = false, inSubs = false;
    var closeGroup = function () { var r = (inSubs ? '</div>' : '') + (inGroup ? '</div>' : ''); inSubs = false; inGroup = false; return r };
    ord.forEach(function (i) {
      var p = P[i], open = !!fopen[p[0]], sub = isVar(p[0]);
      var hSave = h; h = '';
      h += '<div class="fcard' + (open ? ' open' : '') + (sub ? ' sub' : '') + '"><button type="button" class="fhead" data-ftoggle="' + i + '" aria-expanded="' + open + '"><i class="spool" style="--c:' + spoolColor(p[0]) + '"></i>' +
        '<span class="fn"><b>' + esc(matLabel(p[0])) + '</b><small>' + (sub ? 'Unterkategorie · ' : '') + esc(p[1]) + ' € / kg · ' + esc(p[2]) + ' W</small></span>' + CHEV + '</button>';
      if (open) h += '<div class="fbody"><label class="fl">Kilopreis<div class="unit"><input class="inp num" data-fp="' + i + '" aria-label="Kilopreis ' + esc(p[0]) + '" inputmode="decimal" value="' + esc(p[1]) + '"><i>€ / kg</i></div></label>' +
        '<label class="fl">Leistung<div class="unit"><input class="inp num" data-fw="' + i + '" aria-label="Leistung ' + esc(p[0]) + ' in Watt" inputmode="decimal" value="' + esc(p[2]) + '"><i>Watt</i></div></label>' +
        '<button type="button" class="btn danger" data-fdel="' + i + '"><svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>Filament löschen</button></div>';
      h += '</div>';
      var card = h; h = hSave;
      if (!sub) {
        h += closeGroup() + '<div class="fgroup"><div class="fgrid">' + card + '</div>'; inGroup = true;
        var n = subCount(p[0]);
        if (n) {
          var go = !!gopen[p[0]];
          h += '<button type="button" class="gtoggle' + (go ? ' open' : '') + '" data-gtoggle="' + esc(p[0]) + '" aria-expanded="' + go + '">' + CHEV + 'Unterkategorien (' + n + ')</button>';
          if (go) { h += '<div class="fgrid fsubs">'; inSubs = true }
        }
      } else if (inSubs) h += card;
    });
    h += closeGroup();
    var nf = draft.newf || { name: '', price: '', watt: '' }, nopen = !!fopen.__new;
    h += '<div class="fgroup"><div class="fgrid">';
    h += '<div class="fcard fnew' + (nopen ? ' open' : '') + '"><button type="button" class="fhead" data-ftoggle="new" aria-expanded="' + nopen + '"><i class="spool plus"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i>' +
      '<span class="fn"><b>Neues Filament</b><small>Art oder Unterkategorie, z. B. PLA-Basic</small></span>' + CHEV + '</button>';
    var sugg = [];
    fams().forEach(function (f) {
      (CAT[f.base] || []).forEach(function (tb) {
        if (f.variants.some(function (v) { return v.label === tb.t }) || P.some(function (x) { return x[0] === f.base + '-' + tb.t })) return;
        if (CAT[f.base].length > 1) sugg.push(f.base + '-' + tb.t);
      });
    });
    if (!mats().some(function (m) { return m === 'TPU' })) sugg.push('TPU');
    if (nopen && sugg.length) var sg = '<div class="fsug"><small>Vorschläge für Unterkategorien</small><div class="chips">' + sugg.map(function (n) { return '<button type="button" class="chip" data-fsug="' + n + '">' + n + '</button>' }).join('') + '</div></div>'; else var sg = '';
    if (nopen) h += '<div class="fbody">' + sg + '<input class="inp" id="n-name" placeholder="Name, z. B. TPU" aria-label="Name des neuen Filaments" maxlength="40" autocomplete="off" value="' + esc(nf.name) + '">' +
      '<div class="unit"><input class="inp num" id="n-price" inputmode="decimal" placeholder="20" aria-label="Kilopreis des neuen Filaments" value="' + esc(nf.price) + '"><i>€ / kg</i></div>' +
      '<div class="unit"><input class="inp num" id="n-watt" inputmode="decimal" placeholder="120" aria-label="Leistung des neuen Filaments in Watt" value="' + esc(nf.watt) + '"><i>Watt</i></div>' +
      '<button type="button" class="btn" data-fadd><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Hinzufügen</button></div>';
    h += '</div>';
    h += '</div></div>';
    h += '</div>'; h = hOuter + collapsible('fil', 'Filament', P.length + ' Filamente', h);
    h += '</form>';
    var bkBody = collapsible('bk', 'Datensicherung', 'Backup exportieren und einspielen', '<p class="pdesc">Exportiere alle Aufträge und Einstellungen als Datei und spiele sie bei Bedarf wieder ein, z. B. nach einer Neuinstallation oder beim Umzug. Aktuell: ' + orders.length + ' Aufträge, ' + Object.keys(settings.prices).length + ' Filamente.</p>' +
      '<div class="bk"><button type="button" class="btn" data-bk="export">Backup exportieren</button><button type="button" class="btn" data-bk="import">Backup einspielen …</button>' +
      '<button type="button" class="btn" data-bk="copy">In Zwischenablage kopieren</button><button type="button" class="btn" data-bk="paste">Aus Zwischenablage einspielen</button>' +
      '<input type="file" id="imp-file" accept=".json,application/json" hidden></div><p class="note" style="margin:10px 0 0">Zwischenablage ist praktisch in der Home-Assistant-App am Handy, wo Datei-Downloads oft nicht funktionieren. Einspielen kann nur ein Administrator.</p>');
    bkBody += viewBackup();
    h += collapsible('backups', 'Backups', 'Datensicherung und automatisches Backup', '<div class="subpanels">' + bkBody + '</div>');
    h += '<div class="foot"><button class="btn pri" type="submit" form="set-form"><svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Speichern</button></div>';
    return h;
  }

  function render() {
    NOW = new Date();
    renderBar();
    if (!loaded) { $('#page').innerHTML = '<div class="empty">Lade …</div>'; return }
    if (view === 'set') captureB();
    if (view !== 'set') { draft = null; fopen = {}; gopen = {}; popen = {}; bdraft = null }
    buildColors();
    $('#page').innerHTML = view === 'pay' ? viewPay() : view === 'set' ? viewSet() : view === 'lager' ? viewLager() : viewList();
  }

  /* ---------- Editor ---------- */
  var MAXP = 30;
  function openEditor(id) {
    var first = id ? orders.filter(function (x) { return x.id === id })[0] : null;
    var ps = first ? platesOf(first) : [];
    var o = first || { name: '', client: '', link: '', path: '', notes: '' };
    var blank = function (like) { return { id: undefined, plate: '', dur: like ? 0 : 120, grams: like ? 0 : 50, mat: like ? like.mat : mats()[0], colors: [], status: 'offen', was: null, start: null } };
    var P = ps.length ? ps.map(function (p) { return { id: p.id, plate: p.plate || '', dur: p.dur, grams: p.grams, mat: p.mat, colors: colorList(p).map(function (c) { return Object.assign({}, c) }), status: p.status === 'pay' ? 'done' : p.status, was: p.status, start: p.start } }) : [blank(null)];
    var bill = first ? first.bill !== false : true, origBill = bill, ready = first ? !!first.ready : false;
    var cur = first ? Math.max(0, ps.indexOf(first)) : 0;
    var h = '<div class="scrim" id="scrim"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><header><h3 id="dt">' + (id ? 'Auftrag bearbeiten' : 'Neuer Auftrag') + '</h3><button class="x" id="dlg-x" aria-label="Schließen"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<form id="ed" novalidate><div class="field"><label for="f-name">Auftrag</label><input class="inp" id="f-name" value="' + esc(o.name) + '" placeholder="z. B. Stiftebox groß" required></div>' +
      '<div class="field"><label for="f-client">Auftraggeber</label><div class="clrow"><input class="inp" id="f-client" value="' + esc(o.client) + '" placeholder="Name" required><button type="button" class="eurbtn" id="f-bill" aria-pressed="' + bill + '" title="Wird abgerechnet" aria-label="Wird abgerechnet"><span>€</span></button></div></div>' +
      '<div class="field full"><label for="f-link">Link zum Objekt</label><input class="inp" id="f-link" type="url" value="' + esc(o.link) + '" placeholder="https://www.printables.com/…"></div>' +
      '<div class="field full"><label for="f-path">Pfad zur Datei</label><div class="clrow"><input class="inp" id="f-path" value="' + esc(o.path || '') + '" placeholder="W:\\Aufträge\\Objekt1.3mf" autocomplete="off"><button type="button" class="readybtn" id="f-ready" aria-pressed="' + ready + '" title="Druckdatei ist fertig bearbeitet"><svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Druckbereit</button></div></div>' +
      '<div class="field full"><label>Druckplatten</label><div class="pbar" id="pbar"></div></div>' +
      '<div class="full row3" style="grid-template-columns:1fr 1fr"><div class="field"><label for="f-dur">Dauer</label><div class="unit"><input class="inp num" id="f-dur" inputmode="numeric" placeholder="05:41"><i>Std:Min</i></div></div>' +
      '<div class="field"><label for="f-g">Materialmenge</label><div class="unit"><input class="inp num" id="f-g" inputmode="decimal"><i>Gramm</i></div></div>' +
      '</div>' +
      '<div class="field full"><label>Material</label><div class="matrow"><div class="mats" role="radiogroup" aria-label="Material">' + fams().map(function (f) { return '<label><input type="radio" name="mat" value="' + f.base + '"><span>' + f.base + '</span></label>' }).join('') + '</div><button type="button" class="btn ownbtn" id="f-ownbtn" aria-expanded="false">+ Eigene Farbe</button></div></div>' +
      '<div class="field full" id="color-field"><label>Farbe <span id="color-hint"></span></label><div class="selchips" id="sel-chips"></div><div class="seg ctabs" id="ctabs" role="group" aria-label="Kategorie"></div><div class="cgrid" id="cgrid"></div><div class="ccap" id="ccap"></div>' +
      '<div class="ownc" id="f-own" hidden><input class="inp" id="f-color" placeholder="Eigene Farbe, z. B. Neon-Gelb" maxlength="40" autocomplete="off" aria-label="Eigene Farbe"><button type="button" class="btn" id="f-coloradd">Hinzufügen</button></div></div>' +
      '<div class="field"><label for="f-date">Starttag</label><input class="inp" id="f-date" type="date"></div>' +
      '<div class="field"><label for="f-time">Startzeit</label><input class="inp" id="f-time" type="time"></div>' +
      '<div class="field full" id="st-field"><label>Status dieser Platte</label><div class="stat">' + Object.keys(STATUS).filter(function (k) { return k !== 'pay' }).map(function (k) { return '<button type="button" data-st="' + k + '" class="' + STATUS[k][1] + '" aria-pressed="false">' + STATUS[k][0] + '</button>' }).join('') + '</div><span class="note">Bei „Fehlerhaft“ wird automatisch eine neue offene Platte angelegt.</span></div>' +
      '<div class="full calc" id="calc"></div>' +
      '<div class="full calc total" id="ptotal" hidden></div>' +
      '<div class="field full"><label for="f-notes">Info / Notizen</label><textarea class="inp notes" id="f-notes" rows="4" maxlength="2000" placeholder="Notizen zu diesem Auftrag, z. B. Wünsche, Einstellungen, Abholung …">' + esc(o.notes || '') + '</textarea></div>' +
      '<div class="full acts">' + (id ? '<button type="button" class="btn danger" id="f-del">Auftrag löschen</button>' : '') + '<span class="spacer"></span><button type="button" class="btn" id="f-cancel">Abbrechen</button><button type="submit" class="btn pri">' + (id ? 'Speichern' : 'Auftrag anlegen') + '</button></div></form></div></div>';
    $('#modal').innerHTML = h;
    var form = $('#ed'), st = 'offen', sel = [], ctab = 0, variant = null;
    var curBase = function () { return (form.querySelector('input[name=mat]:checked') || {}).value || fams()[0].base };
    var effMat = function () { return variant || curBase() };
    function read() {
      var dm = /^(\d{1,3}):(\d{2})$/.exec($('#f-dur').value.trim());
      return { dur: dm ? (+dm[1]) * 60 + (+dm[2]) : 0, grams: parseFloat(($('#f-g').value || '0').replace(',', '.')) || 0, mat: effMat() };
    }
    function startOf() { var d = $('#f-date').value, t = $('#f-time').value; if (!d || !t) return null; var s = new Date(d + 'T' + t); return isNaN(s) ? null : s }
    function storePlate() {
      var pl = P[cur], r = read();
      pl.dur = r.dur; pl.grams = r.grams; pl.mat = r.mat; pl.status = st; pl.start = startOf(); pl.colors = sel;
    }
    function calc() {
      var r = read(), p = parts(r), e = '';
      var s = startOf();
      if (s) { var en = new Date(s.getTime() + r.dur * 60000); e = '<div class="note full" style="grid-column:1/-1">Fertig am ' + day(en) + ' um ' + clock(en) + ' Uhr</div>' }
      $('#calc').innerHTML = '<div>Strom (' + hhmm(r.dur) + ' h × ' + dec((settings.watts || {})[r.mat] || 0) + ' W × ' + dec(settings.kwh) + ' €/kWh)</div><div class="num">' + eur(p.strom) + '</div>' +
        '<div>' + matLabel(r.mat) + ' (' + Math.round(r.grams * 10) / 10 + ' g × ' + String(settings.prices[r.mat]).replace('.', ',') + ' €/kg)</div><div class="num">' + eur(p.mat) + '</div>' +
        '<div class="sum">' + (P.length > 1 ? 'Kosten Platte ' + (cur + 1) : 'Kosten') + '</div><div class="sum num">' + eur(p.sum) + '</div>' + e;
      var tot = $('#ptotal'); tot.hidden = P.length < 2;
      if (P.length > 1) {
        var sum = P.reduce(function (a, pl, i) { return a + parts(i === cur ? r : pl).sum }, 0);
        tot.innerHTML = '<div class="sum">Gesamtkosten Auftrag (' + P.length + ' Platten)</div><div class="sum num">' + eur(sum) + '</div>';
      }
    }
    var tabsNow = function () {
      var f = famOf(curBase()), tabs = tabsFor(f);
      if (!CAT[f.base]) return tabs;
      var out = [];
      tabs.forEach(function (tb) {
        if (!tb.cat) { out.push(tb); return }
        var items = tb.items.filter(function (it) { return rec(invKey(f.base, tb.t, it)).s });
        if (items.length) out.push(Object.assign({}, tb, { items: items }));
      });
      return out.length ? out : [{ t: '', label: '–', items: [], mat: null, empty: true }];
    };
    function initTab() {
      var tb = tabsNow(), i = -1;
      if (sel.length) i = tb.findIndex(function (x) { return x.t === sel[0].t });
      if (i < 0 && variant) i = tb.findIndex(function (x) { return x.mat === variant });
      ctab = i < 0 ? 0 : i;
    }
    var same = function (a, b) { return a.n === b.n && (a.c || '') === (b.c || '') && (a.t || '') === (b.t || '') };
    var CAP0 = '';
    function renderColors() {
      var cats = tabsNow(); if (ctab >= cats.length) ctab = 0;
      var cat = cats[ctab];
      $('#sel-chips').innerHTML = sel.length ? sel.map(function (c, i) {
        return '<span class="selchip" title="' + esc(colorLabel(c)) + '">' + (c.h ? '<i class="cdot" style="background:' + c.h + '"></i>' : '') + '<span class="lbl">' + esc(colorLabel(c)) + '</span><button type="button" data-cdel="' + i + '" aria-label="' + esc(colorLabel(c)) + ' entfernen">×</button></span>';
      }).join('') : '';
      $('#ctabs').hidden = cats.length < 2;
      $('#ctabs').innerHTML = cats.map(function (k, i) { return '<button type="button" data-ctab="' + i + '" aria-pressed="' + (i === ctab) + '">' + k.label + '</button>' }).join('');
      $('#cgrid').innerHTML = cat.items.map(function (it, i) {
        var on = sel.some(function (s) { return same(s, { n: it.n, c: it.c, t: cat.t }) }), lb = colorLabel({ n: it.n, c: it.c, t: cat.t });
        return '<button type="button" class="ctile" data-cpick="' + i + '" data-lbl="' + esc(lb) + '" title="' + esc(lb) + '" aria-label="' + esc(lb) + '" aria-pressed="' + on + '"><i class="cdot big" style="background:' + it.h + '"></i></button>';
      }).join('');
      $('#ccap').textContent = cat.empty ? 'Keine Farbe dieses Materials auf Lager. Trage den Bestand unter „Lager“ ein oder füge über „+ Eigene Farbe“ eine eigene Farbe hinzu.' : CAP0;
      $('#color-hint').textContent = '';
    }
    function renderBar() {
      $('#pbar').innerHTML = '<div class="seg ptabs" role="group" aria-label="Platten">' + P.map(function (pl, i) { return '<button type="button" data-pi="' + i + '" aria-pressed="' + (i === cur) + '">Platte ' + (i + 1) + '</button>' }).join('') + '</div>' +
        (P.length < MAXP ? '<button type="button" class="btn sm" id="p-add">+ Platte</button>' : '') +
        (P.length > 1 ? '<button type="button" class="btn sm" id="p-del">Platte ' + (cur + 1) + ' entfernen</button>' : '');
    }
    function loadPlate(i) {
      cur = i; var pl = P[i], fam = famOf(pl.mat);
      $('#f-dur').value = hhmm(pl.dur); $('#f-g').value = String(pl.grams).replace('.', ',');
      form.querySelectorAll('input[name=mat]').forEach(function (r) { r.checked = r.value === fam.base });
      variant = fam.variants.some(function (v) { return v.name === pl.mat }) ? pl.mat : null;
      sel = pl.colors; initTab();
      $('#f-date').value = pl.start ? pl.start.getFullYear() + '-' + pad(pl.start.getMonth() + 1) + '-' + pad(pl.start.getDate()) : '';
      $('#f-time').value = pl.start ? clock(pl.start) : '';
      st = pl.status;
      form.querySelectorAll('[data-st]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.st === st) });
      $('#st-field').hidden = !pl.id;
      $('#f-color').value = ''; $('#f-own').hidden = true; $('#f-ownbtn').setAttribute('aria-expanded', 'false');
      renderBar(); renderColors(); calc();
    }
    function addOwn() {
      var n = $('#f-color').value.trim(); if (!n) return;
      if (sel.length >= 8) { toast('Maximal 8 Farben'); return }
      sel.push({ n: n, c: '', h: COLORS[n.toLowerCase()] || '', t: '' }); $('#f-color').value = ''; $('#f-own').hidden = true; $('#f-ownbtn').setAttribute('aria-expanded', 'false'); renderColors();
    }
    loadPlate(cur);
    form.addEventListener('input', function (ev) {
      calc();
      if (ev.target.name === 'mat') { variant = null; ctab = 0; renderColors(); calc() }
    });
    var cap = function (ev) { var t = ev.target.closest && ev.target.closest('.ctile'); if (t) $('#ccap').textContent = t.dataset.lbl };
    form.addEventListener('mouseover', cap); form.addEventListener('focusin', cap);
    form.addEventListener('mouseout', function (ev) { if (ev.target.closest && ev.target.closest('.ctile')) $('#ccap').textContent = CAP0 });
    form.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.id === 'f-color') { ev.preventDefault(); addOwn() } });
    form.addEventListener('click', function (ev) {
      var cp = ev.target.closest('[data-cpick]');
      if (cp) {
        var cat = tabsNow()[ctab], it = cat.items[+cp.dataset.cpick], c = { n: it.n, c: it.c, h: it.h, t: cat.t };
        var ix = sel.findIndex(function (s) { return same(s, c) });
        if (ix >= 0) sel.splice(ix, 1); else if (sel.length >= 8) toast('Maximal 8 Farben'); else { sel.push(c); variant = cat.mat }
        renderColors(); calc(); $('#ccap').textContent = cp.dataset.lbl;
      }
      var cd = ev.target.closest('[data-cdel]'); if (cd) { sel.splice(+cd.dataset.cdel, 1); renderColors(); calc() }
      var ct = ev.target.closest('[data-ctab]'); if (ct) { ctab = +ct.dataset.ctab; renderColors() }
      if (ev.target.closest('#f-coloradd')) addOwn();
      if (ev.target.closest('#f-ownbtn')) { var ow = $('#f-own'); ow.hidden = !ow.hidden; $('#f-ownbtn').setAttribute('aria-expanded', String(!ow.hidden)); if (!ow.hidden) $('#f-color').focus() }
      var bl = ev.target.closest('#f-bill'); if (bl) { bill = !bill; bl.setAttribute('aria-pressed', String(bill)); bl.title = bill ? 'Wird abgerechnet' : 'Wird nicht abgerechnet'; toast(bill ? 'Wird abgerechnet: Fertige Platten kommen in „Offene Zahlungen“' : 'Wird nicht abgerechnet') }
      var rb = ev.target.closest('#f-ready'); if (rb) { ready = !ready; rb.setAttribute('aria-pressed', String(ready)) }
      var pi = ev.target.closest('[data-pi]'); if (pi && +pi.dataset.pi !== cur) { storePlate(); loadPlate(+pi.dataset.pi) }
      if (ev.target.closest('#p-add')) { storePlate(); P.push(blank(P[cur])); loadPlate(P.length - 1) }
      if (ev.target.closest('#p-del') && P.length > 1) { P.splice(cur, 1); loadPlate(Math.min(cur, P.length - 1)) }
      var s = ev.target.closest('[data-st]');
      if (s) { st = s.dataset.st; form.querySelectorAll('[data-st]').forEach(function (x) { x.setAttribute('aria-pressed', x === s) }) }
    });
    var close = function () { $('#modal').innerHTML = '' };
    $('#dlg-x').onclick = close; $('#f-cancel').onclick = close;
    $('#scrim').addEventListener('mousedown', function (ev) { if (ev.target.id === 'scrim') close() });
    if (id) $('#f-del').onclick = function () {
      if (this.dataset.sure !== '1') { this.dataset.sure = '1'; this.textContent = ps.length > 1 ? 'Wirklich alle ' + ps.length + ' Platten löschen?' : 'Wirklich löschen?'; return }
      call('delete_order', { order_id: id }).then(function (ok) { if (ok) { close(); render(); toast('Auftrag gelöscht') } });
    };
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = $('#f-name').value.trim(), client = $('#f-client').value.trim();
      if (!name || !client) { toast('Bitte Auftrag und Auftraggeber ausfüllen'); (name ? $('#f-client') : $('#f-name')).focus(); return }
      if ($('#f-color').value.trim()) addOwn();
      storePlate();
      for (var i = 0; i < P.length; i++) {
        if (!P[i].dur) { if (i !== cur) { loadPlate(i) } toast((P.length > 1 ? 'Platte ' + (i + 1) + ': ' : '') + 'Dauer bitte als Std:Min eingeben, z. B. 05:41'); $('#f-dur').focus(); return }
      }
      var project = { group: first ? gid(first) : undefined, name: name, client: client, link: $('#f-link').value.trim(), path: $('#f-path').value.trim(), notes: $('#f-notes').value.trim(), plates: P.map(function (pl) { var q = Object.assign({}, pl); if (q.status === 'done') q.status = !bill ? 'done' : (pl.was === 'done' && origBill) ? 'done' : 'pay'; return serPlate(q) }), bill: bill, ready: ready };
      var newBad = P.some(function (pl) { return pl.id && pl.status === 'bad' && pl.was !== 'bad' });
      call('save_project', { project: project }).then(function (ok) {
        if (!ok) return;
        close(); view = 'list'; render();
        toast(!id ? (P.length > 1 ? 'Auftrag mit ' + P.length + ' Platten angelegt' : 'Auftrag angelegt') : (newBad ? 'Als fehlerhaft markiert. Neue offene Platte angelegt.' : 'Gespeichert'));
      });
    });
    $('#f-name').focus();
  }

  /* ---------- Events ---------- */
  root.addEventListener('click', function (ev) {
    var t = ev.target;
    var tab = t.closest('.tab'); if (tab) { view = view === tab.dataset.view && view !== 'list' ? 'list' : tab.dataset.view; render(); return }
    if (t.closest('#btn-add')) { openEditor(null); return }
    if (t.closest('#btn-fplus')) { stockDialog('in'); return }
    if (t.closest('#btn-fminus')) { stockDialog('out'); return }
    if (t.closest('#btn-menu')) { host.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true })); return }
    var f = t.closest('[data-f]'); if (f) { filter = f.dataset.f; render(); return }
    var paid = t.closest('[data-paid]');
    if (paid) { var po = orders.filter(function (x) { return x.id === +paid.dataset.paid })[0]; call('save_project', { project: projectPayload(platesOf(po), function (p) { return p.status === 'pay' ? Object.assign({}, p, { status: 'done' }) : p }) }).then(function (ok) { if (ok) toast('„' + po.name + '“ als bezahlt markiert') }); return }
    var pf = t.closest('[data-pf]'); if (pf) { payFilter = pf.dataset.pf === '' ? null : pf.dataset.pf; render(); return }
    var cp = t.closest('[data-copy]'); if (cp) { copyText(cp.dataset.copy); return }
    if (t.closest('a.chip')) return;
    var lt = t.closest('[data-lt]'); if (lt) { lagerTab = (lt.dataset.lt === lagerTab && lt.dataset.lt !== 'reorder') ? '' : lt.dataset.lt; render(); return }
    var ls = t.closest('[data-ls]'); if (ls) { lagerSub[lagerTab] = ls.dataset.ls; render(); return }
    if (t.closest('[data-cadd]')) { colorDialog(null); return }
    var ied = t.closest('[data-iedit]'); if (ied) { colorDialog(ied.closest('.irow').dataset.k); return }
    var iv = t.closest('[data-inv]');
    if (iv) {
      var rowEl = iv.closest('.irow'), what = iv.dataset.inv;
      invChange(rowEl.dataset.k, function (r) {
        if (what === 's1') { r.s = true; if (!r.q) r.q = 1 } else if (what === 's0') r.s = false;
        else if (what === 'r1') r.r = true; else if (what === 'r0') r.r = false;
        else if (what === 'q+') { r.q = Math.min(9999, r.q + 1); if (r.q === 1) r.s = true } else if (what === 'q-') { r.q = Math.max(0, r.q - 1); if (r.q === 0) r.s = false }
      });
      return;
    }
    var bb = t.closest('[data-b]');
    if (bb) { if (!bbusy) bRequest(bb.dataset.b); return }
    var bk = t.closest('[data-bk]');
    if (bk) {
      var kind = bk.dataset.bk;
      if (kind === 'export') exportBackup();
      else if (kind === 'import') $('#imp-file').click();
      else if (kind === 'copy') { copyText(JSON.stringify(backupData(), null, 2), 'Backup in die Zwischenablage kopiert'); }
      else if (kind === 'paste') {
        if (!navigator.clipboard || !navigator.clipboard.readText) { toast('Zwischenablage kann hier nicht gelesen werden'); return }
        navigator.clipboard.readText().then(function (t2) { importDialog(t2, '') }, function () { toast('Zwischenablage konnte nicht gelesen werden') });
      }
      return;
    }
    var fsg = t.closest('[data-fsug]');
    if (fsg) {
      capture(); var bn = fsg.dataset.fsug.split('-')[0], bp = draft.prices.filter(function (x) { return x[0] === bn })[0];
      draft.newf = { name: fsg.dataset.fsug, price: bp ? bp[1] : '', watt: bp ? bp[2] : '' }; fopen.__new = true; render();
      var pn = $('#n-price'); if (pn) { pn.focus(); pn.select() } return;
    }
    var pt = t.closest('[data-ptoggle]'); if (pt) { captureB(); capture(); popen[pt.dataset.ptoggle] = !popen[pt.dataset.ptoggle]; render(); return }
    var gt = t.closest('[data-gtoggle]'); if (gt) { capture(); gopen[gt.dataset.gtoggle] = !gopen[gt.dataset.gtoggle]; render(); return }
    var ft = t.closest('[data-ftoggle]');
    if (ft) { capture(); var key = ft.dataset.ftoggle === 'new' ? '__new' : draft.prices[+ft.dataset.ftoggle][0]; fopen[key] = !fopen[key]; render(); return }
    var fd = t.closest('[data-fdel]');
    if (fd) {
      capture();
      var fi = +fd.dataset.fdel, fn = draft.prices[fi][0], used = usedBy(fn);
      if (used) { toast('„' + fn + '“ wird noch von ' + used + ' Aufträgen verwendet'); return }
      if (draft.prices.length <= 1) { toast('Mindestens ein Filament muss bleiben'); return }
      delete fopen[fn]; draft.prices.splice(fi, 1); render(); return;
    }
    if (t.closest('[data-fadd]')) { addFilament(); return }
    var row = t.closest('.row'); if (row) openEditor(+row.dataset.id);
  });
  var onKey = function (ev) { if (ev.key === 'Escape') $('#modal').innerHTML = '' };
  window.addEventListener('keydown', onKey);
  root.addEventListener('input', function (ev) {
    if (ev.target.id !== 'lq') return;
    var pos = ev.target.selectionStart; lagerQ = ev.target.value; render();
    var el = $('#lq'); if (el) { el.focus(); try { el.setSelectionRange(pos, pos) } catch (e) {} }
  });
  root.addEventListener('change', function (ev) {
    if (ev.target.dataset && ev.target.dataset.iq !== undefined) {
      var n = parseInt(String(ev.target.value).replace(/\D/g, ''), 10) || 0, k = ev.target.closest('.irow').dataset.k;
      invChange(k, function (r) { r.q = Math.min(9999, n); if (r.q > 0 && !rec(k).q) r.s = true; if (r.q === 0) r.s = false });
      return;
    }
    if (ev.target.id === 'b-tls') { captureB(); render(); return }
    if (ev.target.id !== 'imp-file') return;
    var f = ev.target.files && ev.target.files[0]; if (!f) return;
    if (f.size > 5 * 1024 * 1024) { toast('Datei ist zu groß'); ev.target.value = ''; return }
    var rd = new FileReader();
    rd.onload = function () { importDialog(String(rd.result), f.name) };
    rd.readAsText(f); ev.target.value = '';
  });
  root.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('row')) { ev.preventDefault(); openEditor(+ev.target.dataset.id) }
    if (ev.key === 'Enter' && (ev.target.id === 'n-name' || ev.target.id === 'n-price' || ev.target.id === 'n-watt')) { ev.preventDefault(); addFilament() }
  });
  root.addEventListener('submit', function (ev) {
    if (ev.target.id !== 'set-form') return;
    ev.preventDefault();
    capture();
    var next = { kwh: num(draft.kwh), prices: {}, watts: {} };
    if (isNaN(next.kwh) || next.kwh < 0) { toast('Bitte einen gültigen Strompreis pro kWh eingeben'); return }
    for (var i = 0; i < draft.prices.length; i++) {
      var v = num(draft.prices[i][1]);
      if (isNaN(v) || v < 0) { toast('Ungültiger Preis bei „' + draft.prices[i][0] + '“'); return }
      var w = num(draft.prices[i][2]);
      if (isNaN(w) || w < 0) { toast('Ungültige Watt-Zahl bei „' + draft.prices[i][0] + '“'); return }
      next.prices[draft.prices[i][0]] = v; next.watts[draft.prices[i][0]] = w;
    }
    call('save_settings', { settings: next }).then(function (ok) { if (ok) { draft = null; render(); toast('Einstellungen gespeichert') } });
  });
  setInterval(function () { if (loaded && view === 'list' && !$('#modal').innerHTML) render() }, 60000);
  render();
  return {
    reload: function () { return api({ type: 'druckauftraege/get' }).then(apply).catch(function (e) { toast(e.message || 'Laden fehlgeschlagen') }) },
    destroy: function () { window.removeEventListener('keydown', onKey) }
  };
}

class Base extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    this.classList.toggle("dark", !!(hass.themes && hass.themes.darkMode));
    if (first) this._start();
  }
  _start() {
    this.shadowRoot.innerHTML = `<style>${CSS}</style>${HEADER}<main class="page" id="page"></main><div id="modal"></div><div class="toast" id="toast" role="status"></div>`;
    this._app = init(this.shadowRoot, (msg) => this._hass.callWS(msg), this);
    this._app.reload();
    this._hass.connection
      .subscribeEvents(() => this._app.reload(), "druckauftraege_updated")
      .then((unsub) => (this._unsub = unsub))
      .catch(() => {});
  }
  disconnectedCallback() {
    if (this._unsub) this._unsub();
    if (this._app) this._app.destroy();
    this._unsub = this._app = null;
    this._hass = null;
  }
}

/* Seitenleisten-Panel */
class DruckauftraegePanel extends Base {
  set narrow(value) { this.classList.toggle("narrow", !!value); }
  set panel(_) {}
  set route(_) {}
}

/* Dashboard-Karte: type: custom:druckauftraege-card */
class DruckauftraegeCard extends Base {
  connectedCallback() {
    this.classList.add("card");
  }
  setConfig(config) {
    this.classList.add("card");
    this._config = config || {};
    const h = parseInt(this._config.max_height, 10);
    this.classList.toggle("scroll", h > 0);
    this.style.maxHeight = h > 0 ? h + "px" : "";
  }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  static getStubConfig() { return {}; }
}

if (!customElements.get("druckauftraege-panel")) customElements.define("druckauftraege-panel", DruckauftraegePanel);
if (!customElements.get("druckauftraege-card")) customElements.define("druckauftraege-card", DruckauftraegeCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "druckauftraege-card")) {
  window.customCards.push({
    type: "druckauftraege-card",
    name: "Druckaufträge",
    description: "Auftragsliste, offene Zahlungen und Einstellungen für den 3D-Drucker",
    preview: false,
  });
}
