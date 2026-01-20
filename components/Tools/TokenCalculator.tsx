'use client';

import React, { useState, useEffect } from 'react';
import { encode } from 'gpt-tokenizer';
import { 
  Calculator, DollarSign, Copy, Check, Plus, Trash2, Settings2, 
  MessageSquare, FileText, Download, AlertTriangle, TrendingUp 
} from 'lucide-react';

// Pricing Data
const DEFAULT_MODELS = [
  {
    category: 'OpenAI',
    models: [
      { name: 'GPT-4o', input: 2.50, output: 10.00 },
      { name: 'GPT-4o Mini', input: 0.15, output: 0.60 },
      { name: 'o1-preview', input: 15.00, output: 60.00 },
    ]
  },
  {
    category: 'Anthropic',
    models: [
      { name: 'Claude 3.5 Sonnet', input: 3.00, output: 15.00 },
      { name: 'Claude 3.5 Haiku', input: 0.80, output: 4.00 },
    ]
  },
  {
    category: 'Google',
    models: [
      { name: 'Gemini 1.5 Pro', input: 1.25, output: 5.00 },
      { name: 'Gemini 1.5 Flash', input: 0.075, output: 0.30 },
    ]
  },
  {
    category: 'DeepSeek',
    models: [
      { name: 'DeepSeek Coder V2', input: 0.14, output: 0.28 },
      { name: 'DeepSeek V3', input: 0.14, output: 0.28 },
    ]
  },
  {
    category: 'Mistral',
    models: [
      { name: 'Mistral Large 2', input: 2.00, output: 6.00 },
      { name: 'Codestral', input: 1.00, output: 3.00 },
    ]
  },
  {
    category: 'Meta (Hosted)',
    models: [
      { name: 'Llama 3.1 405B', input: 3.00, output: 3.00 },
      { name: 'Llama 3.3 70B', input: 0.23, output: 0.40 },
    ]
  }
];

type Message = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

