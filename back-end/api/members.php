<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, PUT");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../db.php';
require_once '../models/Member.php';

$member = new Member($pdo);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = [
        'first_name' => $_POST['first_name'],
        'last_name' => $_POST['last_name'],
        'ds_division' => $_POST['ds_division'],
        'dob' => $_POST['dob'],
        'summary' => $_POST['summary']
    ];

    try {
        $member->addMember($data);
        echo json_encode(['status' => 'success', 'message' => 'Member added successfully']);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $members = $member->getAllMembers();
        echo json_encode(['status' => 'success', 'members' => $members]);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE);
    $id = $_DELETE['id'] ?? null;
    try {
        $member->deleteMember($id);
        echo json_encode(['status' => 'success', 'message' => 'Member deleted successfully']);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    parse_str(file_get_contents("php://input"), $_PUT);
    $id = $_PUT['id'] ?? null;
    $data = [
        'first_name' => $_PUT['first_name'],
        'last_name' => $_PUT['last_name'],
        'ds_division' => $_PUT['ds_division'],
        'dob' => $_PUT['dob'],
        'summary' => $_PUT['summary']
    ];

    try {
        $member->updateMember($id, $data);
        echo json_encode(['status' => 'success', 'message' => 'Member updated successfully']);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
}
