<?php
require_once 'database.php';

$db = new database();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  // Get `page` and `limit` from GET request
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 20;

  $foreignKeyDetails = [
    'foreignKey' => 'Polling_Unit_Id', // Name of the foreign key column in the primary table
    'foreignTable' => 'polling_unit', // Name of the related table
    'replaceWith' => 'Name',   // Name of the column in the related table to replace the foreign key
    'as' => 'PollingName'         // Alias to use for the replaced column in the result set
];
    $pageData = $db->fetchPaginatedDataFk('agent', $page, $limit, $foreignKeyDetails);
    // Return the result as JSON
header('Content-Type: application/json');
    echo json_encode($pageData);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $passward = $_POST['password'];
    $phone = $_POST['phone'];
    $pollingUnit = $_POST['pollingUnit'];
    $db->insert('agent', ['name' => $name, 'password' => $password, 'phone' => $phone, 'polling_unit_id' => $pollingUnit]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    parse_str(file_get_contents("php://input"), $_PUT);
    $name = $_POST['name'];
    $passward = $_POST['password'];
    $phone = $_POST['phone'];
    $pollingUnit = $_POST['pollingUnit'];
    $db->update('agent', ['name' => $name, 'password' => $password, 'phone' => $phone, 'polling_unit_id' => $pollingUnit], "Agent_id = $id");
} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE); 
    $id = $_DELETE['id'];
    $db->delete('agent', "Agent_id = $id");
}
?>