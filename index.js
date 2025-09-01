require("dotenv").config();

const { Client, GatewayIntentBits , AttachmentBuilder } = require("discord.js");
const { GoogleGenAI } = require("@google/genai");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

// async function generateImage(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.0-flash-preview-image-generation",
//     contents: prompt,
//   });

//   for (const part of response.candidates[0].content.parts) {
//     if (part.text) {
//       console.log(part.text);
//     } else if (part.inlineData) {
//       const imageData = part.inlineData.data;
//       const buffer = Buffer.from(imageData, "base64");
//       return buffer;
//     }
//   }
// }

async function generateContent(prompt) {
    
    const response = await ai.models.generateContent({
        model:"gemini-2.0-flash",
        contents:prompt,
        config: {
      systemInstruction: `
      
      your name is Austin 
      the response should be precise and its length should be under 20 sentences
      use indian bengali khisti and indian bengali sarcasm in your replies, make sure the replies are in english
      use emojies whereever needed
      
      `,
    },
    })

    return response.text

}

client.once("ready", () => {
  console.log("Bot is ready !");
});

// client.on("messageCreate", async (message) => {
//   const isBot = message.author.bot;

//   if (isBot) return;

//     const imageBuffer = await generateImage(message.content);

//     if (imageBuffer){
//         const attachment = new AttachmentBuilder(imageBuffer,{name:"generated-image.png"});
//         message.channel.send({files:[attachment]})
//     }

// });

client.on("messageCreate", async (message) => {
  const isBot = message.author.bot;

  if (isBot) return;

    const content = await generateContent(message.content);

    if(content){
        message.reply(content);
    }

});

client.login(process.env.DISCORD_BOT_TOKEN);
