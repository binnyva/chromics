active_strip = 0; //The currently active strip
loading_next_comics = false;
reached_final_comic = false;
extra_query = "";
last_added_on = "";


function main() {
	$(window).on("scroll", monitor);
	last_added_on = $("input").last().value;
	
	//Find the options on the current page - this will be given in the ajax request to get the next strips
	var url = location.href.toString();
	url = url.replace(/#.+$/,""); // Remove the bookmark(#header usually)
	
	var look_for = $(["show", "comic", "order"]);
	
	look_for.each(function (term) {
		var matches = url.match(term+"=([^\&]+)");
		if(matches) extra_query += "&" + term + "=" + matches[1];
	});
	document.location.href="#header";
}
main();

function loadNewStrips(html) {
	loaded();
	loading_next_comics = false;
	
	if(html == "<p>No Comics Found</p>") reached_final_comic = true;
	else {
		document.getElementById("strips-area").innerHTML = document.getElementById("strips-area").innerHTML + html;
		
		// Get the last comic time. This might not be the best way to do it.
		var added_on_times = html.match(/<input type="hidden" name="added_on" value="[^"]+" \/>/g);
		last_added_on = added_on_times[added_on_times.length-1].match(/value="([^"]+)"/)[1];
	}
}

function monitor() {
	var scroll_position = window.pageYOffset || document.body.scrollTop; //Get the scrolled position
	
	if(!reached_final_comic && !loading_next_comics && 
				scroll_position > window.scrollMaxY - 100) { //If the user have scrolled to the bottom of the page,
		//Load the next 10 comic strips.
		loading_next_comics = true;
		loading();
		
		JSL.ajax("get_comics.php?ajax=1" + extra_query + "&added_after="+escape(last_added_on)).bind({
			"onSuccess"	: loadNewStrips,
			"onError"	: ajaxError,
			"format"	: "html"
		});
	}
	
	var biggest_owner = 0;
	var biggest_ownership = 0;
	
	var ele = document.elementFromPoint(50, 100); // Find the element at this x/y location on the screen.
	if(ele) {
		// If the element at top is NOT a strip <div>...
		if(!ele.className || !ele.getAttribute("class").match(/\bstrip\b/)) {
			while(ele.parentNode) { // Go top until we get the DIV tag.
				if(ele.nodeName == "DIV" && ele.className && ele.className.match(/\bstrip\b/)) break;
				
				ele = ele.parentNode;
			}
		}
		
		// And if it is the <div> we want...
		if(ele.className && ele.className.match(/\bstrip\b/)) {
			// We have a strip at top - active it...
			var strip = $(ele);
			var id = strip.id.toString().replace(/[^\d]+/g,"");
			if(active_strip != id) { //if its not already active
				return activateStrip(id, strip);	
			}
		}
	}
}

// Set the given strip as the currently active strip. Also make other active strips inactive and gives the current one the 'read' status.
function activateStrip(id, ele) {
	if(active_strip == id) return false;
	
	active_strip = id;
	$(".active").each(function(old_active) { //Mark the last active comic as read.
		if(!old_active || !old_active.removeClass) return;
		
		old_active.removeClass("active");
		old_active.addClass("read");
	});
	ele.addClass("active");
	if(ele.hasClass("read")) return true; //It already has read status - we dont have to set it manually.
	
	JSL.ajax("strip/read.php?action=mark_as_read&strip="+id).bind({
		"onSuccess": function(data) {
			ele.removeClass("unread");
		},
		"onError": ajaxError,
		format: "json"
		//loading_indicator: "loading"
	});
	return true; //Returning something will exit the each loop
}
