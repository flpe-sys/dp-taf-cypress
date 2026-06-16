# language: pt

Funcionalidade: Login no sistema

  Cenário: Login com sucesso
    Dado que o usuario acesse o sistema
    E preecha o campo usuario
    E preecha o campo senha
    Quando o usuario acionar o botão Entrar
    Então o usuario entará na página inicial do sistema

    Cenário: Login incorretamente
    Dado que o usuario acesse o sistema
    E preecha o campo usuario
    E preecha o campo senha incorreta
    Quando o usuario acionar o botão Entrar
    Então exibirá uma mensagem de erro