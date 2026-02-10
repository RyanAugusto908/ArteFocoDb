<?php
// usuarios.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $stmt = $pdo->prepare("SELECT id, nome, email FROM usuarios");
        $stmt->execute();
        $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($usuarios);
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        if(!empty($data->nome) && !empty($data->email) && !empty($data->senha)){
            // Criptografa a senha antes de salvar
            $senhaHash = password_hash($data->senha, PASSWORD_DEFAULT);
            
            $stmt = $pdo->prepare("INSERT INTO usuarios (nome, email, senha) VALUES (:nome, :email, :senha)");
            $stmt->bindParam(":nome", $data->nome);
            $stmt->bindParam(":email", $data->email);
            $stmt->bindParam(":senha", $senhaHash);
            
            if($stmt->execute()){
                echo json_encode(["message" => "Usuário criado."]);
                http_response_code(201);
            } else {
                echo json_encode(["message" => "Erro ao criar usuário."]);
                http_response_code(503);
            }
        }
        break;

    case 'PUT':
        // Pega o ID da URL (?id=1)
        $id = isset($_GET['id']) ? $_GET['id'] : die(json_encode(["error" => "ID não fornecido"]));
        $data = json_decode(file_get_contents("php://input"));

        // Monta a query dinamicamente
        $fields = [];
        if(!empty($data->name)) $fields[] = "nome = :nome";
        if(!empty($data->email)) $fields[] = "email = :email";
        if(!empty($data->senha)) $fields[] = "senha = :senha";

        if(empty($fields)) {
            echo json_encode(["message" => "Nada para atualizar."]);
            break;
        }

        $sql = "UPDATE usuarios SET " . implode(", ", $fields) . " WHERE id = :id";
        $stmt = $pdo->prepare($sql);

        $stmt->bindParam(":id", $id);
        if(!empty($data->name)) $stmt->bindParam(":nome", $data->name);
        if(!empty($data->email)) $stmt->bindParam(":email", $data->email);
        if(!empty($data->senha)) {
            $senhaHash = password_hash($data->senha, PASSWORD_DEFAULT);
            $stmt->bindParam(":senha", $senhaHash);
        }

        if($stmt->execute()){
            echo json_encode(["message" => "Usuário atualizado."]);
        } else {
            echo json_encode(["message" => "Erro ao atualizar."]);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? $_GET['id'] : die(json_encode(["error" => "ID não fornecido"]));
        
        $stmt = $pdo->prepare("DELETE FROM usuarios WHERE id = :id");
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()){
            echo json_encode(["message" => "Usuário deletado."]);
        } else {
            echo json_encode(["message" => "Erro ao deletar."]);
        }
        break;
}
?>