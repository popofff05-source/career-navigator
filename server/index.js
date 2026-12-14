const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
const PORT = 3000;

// 1. Подключение к базе данных SQLite через Sequelize
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // файл базы создастся автоматически
  logging: false,
});

// 2. Модель "Vacancy" (Вакансия)
const Vacancy = sequelize.define('Vacancy', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  company: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  requiredEducation: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  requiredSkills: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

// 3. Middleware для парсинга JSON
app.use(express.json());

// 4. Базовые endpoint-ы

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Сервер "Карьерный навигатор" работает!' });
});

// Получить список всех вакансий
app.get('/api/vacancies', async (req, res) => {
  try {
    const vacancies = await Vacancy.findAll();
    res.json(vacancies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка при получении списка вакансий' });
  }
});

// Создать новую вакансию
app.post('/api/vacancies', async (req, res) => {
  try {
    const { title, company, requiredEducation, requiredSkills } = req.body;

    const newVacancy = await Vacancy.create({
      title,
      company,
      requiredEducation,
      requiredSkills,
    });

    res.status(201).json(newVacancy);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Ошибка при создании вакансии. Проверьте переданные данные.' });
  }
});

// 5. Синхронизация с БД и запуск сервера
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к SQLite успешно установлено.');

    await sequelize.sync();
    console.log('Таблицы синхронизированы.');

    app.listen(PORT, () => {
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  } catch (error) {
    console.error('Не удалось подключиться к базе данных:', error);
  }
}

startServer();