/*!
* screenfull
* v4.0.0 - 2018-12-15
* (c) Sindre Sorhus; MIT License
*/

!function(){"use strict";var u="undefined"!=typeof window&&void 0!==window.document?window.document:{},e="undefined"!=typeof module&&module.exports,t="undefined"!=typeof Element&&"ALLOW_KEYBOARD_INPUT"in Element,c=function(){for(var e,n=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],r=0,l=n.length,t={};r<l;r++)if((e=n[r])&&e[1]in u){for(r=0;r<e.length;r++)t[n[0][r]]=e[r];return t}return!1}(),l={change:c.fullscreenchange,error:c.fullscreenerror},n={request:function(l){return new Promise(function(e){var n=c.requestFullscreen,r=function(){this.off("change",r),e()}.bind(this);l=l||u.documentElement,/ Version\/5\.1(?:\.\d+)? Safari\//.test(navigator.userAgent)?l[n]():l[n](t?Element.ALLOW_KEYBOARD_INPUT:{}),this.on("change",r)}.bind(this))},exit:function(){return new Promise(function(e){var n=function(){this.off("change",n),e()}.bind(this);u[c.exitFullscreen](),this.on("change",n)}.bind(this))},toggle:function(e){return this.isFullscreen?this.exit():this.request(e)},onchange:function(e){this.on("change",e)},onerror:function(e){this.on("error",e)},on:function(e,n){var r=l[e];r&&u.addEventListener(r,n,!1)},off:function(e,n){var r=l[e];r&&u.removeEventListener(r,n,!1)},raw:c};c?(Object.defineProperties(n,{isFullscreen:{get:function(){return Boolean(u[c.fullscreenElement])}},element:{enumerable:!0,get:function(){return u[c.fullscreenElement]}},enabled:{enumerable:!0,get:function(){return Boolean(u[c.fullscreenEnabled])}}}),e?module.exports=n:window.screenfull=n):e?module.exports=!1:window.screenfull=!1}();
/* Modernizr 2.8.1 (Custom Build) | MIT & BSD
 * Build: http://modernizr.com/download/#-touch-shiv-cssclasses-teststyles-prefixes-load
 */
;window.Modernizr=function(a,b,c){function w(a){j.cssText=a}function x(a,b){return w(m.join(a+";")+(b||""))}function y(a,b){return typeof a===b}function z(a,b){return!!~(""+a).indexOf(b)}function A(a,b,d){for(var e in a){var f=b[a[e]];if(f!==c)return d===!1?a[e]:y(f,"function")?f.bind(d||b):f}return!1}var d="2.8.0",e={},f=!0,g=b.documentElement,h="modernizr",i=b.createElement(h),j=i.style,k,l={}.toString,m=" -webkit- -moz- -o- -ms- ".split(" "),n={},o={},p={},q=[],r=q.slice,s,t=function(a,c,d,e){var f,i,j,k,l=b.createElement("div"),m=b.body,n=m||b.createElement("body");if(parseInt(d,10))while(d--)j=b.createElement("div"),j.id=e?e[d]:h+(d+1),l.appendChild(j);return f=["&#173;",'<style id="s',h,'">',a,"</style>"].join(""),l.id=h,(m?l:n).innerHTML+=f,n.appendChild(l),m||(n.style.background="",n.style.overflow="hidden",k=g.style.overflow,g.style.overflow="hidden",g.appendChild(n)),i=c(l,a),m?l.parentNode.removeChild(l):(n.parentNode.removeChild(n),g.style.overflow=k),!!i},u={}.hasOwnProperty,v;!y(u,"undefined")&&!y(u.call,"undefined")?v=function(a,b){return u.call(a,b)}:v=function(a,b){return b in a&&y(a.constructor.prototype[b],"undefined")},Function.prototype.bind||(Function.prototype.bind=function(b){var c=this;if(typeof c!="function")throw new TypeError;var d=r.call(arguments,1),e=function(){if(this instanceof e){var a=function(){};a.prototype=c.prototype;var f=new a,g=c.apply(f,d.concat(r.call(arguments)));return Object(g)===g?g:f}return c.apply(b,d.concat(r.call(arguments)))};return e}),n.touch=function(){var c;return"ontouchstart"in a||a.DocumentTouch&&b instanceof DocumentTouch?c=!0:t(["@media (",m.join("touch-enabled),("),h,")","{#modernizr{top:9px;position:absolute}}"].join(""),function(a){c=a.offsetTop===9}),c};for(var B in n)v(n,B)&&(s=B.toLowerCase(),e[s]=n[B](),q.push((e[s]?"":"no-")+s));return e.addTest=function(a,b){if(typeof a=="object")for(var d in a)v(a,d)&&e.addTest(d,a[d]);else{a=a.toLowerCase();if(e[a]!==c)return e;b=typeof b=="function"?b():b,typeof f!="undefined"&&f&&(g.className+=" "+(b?"":"no-")+a),e[a]=b}return e},w(""),i=k=null,function(a,b){function l(a,b){var c=a.createElement("p"),d=a.getElementsByTagName("head")[0]||a.documentElement;return c.innerHTML="x<style>"+b+"</style>",d.insertBefore(c.lastChild,d.firstChild)}function m(){var a=s.elements;return typeof a=="string"?a.split(" "):a}function n(a){var b=j[a[h]];return b||(b={},i++,a[h]=i,j[i]=b),b}function o(a,c,d){c||(c=b);if(k)return c.createElement(a);d||(d=n(c));var g;return d.cache[a]?g=d.cache[a].cloneNode():f.test(a)?g=(d.cache[a]=d.createElem(a)).cloneNode():g=d.createElem(a),g.canHaveChildren&&!e.test(a)&&!g.tagUrn?d.frag.appendChild(g):g}function p(a,c){a||(a=b);if(k)return a.createDocumentFragment();c=c||n(a);var d=c.frag.cloneNode(),e=0,f=m(),g=f.length;for(;e<g;e++)d.createElement(f[e]);return d}function q(a,b){b.cache||(b.cache={},b.createElem=a.createElement,b.createFrag=a.createDocumentFragment,b.frag=b.createFrag()),a.createElement=function(c){return s.shivMethods?o(c,a,b):b.createElem(c)},a.createDocumentFragment=Function("h,f","return function(){var n=f.cloneNode(),c=n.createElement;h.shivMethods&&("+m().join().replace(/[\w\-]+/g,function(a){return b.createElem(a),b.frag.createElement(a),'c("'+a+'")'})+");return n}")(s,b.frag)}function r(a){a||(a=b);var c=n(a);return s.shivCSS&&!g&&!c.hasCSS&&(c.hasCSS=!!l(a,"article,aside,dialog,figcaption,figure,footer,header,hgroup,main,nav,section{display:block}mark{background:#FF0;color:#000}template{display:none}")),k||q(a,c),a}var c="3.7.0",d=a.html5||{},e=/^<|^(?:button|map|select|textarea|object|iframe|option|optgroup)$/i,f=/^(?:a|b|code|div|fieldset|h1|h2|h3|h4|h5|h6|i|label|li|ol|p|q|span|strong|style|table|tbody|td|th|tr|ul)$/i,g,h="_html5shiv",i=0,j={},k;(function(){try{var a=b.createElement("a");a.innerHTML="<xyz></xyz>",g="hidden"in a,k=a.childNodes.length==1||function(){b.createElement("a");var a=b.createDocumentFragment();return typeof a.cloneNode=="undefined"||typeof a.createDocumentFragment=="undefined"||typeof a.createElement=="undefined"}()}catch(c){g=!0,k=!0}})();var s={elements:d.elements||"abbr article aside audio bdi canvas data datalist details dialog figcaption figure footer header hgroup main mark meter nav output progress section summary template time video",version:c,shivCSS:d.shivCSS!==!1,supportsUnknownElements:k,shivMethods:d.shivMethods!==!1,type:"default",shivDocument:r,createElement:o,createDocumentFragment:p};a.html5=s,r(b)}(this,b),e._version=d,e._prefixes=m,e.testStyles=t,g.className=g.className.replace(/(^|\s)no-js(\s|$)/,"$1$2")+(f?" js "+q.join(" "):""),e}(this,this.document),function(a,b,c){function d(a){return"[object Function]"==o.call(a)}function e(a){return"string"==typeof a}function f(){}function g(a){return!a||"loaded"==a||"complete"==a||"uninitialized"==a}function h(){var a=p.shift();q=1,a?a.t?m(function(){("c"==a.t?B.injectCss:B.injectJs)(a.s,0,a.a,a.x,a.e,1)},0):(a(),h()):q=0}function i(a,c,d,e,f,i,j){function k(b){if(!o&&g(l.readyState)&&(u.r=o=1,!q&&h(),l.onload=l.onreadystatechange=null,b)){"img"!=a&&m(function(){t.removeChild(l)},50);for(var d in y[c])y[c].hasOwnProperty(d)&&y[c][d].onload()}}var j=j||B.errorTimeout,l=b.createElement(a),o=0,r=0,u={t:d,s:c,e:f,a:i,x:j};1===y[c]&&(r=1,y[c]=[]),"object"==a?l.data=c:(l.src=c,l.type=a),l.width=l.height="0",l.onerror=l.onload=l.onreadystatechange=function(){k.call(this,r)},p.splice(e,0,u),"img"!=a&&(r||2===y[c]?(t.insertBefore(l,s?null:n),m(k,j)):y[c].push(l))}function j(a,b,c,d,f){return q=0,b=b||"j",e(a)?i("c"==b?v:u,a,b,this.i++,c,d,f):(p.splice(this.i++,0,a),1==p.length&&h()),this}function k(){var a=B;return a.loader={load:j,i:0},a}var l=b.documentElement,m=a.setTimeout,n=b.getElementsByTagName("script")[0],o={}.toString,p=[],q=0,r="MozAppearance"in l.style,s=r&&!!b.createRange().compareNode,t=s?l:n.parentNode,l=a.opera&&"[object Opera]"==o.call(a.opera),l=!!b.attachEvent&&!l,u=r?"object":l?"script":"img",v=l?"script":u,w=Array.isArray||function(a){return"[object Array]"==o.call(a)},x=[],y={},z={timeout:function(a,b){return b.length&&(a.timeout=b[0]),a}},A,B;B=function(a){function b(a){var a=a.split("!"),b=x.length,c=a.pop(),d=a.length,c={url:c,origUrl:c,prefixes:a},e,f,g;for(f=0;f<d;f++)g=a[f].split("="),(e=z[g.shift()])&&(c=e(c,g));for(f=0;f<b;f++)c=x[f](c);return c}function g(a,e,f,g,h){var i=b(a),j=i.autoCallback;i.url.split(".").pop().split("?").shift(),i.bypass||(e&&(e=d(e)?e:e[a]||e[g]||e[a.split("/").pop().split("?")[0]]),i.instead?i.instead(a,e,f,g,h):(y[i.url]?i.noexec=!0:y[i.url]=1,f.load(i.url,i.forceCSS||!i.forceJS&&"css"==i.url.split(".").pop().split("?").shift()?"c":c,i.noexec,i.attrs,i.timeout),(d(e)||d(j))&&f.load(function(){k(),e&&e(i.origUrl,h,g),j&&j(i.origUrl,h,g),y[i.url]=2})))}function h(a,b){function c(a,c){if(a){if(e(a))c||(j=function(){var a=[].slice.call(arguments);k.apply(this,a),l()}),g(a,j,b,0,h);else if(Object(a)===a)for(n in m=function(){var b=0,c;for(c in a)a.hasOwnProperty(c)&&b++;return b}(),a)a.hasOwnProperty(n)&&(!c&&!--m&&(d(j)?j=function(){var a=[].slice.call(arguments);k.apply(this,a),l()}:j[n]=function(a){return function(){var b=[].slice.call(arguments);a&&a.apply(this,b),l()}}(k[n])),g(a[n],j,b,n,h))}else!c&&l()}var h=!!a.test,i=a.load||a.both,j=a.callback||f,k=j,l=a.complete||f,m,n;c(h?a.yep:a.nope,!!i),i&&c(i)}var i,j,l=this.yepnope.loader;if(e(a))g(a,0,l,0);else if(w(a))for(i=0;i<a.length;i++)j=a[i],e(j)?g(j,0,l,0):w(j)?B(j):Object(j)===j&&h(j,l);else Object(a)===a&&h(a,l)},B.addPrefix=function(a,b){z[a]=b},B.addFilter=function(a){x.push(a)},B.errorTimeout=1e4,null==b.readyState&&b.addEventListener&&(b.readyState="loading",b.addEventListener("DOMContentLoaded",A=function(){b.removeEventListener("DOMContentLoaded",A,0),b.readyState="complete"},0)),a.yepnope=k(),a.yepnope.executeStack=h,a.yepnope.injectJs=function(a,c,d,e,i,j){var k=b.createElement("script"),l,o,e=e||B.errorTimeout;k.src=a;for(o in d)k.setAttribute(o,d[o]);c=j?h:c||f,k.onreadystatechange=k.onload=function(){!l&&g(k.readyState)&&(l=1,c(),k.onload=k.onreadystatechange=null)},m(function(){l||(l=1,c(1))},e),i?k.onload():n.parentNode.insertBefore(k,n)},a.yepnope.injectCss=function(a,c,d,e,g,i){var e=b.createElement("link"),j,c=i?h:c||f;e.href=a,e.rel="stylesheet",e.type="text/css";for(j in d)e.setAttribute(j,d[j]);g||(n.parentNode.insertBefore(e,n),m(c,0))}}(this,document),Modernizr.load=function(){yepnope.apply(window,[].slice.call(arguments,0))};

var page='read';
var task;
var id;
var age;
var diff;

function setLang(lng){
	setStoredValue('lng',lng);
}

function setAge(age){
	setStoredValue('age',age);
	switch(age){
		case '12-':
			setStoredValue('diffRange','Beginner');
			break;
		case '12+':
			setStoredValue('diffRange','Advanced');
			break;
		case 'teacher':
			setStoredValue('diffRange','All');
			break;
	}
	$('#ageselection').hide();
	showRightHeader();
}

function setDifficulty(obj,lvl,event){
	setStoredValue('diffRange',lvl);
	diff = lvl;
	
	if(obj!=null && typeof obj !== undefined){
		$("#levels div").removeClass("active");
		$(obj).parent().addClass('active');
		getPage("read");	
	}

	//document.location.reload(true);	
	event.preventDefault();
}

function showRightHeader(){
	$('#ageselection').remove();
	age = getStoredValue('age');
	switch(age){
		case '12-':
			$('header.teens').remove();
			break;
		case '12+':
			$('header.kids').remove();
			break;
		case 'teacher':
			$('header.kids').remove();
			break;
	}
}
function setLevel(){
	diff = getStoredValue('diffRange');
	
	$('#levels div').each(function(){$(this).removeClass('active');});
	switch(diff){
		case 'Beginner':
			$($('#levels div')[0]).addClass('active');
			break;
		case 'Intermediate':
			$($('#levels div')[1]).addClass('active');
			break;
		case 'Advanced':
			$($('#levels div')[2]).addClass('active');
			break;
		case 'Proficient':
			$($('#levels div')[3]).addClass('active');
			break;
		case 'All':
			$($('#levels div')[4]).addClass('active');
			break;		
	}
}

function showLoader(container,position){
	$(container).css('position','relative');
	$(container).append('<div class="asafeerloader '+position+'"></div>');
}

function removeLoader(container){
	$(container).find('.asafeerloader').remove();
}

/*
async.push(["ready",function (event){
	if(!getStoredValue('age')){
		$('#ageselection').show();
	}else{
		$('#ageselection').hide();
	}
	age = getStoredValue('age');
	if(age=='12-' || age=='12+' || age=='teacher'){
		showRightHeader();
	}
	diff = (typeof getParameterByName('diff') !== 'undefined' && getParameterByName('diff').length > 0) ? getParameterByName('diff') : getStoredValue('diffRange');
	setLevel();
	
	page = getParameterByName('page');
	task = getParameterByName('task');
	id = getParameterByName('id');
	age = (typeof getParameterByName('age') !== 'undefined' && getParameterByName('age').length > 0) ? getParameterByName('age') : getStoredValue('age');	
	
	/*if(page===undefined){
			getPage("read");
		}
	}]);*/
	
function getPage(pageName,task,id,params) {
	//console.log("PAGE:"+pageName+",TASK:"+task+",ID:"+id+",PARAMS:"+params);
	if($('#wrapper')[0]!=undefined){
		$('#wrapper')[0].scrollIntoView({behavior: "smooth", block: "start"});
		showLoader("#wrapper","middle");
	}
	//console.log(params);
	//$('#loading').css('display','inline-block');
	$('#maincontent').hide();
	
	paramstring = '';
	
	if(typeof params !== undefined && params != undefined){
		for(i=0;i<params.length;i++){
			paramstring += '&'+params[i].key+'='+params[i].value;
		}
	}
	
	type="";
	type=(getParameterByName('type')==undefined)? "" :  getParameterByName('type');
	pageName = (typeof pageName === 'undefined' || pageName.length == 0)?'read':pageName;
	var width= screen.width;
	var height = screen.height;	
	url=(getParameterByName('url')==undefined)? "" :  getParameterByName('url');
	lang=(getParameterByName('lang')==undefined)? "ar" :  getParameterByName('lang');
	itemid=(getParameterByName('itemid')==undefined)? id :  getParameterByName('itemid');
	if(type!="" ){
		var data = 'page=' + pageName +((!task)?'':'&task='+task)+((!id)?'':'&id='+id)+'&diff='+diff+'&w='+width+'&h='+height+'&type='+type+'&url='+url+'&lang='+lang+'&itemid='+itemid+paramstring;
	}
	else {
		var data = 'page=' + pageName +((!task)?'':'&task='+task)+((!id)?'':'&id='+id)+'&diff='+diff+'&w='+width+'&h='+height+'&url='+url+'&lang='+lang+'&itemid='+itemid+paramstring;
	}
	console.log('im inside get page:'+data);
	$.ajax({
		url: scheme+host+"controllers/maincontroller.php",	
		type: "GET",		
		data: data,		
		cache: true,
		async: true}).
		done(function (html) {		
			//add the content retrieved from ajax and put it in the #content div
			$('#maincontent').html(html);
			removeLoader("#wrapper");
			//hide the progress bar
			//$('#loading').hide();
			//display the body with fadeIn transition
			$('#maincontent').fadeIn('slow');	
			if (typeof ga === 'function') {
				ga('send', 'pageview', {'dimension2': pageName});
			}
			if((pageName=='read' && task===undefined)){

				return false;
			}
			
			document.getElementById("maincontent").scrollIntoView({ behavior: "auto", block: "start" });
			window.scrollBy(0, -90);
			
			//to prevent jump to top
			return false;
	});
}	
	
	
function getStoredValue(key) {
    if (typeof (Storage) !== "undefined") {
        return (localStorage[key] == null) ? false : localStorage[key];
    } else {
        return getCookie(key);
    }
}

function setStoredValue(key, value) {
    if (typeof (Storage) !== "undefined") {
        var obj = {
            setItem: key,
            value: value
        };
        localStorage[key] = value;
    } else {
        setCookie(key, value, null);
    }
}


function getCookie(c_name) {
    var i, x, y, ARRcookies = document.cookie.split(";");
    for (i = 0; i < ARRcookies.length; i++) {
        x = ARRcookies[i].substr(0, ARRcookies[i].indexOf("="));
        y = ARRcookies[i].substr(ARRcookies[i].indexOf("=") + 1);
        x = x.replace(/^\s+|\s+$/g, "");
        if (x == c_name) {
            return unescape(y);
        }
    }
}

function setCookie(c_name, value, exdays) {
    var exdate = new Date();
    exdate.setDate(exdate.getDate() + exdays);
    var c_value = escape(value) + ((exdays == null) ? "" : "; expires=" + exdate.toUTCString());
    document.cookie = c_name + "=" + c_value;
}

function isNumber(n) {
    return !isNaN(parseFloat(n)) && isFinite(n);
}

function getParameterByName(name) {
    name = name.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
    var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
        results = regex.exec(location.search);
    return results == null ? $('#'+name).val() : decodeURIComponent(results[1].replace(/\+/g, " "));
}

function isTouchDevice()
{
	if (Modernizr.touch)
	{
	  return true;
	}
	else
	{
	  return false;
	}
}

function validateEmail(email) { 
    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
} 

function isAndroid()
{
	if(navigator.userAgent.toLowerCase().indexOf('android') != -1)
	{
		return true;
	}else{
		return false;	
	}
}

function isIOS()
{
	var iOS = false;	
 	iOS = ( navigator.userAgent.match(/(iPad|iPhone|iPod)/g) ? true : false );	
 	return iOS;
}

vershapes = ['https://static.3asafeer.com/images/sun-1.png','https://static.3asafeer.com/images/sun-2.png','https://static.3asafeer.com/images/sun-3.png','https://static.3asafeer.com/images/sun-4.png'];

function verificationPopup(onVerified)
{
	if(screenfull.enabled)
	{
		if(screenfull.isFullscreen)
		{
			screenfull.exit();	
		}
	}
	var repeatIndex = Math.floor(Math.random()*3);
	var verificationText ='';
	var finalMarkup ='';
	for(i =0;i<=3;i++)
	{
		if(i == repeatIndex)
		{
			verificationText+='<img id="veriImage" src="'+vershapes[i]+'" onclick="'+onVerified+'" />';
		}
		verificationText+='<img id="veriImage" src="'+vershapes[i]+'" onclick="'+((i==repeatIndex)?onVerified:'')+'" />';
	}
	
	finalMarkup = '<div id="adultCheck"><div style="clear:both;width:100%;white-space:nowrap;">'+verificationText+'</div></div>';
	var title='اختر الشكل المتكرّر مرّتين';
		
		if(getStoredValue("lng")=='en')
			{
				 title='Select the duplicate shape';
			}
		 var opt = {
		 	autoOpen: false,
		 	overlay: {'z-index': 999,'background-color': 'rgba(0,0,0,0.5)' }, 
			resizable: false,
			draggable: false,
			'z-index': 10000,
			width: 'auto',
			height: 'auto',    
			modal: true,
			title:title,
			dialogClass: 'dialogbox1',
			close:function(){$dialog.innerHTML ="";}
		};
		
		var $dialog = $('#dialogbox1').html(finalMarkup).dialog(opt);
		$dialog.dialog('open');
		$('#dialogbox1').css({height:'5em'});
}
function switchTab(tab){
  $(tab).closest('.tabs').find('.tab').each(function(){
	 $(this).addClass('inactive');
	 $('#'+$(this).attr('id')+'content').hide();
  });
  $(tab).removeClass('inactive');
  $('#'+$(tab).attr('id')+'content').show();
}

(function($) {
    $.fn.hasScrollBar = function() {
        return this.get(0).scrollHeight > this.height();
    }
})(jQuery);