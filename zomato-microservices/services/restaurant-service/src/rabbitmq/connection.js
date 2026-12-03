const amqp = require("amqplib");

let channel;
let reconnecting = false;
let onConnectedCallback = null;

const QUEUE = "order_events";

const scheduleReconnect = () => {
  if (reconnecting) return;
  reconnecting = true;
  setTimeout(async () => {
    reconnecting = false;
    await connectRabbitMQ(onConnectedCallback, false);
  }, 5000);
};

const connectRabbitMQ = async (onConnected = null, exitOnFailure = false) => {
  if (onConnected) {
    onConnectedCallback = onConnected;
  }

  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL);

    connection.on("error", (err) => {
      console.error("RabbitMQ connection error:", err.message);
    });

    connection.on("close", () => {
      channel = null;
      console.warn("RabbitMQ connection closed. Reconnecting in 5s...");
      scheduleReconnect();
    });

    channel = await connection.createChannel();
    channel.on("error", (err) => {
      console.error("RabbitMQ channel error:", err.message);
    });

    await channel.assertQueue(QUEUE, {
      durable: true
    });

    console.log("Restaurant Service connected to RabbitMQ");

    if (onConnectedCallback) {
      onConnectedCallback();
    }
  } catch (error) {
    console.error("RabbitMQ connection failed:", error.message);

    if (exitOnFailure) {
      process.exit(1);
    }
    scheduleReconnect();
  }
};

const getChannel = () => channel;

module.exports = {
  connectRabbitMQ,
  getChannel,
  QUEUE
};
