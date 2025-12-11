<?php

class Member
{
    private $pdo;

    public function __construct($pdo)
    {
        $this->pdo = $pdo;
    }

    public function getAllMembers()
    {
        $stmt = $this->pdo->prepare("SELECT * FROM members");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function addMember($data)
    {
        $stmt = $this->pdo->prepare("INSERT INTO members (first_name, last_name, ds_division, dob, summary) VALUES (:first_name, :last_name, :ds_division, :dob, :summary)");
        $stmt->execute($data);
    }

    public function deleteMember($id)
    {
        $stmt = $this->pdo->prepare("DELETE FROM members WHERE id = :id");
        $stmt->execute(['id' => $id]);
    }

    public function updateMember($id, $data)
    {
        $data['id'] = $id;
        $stmt = $this->pdo->prepare("UPDATE members SET first_name = :first_name, last_name = :last_name, ds_division = :ds_division, dob = :dob, summary = :summary WHERE id = :id");
        $stmt->execute($data);
    }
}
