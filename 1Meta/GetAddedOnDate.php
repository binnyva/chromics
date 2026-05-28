<?php
require('../common.php');
/// Inserts the date of the first strip of a comic as the comics added_on date

$all_comics = $sql->getAll("SELECT Comic.id, Comic.name, MIN(Strip.added_on) AS added
	FROM Comic INNER JOIN Strip ON Comic.id=Strip.comic_id 
	WHERE Comic.added_on='0000-00-00 00:00:00'
	GROUP BY Strip.comic_id");

foreach($all_comics as $feed) {
	dump($feed);
	$sql->execQuery("UPDATE Comic SET added_on='$feed[added]' WHERE id=$feed[id]");
}
