import prisma from "../prisma/client.js";

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const response = `AI Response: ${message}`;

    const chat = await prisma.chat.create({
      data: {
        message,
        response,
      },
    });

    res.status(200).json(chat);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const chats = await prisma.chat.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(chats);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export {
  chatWithAI,
  getChatHistory,
};