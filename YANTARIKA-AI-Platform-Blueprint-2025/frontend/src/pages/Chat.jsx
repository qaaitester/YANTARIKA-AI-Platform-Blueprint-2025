import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiSend, FiUser, FiBot, FiMessageSquare, FiSearch, FiSettings, FiTrash2, FiPlus } = FiIcons;

const chatPersonas = [
  {
    id: 'qa-expert',
    name: 'QA Expert',
    description: 'Specialized in test automation and quality assurance strategies',
    avatar: '🔬',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'automation-engineer',
    name: 'Automation Engineer',
    description: 'Expert in test frameworks, CI/CD, and automation best practices',
    avatar: '⚙️',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'agile-coach',
    name: 'Agile Coach',
    description: 'Guidance on agile testing practices and team collaboration',
    avatar: '🚀',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'code-reviewer',
    name: 'Code Reviewer',
    description: 'Help with code quality, best practices, and optimization',
    avatar: '📝',
    color: 'from-orange-500 to-red-500'
  }
];

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI testing assistant. I can help you with test automation strategies, code reviews, framework selection, and more. What would you like to discuss today?",
      timestamp: new Date(),
      persona: 'qa-expert'
    }
  ]);
  
  const [currentMessage, setCurrentMessage] = useState('');
  const [selectedPersona, setSelectedPersona] = useState('qa-expert');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSessions, setChatSessions] = useState([
    { id: 1, name: 'Selenium Best Practices', lastMessage: '2 hours ago', active: true },
    { id: 2, name: 'API Testing Strategy', lastMessage: '1 day ago', active: false },
    { id: 3, name: 'CI/CD Pipeline Setup', lastMessage: '3 days ago', active: false }
  ]);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(currentMessage, selectedPersona);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse,
        timestamp: new Date(),
        persona: selectedPersona
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userInput, persona) => {
    const responses = {
      'qa-expert': [
        "Great question! For test automation, I recommend starting with a solid test pyramid approach. Focus on unit tests at the base, integration tests in the middle, and fewer but critical UI tests at the top.",
        "When designing test cases, consider the risk-based testing approach. Prioritize testing critical user journeys and high-risk areas of your application first.",
        "For test data management, I suggest using a combination of synthetic data generation and production data masking to ensure comprehensive coverage while maintaining security."
      ],
      'automation-engineer': [
        "For Selenium automation, I recommend using the Page Object Model (POM) design pattern. It improves code maintainability and reduces duplication.",
        "Consider implementing explicit waits instead of implicit waits or Thread.sleep(). WebDriverWait with ExpectedConditions provides more reliable test execution.",
        "For CI/CD integration, containerize your tests using Docker and run them in parallel to reduce execution time. Tools like Selenium Grid or cloud services can help scale your testing."
      ],
      'agile-coach': [
        "In agile environments, shift-left testing is crucial. Involve QA in sprint planning and requirements discussions to identify testable acceptance criteria early.",
        "Consider implementing behavior-driven development (BDD) with tools like Cucumber or SpecFlow to improve collaboration between developers, testers, and business stakeholders.",
        "Regular retrospectives should include discussion about testing practices. Continuously improve your testing approach based on team feedback and metrics."
      ],
      'code-reviewer': [
        "Your code structure looks good, but consider extracting magic numbers into constants for better maintainability.",
        "I notice some code duplication. You could refactor this into a reusable utility method to follow the DRY principle.",
        "For better error handling, consider implementing custom exceptions and logging mechanisms to make debugging easier in production."
      ]
    };

    const personaResponses = responses[persona] || responses['qa-expert'];
    return personaResponses[Math.floor(Math.random() * personaResponses.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const startNewChat = () => {
    const newSession = {
      id: Date.now(),
      name: 'New Conversation',
      lastMessage: 'now',
      active: true
    };
    
    setChatSessions(prev => [
      newSession,
      ...prev.map(session => ({ ...session, active: false }))
    ]);
    
    setMessages([
      {
        id: 1,
        type: 'bot',
        content: "Hello! I'm your AI testing assistant. How can I help you today?",
        timestamp: new Date(),
        persona: selectedPersona
      }
    ]);
  };

  const currentPersona = chatPersonas.find(p => p.id === selectedPersona);

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Chat Sessions Sidebar */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={startNewChat}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <SafeIcon icon={FiPlus} className="w-4 h-4" />
            <span>New Chat</span>
          </button>
        </div>
        
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <SafeIcon icon={FiSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-2 space-y-1">
            {chatSessions.map((session) => (
              <button
                key={session.id}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  session.active 
                    ? 'bg-blue-50 border border-blue-200' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <SafeIcon icon={FiMessageSquare} className="w-4 h-4 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {session.name}
                      </p>
                      <p className="text-xs text-gray-500">{session.lastMessage}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 p-1">
                    <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                  </button>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 bg-gradient-to-r ${currentPersona?.color} rounded-full flex items-center justify-center text-white text-lg`}>
                {currentPersona?.avatar}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{currentPersona?.name}</h3>
                <p className="text-sm text-gray-600">{currentPersona?.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={selectedPersona}
                onChange={(e) => setSelectedPersona(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {chatPersonas.map((persona) => (
                  <option key={persona.id} value={persona.id}>
                    {persona.name}
                  </option>
                ))}
              </select>
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <SafeIcon icon={FiSettings} className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex space-x-3 max-w-3xl ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : `bg-gradient-to-r ${currentPersona?.color} text-white`
                }`}>
                  {message.type === 'user' ? (
                    <SafeIcon icon={FiUser} className="w-4 h-4" />
                  ) : (
                    <span className="text-sm">{currentPersona?.avatar}</span>
                  )}
                </div>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className={`text-xs mt-2 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex space-x-3 max-w-3xl">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${currentPersona?.color} flex items-center justify-center text-white`}>
                  <span className="text-sm">{currentPersona?.avatar}</span>
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about testing, automation, or code quality..."
                rows={1}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
            </div>
            <button
              onClick={sendMessage}
              disabled={!currentMessage.trim() || isTyping}
              className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <SafeIcon icon={FiSend} className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Press Enter to send, Shift + Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;