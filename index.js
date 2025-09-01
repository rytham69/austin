const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Bot is running!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Web server running on port ${PORT}`));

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