export default function TokenCalculator() {
  const [mode, setMode] = useState<'single' | 'chat'>('single');
  
  // Single Mode State
  const [text, setText] = useState('');
  
  // Chat Mode State
  const [messages, setMessages] = useState<Message[]>([
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: '' }
  ]);

  // Common State
  const [tokens, setTokens] = useState(0);
  const [copied, setCopied] = useState(false);
  const [budget, setBudget] = useState<string>('');
  
  // Custom Model State
  const [showCustom, setShowCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customInput, setCustomInput] = useState('');
  const [customOutput, setCustomOutput] = useState('');
  const [customModels, setCustomModels] = useState<{name: string, input: number, output: number}[]>([]);

  // Calculate tokens
  useEffect(() => {
    let count = 0;
    try {
      if (mode === 'single') {
        if (text) count = encode(text).length;
      } else {
        // Chat overhead calculation (approximate for OpenAI models)
        // Every message follows <|start|>{role/name}\n{content}<|end|>\n
        const tokensPerMessage = 3; 
        const tokensPerName = 1;
        
        messages.forEach(msg => {
          count += tokensPerMessage;
          if (msg.content) count += encode(msg.content).length;
        });
        
        count += 3; // every reply is primed with <|start|>assistant<|message|>
      }
    } catch (e) {
      console.error("Tokenization error", e);
      // Fallback
      if (mode === 'single') count = Math.ceil(text.length / 4);
      else count = Math.ceil(messages.reduce((acc, m) => acc + m.content.length, 0) / 4);
    }
    setTokens(count);
  }, [text, messages, mode]);

  const calculateCost = (pricePerMillion: number) => {
    return ((tokens / 1000000) * pricePerMillion);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tokens.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMessageChange = (index: number, content: string) => {
    const newMessages = [...messages];
    newMessages[index].content = content;
    setMessages(newMessages);
  };

  const addMessage = () => {
    setMessages([...messages, { role: 'user', content: '' }]);
  };

  const removeMessage = (index: number) => {
    if (messages.length <= 1) return;
    const newMessages = [...messages];
    newMessages.splice(index, 1);
    setMessages(newMessages);
  };

  const addCustomModel = () => {
    if (!customName || !customInput || !customOutput) return;
    setCustomModels([...customModels, {
      name: customName,
      input: parseFloat(customInput),
      output: parseFloat(customOutput)
    }]);
    setCustomName(''); setCustomInput(''); setCustomOutput('');
  };

  const exportCSV = () => {
    const date = new Date().toISOString().split('T')[0];
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Model,Provider,Estimated Tokens,Input Cost ($/1M),Output Cost ($/1M),Estimated Total Cost ($)\n";

    const allModels = [
      ...customModels.map(m => ({ ...m, provider: 'Custom' })),
      ...DEFAULT_MODELS.flatMap(c => c.models.map(m => ({ ...m, provider: c.category })))
    ];

    allModels.forEach(m => {
      // Assuming input tokens mostly for calculator (simplification as we don't slit in/out seamlessly yet for calculation)
      // For estimate, we treat 'tokens' as input tokens.
      const cost = calculateCost(m.input).toFixed(6);
      csvContent += `${m.name},${m.provider},${tokens},${m.input},${m.output},${cost}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `token_cost_report_${date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getBudgetStatus = (cost: number) => {
    if (!budget) return 'neutral';
    const budg = parseFloat(budget);
    if (isNaN(budg) || budg === 0) return 'neutral';
    
    const percent = (cost / budg) * 100;
    if (percent > 100) return 'exceeded';
    if (percent > 80) return 'warning';
    return 'ok';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
      
      {/* LEFT: Input Area */}
      <div className="lg:w-7/12 p-0 flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200">
        {/* Toolbar */}
        <div className="flex border-b border-gray-100">
           <button
             onClick={() => setMode('single')}
             className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${mode === 'single' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
           >
             <FileText className="w-4 h-4" /> Single Prompt
           </button>
           <button
             onClick={() => setMode('chat')}
             className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${mode === 'chat' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
           >
             <MessageSquare className="w-4 h-4" /> Conversation
           </button>
        </div>

        <div className="p-6 flex-1 flex flex-col bg-gray-50/30">
          {mode === 'single' ? (
            <div className="flex-1 flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-2 flex justify-between">
                <span>Input Text</span>
                <span className="text-gray-400 font-normal">{text.length} chars</span>
              </label>
              <textarea
                className="flex-1 w-full border border-gray-300 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none min-h-[400px]"
                placeholder="Paste your prompt or document here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col space-y-4 overflow-y-auto max-h-[600px] pr-2">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-800 flex items-start gap-2">
                <TrendingUp className="w-4 h-4 flex-shrink-0" />
                <p>Conversation mode adds tokens for message overhead (approx 3-4 tokens per message) to give a more accurate Context Window estimate.</p>
              </div>
              {messages.map((msg, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm group">
                  <div className="flex justify-between items-center mb-2">
                    <select 
                      value={msg.role}
                      onChange={(e) => {
                        const newMsgs = [...messages];
                        newMsgs[idx].role = e.target.value as any;
                        setMessages(newMsgs);
                      }}
                      className="text-xs font-bold uppercase tracking-wider bg-gray-100 border-none rounded px-2 py-1 cursor-pointer hover:bg-gray-200"
                    >
                      <option value="system">System</option>
                      <option value="user">User</option>
                      <option value="assistant">Assistant</option>
                    </select>
                    <button onClick={() => removeMessage(idx)} className="text-gray-300 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    className="w-full text-sm border-0 focus:ring-0 p-0 resize-none min-h-[60px]"
                    placeholder={`Enter ${msg.role} message...`}
                    value={msg.content}
                    onChange={(e) => handleMessageChange(idx, e.target.value)}
                  />
                </div>
              ))}
              <button 
                onClick={addMessage}
                className="flex items-center justify-center gap-2 w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all font-medium"
              >
                <Plus className="w-4 h-4" /> Add Message
              </button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Stats & Costs */}
      <div className="lg:w-5/12 bg-white flex flex-col border-t lg:border-t-0">
        {/* Counters */}
        <div className="p-8 bg-blue-600 text-white text-center">
            <span className="block text-sm font-medium opacity-80 uppercase tracking-wider mb-2">
              Total Tokens
            </span>
            <div className="text-6xl font-bold tracking-tight mb-4">
              {tokens.toLocaleString()}
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-sm bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 text-sm bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full transition-colors"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
            </div>
        </div>

        {/* Budget & Model Settings */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-4">
          <div className="flex-1">
             <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="number" 
                  placeholder="Set Budget ($)" 
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
             </div>
          </div>
          <button 
            onClick={() => setShowCustom(!showCustom)}
            className={`p-2 rounded-lg border ${showCustom ? 'bg-blue-100 border-blue-300 text-blue-700' : 'bg-white border-gray-300 text-gray-600'}`}
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>

        {/* Custom Model Form */}
        {showCustom && (
          <div className="p-4 bg-blue-50 border-b border-blue-100 animate-in slide-in-from-top-2">
             <div className="grid grid-cols-2 gap-2 mb-2">
                <input placeholder="Name" value={customName} onChange={e=>setCustomName(e.target.value)} className="col-span-2 text-xs p-2 rounded border border-gray-200" />
                <input type="number" placeholder="In $/M" value={customInput} onChange={e=>setCustomInput(e.target.value)} className="text-xs p-2 rounded border border-gray-200" />
                <input type="number" placeholder="Out $/M" value={customOutput} onChange={e=>setCustomOutput(e.target.value)} className="text-xs p-2 rounded border border-gray-200" />
             </div>
             <button onClick={addCustomModel} disabled={!customName} className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded">Add Custom Model</button>
          </div>
        )}

        {/* Cost List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
           {customModels.length > 0 && (
             <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-500 uppercase">Custom</h4>
                {customModels.map((m, i) => {
                  const cost = parseFloat(calculateCost(m.input).toFixed(6));
                  const status = getBudgetStatus(cost);
                  return (
                    <div key={i} className={`flex justify-between items-center p-3 rounded-lg border ${status === 'exceeded' ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'}`}>
                      <div>
                        <div className="font-bold text-sm text-gray-900">{m.name}</div>
                        <div className="text-xs text-gray-400">${m.input}/M</div>
                      </div>
                      <div className="text-right">
                        <div className={`font-mono font-bold ${status==='exceeded' ? 'text-red-600' : 'text-gray-900'}`}>${cost}</div>
                        {status === 'exceeded' && <span className="text-[10px] text-red-500 font-bold flex items-center justify-end gap-1"><AlertTriangle className="w-3 h-3"/> Over Budget</span>}
                      </div>
                    </div>
                  );
                })}
             </div>
           )}

           {DEFAULT_MODELS.map((cat) => (
             <div key={cat.category} className="space-y-2">
               <h4 className="text-xs font-bold text-gray-500 uppercase sticky top-0 bg-white py-1">{cat.category}</h4>
               {cat.models.map((m) => {
                  const cost = parseFloat(calculateCost(m.input).toFixed(6));
                  const status = getBudgetStatus(cost);
                  
                  return (
                    <div key={m.name} className={`flex justify-between items-center p-3 rounded-lg border transition-all hover:shadow-sm ${status === 'exceeded' ? 'bg-red-50 border-red-200 ring-1 ring-red-200' : status === 'warning' ? 'bg-yellow-50 border-yellow-200' : 'bg-white border-gray-200 hover:border-blue-300'}`}>
                       <div>
                          <div className="font-bold text-sm text-gray-800">{m.name}</div>
                          <div className="text-xs text-gray-400">Input: ${m.input}/M</div>
                       </div>
                       <div className="text-right">
                          <div className={`font-mono font-bold ${status==='exceeded' ? 'text-red-600' : status==='warning' ? 'text-yellow-600' : 'text-gray-900'}`}>
                            ${cost}
                          </div>
                          {status === 'exceeded' && (
                            <span className="text-[10px] text-red-500 font-bold flex items-center justify-end gap-1">
                              <AlertTriangle className="w-3 h-3"/> Exceeded
                            </span>
                          )}
                       </div>
                    </div>
                  );
               })}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
