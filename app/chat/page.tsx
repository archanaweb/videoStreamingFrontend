"use client"


import { generateTextAction } from "@/app/actions/aiAction";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


export default function chatWithAi(){

    const [prompt, setPrompt] = useState("")
    const [response, setResponse] = useState("")
    const handleSendPrompt = async (prompt: string) =>{
        const output = await generateTextAction(prompt);
        setResponse(output);
        setPrompt("")

    }
    return (
        <>
        <div className="w-3xl h-full p-4">
            <div className="mt-4 flex-1 overflow-y-auto rounded p-2">
                    {/* Chat messages will be displayed here */}
                     {response && (
                    <div className="text-gray-700 leading-7">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {response}
                        </ReactMarkdown>    
                    </div>
                )}
                </div>
            <div className="flex justify-between items-center mt-4 gap-2">
                <input type="text" 
                    placeholder="Type your message..." 
                    className="w-full p-2 border rounded"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                     onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSendPrompt(prompt);
                        }
                    }} />
                <button className="cursor-pointer py-2 px-4 bg-blue-500 text-white rounded" onClick={() => handleSendPrompt(prompt)}>
                    Send
                </button>
                
            </div>
        </div>
        </>
    )
}