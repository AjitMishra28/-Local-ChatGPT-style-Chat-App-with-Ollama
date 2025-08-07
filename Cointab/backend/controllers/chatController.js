const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const fetch = require('node-fetch');

exports.createChat = async (req, res) => {
  const chat = await prisma.chat.create({ data: { title: 'New Chat' } });
  res.json(chat);
};

exports.sendMessage = async (req, res) => {
  const { chatId } = req.params;
  const { content } = req.body;

  await prisma.message.create({ data: { chatId: parseInt(chatId), role: 'user', content } });

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'gemma:1b', prompt: content, stream: true })
  });

  res.setHeader('Content-Type', 'text/plain');
  response.body.pipe(res);
};
