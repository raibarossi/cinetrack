# Análise do Tráfego HTTP

## 1. Primeira requisição observada

Durante a análise da aba Network do navegador, foi observada a seguinte requisição:

| Propriedade | Valor |
|---|---|
| Método HTTP | GET |
| URL | `https://m.media-amazon.com/images/S/sash/jNcGkiF4OqUrnlU.js` |
| Status HTTP | 200 OK |

O método GET é utilizado para solicitar um recurso ao servidor. Nesse caso, o navegador solicitou um arquivo JavaScript, e o servidor respondeu com sucesso.

## 2. Recursos estáticos

Foram identificados três recursos estáticos carregados pela página:

| Recurso | Método | Status | Content-Type |
|---|---|---|---|
| JavaScript | GET | 200 OK | `application/x-javascript` |
| CSS | GET | 200 OK | `text/css` |
| Imagem | GET | 200 OK | `image/jpeg` |

Os valores de Content-Type indicam o tipo de conteúdo retornado pelo servidor: código JavaScript, folha de estilos CSS e imagem JPEG, respectivamente.

## 3. Requisição com erro 404

Para provocar um erro, foi acessado manualmente um endereço inexistente no IMDb:

| Propriedade | Valor |
|---|---|
| Método HTTP | GET |
| URL | `https://www.imdb.com/aaaaa` |
| Status HTTP | 404 Not Found |

Diferentemente das respostas 200 OK, que indicam sucesso, o status 404 informa que o servidor não encontrou o recurso solicitado. Isso demonstra como o servidor responde quando o endereço requisitado não corresponde a uma página disponível.

## 4. Requisição Fetch/XHR

Durante a navegação pelo IMDb, foi identificada uma requisição na categoria Fetch/XHR relacionada ao serviço de publicidade da Amazon.

| Propriedade | Valor |
|---|---|
| Método HTTP | GET |
| URL | `https://api.ono.us-east-1.prod.mt.paets.advertising.amazon.dev/v1/ad-events/loaded/01M8T5VZKY5J805A1JMWKWHZA7?publisherId=imdb&ts=1796174905013&autoref=false` |
| Caminho | `/v1/ad-events/loaded/01M8T5VZKY5J805A1JMWKWHZA7` |
| Status HTTP | 204 No Content |

A resposta 204 No Content indica que a requisição foi processada com sucesso, mas o servidor não retornou um corpo de resposta. Nesse caso, a chamada está relacionada ao registro de um evento de carregamento de publicidade.

Essa requisição demonstra que aplicações web podem realizar chamadas HTTP em segundo plano para serviços externos, sem necessariamente recarregar a página.

O repositório atual do CineTrack não contém o arquivo `docs/requisitos.md` mencionado na atividade. Por isso, a comparação abaixo considera as rotas efetivamente implementadas no backend do projeto.

| Ação | Método HTTP | Rota |
|---|---|---|
| Listar filmes | GET | `/filmes` |
| Consultar filme específico | GET | `/filmes/:id` |
| Cadastrar filme | POST | `/filmes` |
| Atualizar filme | PUT | `/filmes/:id` |
| Remover filme | DELETE | `/filmes/:id` |

A requisição observada no IMDb utiliza o método GET para consultar um serviço externo, enquanto o CineTrack também utiliza GET para disponibilizar os filmes cadastrados. Em ambos os casos, o método representa uma operação de consulta, embora os objetivos e os recursos acessados sejam diferentes.

## 5. Relação com o CineTrack

Na Parte 2 do CineTrack, a listagem de filmes é realizada por meio do método HTTP GET, utilizando a rota `/filmes`. Quando o frontend solicita essa rota, o backend consulta os filmes cadastrados e retorna uma resposta no formato JSON, contendo uma lista de objetos. Cada objeto representa um filme e possui informações como identificador, título, ano, gênero, nota, status, comentário e pôster.

Assim, o navegador consegue receber os dados da API e exibi-los na interface, demonstrando a comunicação entre frontend e backend por meio do protocolo HTTP.