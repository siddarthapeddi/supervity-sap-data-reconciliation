import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MetricsOverview } from './components/MetricsOverview';
import { SampleQueriesCarousel } from './components/SampleQueriesCarousel';
import { ChatInterface } from './components/ChatInterface';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { SchemaDictionary } from './components/SchemaDictionary';
import { CSVImporter } from './components/CSVImporter';
import { DemoGuideModal } from './components/DemoGuideModal';
import type { ChatMessage, SampleQuery } from './types/sap';
import { sqlEngine } from './engine/sqlEngine';
import { textToSqlEngine } from './engine/textToSql';
import { SAMPLE_QUERIES } from './data/sapData';

export function App() {
  const [activeTables, setActiveTables] = useState(sqlEngine.getActiveTables());
  const [isSchemaOpen, setIsSchemaOpen] = useState(false);
  const [isCSVOpen, setIsCSVOpen] = useState(false);
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeQueryId, setActiveQueryId] = useState<string | undefined>('unmatched-over-1000');

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    runInitialQuery();
  }, []);

  const runInitialQuery = async () => {
    setIsLoading(true);
    const targetQuery = SAMPLE_QUERIES.find(q => q.id === 'unmatched-over-1000') || SAMPLE_QUERIES[0];
    
    const translation = await textToSqlEngine.translateAndExecute(targetQuery.prompt);

    const initialUserMsg: ChatMessage = {
      id: 'init-user-1',
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: targetQuery.prompt
    };

    const initialAssistantMsg: ChatMessage = {
      id: 'init-asst-1',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: translation.summaryText,
      sqlQuery: translation.sql,
      queryResult: translation.queryResult,
      ambiguity: translation.ambiguity,
      explanationSteps: translation.explanationSteps,
      groundingHighlights: translation.groundingHighlights
    };

    setMessages([initialUserMsg, initialAssistantMsg]);
    setIsLoading(false);
  };

  const handleSendMessage = async (promptText: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: promptText
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const translation = await textToSqlEngine.translateAndExecute(promptText);

      const asstMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: translation.summaryText,
        sqlQuery: translation.sql,
        queryResult: translation.queryResult,
        ambiguity: translation.ambiguity,
        explanationSteps: translation.explanationSteps,
        groundingHighlights: translation.groundingHighlights
      };

      setMessages(prev => [...prev, asstMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `⚠️ Unable to translate or execute SQL query against SAP dataset: ${err?.message || 'Unknown error'}`
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectSampleQuery = (sample: SampleQuery) => {
    setActiveQueryId(sample.id);
    handleSendMessage(sample.prompt);
  };

  const handleThresholdUpdate = (newThreshold: number) => {
    const customPrompt = `Which POs have unmatched receipts over $${newThreshold}?`;
    handleSendMessage(customPrompt);
  };

  const handleResetData = () => {
    sqlEngine.initDatabase();
    setActiveTables(sqlEngine.getActiveTables());
    runInitialQuery();
  };

  const handleDataImported = () => {
    setActiveTables(sqlEngine.getActiveTables());
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar
        onOpenSchema={() => setIsSchemaOpen(true)}
        onOpenCSVImport={() => setIsCSVOpen(true)}
        onOpenDemoGuide={() => setIsDemoGuideOpen(true)}
        onResetData={handleResetData}
        rowCount={{
          ekko: activeTables.EKKO.length,
          ekpo: activeTables.EKPO.length,
          ekbe: activeTables.EKBE.length
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        <MetricsOverview
          ekko={activeTables.EKKO}
          ekbe={activeTables.EKBE}
          onQuickQuery={handleSendMessage}
        />

        <SampleQueriesCarousel
          onSelectQuery={handleSelectSampleQuery}
          activeQueryId={activeQueryId}
        />

        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          onThresholdUpdate={handleThresholdUpdate}
          isLoading={isLoading}
        />

        <AnalyticsCharts
          ekko={activeTables.EKKO}
          ekbe={activeTables.EKBE}
        />
      </main>

      <SchemaDictionary
        isOpen={isSchemaOpen}
        onClose={() => setIsSchemaOpen(false)}
      />

      <CSVImporter
        isOpen={isCSVOpen}
        onClose={() => setIsCSVOpen(false)}
        onDataImported={handleDataImported}
      />

      <DemoGuideModal
        isOpen={isDemoGuideOpen}
        onClose={() => setIsDemoGuideOpen(false)}
        onRunTargetQuery={() => {
          const target = SAMPLE_QUERIES.find(q => q.id === 'unmatched-over-1000');
          if (target) handleSelectSampleQuery(target);
        }}
      />
    </div>
  );
}

export default App;
