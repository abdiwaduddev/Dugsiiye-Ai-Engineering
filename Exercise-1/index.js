import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
  });


  const Blogpost = async (prompt) => {
    const response = await openai.chat.completions.create({
      model : "openai/gpt-6-luna",
      messages : [
        {
          role : "user",
          content : prompt
        }
      ],
      max_completion_tokens : 1000,
      stream : true
    })

    let fullResponse = "";

      for await (const chunk of response) {
        const content = chunk.choices[0]?.delta?.content || "";
        process.stdout.write(content);
        fullResponse += content;
      }
      console.log("\\n--- Stream Complete ---");
      return fullResponse;
  }

const result = await Blogpost("Explain What is AI engineering");
console.log(result);

const summarizeText = async (text, lenght = "short") => {
    const lengethInstruction = {
      short: "in 2-5 sentences",
      medium: "in 1-2 paragraphs",
      long: "in 3-5 paragraphs",
    };
  
    const response = await openai.chat.completions.create({
      model: "openai/gpt-6-luna",
      messages: [
        {
          role: "user",
          content: `Summarize the following text ${lengethInstruction[lenght]}: ${text}`,
        },
      ],
      max_tokens: lenght === "short" ? 10 : lenght === "medium" ? 200 : 500,
    });
  
    return response.choices[0].message.content;
  };
  
  const longArticle = `**AI engineering** is the practice of building reliable software systems that use artificial intelligence—especially machine-learning models—to solve real problems.

It combines **software engineering** with **AI and data science**. An AI engineer might:

- Choose or adapt a model for a task
- Prepare data and connect it to the model
- Build the surrounding application, such as an assistant or recommendation feature
- Test the system for accuracy, reliability, safety, and bias
- Deploy it and monitor how it performs over time

For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.

**How it differs from related fields:**
- **AI research** focuses on developing new methods and models.
- **Data science** focuses on analyzing data and drawing conclusions.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.

In short, AI engineering is about making AI useful, safe, and reliable in real-world software.\n--- Stream Complete ---
**AI engineering** is the practice of building reliable software systems that use artificial intelligence—especially machine-learning models—to solve real problems.

It combines **software engineering** with **AI and data science**. An AI engineer might:

- Choose or adapt a model for a task
- Prepare data and connect it to the model
- Build the surrounding application, such as an assistant or recommendation feature
- Test the system for accuracy, reliability, safety, and bias

- Choose or adapt a model for a task
- Prepare data and connect it to the model
- Build the surrounding application, such as an assistant or recommendation feature
- Test the system for accuracy, reliability, safety, and bias
- Prepare data and connect it to the model
- Build the surrounding application, such as an assistant or recommendation feature
- Test the system for accuracy, reliability, safety, and bias
- Deploy it and monitor how it performs over time

For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.   

**How it differs from related fields:**
- **AI research** focuses on developing new methods and models.
- Deploy it and monitor how it performs over time

For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.   

**How it differs from related fields:**
- Deploy it and monitor how it performs over time

For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.   
- Deploy it and monitor how it performs over time

- Deploy it and monitor how it performs over time

- Deploy it and monitor how it performs over time
- Deploy it and monitor how it performs over time
- Deploy it and monitor how it performs over time

For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.   

**How it differs from related fields:**
- **AI research** focuses on developing new methods and models.
- **Data science** focuses on analyzing data and drawing conclusions.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.
For example, creating a customer-support chatbot is not just choosing a language model. It also involves connecting the chatbot to the right information, designing how it responds, protecting user data, measuring answer quality, and maintaining the service.   

**How it differs from related fields:**
- **AI research** focuses on developing new methods and models.
- **Data science** focuses on analyzing data and drawing conclusions.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.

**How it differs from related fields:**
- **AI research** focuses on developing new methods and models.
- **Data science** focuses on analyzing data and drawing conclusions.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.
- **AI research** focuses on developing new methods and models.
- **Data science** focuses on analyzing data and drawing conclusions.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.
- **AI engineering** focuses on turning AI capabilities into dependable products and services.

In short, AI engineering is about making AI useful, safe, and reliable in real-world software.`
  
  const summary = await summarizeText(longArticle);
  console.log(summary)


  const answerQuestion = async (context, question) => {
    const response = await openai.chat.completions.create({
      model: 'openai/gpt-6-luna',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that answers questions based on the provided context. If the answer is not in the context, say so.'
        },
        {
          role: 'user',
          content: `Context: ${context}\\n\\nQuestion: ${question}`
        }
      ],
      max_tokens: 200
    });
  
    return response.choices[0].message.content;
  };
  
  // Usage
  const context = `
  **AI engineering** is the practice of designing, building, deploying, and maintaining software systems that use artificial intelligence.

It combines software engineering with machine learning and data work. AI engineers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.

AI engineering is broader than creating models: it also involves making AI systems useful, dependable, secure, and maintainable in real-world settings.\n--- Stream Complete ---
**AI engineering** is the practice of designing, building, deploying, and maintaining software systems that use artificial intelligence.

It combines software engineering with machine learning and data work. AI engineers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
eers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.

AI engineering is broader than creating models: it also involves making AI systems useful, dependable, secure, and maintainable in real-world settings.
eers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.

AI engineering is broader than creating models: it also involves making AI systems useful, dependable, secure, and maintaineers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.
eers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

eers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time
eers may:

- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time


- Choose or train an AI model
- Connect it to an app, service, or business process
- Prepare and manage the data it uses
- Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a - Test its accuracy, safety, speed, and reliability
- Deploy it and monitor how it performs over time

For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.


For example, an AI engineer might build a customer-support assistant that uses a language model to answer questions from a company’s documents.

AI engineering is broader than creating models: it also involves making AI systems useful, dependable, secure, and maintaincompany’s documents.

AI engineering is broader than creating models: it also involves making AI systems useful, dependable, secure, and maintainAIabablable in reabableaable in real-world settings.
  `;
  
  const answer = await answerQuestion(context, "What is ai engineering?");
  console.log('Answer:', answer);
  

