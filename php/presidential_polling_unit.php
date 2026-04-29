<?php
require_once 'database.php';

$db = new database();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  // Get `page` and `limit` from GET request
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 20;

  
    $pageData = $db->fetchPaginatedData('vote_pres_poll', $page, $limit);
    // Return the result as JSON
header('Content-Type: application/json');
    echo json_encode($pageData);
} 
?>