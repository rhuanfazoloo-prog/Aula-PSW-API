const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

let proximoId = 3;

let livros = [
  {
    id: 1,
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    ano: 1899,
    genero: 'Romance'
  },
  {
    id: 2,
    titulo: 'O Pequeno Príncipe',
    autor: 'Antoine de Saint-Exupéry',
    ano: 1943,
    genero: 'Fábula'
  }
];

function buscarLivroPorId(id) {
  return livros.find((livro) => livro.id === Number(id));
}

function dadosLivroValidos(livro) {
  return (
    typeof livro.titulo === 'string' && livro.titulo.trim() !== '' &&
    typeof livro.autor === 'string' && livro.autor.trim() !== '' &&
    typeof livro.ano === 'number' && !Number.isNaN(livro.ano) &&
    typeof livro.genero === 'string' && livro.genero.trim() !== ''
  );
}

app.get('/', (req, res) => {
  res.json({ mensagem: 'API do acervo de livros funcionando.' });
});

app.get('/livros', (req, res) => {
  res.json(livros);
});

app.get('/livros/:id', (req, res) => {
  const livro = buscarLivroPorId(req.params.id);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado.' });
  }

  res.json(livro);
});

app.post('/livros', (req, res) => {
  const { titulo, autor, ano, genero } = req.body;

  const novoLivro = {
    id: proximoId++,
    titulo,
    autor,
    ano,
    genero
  };

  if (!dadosLivroValidos(novoLivro)) {
    return res.status(400).json({ mensagem: 'Dados inválidos. Informe titulo, autor, ano e genero corretamente.' });
  }

  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

app.put('/livros/:id', (req, res) => {
  const livro = buscarLivroPorId(req.params.id);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado.' });
  }

  const { titulo, autor, ano, genero } = req.body;

  const livroAtualizado = {
    id: livro.id,
    titulo,
    autor,
    ano,
    genero
  };

  if (!dadosLivroValidos(livroAtualizado)) {
    return res.status(400).json({ mensagem: 'Dados inválidos. Informe todos os dados do livro corretamente.' });
  }

  const indice = livros.findIndex((item) => item.id === livro.id);
  livros[indice] = livroAtualizado;

  res.json(livroAtualizado);
});

app.patch('/livros/:id', (req, res) => {
  const livro = buscarLivroPorId(req.params.id);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado.' });
  }

  const { titulo, genero } = req.body;

  if (titulo === undefined && genero === undefined) {
    return res.status(400).json({ mensagem: 'Informe pelo menos titulo ou genero para atualizar.' });
  }

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ mensagem: 'Título inválido.' });
    }

    livro.titulo = titulo;
  }

  if (genero !== undefined) {
    if (typeof genero !== 'string' || genero.trim() === '') {
      return res.status(400).json({ mensagem: 'Gênero inválido.' });
    }

    livro.genero = genero;
  }

  res.json(livro);
});

app.delete('/livros/:id', (req, res) => {
  const livro = buscarLivroPorId(req.params.id);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado.' });
  }

  livros = livros.filter((item) => item.id !== livro.id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
