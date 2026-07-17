import "dotenv/config";

const getOpenAIAPIResponse = async(message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY.trim()}`
        },
        body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            messages: [{
                role: "user",
                content: message
            }]
        })
    };

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", options);
        const data = await response.json();
        if (!response.ok) {
            console.error("Groq API Error:", data);
            return "Error from API: " + (data.error?.message || "Unknown error");
        }
        return data.choices[0].message.content; //reply
    } catch(err) {
        console.log("Fetch Error:", err);
    }
}

export default getOpenAIAPIResponse;