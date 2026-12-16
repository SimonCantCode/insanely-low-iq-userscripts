// ==UserScript==
// @name     chatgpt_meme_background
// @version  1.1
// @match    https://chatgpt.com/*
// @grant    none
// ==/UserScript==

window.addEventListener('load', function() {
setTimeout(function() {
  
  // the linear-gradient function is to lower image brightness
  document.getElementsByClassName("[container-type:size] relative flex min-h-0 w-full flex-1 flex-col has-[[data-work-onboarding-carousel]]:overflow-x-hidden [container-name:home-main-content] overflow-y-auto has-[[data-composer-expanded]]:overflow-y-hidden [&:has([data-feature='game-surface'])_[data-feature='game-source']]:invisible [scrollbar-gutter:stable_both-edges] max-sm:[scrollbar-gutter:stable]")[0].style.backgroundImage = `
    linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
    url("https://raw.githubusercontent.com/SimonCantCode/insanely-low-iq-userscripts/refs/heads/main/media/chatgpt-server-is-down-meme.gif")
  `;
  
  
  //old. they changed it so the background is its own div now.
  /*document.body.style.backgroundImage = `
    linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),
    url("https://raw.githubusercontent.com/SimonCantCode/insanely-low-iq-userscripts/refs/heads/main/media/chatgpt-server-is-down-meme.gif")
  `;
  */
  
}, 1500);
});
