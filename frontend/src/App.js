import React, { useState } from 'react';
import { Upload, FileText, Users, MessageSquare, CheckCircle, XCircle, Search, Eye, Send, Download } from 'lucide-react';

const EditorialManager = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('login');
  const [manuscripts, setManuscripts] = useState([
    {
      id: 'MS001',
      title: 'Novel Approaches in Quantum Computing',
      author: 'Dr. Jane Smith',
      authorId: 'author1',
      status: 'Under Review',
      submittedDate: '2025-10-15',
      abstract: 'This paper explores new methodologies in quantum computing...',
      keywords: ['quantum computing', 'algorithms', 'optimization'],
      reviewers: ['reviewer1', 'reviewer2'],
      reviews: [],
      version: 1,
      images: 3
    },
    {
      id: 'MS002',
      title: 'Machine Learning in Healthcare Diagnostics',
      author: 'Prof. John Doe',
      authorId: 'author2',
      status: 'Revision Requested',
      submittedDate: '2025-09-28',
      abstract: 'An analysis of ML applications in diagnostic imaging...',
      keywords: ['machine learning', 'healthcare', 'diagnostics'],
      reviewers: ['reviewer1', 'reviewer3'],
      reviews: [
        { reviewerId: 'reviewer1', decision: 'Minor Revision', comments: 'Well-written paper. Please address methodology clarity.' },
        { reviewerId: 'reviewer3', decision: 'Major Revision', comments: 'Interesting work but needs more comprehensive literature review.' }
      ],
      version: 2,
      images: 5
    }
  ]);
  const [selectedManuscript, setSelectedManuscript] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const users = {
    author1: { id: 'author1', name: 'Dr. Jane Smith', email: 'jane@university.edu', role: 'author' },
    author2: { id: 'author2', name: 'Prof. John Doe', email: 'john@institute.edu', role: 'author' },
    reviewer1: { id: 'reviewer1', name: 'Dr. Alice Brown', email: 'alice@review.edu', role: 'reviewer' },
    reviewer2: { id: 'reviewer2', name: 'Prof. Bob Wilson', email: 'bob@review.edu', role: 'reviewer' },
    reviewer3: { id: 'reviewer3', name: 'Dr. Carol White', email: 'carol@review.edu', role: 'reviewer' },
    editor1: { id: 'editor1', name: 'Dr. Editor Chief', email: 'editor@journal.edu', role: 'editor' }
  };

  const handleLogin = (role) => {
    const userId = role === 'author' ? 'author1' : role === 'reviewer' ? 'reviewer1' : 'editor1';
    setCurrentUser(users[userId]);
    setActiveView(role === 'author' ? 'authorDashboard' : role === 'reviewer' ? 'reviewerDashboard' : 'editorDashboard');
  };

  const filteredManuscripts = manuscripts.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const LoginView = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <FileText className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Editorial Manager</h1>
          <p className="text-gray-600 mt-2">Academic Journal Management System</p>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={() => handleLogin('author')}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            Login as Author
          </button>
          <button
            onClick={() => handleLogin('reviewer')}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
          >
            <Eye className="w-5 h-5" />
            Login as Reviewer
          </button>
          <button
            onClick={() => handleLogin('editor')}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-2"
          >
            <Users className="w-5 h-5" />
            Login as Editor
          </button>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Demo System - Click any role to explore</p>
        </div>
      </div>
    </div>
  );

  const AuthorDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Author Dashboard</h1>
          <div className="flex items-center gap-4">
            <span>{currentUser?.name}</span>
            <button onClick={() => setCurrentUser(null)} className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">Logout</button>
          </div>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Submissions</h3>
            <p className="text-3xl font-bold text-indigo-600">2</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Under Review</h3>
            <p className="text-3xl font-bold text-yellow-600">1</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Revisions Needed</h3>
            <p className="text-3xl font-bold text-orange-600">1</p>
          </div>
        </div>
        
        <button
          onClick={() => setActiveView('submitManuscript')}
          className="mb-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Submit New Manuscript
        </button>
        
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">My Manuscripts</h2>
          </div>
          <div className="divide-y">
            {manuscripts.filter(m => m.authorId === currentUser?.id).map(m => (
              <div key={m.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">{m.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">MS ID: {m.id} | Submitted: {m.submittedDate} | Version: {m.version}</p>
                    <div className="mt-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        m.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                        m.status === 'Revision Requested' ? 'bg-orange-100 text-orange-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {m.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedManuscript(m);
                      setActiveView('manuscriptDetails');
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const SubmitManuscriptView = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Submit Manuscript</h1>
          <button onClick={() => setActiveView('authorDashboard')} className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">Back to Dashboard</button>
        </div>
      </nav>
      
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Manuscript Submission Form</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Manuscript Title *</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="Enter manuscript title" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Abstract *</label>
              <textarea className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32" placeholder="Enter abstract (max 300 words)"></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Keywords * (comma-separated)</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="keyword1, keyword2, keyword3" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Author Affiliations *</label>
              <textarea className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="Enter institutional affiliations"></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Manuscript * (Word file only)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-500 cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500 mt-1">Only .doc or .docx files accepted</p>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Images (max 10)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-500 cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload images</p>
                <p className="text-sm text-gray-500 mt-1">Max dimension: 8cm, Resolution: 300 dpi</p>
                <p className="text-sm text-gray-500">Accepted formats: JPG, PNG, TIFF</p>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Submission Guidelines:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Manuscript must be in Word format (.doc or .docx)</li>
                <li>• Maximum 10 images per submission</li>
                <li>• Each image: max dimension 8cm, 300 dpi resolution</li>
                <li>• All fields marked with * are required</li>
              </ul>
            </div>
            
            <div className="flex gap-4">
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Submit Manuscript
              </button>
              <button onClick={() => setActiveView('authorDashboard')} className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const EditorDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Editor Dashboard</h1>
          <div className="flex items-center gap-4">
            <span>{currentUser?.name}</span>
            <button onClick={() => setCurrentUser(null)} className="bg-purple-700 px-4 py-2 rounded hover:bg-purple-800">Logout</button>
          </div>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Submissions</h3>
            <p className="text-3xl font-bold text-purple-600">{manuscripts.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Under Review</h3>
            <p className="text-3xl font-bold text-yellow-600">1</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Pending Decision</h3>
            <p className="text-3xl font-bold text-orange-600">1</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Accepted</h3>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b">
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search manuscripts by ID, title, or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-gray-700"
              />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">All Manuscripts</h2>
          </div>
          <div className="divide-y">
            {filteredManuscripts.map(m => (
              <div key={m.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">{m.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      MS ID: {m.id} | Author: {m.author} | Submitted: {m.submittedDate}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Reviewers: {m.reviewers.length} assigned | Reviews: {m.reviews.length} received
                    </p>
                    <div className="mt-2 flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        m.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                        m.status === 'Revision Requested' ? 'bg-orange-100 text-orange-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {m.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedManuscript(m);
                      setActiveView('editorManuscriptDetails');
                    }}
                    className="text-purple-600 hover:text-purple-800 font-medium"
                  >
                    Manage →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const EditorManuscriptDetails = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Manuscript Management</h1>
          <button onClick={() => setActiveView('editorDashboard')} className="bg-purple-700 px-4 py-2 rounded hover:bg-purple-800">Back to Dashboard</button>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedManuscript?.title}</h2>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>MS ID:</strong> {selectedManuscript?.id}</p>
                <p><strong>Author:</strong> {selectedManuscript?.author}</p>
                <p><strong>Submitted:</strong> {selectedManuscript?.submittedDate}</p>
                <p><strong>Version:</strong> {selectedManuscript?.version}</p>
                <p><strong>Images:</strong> {selectedManuscript?.images}</p>
                <p><strong>Status:</strong> <span className="text-yellow-600 font-semibold">{selectedManuscript?.status}</span></p>
              </div>
              
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-2">Abstract</h3>
                <p className="text-gray-600">{selectedManuscript?.abstract}</p>
              </div>
              
              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 mb-2">Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedManuscript?.keywords.map((kw, i) => (
                    <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">{kw}</span>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 flex gap-3">
                <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Manuscript
                </button>
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">
                  View Images
                </button>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Reviewer Feedback</h3>
              {selectedManuscript?.reviews.length > 0 ? (
                <div className="space-y-4">
                  {selectedManuscript.reviews.map((review, i) => (
                    <div key={i} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-semibold text-gray-800">Reviewer {i + 1}</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          review.decision.includes('Minor') ? 'bg-yellow-100 text-yellow-800' :
                          review.decision.includes('Major') ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {review.decision}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{review.comments}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No reviews submitted yet</p>
              )}
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Assign Reviewers</h3>
              <div className="space-y-3">
                <div className="border border-gray-200 rounded p-3">
                  <p className="text-sm font-semibold text-gray-800">Dr. Alice Brown</p>
                  <p className="text-xs text-gray-500">Reviewer 1 - Assigned</p>
                </div>
                <div className="border border-gray-200 rounded p-3">
                  <p className="text-sm font-semibold text-gray-800">Prof. Bob Wilson</p>
                  <p className="text-xs text-gray-500">Reviewer 2 - Assigned</p>
                </div>
                <button className="w-full bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 text-sm">
                  Change Reviewers
                </button>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Request Revision
                </button>
                <button className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Accept Manuscript
                </button>
                <button className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center justify-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Reject Manuscript
                </button>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Private Notes</h3>
              <textarea className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-24" placeholder="Add private notes..."></textarea>
              <button className="mt-2 w-full bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 text-sm">
                Save Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ReviewerDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-green-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Reviewer Dashboard</h1>
          <div className="flex items-center gap-4">
            <span>{currentUser?.name}</span>
            <button onClick={() => setCurrentUser(null)} className="bg-green-700 px-4 py-2 rounded hover:bg-green-800">Logout</button>
          </div>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Assigned Reviews</h3>
            <p className="text-3xl font-bold text-green-600">2</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Pending</h3>
            <p className="text-3xl font-bold text-orange-600">1</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Completed</h3>
            <p className="text-3xl font-bold text-blue-600">1</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">My Review Assignments</h2>
          </div>
          <div className="divide-y">
            {manuscripts.filter(m => m.reviewers.includes(currentUser?.id)).map(m => (
              <div key={m.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">{m.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">MS ID: {m.id} | Assigned: {m.submittedDate}</p>
                    <p className="text-sm text-gray-500 mt-2">Anonymous review - Author details hidden</p>
                    <div className="mt-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        m.reviews.some(r => r.reviewerId === currentUser?.id) ? 
                        'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {m.reviews.some(r => r.reviewerId === currentUser?.id) ? 'Review Submitted' : 'Review Pending'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedManuscript(m);
                      setActiveView('reviewManuscript');
                    }}
                    className="text-green-600 hover:text-green-800 font-medium"
                  >
                    {m.reviews.some(r => r.reviewerId === currentUser?.id) ? 'View Review' : 'Submit Review'} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ReviewManuscriptView = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-green-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Submit Review</h1>
          <button onClick={() => setActiveView('reviewerDashboard')} className="bg-green-700 px-4 py-2 rounded hover:bg-green-800">Back to Dashboard</button>
        </div>
      </nav>
      
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800">
              <strong>Anonymous Review:</strong> Author identity has been removed. Please maintain confidentiality.
            </p>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedManuscript?.title}</h2>
          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <p><strong>MS ID:</strong> {selectedManuscript?.id}</p>
            <p><strong>Submitted:</strong> {selectedManuscript?.submittedDate}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Abstract</h3>
            <p className="text-gray-600 text-sm">{selectedManuscript?.abstract}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {selectedManuscript?.keywords.map((kw, i) => (
                <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">{kw}</span>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Manuscript
            </button>
          </div>
          
          <hr className="my-8" />
          
          <h3 className="text-xl font-bold text-gray-800 mb-6">Review Form</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Overall Recommendation *</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                <option value="">Select recommendation</option>
                <option value="accept">Accept</option>
                <option value="minor">Minor Revision</option>
                <option value="major">Major Revision</option>
                <option value="reject">Reject</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Originality (1-5)</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                <option value="">Rate originality</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Satisfactory</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Methodology (1-5)</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                <option value="">Rate methodology</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Satisfactory</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Clarity of Presentation (1-5)</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                <option value="">Rate clarity</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Satisfactory</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Comments to Author *</label>
              <textarea 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-40" 
                placeholder="Provide detailed feedback on strengths, weaknesses, and suggestions for improvement..."
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confidential Comments to Editor</label>
              <textarea 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32" 
                placeholder="Optional comments visible only to the editor..."
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Review Report (Optional)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 cursor-pointer">
                <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 text-sm">Click to upload detailed review document</p>
                <p className="text-xs text-gray-500 mt-1">PDF or Word format accepted</p>
              </div>
            </div>
            
            <div className="flex gap-4 pt-4">
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2">
                <Send className="w-5 h-5" />
                Submit Review
              </button>
              <button onClick={() => setActiveView('reviewerDashboard')} className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {!currentUser && <LoginView />}
      {currentUser && activeView === 'authorDashboard' && <AuthorDashboard />}
      {currentUser && activeView === 'submitManuscript' && <SubmitManuscriptView />}
      {currentUser && activeView === 'editorDashboard' && <EditorDashboard />}
      {currentUser && activeView === 'editorManuscriptDetails' && <EditorManuscriptDetails />}
      {currentUser && activeView === 'reviewerDashboard' && <ReviewerDashboard />}
      {currentUser && activeView === 'reviewManuscript' && <ReviewManuscriptView />}
    </div>
  );
};

export default EditorialManager