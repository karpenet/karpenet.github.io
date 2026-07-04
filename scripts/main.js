jQuery(document).ready(function($){
	var isLateralNavAnimating = false;
	
	//open/close lateral navigation
	$('.cd-nav-trigger').on('click', function(event){
		event.preventDefault();
		//stop if nav animation is running
		if( !isLateralNavAnimating ) {
			if($(this).parents('.csstransitions').length > 0 ) isLateralNavAnimating = true;

			var isOpen = $('body').hasClass('navigation-is-open');
			$('body').toggleClass('navigation-is-open');
			$(this).attr('aria-expanded', !isOpen);
			$('.cd-navigation-wrapper').one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function(){
				//animation is over
				isLateralNavAnimating = false;
			});
		}
	});

	//fade the fixed site title out once the page is scrolled (see body.page-scrolled in CSS)
	var $window = $(window);
	$window.on('scroll', function(){
		$('body').toggleClass('page-scrolled', $window.scrollTop() > 100);
	}).trigger('scroll');

});



! function(a) {
    "use strict";
    a(document).ready(function() {
        function b() {
            window.location = i
        }
        var e = a(".site-title"),
            f = a("body");
        setTimeout(function() {
            f.addClass("loaded")
        }, 150);
        var g = a(".project-assets").children("div");
        a.each(g, function(b, c) {
            var d = a(this);
            d.imagesLoaded(function() {
                setTimeout(function() {
                    d.addClass("loaded")
                }, 50 + 150 * b)
            })
        });
        var h = a(".projects-feed .project");
        a.each(h, function(b, c) {
            var d = a(this);
            d.imagesLoaded(function() {
                setTimeout(function() {
                    d.addClass("loaded")
                }, 50 + 50 * b)
            })
        });
        var i;
        a("a").on("click", function(a) {
            if (a.metaKey || a.ctrlKey || a.shiftKey || a.altKey) return;
            return "" == this.href || null == this.href ? void a.preventDefault() : void(-1 == this.href.indexOf("#") && -1 == this.href.indexOf("mailto:") && -1 == this.href.indexOf("javascript:") && "_blank" != this.target && (a.preventDefault(), i = this.href, f.removeClass("loaded"), setTimeout(b, 250)))
        })
    })
}(window.jQuery);

//the click handler above fades the page out before navigating; if the browser
//then serves this page from the back/forward cache, it restores that faded-out
//state and never re-runs the ready handlers, leaving a blank page.
window.addEventListener('pageshow', function(event){
    if (event.persisted) {
        document.body.classList.add('loaded');
    }
});


 