import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Code2, Sparkles, Copy, Check, Bot, User } from 'lucide-react';
import type { ChatMessage } from '../types/sap';
import { AmbiguityCard } from './AmbiguityCard';
import { GroundedResultTable } from './GroundedResultTable';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onThresholdUpdate: (threshold: number) => void;
  isLoading: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  onThresholdUpdate,
  isLoading,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedSqlId, setCopiedSqlId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleCopySql = (sql: string, id: string) => {
    navigator.clipboard.writeText(sql);
    setCopiedSqlId(id);
    setTimeout(() => setCopiedSqlId(null), 2000);
  };

  return (
    <div className="chat-container bg-slate-900/90 border border-slate-800 rounded-2xl flex flex-col h-[650px] shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-bold text-white">SAP Reconciliation Chatbot</h3>
            <p className="text-[11px] text-slate-400">Natural Language to ANSI SQL Translation Engine</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <span className="badge-pill bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
            Data-Grounded
          </span>
          <span className="badge-pill bg-indigo-500/20 text-indigo-300 font-mono text-[10px]">
            Strict Schema EKKO/EKPO/EKBE
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 mb-1">
              {msg.sender === 'user' ? (
                <>
                  <span className="font-semibold text-indigo-300">Financial Reviewer</span>
                  <User className="w-3 h-3 text-indigo-400" />
                </>
              ) : (
                <>
                  <Bot className="w-3 h-3 text-indigo-400" />
                  <span className="font-semibold text-indigo-400">SUPERVITY SAP Copilot</span>
                </>
              )}
              <span>• {msg.timestamp}</span>
            </div>

            {msg.sender === 'user' && (
              <div className="bg-indigo-600 text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-none max-w-xl shadow-md">
                {msg.text}
              </div>
            )}

            {msg.sender === 'assistant' && (
              <div className="w-full max-w-4xl space-y-3">
                <div className="bg-slate-850 border border-slate-800 text-slate-200 text-sm p-4 rounded-2xl rounded-tl-none leading-relaxed shadow-lg">
                  {msg.text}
                </div>

                {msg.ambiguity && (
                  <AmbiguityCard
                    ambiguity={msg.ambiguity}
                    onThresholdChange={onThresholdUpdate}
                    onSelectAlternative={onSendMessage}
                  />
                )}

                {msg.sqlQuery && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden text-xs font-mono">
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 border-b border-slate-800 text-slate-400">
                      <div className="flex items-center space-x-2">
                        <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="font-bold text-slate-200">Generated ANSI SQL Query</span>
                      </div>
                      <button
                        onClick={() => handleCopySql(msg.sqlQuery!, msg.id)}
                        className="flex items-center space-x-1 text-[11px] text-slate-400 hover:text-white transition-colors"
                      >
                        {copiedSqlId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedSqlId === msg.id ? 'Copied SQL' : 'Copy SQL'}</span>
                      </button>
                    </div>

                    <pre className="p-3 text-indigo-300 overflow-x-auto leading-relaxed">
                      <code>{msg.sqlQuery}</code>
                    </pre>

                    {msg.explanationSteps && msg.explanationSteps.length > 0 && (
                      <div className="p-3 bg-slate-900/60 border-t border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                        <div className="font-semibold text-slate-300 mb-1 flex items-center">
                          <Code2 className="w-3 h-3 mr-1 text-indigo-400" /> Query Translation Logic &amp; Joins:
                        </div>
                        {msg.explanationSteps.map((step, idx) => (
                          <div key={idx} className="flex items-start space-x-1.5">
                            <span className="text-indigo-400 font-bold">•</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {msg.queryResult && <GroundedResultTable queryResult={msg.queryResult} />}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 text-xs text-indigo-400 p-4 bg-slate-950/60 rounded-xl border border-indigo-500/20 animate-pulse">
            <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
            <span>Translating natural language prompt into SQL query and verifying SAP database grounding...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-slate-800 bg-slate-950/80 flex space-x-2">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Ask any natural-language question against SAP tables (e.g. 'Which POs have unmatched receipts over $1,000?')..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono shadow-inner"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isLoading}
          className="btn-primary bg-indigo-600 hover:bg-indigo-500 text-white px-5 rounded-xl font-semibold flex items-center justify-center space-x-1.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-600/30"
        >
          <span>Query SAP</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
