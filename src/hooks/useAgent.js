import { useState, useRef, useEffect } from 'react';
import { INITIAL_SPEC, updateSpecConstraints } from '../models/designSpec';

const START_MSG = "Welcome to Weaver & Loom. I'm your design consultant. Describe the rug you have in mind—you can talk about the space, the colors, or even the feeling you want to evoke. Feel free to upload inspiration at any time.";

export function useAgent() {
  const [messages, setMessages] = useState([
    {
      id: "intro",
      sender: "agent",
      text: START_MSG,
      timestamp: Date.now()
    }
  ]);
  
  const [spec, setSpec] = useState(INITIAL_SPEC);
  const [currentPreviewImage, setCurrentPreviewImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text, files = []) => {
    // 1. Add User Message
    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: text || "Please check my attached inspiration.",
      files: files.map(f => ({ name: f.name, url: URL.createObjectURL(f), type: f.type })),
      timestamp: Date.now()
    };
    
    const newChatHistory = [...messages, userMsg];
    setMessages(newChatHistory);
    setIsTyping(true);

    try {
      const historyContext = newChatHistory.map(m => `${m.sender.toUpperCase()}: ${m.text}`).join("\\n");
      
      const response = await fetch(`http://127.0.0.1:3001/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ historyContext, currentSpec: spec })
      });

      if (!response.ok) {
         const errorData = await response.json().catch(() => null);
         throw new Error(errorData && errorData.error ? `Google API Error: ${errorData.error}` : "Local backend not available or failed to respond.");
      }

      const parsedData = await response.json();
      if (parsedData.error) throw new Error(parsedData.error);

      // Deep assign modifications from Gemini
      const newSpec = updateSpecConstraints({ 
        ...spec, 
        ...parsedData.updatedSpec,
        designDirection: { ...spec.designDirection, ...parsedData.updatedSpec.designDirection },
        colors: { ...spec.colors, ...parsedData.updatedSpec.colors },
        dimensions: { ...spec.dimensions, ...parsedData.updatedSpec.dimensions },
        construction: spec.construction 
      });
      
      setSpec(newSpec);

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: "agent",
        text: parsedData.botResponse,
        timestamp: Date.now()
      }]);

      if (parsedData.readyToRender) {
         triggerImageGeneration(newSpec, historyContext);
      }

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: "system",
        text: "Error communicating with the Backend server. " + err.message,
        timestamp: Date.now()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const triggerImageGeneration = async (currentSpec, historyContext = "") => {
    setIsGenerating(true);
    
    const validPreviousImage = currentPreviewImage || null;

    try {
      const response = await fetch(`http://127.0.0.1:3001/api/generate-image`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          spec: currentSpec, 
          previousImage: validPreviousImage,
          historyContext: historyContext
        })
      });

      if (!response.ok) {
         throw new Error("Image generating backend endpoint failed.");
      }
      
      const data = await response.json();
      setCurrentPreviewImage(data.imageUrl);

    } catch(err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: "system",
        text: "Imagen 3 generation failed: " + err.message,
        timestamp: Date.now()
      }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const updateSpecDirectly = (updates) => {
    let newSpec = { ...spec, ...updates };
    newSpec = updateSpecConstraints(newSpec);
    setSpec(newSpec);
    
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: "system",
      text: "Configuration manually updated via interface.",
      timestamp: Date.now()
    }]);
  };

  return {
    messages,
    sendMessage,
    spec,
    updateSpecDirectly,
    currentPreviewImage,
    isGenerating,
    isTyping
  };
}
