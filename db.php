<?php
// db.php
$host = 'localhost';
$dbname = 'deni1958_arte_foco_db';
$username = 'deni1958_arte_foco_db';
$password = 'Adivinha2005#';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode(["error" => "Erro na conexão: " . $e->getMessage()]));
}
?>