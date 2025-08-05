// api/rd-callback.js

export default async function handler(req, res) {
  const { code, state } = req.query;

  if (!code) {
    return res.status(400).send("Código não encontrado na URL.");
  }

  // Apenas exibe o código para copiar manualmente
  return res.status(200).send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
        <h2>✅ Código recebido da RD Station:</h2>
        <p style="font-size: 18px;"><code>${code}</code></p>
        <p>Agora você pode trocar esse código por um token de acesso no backend.</p>
      </body>
    </html>
  `);
}
