import OpenAI from "openai"
import dotenv from 'dotenv'
import fs from 'fs'
dotenv.config()

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
  });
  

const prompt = "cyberbunk cityspace"

const result = await openai.images.generate({
    model : "openai/gpt-image-2.6-sunburst",
    prompt,
    size : "1920x1080",
    quality : "Low",
  })
  
  if(!fs.existsSync("images")){
    fs.mkdirSync("images")
  }
  
  
  const image_base24 = result.data[0].b64_json
  const image_bytes = Buffer.from(image_base24, "base64")
  
  fs.writeFileSync("images/image3.png", image_bytes)
  
  console.log("Image saved")
  