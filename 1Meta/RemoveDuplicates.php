<?php
require('../common.php');

$all_comics = $sql->getAll("SELECT id, name FROM Comic");

foreach($all_comics as $feed) {
	$strips = $sql->getAll("SELECT id, image_url, name FROM Strip WHERE comic_id=$feed[id]");
	$strip_count = count($strips);
	$found_items = array();
	
	// Go thru all the posts in the feed
	for($i=0; $i<$strip_count; $i++) {
		if(in_array($strips[$i]['id'], $found_items)) continue;
		
		for($j=0; $j<$strip_count; $j++) {
			if($strips[$i]['image_url'] === $strips[$j]['image_url']
					and $strips[$i]['id'] != $strips[$j]['id']) {
				print "Del: {$strips[$i]['id']}. {$strips[$i]['name']}(" . basename($strips[$i]['image_url']) . ")";
				print   " : {$strips[$j]['id']}. {$strips[$j]['name']}(" . basename($strips[$j]['image_url']) . ")\n";
				$sql->execQuery("DELETE FROM Strip WHERE id={$strips[$j]['id']}");
				$found_items[] = $strips[$j]['id'];
			}
		}
	}
}
print "\n\n\n\n\n\n\n";