<?php
// login.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require 'db.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->email) && isset($data->senha)) {
    $email = $data->email;
    $senha = $data->senha;

    $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE email = :email");
    $stmt->bindParam(":email", $email);
    $stmt->execute();

    if($stmt->rowCount() > 0){
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        // Verifica a senha (hash)
        if(password_verify($senha, $row['senha'])){
            // Sucesso - retorna um token falso ou real dependendo da necessidade
            echo json_encode(["message" => "Login realizado com sucesso", "token" => "token_simulado_123"]); 
            http_response_code(200);
        } else {
            echo json_encode(["message" => "Senha incorreta."]);
            http_response_code(401);
        }
    } else {
        echo json_encode(["message" => "Usuário não encontrado."]);
        http_response_code(404);
    }
} else {
    echo json_encode(["message" => "Dados incompletos."]);
    http_response_code(400);
}
?>