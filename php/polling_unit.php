<?php
require_once 'database.php';

$db = new database();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  // Get `page` and `limit` from GET request
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 20;

  $foreignKeyDetails = [
    'foreignKey' => 'Ward_Id', // Name of the foreign key column in the primary table
    'foreignTable' => 'ward', // Name of the related table
    'replaceWith' => 'Name',   // Name of the column in the related table to replace the foreign key
    'as' => 'WardName'        // Alias to use for the replaced column in the result set
];
    $pageData = $db->fetchPaginatedDataFk('polling_unit', $page, $limit, $foreignKeyDetails);
    // Return the result as JSON
header('Content-Type: application/json');
    echo json_encode($pageData);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $delimeter = $_POST['Delimeter'];
    $registered_voters = $_POST['Registered_Voters'];
    $voting_point = $_POST['Voting_Point'];
    $ward = $_POST['Ward_Id'];
    $db->insert('polling_unit', ['name' => $name, 'Delimeter' => $delimeter, 'Registered_Voters' => $registered_voters, 'Voting_Point' => $voting_point, 'Ward_Id' => $ward]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    parse_str(file_get_contents("php://input"), $_PUT);
    $id = $_PUT['id'];
    $name = $_PUT['name'];
    $delimeter = $_POST['Delimeter'];
    $registered_voters = $_POST['Registered_Voters'];
    $voting_point = $_POST['Voting_Point'];
    $ward = $_POST['Ward_Id'];
    $db->update('polling_unit', ['name' => $name,  'Delimeter' => $delimeter, 'Registered_Voters' => $registered_voters, 'Voting_Point' => $voting_point, 'Ward_Id' => $ward], "id = $id");
} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE); 
    $id = $_DELETE['id'];
    $db->delete('polling_unit', "id = $id");
}
?>