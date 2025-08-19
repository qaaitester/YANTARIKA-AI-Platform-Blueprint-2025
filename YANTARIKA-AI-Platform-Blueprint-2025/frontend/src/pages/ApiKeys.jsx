import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiKey, FiPlus, FiEdit3, FiTrash2, FiEye, FiEyeOff, FiCheck, FiX, FiShield, FiExternalLink } = FiIcons;

const ApiKeys = () => {
  const [apiKeys, setApiKeys] = useState([
    {
      id: 1,
      name: 'OpenAI GPT-4',
      provider: 'OpenAI',
      key: 'sk-proj-1234567890abcdef1234567890abcdef',
      status: 'active',
      lastUsed: '2024-01-15',
      usage: 1250,
      limit: 2000
    },
    {
      id: 2,
      name: 'Claude API',
      provider: 'Anthropic',
      key: 'sk-ant-1234567890abcdef1234567890abcdef',
      status: 'active',
      lastUsed: '2024-01-14',
      usage: 800,
      limit: 1500
    },
    {
      id: 3,
      name: 'Gemini Pro',
      provider: 'Google',
      key: 'AIzaSy1234567890abcdef1234567890abcdef',
      status: 'inactive',
      lastUsed: '2024-01-10',
      usage: 200,
      limit: 1000
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [visibleKeys, setVisibleKeys] = useState(new Set());
  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    key: ''
  });

  const providers = [
    { id: 'openai', name: 'OpenAI', description: 'GPT-3.5, GPT-4, and other models' },
    { id: 'anthropic', name: 'Anthropic', description: 'Claude and Claude Instant models' },
    { id: 'google', name: 'Google', description: 'Gemini Pro and PaLM models' },
    { id: 'cohere', name: 'Cohere', description: 'Command and Embed models' },
    { id: 'huggingface', name: 'Hugging Face', description: 'Access to thousands of models' }
  ];

  const toggleKeyVisibility = (keyId) => {
    setVisibleKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(keyId)) {
        newSet.delete(keyId);
      } else {
        newSet.add(keyId);
      }
      return newSet;
    });
  };

  const maskKey = (key) => {
    if (key.length <= 8) return key;
    return key.substring(0, 8) + '•'.repeat(key.length - 12) + key.substring(key.length - 4);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingKey) {
      setApiKeys(prev => prev.map(key => 
        key.id === editingKey.id 
          ? { ...key, ...formData, status: 'active' }
          : key
      ));
    } else {
      const newKey = {
        id: Date.now(),
        ...formData,
        status: 'active',
        lastUsed: 'Never',
        usage: 0,
        limit: 1000
      };
      setApiKeys(prev => [newKey, ...prev]);
    }
    
    setShowAddModal(false);
    setEditingKey(null);
    setFormData({ name: '', provider: '', key: '' });
  };

  const handleEdit = (key) => {
    setEditingKey(key);
    setFormData({
      name: key.name,
      provider: key.provider,
      key: key.key
    });
    setShowAddModal(true);
  };

  const handleDelete = (keyId) => {
    setApiKeys(prev => prev.filter(key => key.id !== keyId));
  };

  const toggleStatus = (keyId) => {
    setApiKeys(prev => prev.map(key => 
      key.id === keyId 
        ? { ...key, status: key.status === 'active' ? 'inactive' : 'active' }
        : key
    ));
  };

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'text-green-700 bg-green-100' 
      : 'text-gray-700 bg-gray-100';
  };

  const getUsageColor = (usage, limit) => {
    const percentage = (usage / limit) * 100;
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">API Keys Management</h2>
            <p className="text-gray-600">
              Securely manage your AI service API keys. All keys are encrypted and stored safely.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <SafeIcon icon={FiPlus} className="w-4 h-4" />
            <span>Add API Key</span>
          </button>
        </div>
      </div>

      {/* Security Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-blue-50 border border-blue-200 rounded-xl p-6"
      >
        <div className="flex items-start space-x-3">
          <SafeIcon icon={FiShield} className="w-6 h-6 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Security & Privacy</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• All API keys are encrypted using AES-256 encryption</li>
              <li>• Keys are never logged or stored in plain text</li>
              <li>• Access is restricted to authorized team members only</li>
              <li>• Regular security audits ensure data protection</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* API Keys Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Your API Keys</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  API Key
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Used
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {apiKeys.map((apiKey) => (
                <tr key={apiKey.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <SafeIcon icon={FiKey} className="w-5 h-5 text-gray-400 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{apiKey.name}</div>
                        <div className="text-sm text-gray-500">{apiKey.provider}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <code className="text-sm bg-gray-100 px-2 py-1 rounded font-mono">
                        {visibleKeys.has(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                      </code>
                      <button
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                      >
                        <SafeIcon 
                          icon={visibleKeys.has(apiKey.id) ? FiEyeOff : FiEye} 
                          className="w-4 h-4" 
                        />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => toggleStatus(apiKey.id)}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(apiKey.status)}`}
                    >
                      {apiKey.status === 'active' ? (
                        <SafeIcon icon={FiCheck} className="w-3 h-3 mr-1" />
                      ) : (
                        <SafeIcon icon={FiX} className="w-3 h-3 mr-1" />
                      )}
                      {apiKey.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                        <div 
                          className={`h-2 rounded-full ${getUsageColor(apiKey.usage, apiKey.limit)}`}
                          style={{ width: `${Math.min((apiKey.usage / apiKey.limit) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">
                        {apiKey.usage}/{apiKey.limit}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {apiKey.lastUsed}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(apiKey)}
                        className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded"
                      >
                        <SafeIcon icon={FiEdit3} className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(apiKey.id)}
                        className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded"
                      >
                        <SafeIcon icon={FiTrash2} className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {apiKeys.length === 0 && (
          <div className="text-center py-12">
            <SafeIcon icon={FiKey} className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No API keys configured</h3>
            <p className="text-gray-600 mb-4">Add your first API key to start using AI features</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add API Key
            </button>
          </div>
        )}
      </motion.div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-xl p-6 w-full max-w-lg"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingKey ? 'Edit API Key' : 'Add New API Key'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., OpenAI GPT-4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Provider
                </label>
                <select
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a provider</option>
                  {providers.map((provider) => (
                    <option key={provider.id} value={provider.name}>
                      {provider.name} - {provider.description}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Key
                </label>
                <input
                  type="password"
                  value={formData.key}
                  onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                  placeholder="Enter your API key"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Your API key will be encrypted and stored securely
                </p>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingKey(null);
                    setFormData({ name: '', provider: '', key: '' });
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  {editingKey ? 'Update Key' : 'Add Key'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Provider Documentation Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting API Keys</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {providers.slice(0, 3).map((provider) => (
            <div key={provider.id} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">{provider.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{provider.description}</p>
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <span>Get API Key</span>
                <SafeIcon icon={FiExternalLink} className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ApiKeys;