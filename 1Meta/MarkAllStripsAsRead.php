<?php
require('../common.php');
// Marks all the strips as read.

$all_strip = $sql->getAll("SELECT id, added_on FROM Strip");

foreach($all_strip as $strip) {
	$sql->execQuery("INSERT INTO StripUser(user_id, strip_id, read_on) VALUES(1, $strip[id], '$strip[added_on]')");
}
