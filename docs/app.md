# Nome da aplicação

Podcast menager

### Descrição

Um app no estilo netflix, onde possa centralizar diferentes episódios separador por categoria

### Domínio

Podcasts feitos em video

### Features

- Listar os podcsats em seções de categorias
  - [Saúde, fitnes, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

#### Feature

Listar os podcsats em seções de categorias

### Como vou implementar:

GET: Retorna lista de episódios

RESPONSE:

```js
[
    {
    podcastName: "flow",
    episodeName: "AFONSO PADILHA - Flow #613"
    videoId: "tH9KyI9dMnI"
    cover: "https://i.ytimg.com/vi/tH9KyI9dMnI/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=tH9KyI9dMnI",
    categories: ["humor"]
    },
    {
    podcastName: "flow",
    episodeName: "LEANDRO KARNAL - Flow #607"
    videoId: "Q8IqC7L-NjQ"
    cover: "https://i.ytimg.com/vi/Q8IqC7L-NjQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=Q8IqC7L-NjQ",
    categories: ["tecnologia"]
    }
]
```
