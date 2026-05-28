<?php
include('../common.php');
 
$content = load('http://abstrusegoose.com/feed', array('cache'=>true));
dump($content);
$data = xml2array($content);
dump($data);