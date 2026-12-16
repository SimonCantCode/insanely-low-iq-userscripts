// ==UserScript==
// @name     gpt_pathetic
// @version  1
// @match    https://chatgpt.com/
// @grant    none
// ==/UserScript==

window.addEventListener('load', function() {
  document.getElementsByClassName("relative inline-block max-w-full")[0].getElementsByClassName("inline")[0].children[0].innerHTML = "You really are pathetic arent you?" 

// Again
setTimeout(function() {
	document.getElementsByClassName("relative inline-block max-w-full")[0].getElementsByClassName("inline")[0].children[0].innerHTML = "You really are pathetic arent you?" 
}, 1500);
});
