<?php
require('../common.php');
/// Inserts the date of the latest strip of a comic as the comic's latest_comic_fetched_on date

$all_comics = $sql->getAll("SELECT Comic.id, Comic.name, MAX(Strip.added_on) AS added
	FROM Comic INNER JOIN Strip ON Comic.id=Strip.comic_id 
	WHERE Comic.latest_comic_fetched_on='2008-08-21 17:39:22'
	GROUP BY Strip.comic_id");

foreach($all_comics as $feed) {
	dump($feed);
	$sql->execQuery("UPDATE Comic SET latest_comic_fetched_on='$feed[added]' WHERE id=$feed[id]");
}
