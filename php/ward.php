<?php
require_once 'database.php';

$db = new database();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  // Get `page` and `limit` from GET request
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 20;

  $foreignKeyDetails = [
    'foreignKey' => 'Lga_Id', // Name of the foreign key column in the primary table
    'foreignTable' => 'lga', // Name of the related table
    'replaceWith' => 'Name',   // Name of the column in the related table to replace the foreign key
    'as' => 'LgaName'         // Alias to use for the replaced column in the result set
];
    $pageData = $db->fetchPaginatedDataFk('ward', $page, $limit, $foreignKeyDetails);
    // Return the result as JSON
header('Content-Type: application/json');
    echo json_encode($pageData);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $lga = $_POST['lga'];
    $db->insert('ward', ['name' => $name, 'lga' => $lga]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    parse_str(file_get_contents("php://input"), $_PUT);
    $id = $_PUT['id'];
    $name = $_PUT['name'];
    $lga = $_PUT['lga'];
    $db->update('ward', ['name' => $name, 'lga' => $lga], "id = $id");
} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE); 
    $id = $_DELETE['id'];
    $db->delete('ward', "id = $id");
}
?>