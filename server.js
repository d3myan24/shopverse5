const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Настройка CORS (измените origin под ваш фронтенд)
app.use(cors({
  origin: 'http://localhost:5500', // адрес вашего фронтенда (где открываете HTML)
}));

app.use(express.json());

// Настройка транспорта для nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail', // или другой, например, 'yandex'
  auth: {
    user: 'your-email@gmail.com',      // ваша почта
    pass: 'your-email-password',       // пароль или app password (рекомендуется использовать app password)
  },
});

app.post('/send-order', (req, res) => {
  const { name, email, phone, address, cartDetails } = req.body;

  if (!email || !cartDetails) {
    return res.status(400).json({ message: 'Email и заказ обязательны' });
  }

  const mailOptions = {
    from: '"ShopVerse" <your-email@gmail.com>',
    to: email, // отправляем на email клиента (или свой, если нужно)
    subject: 'Ваш заказ на ShopVerse',
    text: `
Здравствуйте, ${name}!

Спасибо за ваш заказ. Вот детали вашего заказа:

Телефон: ${phone}
Адрес доставки: ${address}

Заказ:
${cartDetails}

Мы свяжемся с вами в ближайшее время.
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Ошибка при отправке письма:', error);
      return res.status(500).json({ message: 'Ошибка при отправке письма' });
    }
    console.log('Письмо отправлено: ' + info.response);
    res.json({ message: 'Письмо отправлено успешно' });
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
