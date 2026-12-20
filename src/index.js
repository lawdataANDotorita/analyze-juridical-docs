import OpenAI from "openai";

export default {
	async fetch(request, env, ctx) {
        const openai = new OpenAI({
            apiKey: env.OPENAI_API_KEY,
            baseURL: 'https://gateway.ai.cloudflare.com/v1/1719b913db6cbf5b9e3267b924244e58/analyze-juridical-docs/openai'
        })
        
        try {

            var oInput = await request.json();

            var sModel = !!oInput.model ? oInput.model : 'gpt-6-luna';
            // gpt-5 / gpt-6 models reason by default; temperature 0 is only accepted with reasoning_effort "none"
            var oReasoning = /^gpt-[56]/.test(sModel) ? { reasoning_effort: "none" } : {};
            var oMessages = !!oInput.messages ? oInput.messages : oInput;

            const chatCompletion = await openai.chat.completions.create({
                model: sModel,
                ...oReasoning,
                messages: oMessages,
                temperature: 0,
                max_completion_tokens: 2048,
                presence_penalty: 0,
                frequency_penalty: 0
            })
/*            
            const response = chatCompletion.choices[0].message.content;
            return new Response(JSON.stringify(response))
  */
            return new Response(JSON.stringify(chatCompletion))
            

            return new Response(JSON.stringify(oInput));
  
        } catch(e) {
            return new Response(e)
        }
	},
};