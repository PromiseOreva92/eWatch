<?php
require_once 'database.php';

$db = new database();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  // Get `page` and `limit` from GET request
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 20;


    $pageData = $db->fetchPaginatedData('political_parties', $page, $limit);
    // Return the result as JSON
header('Content-Type: application/json');
    echo json_encode($pageData);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $acrony = $_POST['acront'];
    $image = $_POST['image'];
    $db->insert('political_parties', ['name' => $name, 'acrony' => $acrony, 'image' => $image]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    parse_str(file_get_contents("php://input"), $_PUT);
    $id = $_PUT['id'];
    $name = $_PUT['name'];
    $acrony = $_POST['acront'];
    $image = $_POST['image'];
    $db->update('political_parties', ['name' => $name, 'acrony' => $acrony, 'image' => $image], "id = $id");
} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE); 
    $id = $_DELETE['id'];
    $db->delete('user', "id = $id");
}
?>