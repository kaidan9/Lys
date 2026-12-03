/* LYS V208 — correctif du défilement et finitions du dossier immersif de la Révolution française.
   À charger après script.js. Ne remplace aucun fichier principal du site. */
(() => {
  'use strict';
  if (window.__LYS_V208_CORRECTIONS__) return;
  window.__LYS_V208_CORRECTIONS__ = true;

  const STYLE_ID = 'lys-v208-corrections-style';
  const HIGH_RES_NAPOLEON = 'https://upload.wikimedia.org/wikipedia/commons/4/44/Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg';
  const HIGH_RES_NAPOLEON_PAGE = 'https://commons.wikimedia.org/wiki/File:Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg';
  const LOW_RES_PATTERN = /Bonaparte(?:_|%20|\s)+in(?:_|%20|\s)+the(?:_|%20|\s)+18(?:_|%20|\s)+brumaire\.jpg/i;

  const css = `
/* ===== LYS V208 · Défilement unique et finitions du dossier Révolution française ===== */
#modal .reader.reader-revolution-mode .rev-scroll-progress{display:none!important}
#modal:has(.reader.reader-revolution-mode){overflow-x:hidden!important}
#modal .reader.reader-revolution-mode #reader{overflow-x:hidden!important}
#modal:has(.reader.reader-revolution-mode){scrollbar-width:none!important;-ms-overflow-style:none!important}
#modal:has(.reader.reader-revolution-mode)::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}
#modal .reader.reader-revolution-mode #reader{scrollbar-width:none!important;-ms-overflow-style:none!important}
#modal .reader.reader-revolution-mode #reader::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}

/* Une couverture ouverte et respirante : dates, titre et accroche ne sont plus tassés. */
#modal .reader.reader-revolution-mode .rev-cover{
  border-radius:0!important;border-top-right-radius:0!important;border-bottom-right-radius:0!important;
  border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;
  padding-top:clamp(72px,10vh,132px)!important;padding-bottom:clamp(58px,8vh,104px)!important;
}
#modal .reader.reader-revolution-mode .rev-cover-copy{gap:0!important}
#modal .reader.reader-revolution-mode .rev-cover-topline{
  display:flex!important;flex-wrap:wrap!important;align-items:center!important;
  gap:12px clamp(24px,3vw,48px)!important;margin:0 0 clamp(34px,5vh,58px)!important;
}
#modal .reader.reader-revolution-mode .rev-cover-topline span{
  display:inline-block!important;padding:0!important;margin:0!important;border:0!important;
  border-radius:0!important;background:transparent!important;box-shadow:none!important;
}
#modal .reader.reader-revolution-mode .rev-cover-era{
  display:block!important;width:max-content!important;max-width:100%!important;
  margin:0 0 25px!important;padding:0!important;border:0!important;border-radius:0!important;
  background:transparent!important;box-shadow:none!important;
  font-size:clamp(31px,4.2vw,58px)!important;line-height:1!important;letter-spacing:.045em!important;
}
#modal .reader.reader-revolution-mode .rev-cover-era i{padding:0 10px!important;font-style:normal!important;color:#c5a16e!important}
#modal .reader.reader-revolution-mode .rev-cover h2{margin:0 0 28px!important;max-width:980px!important}
#modal .reader.reader-revolution-mode .rev-cover-deck{
  margin:0 0 32px!important;max-width:680px!important;
  font-size:clamp(15px,1.25vw,18px)!important;line-height:1.9!important;
}
#modal .reader.reader-revolution-mode .rev-cover-bottomline{
  display:flex!important;flex-wrap:wrap!important;gap:12px 25px!important;
  width:min(100%,680px)!important;margin-top:8px!important;padding-top:20px!important;
  border-top:1px solid rgba(223,195,153,.36)!important;border-radius:0!important;
}

/* Le bandeau d'introduction et les dates deviennent une vraie séquence de lecture. */
#modal .reader.reader-revolution-mode .rev-paper{border-radius:0!important}
#modal .reader.reader-revolution-mode .rev-editorial-intro{
  width:min(1500px,100%)!important;max-width:1500px!important;
  margin:0 auto!important;padding:clamp(78px,11vh,142px) clamp(26px,7vw,112px) 55px!important;
  border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;
  display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(280px,.85fr)!important;
  gap:clamp(34px,6vw,96px)!important;align-items:end!important;
}
#modal .reader.reader-revolution-mode .rev-editorial-intro .rev-section-label{
  display:block!important;width:max-content!important;max-width:100%!important;
  padding:0!important;margin:0 0 23px!important;border:0!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;
  color:#c6a16c!important;font-size:9px!important;line-height:1.5!important;letter-spacing:.24em!important;
}
#modal .reader.reader-revolution-mode .rev-editorial-intro h3{
  max-width:900px!important;margin:0!important;
  font-size:clamp(39px,5.1vw,72px)!important;line-height:.98!important;letter-spacing:-.025em!important;
}
#modal .reader.reader-revolution-mode .rev-editorial-intro>p{
  max-width:640px!important;margin:0 0 4px!important;
  font-size:clamp(13px,.98vw,15px)!important;line-height:2!important;color:#c5cbd2!important;
}
#modal .reader.reader-revolution-mode .rev-timeline{
  display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;
  gap:clamp(15px,2.1vw,30px)!important;width:min(1500px,100%)!important;max-width:1500px!important;
  margin:0 auto clamp(86px,11vh,140px)!important;padding:25px clamp(26px,7vw,112px) 28px!important;
  border:0!important;border-top:1px solid rgba(194,161,116,.42)!important;
  border-bottom:1px solid rgba(194,161,116,.22)!important;border-radius:0!important;
  background:transparent!important;box-shadow:none!important;
}
#modal .reader.reader-revolution-mode .rev-timeline>div{
  min-width:0!important;padding:5px 0!important;margin:0!important;border:0!important;
  border-radius:0!important;background:transparent!important;box-shadow:none!important;
}
#modal .reader.reader-revolution-mode .rev-timeline b{
  display:block!important;margin:0 0 9px!important;color:#d4b47e!important;
  font-size:10px!important;line-height:1.4!important;letter-spacing:.08em!important;
}
#modal .reader.reader-revolution-mode .rev-timeline span{
  display:block!important;margin:0!important;color:#c3cbd3!important;
  font-size:12px!important;line-height:1.55!important;
}

/* Le texte de contexte sous chaque paragraphe : plus de longue barre bleue verticale. */
#modal .reader.reader-revolution-mode .rev-chapter-copy .rev-chapter-context{
  display:block!important;max-width:720px!important;margin:28px 0 0!important;padding:17px 0 0!important;
  border:0!important;border-top:1px solid rgba(201,169,119,.34)!important;
  border-left:0!important;border-radius:0!important;background:transparent!important;
  color:#b8c2cd!important;font-size:12px!important;line-height:1.9!important;
  box-shadow:none!important;
}

/* Sources des illustrations : pleine largeur, grille propre et liens qui ne débordent pas. */
#modal .reader.reader-revolution-mode .rev-illustration-sources{
  display:block!important;box-sizing:border-box!important;width:100vw!important;max-width:100vw!important;
  margin:0!important;padding:clamp(68px,9vh,112px) clamp(26px,7vw,112px) clamp(76px,10vh,130px)!important;
  border:0!important;border-top:1px solid rgba(194,161,116,.25)!important;border-radius:0!important;
  background:linear-gradient(180deg,rgba(8,19,32,.48),rgba(7,16,27,.98))!important;
  overflow:visible!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources>.rev-illustration-sources-inner,
#modal .reader.reader-revolution-mode .rev-illustration-sources>div{
  box-sizing:border-box!important;width:100%!important;max-width:1500px!important;
  margin-left:auto!important;margin-right:auto!important;min-width:0!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources .rev-section-label{
  display:block!important;margin:0 0 18px!important;padding:0!important;
  border:0!important;border-radius:0!important;background:none!important;
  color:#c6a16c!important;font-size:9px!important;letter-spacing:.22em!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources h3{
  margin:0 0 17px!important;color:#f0e5d4!important;
  font-size:clamp(34px,4vw,56px)!important;line-height:1!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources p{
  max-width:760px!important;margin:0 0 34px!important;color:#bac4ce!important;
  font-size:13px!important;line-height:1.85!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources>div:not(.rev-illustration-sources-inner),
#modal .reader.reader-revolution-mode .rev-illustration-sources-inner>div{
  display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
  gap:0 30px!important;width:100%!important;max-width:none!important;margin:0!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources a{
  display:flex!important;align-items:flex-start!important;justify-content:space-between!important;
  gap:12px!important;box-sizing:border-box!important;min-width:0!important;width:100%!important;
  padding:14px 0!important;border:0!important;border-top:1px solid rgba(194,161,116,.17)!important;
  border-radius:0!important;background:transparent!important;
  color:#d5c9b8!important;font-size:11px!important;line-height:1.65!important;
  overflow-wrap:anywhere!important;word-break:normal!important;text-decoration:none!important;
}
#modal .reader.reader-revolution-mode .rev-illustration-sources a:hover{color:#fff!important}

/* Le panneau « Les archives de cette histoire » gagne en largeur, en air et en hiérarchie. */
#modal .reader.reader-revolution-mode .rev-source-panel{
  display:block!important;box-sizing:border-box!important;width:100%!important;max-width:none!important;
  margin:0!important;padding:clamp(72px,10vh,126px) clamp(26px,7vw,112px) clamp(90px,12vh,150px)!important;
  border:0!important;border-top:1px solid rgba(194,161,116,.3)!important;border-radius:0!important;
  background:linear-gradient(145deg,#0b1929 0%,#07111d 55%,#0a1725 100%)!important;
  box-shadow:none!important;overflow:visible!important;
}
#modal .reader.reader-revolution-mode .rev-source-heading{
  display:grid!important;grid-template-columns:minmax(0,1fr) minmax(270px,.72fr)!important;
  align-items:end!important;gap:28px clamp(32px,6vw,90px)!important;
  width:100%!important;max-width:1500px!important;margin:0 auto 36px!important;
}
#modal .reader.reader-revolution-mode .rev-source-heading .rev-section-label{
  grid-column:1/-1!important;display:block!important;margin:0 0 1px!important;padding:0!important;
  border:0!important;border-radius:0!important;background:none!important;
  color:#c6a16c!important;font-size:9px!important;letter-spacing:.22em!important;
}
#modal .reader.reader-revolution-mode .rev-source-heading h3{
  margin:0!important;color:#f2e7d7!important;
  font-size:clamp(38px,4.8vw,66px)!important;line-height:.98!important;
}
#modal .reader.reader-revolution-mode .rev-source-heading p{
  max-width:620px!important;margin:0!important;color:#b9c3cf!important;
  font-size:13px!important;line-height:1.9!important;
}
#modal .reader.reader-revolution-mode .rev-source-details{
  display:block!important;box-sizing:border-box!important;width:100%!important;max-width:1500px!important;
  margin:0 auto!important;padding:0!important;border:1px solid rgba(156,180,205,.27)!important;
  border-radius:0!important;background:rgba(255,255,255,.025)!important;box-shadow:none!important;
  overflow:visible!important;
}
#modal .reader.reader-revolution-mode .rev-source-details summary{
  display:flex!important;align-items:center!important;justify-content:space-between!important;gap:18px!important;
  min-height:68px!important;padding:20px 25px!important;border-radius:0!important;
  color:#e4c99c!important;font-size:11px!important;line-height:1.55!important;letter-spacing:.1em!important;
  cursor:pointer!important;list-style:none!important;
}
#modal .reader.reader-revolution-mode .rev-source-details summary::-webkit-details-marker{display:none!important}
#modal .reader.reader-revolution-mode .rev-source-details summary:after{content:'＋';color:#d6b77f;font-size:20px;font-weight:400}
#modal .reader.reader-revolution-mode .rev-source-details[open] summary:after{content:'−'}
#modal .reader.reader-revolution-mode .rev-source-list{
  display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
  gap:0 28px!important;box-sizing:border-box!important;width:100%!important;
  padding:0 25px 24px!important;margin:0!important;
}
#modal .reader.reader-revolution-mode .rev-source-list a{
  display:flex!important;align-items:flex-start!important;justify-content:space-between!important;
  gap:10px!important;min-width:0!important;width:100%!important;box-sizing:border-box!important;
  padding:15px 0!important;border:0!important;border-top:1px solid rgba(148,173,201,.17)!important;
  border-radius:0!important;background:transparent!important;color:#cbd5df!important;
  font-size:11px!important;line-height:1.65!important;overflow-wrap:anywhere!important;
}
#modal .reader.reader-revolution-mode .rev-source-list a span{flex:0 0 auto;color:#d5b77f!important}
#modal .reader.reader-revolution-mode .rev-credits{
  max-width:1500px!important;margin:24px auto 0!important;color:#99a7b7!important;
  font-size:10px!important;line-height:1.8!important;
}

/* Une illustration très basse définition ne doit plus être agrandie dans le dossier. */
#modal .reader.reader-revolution-mode .rev-scene-image{image-rendering:auto!important}

/* Barre de défilement personnalisée et réellement synchronisée, remplaçant l'ascenseur muet. */
#modal .lys-v207-progress-rail{
  position:fixed!important;z-index:100001!important;top:104px!important;right:17px!important;bottom:84px!important;
  display:flex!important;align-items:stretch!important;justify-content:center!important;
  width:24px!important;padding:0!important;border:0!important;border-radius:0!important;
  background:transparent!important;cursor:pointer!important;touch-action:none!important;
  opacity:.88!important;transition:opacity .2s ease!important;
}
#modal .lys-v207-progress-rail:hover{opacity:1!important}
#modal .lys-v207-progress-rail[hidden]{display:none!important}
#modal .lys-v207-progress-track{
  position:absolute!important;top:0!important;bottom:0!important;left:11px!important;width:2px!important;
  border:0!important;border-radius:0!important;background:rgba(213,190,155,.22)!important;
}
#modal .lys-v207-progress-thumb{
  position:absolute!important;top:0!important;left:8px!important;width:8px!important;height:48px!important;
  border:1px solid rgba(239,219,185,.88)!important;border-radius:7px!important;
  background:linear-gradient(180deg,#ead4ae,#b38a52)!important;
  box-shadow:0 0 14px rgba(206,166,103,.26)!important;transform:translateY(0);pointer-events:none!important;
}
#modal .lys-v207-progress-label{
  position:absolute!important;right:29px!important;top:0!important;color:rgba(225,206,176,.65)!important;
  font:700 8px/1.2 "DM Sans",sans-serif!important;letter-spacing:.12em!important;
  white-space:nowrap!important;writing-mode:vertical-rl!important;transform:rotate(180deg)!important;
  pointer-events:none!important;
}
#modal .lys-v207-progress-rail:focus-visible{outline:1px solid #d5b77f!important;outline-offset:4px!important}
@media(max-width:900px){
  #modal .reader.reader-revolution-mode .rev-editorial-intro{grid-template-columns:1fr!important;gap:24px!important;padding-top:68px!important}
  #modal .reader.reader-revolution-mode .rev-timeline{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:18px 22px!important}
  #modal .reader.reader-revolution-mode .rev-illustration-sources>div:not(.rev-illustration-sources-inner),
  #modal .reader.reader-revolution-mode .rev-illustration-sources-inner>div,
  #modal .reader.reader-revolution-mode .rev-source-list{grid-template-columns:repeat(2,minmax(0,1fr))!important}
  #modal .reader.reader-revolution-mode .rev-source-heading{grid-template-columns:1fr!important;gap:18px!important}
  #modal .lys-v207-progress-rail{right:7px!important;width:18px!important}
  #modal .lys-v207-progress-track{left:8px!important}
  #modal .lys-v207-progress-thumb{left:5px!important}
}
@media(max-width:600px){
  #modal .reader.reader-revolution-mode .rev-cover{padding-top:72px!important;padding-bottom:46px!important}
  #modal .reader.reader-revolution-mode .rev-cover-topline{margin-bottom:28px!important}
  #modal .reader.reader-revolution-mode .rev-cover-era{margin-bottom:19px!important}
  #modal .reader.reader-revolution-mode .rev-cover h2{margin-bottom:20px!important}
  #modal .reader.reader-revolution-mode .rev-editorial-intro{padding:55px 20px 32px!important}
  #modal .reader.reader-revolution-mode .rev-timeline{grid-template-columns:repeat(2,minmax(0,1fr))!important;padding:20px 20px 36px!important;margin-bottom:54px!important}
  #modal .reader.reader-revolution-mode .rev-illustration-sources{left:50%!important;transform:translateX(-50%)!important;width:100vw!important;max-width:100vw!important;padding:54px 20px 66px!important}
  #modal .reader.reader-revolution-mode .rev-illustration-sources>div:not(.rev-illustration-sources-inner),
  #modal .reader.reader-revolution-mode .rev-illustration-sources-inner>div,
  #modal .reader.reader-revolution-mode .rev-source-list{grid-template-columns:1fr!important}
  #modal .reader.reader-revolution-mode .rev-source-panel{padding:58px 20px 78px!important}
  #modal .reader.reader-revolution-mode .rev-source-heading{margin-bottom:25px!important}
  #modal .reader.reader-revolution-mode .rev-source-details summary{padding:16px 15px!important}
  #modal .reader.reader-revolution-mode .rev-source-list{padding:0 15px 18px!important}
  #modal .lys-v207-progress-rail{top:85px!important;bottom:60px!important;right:3px!important;width:14px!important}
  #modal .lys-v207-progress-track{left:6px!important}
  #modal .lys-v207-progress-thumb{left:3px!important;width:7px!important}
  #modal .lys-v207-progress-label{display:none!important}
}
@media(prefers-reduced-motion:reduce){
  #modal .lys-v207-progress-thumb{transition:none!important}
}

/* ===== LYS V208 · correction du véritable conteneur de défilement ===== */
/* Le document et le corps restent immobiles pendant que #modal est l'unique scroller. */
html.lys-v208-revolution-open,
body.lys-v208-revolution-open{
  height:100%!important;overflow:hidden!important;overscroll-behavior:none!important;
}
#modal:has(.reader.reader-revolution-mode){
  overflow-x:hidden!important;overflow-y:auto!important;
  scrollbar-width:none!important;-ms-overflow-style:none!important;
}
#modal:has(.reader.reader-revolution-mode)::-webkit-scrollbar{
  display:none!important;width:0!important;height:0!important;
}
/* V207 appliquait overflow-x:hidden à #reader. Par la règle CSS des axes,
   cela transformait overflow-y:visible en auto et créait un deuxième scroller invisible. */
#modal .reader.reader-revolution-mode #reader{
  overflow:visible!important;overflow-x:clip!important;overflow-y:visible!important;
  height:auto!important;min-height:100dvh!important;max-height:none!important;
}
#modal .reader.reader-revolution-mode #reader::-webkit-scrollbar{
  display:none!important;width:0!important;height:0!important;
}


/* ===== LYS V212 · respiration typographique et transitions adoucies ===== */
/* Couverture : les dates respirent davantage avant le titre et la ligne de contexte. */
#modal .reader.reader-revolution-mode .rev-cover-copy{
  width:min(1040px,88vw)!important;max-width:1040px!important;
}
#modal .reader.reader-revolution-mode .rev-cover-topline{
  gap:15px clamp(28px,4vw,58px)!important;
  margin:0 0 clamp(42px,6.5vh,76px)!important;
  line-height:1.75!important;
}
#modal .reader.reader-revolution-mode .rev-cover-era{
  display:block!important;width:max-content!important;max-width:100%!important;
  margin:clamp(54px,8vh,94px) 0 clamp(34px,5.2vh,62px)!important;
  padding:0!important;line-height:1.22!important;
  font-size:clamp(38px,4.8vw,66px)!important;letter-spacing:.13em!important;
}
#modal .reader.reader-revolution-mode .rev-cover-era i{
  display:inline-block!important;padding:0 clamp(13px,1.9vw,27px)!important;
}
#modal .reader.reader-revolution-mode .rev-cover h2{
  margin:0 0 clamp(30px,4.2vh,46px)!important;
  line-height:.98!important;
}
#modal .reader.reader-revolution-mode .rev-cover-deck{
  margin:0 0 clamp(28px,4.2vh,44px)!important;
  line-height:1.9!important;
}
#modal .reader.reader-revolution-mode .rev-cover-bottomline{
  margin-top:clamp(10px,2vh,20px)!important;padding-top:clamp(20px,3vh,29px)!important;
  gap:15px 28px!important;line-height:1.75!important;
}

/* Texte de contexte : on retire complètement le trait vertical bleu et son padding. */
#modal .reader.reader-revolution-mode .rev-chapter-copy p.rev-chapter-context{
  display:block!important;box-sizing:border-box!important;
  margin:clamp(28px,3.8vh,42px) 0 0!important;
  padding:17px 0 0!important;
  border:0!important;border-left:0!important;border-inline-start:0!important;
  border-top:1px solid rgba(207,178,132,.25)!important;
  border-radius:0!important;background:none!important;background-image:none!important;
  box-shadow:none!important;color:#d0c3ad!important;
}
#modal .reader.reader-revolution-mode .rev-chapter-copy p.rev-chapter-context::before,
#modal .reader.reader-revolution-mode .rev-chapter-copy p.rev-chapter-context::after{
  display:none!important;content:none!important;border:0!important;background:none!important;
}

/* Les encadrés de chapitre gardent leur transparence, mais leur contour se fond dans le fond. */
#modal .reader.reader-revolution-mode .rev-scrollytelling .rev-chapter-copy{
  box-sizing:border-box!important;
  padding:clamp(22px,2.4vw,34px)!important;
  border:1px solid transparent!important;border-radius:18px!important;
  background:
    linear-gradient(145deg,rgba(13,25,39,.32),rgba(7,15,26,.22)) padding-box,
    linear-gradient(125deg,rgba(224,197,158,.14),rgba(224,197,158,.025) 32%,rgba(224,197,158,.085) 72%,rgba(224,197,158,.018)) border-box!important;
  box-shadow:0 18px 48px rgba(0,0,0,.15),0 0 24px rgba(190,158,115,.025)!important;
  backdrop-filter:blur(7px)!important;
  transition:opacity .55s ease,transform .65s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling .rev-chapter-copy:hover{
  box-shadow:0 20px 52px rgba(0,0,0,.18),0 0 30px rgba(190,158,115,.045)!important;
}
/* Séparation horizontale en dégradé : aucun trait dur d'un bord à l'autre. */
#modal .reader.reader-revolution-mode .rev-scrollytelling .rev-chapter:not(:first-child):not(:nth-child(5n)){
  border-top:0!important;border-bottom:0!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling .rev-chapter:not(:first-child):not(:nth-child(5n))::after{
  content:""!important;position:absolute!important;z-index:2!important;
  top:0!important;left:12%!important;width:76%!important;height:1px!important;
  margin:0!important;padding:0!important;border:0!important;border-radius:0!important;
  background:linear-gradient(90deg,transparent 0%,rgba(215,190,154,.035) 18%,rgba(215,190,154,.16) 50%,rgba(215,190,154,.035) 82%,transparent 100%)!important;
  opacity:.75!important;pointer-events:none!important;
}
@media(max-width:700px){
  #modal .reader.reader-revolution-mode .rev-cover-topline{margin-bottom:38px!important;gap:12px 20px!important}
  #modal .reader.reader-revolution-mode .rev-cover-era{margin:44px 0 29px!important;font-size:clamp(34px,9vw,48px)!important;letter-spacing:.09em!important}
  #modal .reader.reader-revolution-mode .rev-cover-era i{padding:0 9px!important}
  #modal .reader.reader-revolution-mode .rev-cover h2{line-height:1.02!important;margin-bottom:26px!important}
  #modal .reader.reader-revolution-mode .rev-scrollytelling .rev-chapter-copy{padding:20px!important;border-radius:15px!important}
}

/* ===== LYS V213 · normalisation des chapitres multiples de cinq ===== */
/* Anciennes règles de l'ancienne mise en page : elles créaient un panneau photo
   pleine largeur. Le dossier V209 utilise maintenant une seule scène épinglée ;
   les articles n'ont plus de figure locale. Tous les chapitres doivent donc
   conserver exactement la même structure, y compris 05, 10, 15, 20, 25, etc. */
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n){
  position:relative!important;isolation:isolate!important;
  display:flex!important;align-items:center!important;justify-content:flex-start!important;
  width:100%!important;max-width:none!important;min-height:100svh!important;height:auto!important;
  box-sizing:border-box!important;margin:0!important;
  padding:clamp(100px,16vh,180px) clamp(24px,8vw,145px)!important;
  border:0!important;border-radius:0!important;
  background:transparent!important;background-image:none!important;box-shadow:none!important;
  overflow:visible!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n).is-reversed{
  justify-content:flex-end!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n)::after{
  content:""!important;display:block!important;position:absolute!important;z-index:2!important;
  top:0!important;left:12%!important;width:76%!important;height:1px!important;
  margin:0!important;padding:0!important;border:0!important;border-radius:0!important;
  background:linear-gradient(90deg,transparent 0%,rgba(215,190,154,.025) 18%,rgba(215,190,154,.13) 50%,rgba(215,190,154,.025) 82%,transparent 100%)!important;
  opacity:.72!important;pointer-events:none!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n)::before{
  content:attr(data-scene)!important;position:absolute!important;z-index:0!important;
  top:6px!important;bottom:auto!important;left:-.025em!important;right:auto!important;inset:auto!important;
  color:rgba(205,174,129,.055)!important;
  font:500 clamp(105px,17vw,230px)/.8 "Cormorant Garamond",serif!important;
  letter-spacing:-.08em!important;background:none!important;border:0!important;border-radius:0!important;
  opacity:1!important;pointer-events:none!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) > .rev-chapter-copy{
  position:relative!important;z-index:3!important;display:block!important;
  width:min(780px,72vw)!important;max-width:780px!important;min-width:0!important;
  margin:0!important;padding:clamp(22px,2.4vw,34px)!important;
  border:1px solid transparent!important;border-radius:18px!important;
  background:linear-gradient(145deg,rgba(13,25,39,.32),rgba(7,15,26,.22)) padding-box,
             linear-gradient(125deg,rgba(224,197,158,.14),rgba(224,197,158,.025) 32%,rgba(224,197,158,.085) 72%,rgba(224,197,158,.018)) border-box!important;
  box-shadow:0 18px 48px rgba(0,0,0,.15),0 0 24px rgba(190,158,115,.025)!important;
  backdrop-filter:blur(7px)!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n).is-reversed > .rev-chapter-copy{
  margin-left:auto!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-copy h4{
  max-width:780px!important;margin:0 0 25px!important;color:#fff4e5!important;
  font:500 clamp(44px,5.1vw,78px)/.92 "Cormorant Garamond",serif!important;
  letter-spacing:-.025em!important;text-shadow:0 4px 24px rgba(0,0,0,.55)!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-copy p{
  max-width:760px!important;margin:0 0 16px!important;color:#f0ede7!important;
  font:400 clamp(15px,1.12vw,18px)/1.85 "DM Sans",sans-serif!important;text-shadow:0 2px 12px rgba(0,0,0,.84)!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-copy p.rev-chapter-context{
  max-width:700px!important;margin:26px 0 0!important;padding:17px 0 0!important;
  border:0!important;border-top:1px solid rgba(207,178,132,.25)!important;
  color:#d0c3ad!important;font-size:13px!important;line-height:1.8!important;
  background:none!important;box-shadow:none!important;
}
#modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-figure{
  display:none!important;
}
@media(max-width:900px){
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n){
    display:flex!important;min-height:100svh!important;height:auto!important;margin:0!important;
    padding:clamp(92px,14vh,150px) clamp(22px,6vw,48px)!important;
  }
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) > .rev-chapter-copy{
    width:min(780px,88vw)!important;max-width:780px!important;padding:20px!important;
  }
}
@media(max-width:600px){
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n){
    min-height:100svh!important;margin:0!important;padding:88px 18px 96px!important;border-radius:0!important;
  }
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) > .rev-chapter-copy{
    width:100%!important;max-width:100%!important;padding:20px!important;border-radius:15px!important;
  }
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-copy h4{
    font-size:36px!important;line-height:1.02!important;
  }
  #modal .reader.reader-revolution-mode .rev-scrollytelling.is-scrolly-ready .rev-chapters > .rev-chapter:nth-child(5n) .rev-chapter-copy p{
    font-size:11px!important;line-height:1.85!important;
  }
}


`;

  function installStyle(){
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function decodeMaybe(value){
    try { return decodeURIComponent(String(value || '').replace(/\+/g, ' ')); }
    catch (_) { return String(value || ''); }
  }
  function isLowNapoleon(value){
    const raw = String(value || '');
    return LOW_RES_PATTERN.test(raw) || LOW_RES_PATTERN.test(decodeMaybe(raw));
  }
  function replaceLowResNapoleon(root){
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('[data-scene-image]').forEach(node => {
      if (isLowNapoleon(node.getAttribute('data-scene-image'))) {
        node.setAttribute('data-scene-image', HIGH_RES_NAPOLEON);
        node.setAttribute('data-scene-title', 'François Bouchot — Bonaparte au Conseil des Cinq-Cents, 1840');
        node.setAttribute('data-scene-alt', 'Peinture de François Bouchot représentant Bonaparte au Conseil des Cinq-Cents à Saint-Cloud, 10 novembre 1799');
        node.setAttribute('data-scene-link', HIGH_RES_NAPOLEON_PAGE);
      }
    });
    root.querySelectorAll('img[src]').forEach(img => {
      if (isLowNapoleon(img.getAttribute('src'))) {
        img.src = HIGH_RES_NAPOLEON;
        img.alt = 'Peinture de François Bouchot représentant Bonaparte au Conseil des Cinq-Cents à Saint-Cloud, 10 novembre 1799';
        img.removeAttribute('srcset');
      }
    });
    root.querySelectorAll('a[href]').forEach(link => {
      if (isLowNapoleon(link.getAttribute('href'))) {
        link.href = HIGH_RES_NAPOLEON_PAGE;
        if (/Bonaparte et le 18 Brumaire/i.test(link.textContent || '')) {
          link.textContent = 'François Bouchot — Bonaparte au Conseil des Cinq-Cents, 1840 · source et licence ↗';
        }
      }
    });
    root.querySelectorAll('[data-scene-layer]').forEach(img => {
      if (isLowNapoleon(img.getAttribute('src'))) {
        img.src = HIGH_RES_NAPOLEON;
        img.alt = 'Peinture de François Bouchot représentant Bonaparte au Conseil des Cinq-Cents à Saint-Cloud, 10 novembre 1799';
      }
    });
  }

  let scrollRoot = null;
  let rail = null;
  let track = null;
  let thumb = null;
  let label = null;
  let isDragging = false;
  let lastActive = false;
  let raf = 0;

  function getModal(){ return document.getElementById('modal'); }
  function getReader(){ return document.getElementById('reader'); }
  function isRevolutionOpen(){
    const modal = getModal();
    const reader = getReader();
    return !!(modal && reader && !modal.hidden && reader.closest('.reader')?.classList.contains('reader-revolution-mode'));
  }
  function chooseScrollRoot(){
    // V206 construit tout le récit dans #modal. Ne jamais basculer vers #reader
    // ni vers le document : cela dédouble les événements et désynchronise les scènes.
    return getModal();
  }
  function ensureRail(){
    const modal = getModal();
    if (!modal) return false;
    if (!rail || !rail.isConnected) {
      rail = document.createElement('div');
      rail.className = 'lys-v207-progress-rail';
      rail.hidden = true;
      rail.setAttribute('role','scrollbar');
      rail.setAttribute('aria-label','Progression dans le dossier de la Révolution française');
      rail.setAttribute('aria-orientation','vertical');
      rail.setAttribute('aria-valuemin','0');
      rail.setAttribute('aria-valuemax','100');
      rail.setAttribute('tabindex','0');
      rail.innerHTML = '<span class="lys-v207-progress-track"></span><span class="lys-v207-progress-thumb"></span><span class="lys-v207-progress-label">PROGRESSION</span>';
      modal.appendChild(rail);
      track = rail.querySelector('.lys-v207-progress-track');
      thumb = rail.querySelector('.lys-v207-progress-thumb');
      label = rail.querySelector('.lys-v207-progress-label');
      rail.addEventListener('pointerdown', onPointerDown);
      rail.addEventListener('keydown', onRailKeydown);
    }
    return true;
  }
  function readProgress(){
    if (!scrollRoot) return { ratio:0, top:0, max:0, client:0, height:0 };
    const top = Math.max(0, scrollRoot.scrollTop || 0);
    const height = scrollRoot.scrollHeight || 0;
    const client = scrollRoot.clientHeight || window.innerHeight || 1;
    const max = Math.max(0, height - client);
    return { ratio:max ? Math.min(1,top/max) : 0, top, max, client, height };
  }
  function updateRail(){
    raf = 0;
    const active = isRevolutionOpen();
    if (!active) {
      if (rail) rail.hidden = true;
      return;
    }
    if (!ensureRail()) return;
    rail.hidden = false;
    const newRoot = chooseScrollRoot();
    if (newRoot !== scrollRoot) {
      if (scrollRoot) scrollRoot.removeEventListener('scroll', scheduleUpdate);
      scrollRoot = newRoot;
      scrollRoot.addEventListener('scroll', scheduleUpdate, { passive:true });
    }
    const v = readProgress();
    const rect = track.getBoundingClientRect();
    const trackH = Math.max(1, rect.height);
    const thumbH = Math.min(trackH, Math.max(38, trackH * (v.client / Math.max(v.height,1))));
    const travel = Math.max(0, trackH - thumbH);
    const y = travel * v.ratio;
    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translateY(${y}px)`;
    rail.setAttribute('aria-valuenow', String(Math.round(v.ratio * 100)));
    rail.setAttribute('aria-valuetext', `${Math.round(v.ratio * 100)} % du dossier parcouru`);
    if (label) label.textContent = `${String(Math.round(v.ratio * 100)).padStart(2,'0')} %`;
    if (document.activeElement !== rail) rail.title = `Progression : ${Math.round(v.ratio * 100)} % — cliquer ou faire glisser pour naviguer`;
  }
  function scheduleUpdate(){ if (!raf) raf = requestAnimationFrame(updateRail); }
  function setScrollFromPointer(clientY){
    if (!rail || !scrollRoot || !track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0,Math.min(1,(clientY-rect.top)/Math.max(1,rect.height)));
    const max = Math.max(0,scrollRoot.scrollHeight-scrollRoot.clientHeight);
    scrollRoot.scrollTo({ top:ratio*max, behavior:'auto' });
    scheduleUpdate();
  }
  function onPointerDown(event){
    if (event.button !== 0) return;
    event.preventDefault();
    isDragging = true;
    rail.setPointerCapture?.(event.pointerId);
    setScrollFromPointer(event.clientY);
    const move = e => { if (isDragging) setScrollFromPointer(e.clientY); };
    const up = () => { isDragging=false; window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',up); };
    window.addEventListener('pointermove',move,{passive:false});
    window.addEventListener('pointerup',up,{once:true});
  }
  function onRailKeydown(event){
    if (!scrollRoot) return;
    const step = Math.max(120,scrollRoot.clientHeight*.16);
    if (event.key === 'ArrowDown' || event.key === 'PageDown') { event.preventDefault(); scrollRoot.scrollBy({top:step,behavior:'smooth'}); }
    else if (event.key === 'ArrowUp' || event.key === 'PageUp') { event.preventDefault(); scrollRoot.scrollBy({top:-step,behavior:'smooth'}); }
    else if (event.key === 'Home') { event.preventDefault(); scrollRoot.scrollTo({top:0,behavior:'smooth'}); }
    else if (event.key === 'End') { event.preventDefault(); scrollRoot.scrollTo({top:scrollRoot.scrollHeight,behavior:'smooth'}); }
  }
  function syncDocumentLock(active){
    const root = document.documentElement;
    const body = document.body;
    if (root) root.classList.toggle('lys-v208-revolution-open', !!active);
    if (body) body.classList.toggle('lys-v208-revolution-open', !!active);
  }

  function refresh(){
    installStyle();
    const modal = getModal();
    if (!modal) { syncDocumentLock(false); return; }
    const active = isRevolutionOpen();
    syncDocumentLock(active);
    if (active) {
      replaceLowResNapoleon(modal);
      ensureRail();
      scheduleUpdate();
    } else if (rail) {
      rail.hidden = true;
      if (scrollRoot) scrollRoot.removeEventListener('scroll', scheduleUpdate);
      scrollRoot = null;
    }
    lastActive = active;
  }

  installStyle();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once:true });
  else refresh();
  const observer = new MutationObserver(mutations => {
    let shouldRefresh = false;
    for (const mutation of mutations) {
      const target = mutation.target;
      if (rail && (target === rail || rail.contains(target))) continue;
      if (mutation.type === 'childList' || mutation.attributeName === 'hidden' || mutation.attributeName === 'class') {
        shouldRefresh = true; break;
      }
    }
    if (shouldRefresh) refresh();
  });
  observer.observe(document.documentElement, { subtree:true, childList:true, attributes:true, attributeFilter:['hidden','class'] });
  window.addEventListener('resize', scheduleUpdate, { passive:true });
  window.addEventListener('pageshow', refresh, { passive:true });
})();
