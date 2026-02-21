# Desafio Frontend Mobile - Plataforma Impacto

Aplicativo mobile com autenticação e CRUD, consumindo API fornecida no desafio técnico.

## Tecnologias utilizadas
- React Native + Expo
- Axios (com interceptors para token e Appkey)
- Context API + AsyncStorage para gerenciamento de autenticação
- React Navigation para navegação

## Funcionalidades implementadas
- Tela de Login (com CPF/login + senha)
- Validação de token (/is-auth)
- Logout
- CRUD de contatos com:
  - Lista de exibição (GET)
  - Criação (POST) com optimistic update
  - Edição (PUT)
  - Deleção (DELETE)

## Como rodar o projeto localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/seuusuario/nome-do-repo.git
   git clone https://github.com/Pedro-arevalo/desafio-mobile-socialme
   cd desafio-mobile-socialme

2. Baixe as dependências do projeto
   npm install
3. Configure o .env
   npm install dotenv
   
   Crie o arquivo .env e preencha nele os seguintes dados:

   EXPO_PUBLIC_API_URL=[URL]
   EXPO_PUBLIC_APP_KEY=[APPKEY]

4. Execute o projeto
   npx expo start

   Escaneie o QR Code pelo celular.
   
