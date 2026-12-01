'use strict';
// Static crawler metadata is in the HTML. Only navigate to the same-origin, prebuilt journal route.
const link=document.querySelector('#openJournal');if(link){const url=new URL(link.href,location.href);if(url.origin===location.origin)location.replace(url.href)}
