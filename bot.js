const { Client, GatewayIntentBits } = require("discord.js")
const axios = require("axios")

const client = new Client({
intents:[
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMessages,
GatewayIntentBits.MessageContent
]})

const DISCORD_TOKEN = process.env.DISCORD_TOKEN

const API_URL = "https://vqey.net/api.php"
const API_KEY = "zalrish3021"
const API_TOKEN = "kaltengpky809"

client.on("ready",()=>{
console.log("Bot Online")
})

client.on("messageCreate", async msg=>{

if(msg.author.bot) return

const regex = /https:\/\/s\.shopee\.co\.id\/([A-Za-z0-9]+)/

const match = msg.content.match(regex)

if(!match) return

const alias = match[1]
const url = match[0]

try{

await axios.post(API_URL,{
key:API_KEY,
token:API_TOKEN,
alias:alias,
url:url
})

msg.reply(`https://vqey.net/${alias}.mp4`)

}catch{

msg.reply("convert gagal")

}

})

client.login(DISCORD_TOKEN)
