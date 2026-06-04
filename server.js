require('dotenv').config();

const express = require('express');
const axios = require('axios');
const PORT = 3000
const app = express();

app.use(express.static('public'));

app.get('/buscar', async (req, res) => {

    try {

        const astro = req.query.astro;

        const resposta = await axios.get(
            `https://api.nasa.gov/planetary/apod`,
            {
                params: {
                    api_key: process.env.NASA_KEY,
                    count: 100
                }
            }
        );

        const imagens = resposta.data.filter(item => {

            const titulo =
                item.title?.toLowerCase() || '';

            const descricao =
                item.explanation?.toLowerCase() || '';

            return (
                item.media_type === 'image' &&
                !item.copyright &&
                (
                    titulo.includes(astro.toLowerCase()) ||
                    descricao.includes(astro.toLowerCase())
                )
            );
        });

        res.json(imagens);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: 'Erro ao buscar dados'
        });

    }

});

app.listen(PORT, () => {

    console.log(`Rodando na porta ${PORT}`);

});