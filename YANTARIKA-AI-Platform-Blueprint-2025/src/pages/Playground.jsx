import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import CodeEditor from '../components/CodeEditor';
import { useCredits } from '../context/CreditContext';

const { FiCode, FiFileText, FiDatabase, FiRefreshCw, FiCopy, FiDownload, FiPlay, FiSettings } = FiIcons;

const tools = [
  {
    id: 'test-cases',
    name: 'Test Case Generator',
    description: 'Generate comprehensive test cases from user stories',
    icon: FiFileText,
    color: 'from-blue-500 to-cyan-500',
    creditCost: 5
  },
  {
    id: 'code-converter',
    name: 'Code Converter',
    description: 'Convert code between different programming languages',
    icon: FiCode,
    color: 'from-purple-500 to-pink-500',
    creditCost: 3
  },
  {
    id: 'data-generator',
    name: 'Test Data Generator',
    description: 'Generate realistic test data for your scenarios',
    icon: FiDatabase,
    color: 'from-green-500 to-emerald-500',
    creditCost: 4
  }
];

const Playground = () => {
  const { tool } = useParams();
  const creditContext = useCredits();
  const [selectedTool, setSelectedTool] = useState(tool || 'test-cases');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('python');
  const [targetLanguage, setTargetLanguage] = useState('java');

  const currentTool = tools.find(t => t.id === selectedTool);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    
    // Store currentTool reference and credit cost
    const toolName = currentTool.name;
    const creditCost = currentTool.creditCost;
    
    // Simulate AI processing
    setTimeout(() => {
      let result = '';
      
      switch (selectedTool) {
        case 'test-cases':
          result = generateTestCases(input);
          break;
        case 'code-converter':
          result = convertCode(input, sourceLanguage, targetLanguage);
          break;
        case 'data-generator':
          result = generateTestData(input);
          break;
        default:
          result = 'Processing completed.';
      }
      
      setOutput(result);
      // Use the creditContext.useCredits function outside of the hook call
      creditContext.useCredits(creditCost, toolName);
      setIsProcessing(false);
    }, 2000);
  };

  const generateTestCases = (userStory) => {
    return `# Test Cases for: ${userStory}

## Test Case 1: Valid User Login
**Objective:** Verify successful login with valid credentials
**Preconditions:** User has valid account
**Steps:**
1. Navigate to login page
2. Enter valid email address
3. Enter valid password
4. Click "Login" button
**Expected Result:** User is redirected to dashboard

## Test Case 2: Invalid Password
**Objective:** Verify error handling for invalid password
**Preconditions:** User has valid account
**Steps:**
1. Navigate to login page
2. Enter valid email address
3. Enter invalid password
4. Click "Login" button
**Expected Result:** Error message displayed "Invalid credentials"

## Test Case 3: Empty Fields Validation
**Objective:** Verify validation for empty fields
**Preconditions:** None
**Steps:**
1. Navigate to login page
2. Leave email field empty
3. Leave password field empty
4. Click "Login" button
**Expected Result:** Validation errors displayed for both fields

## Test Case 4: SQL Injection Prevention
**Objective:** Verify system prevents SQL injection attacks
**Preconditions:** None
**Steps:**
1. Navigate to login page
2. Enter "admin'; DROP TABLE users; --" in email field
3. Enter any password
4. Click "Login" button
**Expected Result:** Login fails safely, no database damage`;
  };

  const convertCode = (code, from, to) => {
    if (from === 'python' && to === 'java') {
      return `// Converted from Python to Java
public class TestAutomation {
    private WebDriver driver;
    
    @BeforeMethod
    public void setUp() {
        System.setProperty("webdriver.chrome.driver", "path/to/chromedriver");
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }
    
    @Test
    public void testLogin() {
        driver.get("https://example.com/login");
        
        WebElement emailField = driver.findElement(By.id("email"));
        WebElement passwordField = driver.findElement(By.id("password"));
        WebElement loginButton = driver.findElement(By.xpath("//button[@type='submit']"));
        
        emailField.sendKeys("test@example.com");
        passwordField.sendKeys("password123");
        loginButton.click();
        
        WebDriverWait wait = new WebDriverWait(driver, 10);
        WebElement dashboard = wait.until(
            ExpectedConditions.presenceOfElementLocated(By.className("dashboard"))
        );
        
        Assert.assertTrue(dashboard.isDisplayed());
    }
    
    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`;
    }
    
    return `# Converted code will appear here
# Original input: ${code}
# Converting from ${from} to ${to}...`;
  };

  const generateTestData = (requirements) => {
    return `# Generated Test Data for: ${requirements}

## User Profiles (CSV Format)
\`\`\`csv
id,first_name,last_name,email,phone,age,country,subscription_type
1,John,Doe,john.doe@email.com,+1-555-0101,28,USA,Premium
2,Jane,Smith,jane.smith@email.com,+1-555-0102,34,Canada,Basic
3,Carlos,Rodriguez,carlos.r@email.com,+1-555-0103,29,Mexico,Premium
4,Maria,Garcia,maria.garcia@email.com,+1-555-0104,31,Spain,Basic
5,Ahmed,Hassan,ahmed.hassan@email.com,+1-555-0105,26,Egypt,Premium
\`\`\`

## Product Data (JSON Format)
\`\`\`json
[
  {
    "id": "PROD001",
    "name": "Wireless Headphones",
    "price": 199.99,
    "category": "Electronics",
    "stock": 150,
    "rating": 4.5,
    "description": "High-quality wireless headphones with noise cancellation"
  },
  {
    "id": "PROD002",
    "name": "Smart Watch",
    "price": 299.99,
    "category": "Wearables",
    "stock": 75,
    "rating": 4.2,
    "description": "Feature-rich smartwatch with health monitoring"
  }
]
\`\`\`

## Edge Case Test Data
- Empty strings: "", null, undefined
- Special characters: !@#$%^&*()
- SQL injection attempts: '; DROP TABLE users; --
- XSS attempts: <script>alert('xss')</script>
- Very long strings: ${'A'.repeat(1000)}
- Unicode characters: 测试数据, العربية, русский`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  const downloadOutput = () => {
    const element = document.createElement('a');
    const file = new Blob([output], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${selectedTool}-output.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      {/* Tool Selection */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Playground</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tools.map((toolItem) => (
            <button
              key={toolItem.id}
              onClick={() => setSelectedTool(toolItem.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                selectedTool === toolItem.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-10 h-10 bg-gradient-to-r ${toolItem.color} rounded-lg flex items-center justify-center mb-3`}>
                <SafeIcon icon={toolItem.icon} className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{toolItem.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{toolItem.description}</p>
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                {toolItem.creditCost} credits
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tool Interface */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${currentTool?.color} rounded-xl flex items-center justify-center`}>
                <SafeIcon icon={currentTool?.icon} className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{currentTool?.name}</h3>
                <p className="text-gray-600">{currentTool?.description}</p>
              </div>
            </div>
            
            {selectedTool === 'code-converter' && (
              <div className="flex items-center space-x-4">
                <select
                  value={sourceLanguage}
                  onChange={(e) => setSourceLanguage(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="javascript">JavaScript</option>
                  <option value="csharp">C#</option>
                </select>
                <SafeIcon icon={FiRefreshCw} className="w-5 h-5 text-gray-400" />
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="java">Java</option>
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="csharp">C#</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 h-96">
          {/* Input Panel */}
          <div className="border-r border-gray-200">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h4 className="font-medium text-gray-900">Input</h4>
            </div>
            <div className="h-full">
              <CodeEditor
                value={input}
                onChange={setInput}
                language={selectedTool === 'code-converter' ? sourceLanguage : 'text'}
                placeholder={getPlaceholder(selectedTool)}
              />
            </div>
          </div>

          {/* Output Panel */}
          <div>
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h4 className="font-medium text-gray-900">Output</h4>
              {output && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={copyToClipboard}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Copy to clipboard"
                  >
                    <SafeIcon icon={FiCopy} className="w-4 h-4" />
                  </button>
                  <button
                    onClick={downloadOutput}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Download"
                  >
                    <SafeIcon icon={FiDownload} className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            <div className="h-full">
              <CodeEditor
                value={output}
                onChange={() => {}}
                language={selectedTool === 'code-converter' ? targetLanguage : 'text'}
                readOnly
                placeholder="Generated output will appear here..."
              />
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="border-t border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Cost: <span className="font-medium">{currentTool?.creditCost} credits</span>
              </span>
            </div>
            <button
              onClick={handleProcess}
              disabled={!input.trim() || isProcessing}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <SafeIcon icon={FiPlay} className="w-4 h-4" />
                  <span>Generate</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const getPlaceholder = (tool) => {
  switch (tool) {
    case 'test-cases':
      return 'Enter your user story or feature description here...\n\nExample:\nAs a user, I want to be able to log into the application using my email and password so that I can access my account.';
    case 'code-converter':
      return 'Paste your code here to convert...\n\n# Example Python code:\ndef login_test():\n    driver.get("https://example.com")\n    driver.find_element(By.ID, "email").send_keys("test@example.com")\n    driver.find_element(By.ID, "password").send_keys("password")\n    driver.find_element(By.XPATH, "//button[@type=\'submit\']").click()';
    case 'data-generator':
      return 'Describe the type of test data you need...\n\nExample:\nGenerate user profile data for e-commerce testing including names, emails, addresses, and payment information. Include edge cases for validation testing.';
    default:
      return 'Enter your input here...';
  }
};

export default Playground;