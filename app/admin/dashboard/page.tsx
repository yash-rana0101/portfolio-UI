'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  User,
  Briefcase,
  FolderGit2,
  Award,
  Users,
  Mail,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Save,
  Home,
  Download,
  Upload,
  Book
} from 'lucide-react'

type TabType = 'hero' | 'about' | 'experience' | 'projects' | 'certifications' | 'leadership' | 'blogs' | 'contact'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('hero')
  const [token, setToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  // Data states
  const [heroData, setHeroData] = useState<any>(null)
  const [aboutData, setAboutData] = useState<any>(null)
  const [experiences, setExperiences] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [certifications, setCertifications] = useState<any[]>([])
  const [leadership, setLeadership] = useState<any[]>([])
  const [blogs, setBlogs] = useState<any[]>([])
  const [contactData, setContactData] = useState<any>(null)

  useEffect(() => {
    const adminToken = localStorage.getItem('admin_token')
    if (!adminToken) {
      router.push('/admin')
    } else {
      setToken(adminToken)
      fetchData(adminToken)
    }
  }, [router])

  const fetchData = async (adminToken: string) => {
    setLoading(true)
    try {
      const [heroRes, aboutRes, expRes, projRes, certRes, leadRes, blogRes, contactRes] = await Promise.all([
        fetch('/api/hero'),
        fetch('/api/about'),
        fetch('/api/experience'),
        fetch('/api/projects'),
        fetch('/api/certifications'),
        fetch('/api/leadership'),
        fetch('/api/blogs'),
        fetch('/api/contact'),
      ])

      const [hero, about, exp, proj, cert, lead, blogs, contact] = await Promise.all([
        heroRes.json(),
        aboutRes.json(),
        expRes.json(),
        projRes.json(),
        certRes.json(),
        leadRes.json(),
        blogRes.json(),
        contactRes.json(),
      ])

      setHeroData(hero.data || { name: '', title: '', marqueeText: 'FULL STACK', photoUrl: '', scrollIndicatorText: 'Scroll down' })
      setAboutData(about.data || { title: '', description: '', skills: [], stats: [] })
      setExperiences(exp.data || [])
      setProjects(proj.data || [])
      setCertifications(cert.data || [])
      setLeadership(lead.data || [])
      setBlogs(blogs.data || [])
      setContactData(contact.data || { email: '', github: '', linkedin: '' })
    } catch (error) {
      showMessage('Error fetching data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    router.push('/admin')
  }

  const showMessage = (msg: string, type: 'success' | 'error' = 'success') => {
    setMessage(msg)
    setTimeout(() => setMessage(''), 3000)
  }

  const saveHero = async () => {
    try {
      const res = await fetch('/api/hero', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(heroData),
      })

      const data = await res.json()
      if (data.success) {
        showMessage('Hero data saved successfully')
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage('Error saving hero data', 'error')
    }
  }

  const saveAbout = async () => {
    try {
      const res = await fetch('/api/about', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(aboutData),
      })

      const data = await res.json()
      if (data.success) {
        showMessage('About data saved successfully')
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage('Error saving about data', 'error')
    }
  }

  const saveContact = async () => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(contactData),
      })

      const data = await res.json()
      if (data.success) {
        showMessage('Contact data saved successfully')
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage('Error saving contact data', 'error')
    }
  }

  const exportData = async () => {
    try {
      const res = await fetch('/api/data', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const result = await res.json()
      if (result.success) {
        // Download as JSON file
        const dataStr = JSON.stringify(result.data, null, 2)
        const dataBlob = new Blob([dataStr], { type: 'application/json' })
        const url = URL.createObjectURL(dataBlob)
        const link = document.createElement('a')
        link.href = url
        link.download = `portfolio-data-${new Date().toISOString().split('T')[0]}.json`
        link.click()
        showMessage('Data exported successfully')
      } else {
        showMessage(result.message, 'error')
      }
    } catch (error) {
      showMessage('Error exporting data', 'error')
    }
  }

  const importData = async () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async (e: any) => {
      const file = e.target.files[0]
      if (file) {
        try {
          const text = await file.text()
          const importedData = JSON.parse(text)

          const res = await fetch('/api/data', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(importedData),
          })

          const result = await res.json()
          if (result.success) {
            showMessage('Data imported successfully! Refreshing...')
            setTimeout(() => fetchData(token), 1500)
          } else {
            showMessage(result.message, 'error')
          }
        } catch (error) {
          showMessage('Error importing data. Please check the JSON format.', 'error')
        }
      }
    }
    input.click()
  }

  const tabs = [
    { id: 'hero' as TabType, label: 'Hero', icon: Home },
    { id: 'about' as TabType, label: 'About', icon: User },
    { id: 'experience' as TabType, label: 'Experience', icon: Briefcase },
    { id: 'projects' as TabType, label: 'Projects', icon: FolderGit2 },
    { id: 'certifications' as TabType, label: 'Certifications', icon: Award },
    { id: 'leadership' as TabType, label: 'Leadership', icon: Users },
    { id: 'blogs' as TabType, label: 'Blogs', icon: Book },
    { id: 'contact' as TabType, label: 'Contact', icon: Mail },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-xl font-bold">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black text-black tracking-tighter">Portfolio Admin</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={exportData}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-black font-semibold rounded hover:bg-gray-200 transition-colors border border-gray-300"
              title="Export all data as JSON"
            >
              <Download size={18} />
              Export
            </button>
            <button
              onClick={importData}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-black font-semibold rounded hover:bg-gray-200 transition-colors border border-gray-300"
              title="Import data from JSON file"
            >
              <Upload size={18} />
              Import
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className="container mx-auto px-6 pt-4">
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
            {message}
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-200 flex overflow-x-auto">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${activeTab === id
                  ? 'border-b-2 border-black text-black'
                  : 'text-gray-600 hover:text-black'
                  }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'hero' && (
              <HeroSection
                data={heroData}
                setData={setHeroData}
                onSave={saveHero}
              />
            )}

            {activeTab === 'about' && (
              <AboutSection
                data={aboutData}
                setData={setAboutData}
                onSave={saveAbout}
              />
            )}

            {activeTab === 'experience' && (
              <ManageSection
                title="Experience"
                items={experiences}
                setItems={setExperiences}
                token={token}
                apiEndpoint="/api/experience"
                fields={['company', 'position', 'duration', 'description', 'technologies', 'location']}
                showMessage={showMessage}
              />
            )}

            {activeTab === 'projects' && (
              <ManageSection
                title="Projects"
                items={projects}
                setItems={setProjects}
                token={token}
                apiEndpoint="/api/projects"
                fields={['title', 'description', 'technologies', 'githubUrl', 'liveUrl', 'image']}
                showMessage={showMessage}
              />
            )}

            {activeTab === 'certifications' && (
              <ManageSection
                title="Certifications"
                items={certifications}
                setItems={setCertifications}
                token={token}
                apiEndpoint="/api/certifications"
                fields={['title', 'issuer', 'date', 'credentialId', 'credentialUrl', 'image']}
                showMessage={showMessage}
              />
            )}

            {activeTab === 'leadership' && (
              <ManageSection
                title="Leadership"
                items={leadership}
                setItems={setLeadership}
                token={token}
                apiEndpoint="/api/leadership"
                fields={['title', 'organization', 'duration', 'description', 'achievements']}
                showMessage={showMessage}
              />
            )}

            {activeTab === 'blogs' && (
              <ManageBlogs
                items={blogs}
                setItems={setBlogs}
                token={token}
                showMessage={showMessage}
              />
            )}

            {activeTab === 'contact' && (
              <ContactSection
                data={contactData}
                setData={setContactData}
                onSave={saveContact}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Hero Section Component
function HeroSection({ data, setData, onSave }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
        <input
          type="text"
          value={data?.name || ''}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="e.g., YASH RANA"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
        <input
          type="text"
          value={data?.title || ''}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="e.g., Full Stack Developer & Blockchain Engineer"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Marquee Text</label>
        <input
          type="text"
          value={data?.marqueeText || ''}
          onChange={(e) => setData({ ...data, marqueeText: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="e.g., FULL STACK"
        />
        <p className="text-xs text-gray-500 mt-1">Text that scrolls infinitely in the hero section</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Photo URL</label>
        <input
          type="url"
          value={data?.photoUrl || ''}
          onChange={(e) => setData({ ...data, photoUrl: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="https://example.com/photo.jpg"
        />
        {data?.photoUrl && (
          <div className="mt-3 p-4 bg-gray-50 rounded border border-gray-200">
            <p className="text-xs text-gray-600 mb-2">Preview:</p>
            <img
              src={data.photoUrl}
              alt="Hero preview"
              className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Scroll Indicator Text</label>
        <input
          type="text"
          value={data?.scrollIndicatorText || ''}
          onChange={(e) => setData({ ...data, scrollIndicatorText: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="e.g., Scroll down"
        />
      </div>

      <button
        onClick={onSave}
        className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded hover:bg-gray-800 transition-colors"
      >
        <Save size={18} />
        Save Hero Data
      </button>
    </div>
  )
}

// About Section Component
function AboutSection({ data, setData, onSave }: any) {
  const handleSkillChange = (index: number, field: string, value: string | number) => {
    const newSkills = [...(data.skills || [])]
    newSkills[index] = { ...newSkills[index], [field]: value }
    setData({ ...data, skills: newSkills })
  }

  const addSkill = () => {
    setData({
      ...data,
      skills: [...(data.skills || []), { name: '', level: 0, details: '' }]
    })
  }

  const removeSkill = (index: number) => {
    const newSkills = data.skills.filter((_: any, i: number) => i !== index)
    setData({ ...data, skills: newSkills })
  }

  const handleStatChange = (index: number, field: string, value: string) => {
    const newStats = [...(data.stats || [])]
    newStats[index] = { ...newStats[index], [field]: value }
    setData({ ...data, stats: newStats })
  }

  const addStat = () => {
    setData({
      ...data,
      stats: [...(data.stats || []), { value: '', label: '' }]
    })
  }

  const removeStat = (index: number) => {
    const newStats = data.stats.filter((_: any, i: number) => i !== index)
    setData({ ...data, stats: newStats })
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
        <input
          type="text"
          value={data?.title || ''}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="e.g., About Me"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
        <textarea
          value={data?.description || ''}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          placeholder="Tell about yourself..."
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-700">Skills</label>
          <button
            onClick={addSkill}
            className="flex items-center gap-1 px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800"
          >
            <Plus size={14} /> Add Skill
          </button>
        </div>
        <div className="space-y-4">
          {(data?.skills || []).map((skill: any, index: number) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={skill?.name || ''}
                  onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                  placeholder="Skill name (e.g., React.js)"
                />
                <button
                  onClick={() => removeSkill(index)}
                  className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Level (0-100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={skill?.level || 0}
                  onChange={(e) => handleSkillChange(index, 'level', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                  placeholder="95"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Details</label>
                <input
                  type="text"
                  value={skill?.details || ''}
                  onChange={(e) => handleSkillChange(index, 'details', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                  placeholder="Additional details or context"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-700">Stats</label>
          <button
            onClick={addStat}
            className="flex items-center gap-1 px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800"
          >
            <Plus size={14} /> Add Stat
          </button>
        </div>
        <div className="space-y-2">
          {(data?.stats || []).map((stat: any, index: number) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={stat?.value || ''}
                onChange={(e) => handleStatChange(index, 'value', e.target.value)}
                className="w-32 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                placeholder="5+"
              />
              <input
                type="text"
                value={stat?.label || ''}
                onChange={(e) => handleStatChange(index, 'label', e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                placeholder="Years of Experience"
              />
              <button
                onClick={() => removeStat(index)}
                className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onSave}
        className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded hover:bg-gray-800 transition-colors"
      >
        <Save size={18} />
        Save About Data
      </button>
    </div>
  )
}

// Contact Section Component
function ContactSection({ data, setData, onSave }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={data?.email || ''}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
          <input
            type="text"
            value={data?.phone || ''}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">GitHub URL</label>
          <input
            type="url"
            value={data?.github || ''}
            onChange={(e) => setData({ ...data, github: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">LinkedIn URL</label>
          <input
            type="url"
            value={data?.linkedin || ''}
            onChange={(e) => setData({ ...data, linkedin: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Twitter URL</label>
          <input
            type="url"
            value={data?.twitter || ''}
            onChange={(e) => setData({ ...data, twitter: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Resume URL</label>
          <input
            type="url"
            value={data?.resume || ''}
            onChange={(e) => setData({ ...data, resume: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
          />
        </div>
      </div>

      <button
        onClick={onSave}
        className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded hover:bg-gray-800 transition-colors"
      >
        <Save size={18} />
        Save Contact Data
      </button>
    </div>
  )
}

// Blog Management Component
function ManageBlogs({ items, setItems, token, showMessage }: any) {
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)

  const handleCreate = () => {
    setEditingItem({
      title: '',
      excerpt: '',
      content: '',
      coverImage: '',
      category: '',
      tags: [],
      readTime: '5 min read',
      published: true,
      featured: false
    })
    setShowForm(true)
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setShowForm(true)
  }

  const handleSave = async () => {
    const isEditing = !!editingItem._id
    const method = isEditing ? 'PUT' : 'POST'

    // Format item for API
    const itemToSave = {
      ...editingItem,
      id: editingItem._id // Ensure ID is passed for updates
    }

    try {
      const res = await fetch('/api/blogs', {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(itemToSave),
      })

      const data = await res.json()
      if (data.success) {
        showMessage(`Blog ${isEditing ? 'updated' : 'created'} successfully`)
        setShowForm(false)
        setEditingItem(null)
        // Refresh list
        const refreshRes = await fetch('/api/blogs', {
          headers: {
            'Authorization': `Bearer ${token}`,
          }
        })
        const refreshData = await refreshRes.json()
        setItems(refreshData.data || [])
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage(`Error saving blog`, 'error')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      const res = await fetch(`/api/blogs?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await res.json()
      if (data.success) {
        showMessage(`Blog deleted successfully`)
        setItems(items.filter((item: any) => item._id !== id))
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage(`Error deleting blog`, 'error')
    }
  }

  const handleImport = async () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async (e: any) => {
      const file = e.target.files[0]
      if (file) {
        try {
          const text = await file.text()
          const importedData = JSON.parse(text)

          if (Array.isArray(importedData)) {
            let successCount = 0
            for (const item of importedData) {
              const { _id, ...blogData } = item
              const res = await fetch('/api/blogs', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(blogData)
              })
              if (res.ok) successCount++
            }
            showMessage(`Successfully imported ${successCount} blogs`)
            // Refresh list
            const refreshRes = await fetch('/api/blogs', {
              headers: {
                'Authorization': `Bearer ${token}`,
              }
            })
            const refreshData = await refreshRes.json()
            setItems(refreshData.data || [])
          } else {
            showMessage('Invalid JSON format. Expected an array of blogs.', 'error')
          }
        } catch (error) {
          console.error(error)
          showMessage('Error importing blogs', 'error')
        }
      }
    }
    input.click()
  }

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{editingItem._id ? 'Edit' : 'Create'} Blog Post</h2>
          <button
            onClick={() => {
              setShowForm(false)
              setEditingItem(null)
            }}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={editingItem.title || ''}
              onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              placeholder="Post Title"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <input
              type="text"
              value={editingItem.category || ''}
              onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              placeholder="e.g. Blockchain"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Read Time</label>
            <input
              type="text"
              value={editingItem.readTime || ''}
              onChange={(e) => setEditingItem({ ...editingItem, readTime: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              placeholder="e.g. 5 min read"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image URL</label>
            <input
              type="text"
              value={editingItem.coverImage || ''}
              onChange={(e) => setEditingItem({ ...editingItem, coverImage: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Excerpt</label>
            <textarea
              value={editingItem.excerpt || ''}
              onChange={(e) => setEditingItem({ ...editingItem, excerpt: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              rows={3}
              placeholder="Brief summary for the card view..."
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Content (Markdown Supported)
            </label>
            <p className="text-xs text-gray-500 mb-2">
              Use # for headings, **bold**, *italic*, &gt; for quotes, ``` for code blocks, - for lists.
            </p>
            <textarea
              value={editingItem.content || ''}
              onChange={(e) => setEditingItem({ ...editingItem, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black font-mono text-sm"
              rows={15}
              placeholder="# Heading\n\nParagraph text..."
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Tags (comma separated)</label>
            <input
              type="text"
              value={(editingItem.tags || []).join(', ')}
              onChange={(e) => setEditingItem({ ...editingItem, tags: e.target.value.split(',').map((s: string) => s.trim()) })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              placeholder="React, Next.js, Web3"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingItem.published}
                onChange={(e) => setEditingItem({ ...editingItem, published: e.target.checked })}
                className="w-4 h-4 text-black focus:ring-black border-gray-300 rounded"
              />
              <span className="text-sm font-semibold text-gray-700">Published</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingItem.featured}
                onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                className="w-4 h-4 text-black focus:ring-black border-gray-300 rounded"
              />
              <span className="text-sm font-semibold text-gray-700">Featured Post</span>
            </label>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded hover:bg-gray-800"
        >
          <Save size={18} />
          Save Blog Post
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-black">Manage Blogs</h2>
        <div className="flex gap-3">
          <button
            onClick={handleImport}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-black font-semibold rounded hover:bg-gray-200 transition-colors border border-gray-300"
          >
            <Upload size={18} />
            Import JSON
          </button>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
          >
            <Plus size={18} />
            Add New Post
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item: any) => (
          <div key={item._id} className="border border-gray-300 rounded p-4 flex justify-between items-center bg-white hover:shadow-md transition-shadow">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-black text-lg">{item.title}</h3>
                {item.featured && (
                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-bold rounded">
                    FEATURED
                  </span>
                )}
                {!item.published && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-bold rounded">
                    DRAFT
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2 line-clamp-1">{item.excerpt}</p>
              <div className="flex gap-4 text-xs text-gray-500">
                <span>{item.category}</span>
                <span>•</span>
                <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>{item.views || 0} views</span>
              </div>
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => handleEdit(item)}
                className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                title="Edit"
              >
                <Edit size={18} />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <p className="text-gray-500 mb-4">No blog posts found.</p>
            <button
              onClick={handleCreate}
              className="text-black font-semibold hover:underline"
            >
              Create your first post
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Generic Manage Section for list items (Experience, Projects, etc.)
function ManageSection({ title, items, setItems, token, apiEndpoint, fields, showMessage }: any) {
  const [editingItem, setEditingItem] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)

  const handleCreate = () => {
    const newItem: any = {}
    fields.forEach((field: string) => {
      newItem[field] = field === 'technologies' || field === 'achievements' ? [] : ''
    })
    setEditingItem(newItem)
    setShowForm(true)
  }

  const handleEdit = (item: any) => {
    setEditingItem({ ...item })
    setShowForm(true)
  }

  const handleSave = async () => {
    try {
      const method = editingItem._id ? 'PUT' : 'POST'
      const body = editingItem._id
        ? editingItem
        : { ...editingItem }

      const res = await fetch(apiEndpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      })

      const data = await res.json()
      if (data.success) {
        showMessage(`${title} saved successfully`)
        setShowForm(false)
        setEditingItem(null)
        // Refresh data
        const refreshRes = await fetch(apiEndpoint)
        const refreshData = await refreshRes.json()
        setItems(refreshData.data || [])
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage(`Error saving ${title.toLowerCase()}`, 'error')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const res = await fetch(`${apiEndpoint}?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await res.json()
      if (data.success) {
        showMessage(`${title} deleted successfully`)
        setItems(items.filter((item: any) => item._id !== id))
      } else {
        showMessage(data.message, 'error')
      }
    } catch (error) {
      showMessage(`Error deleting ${title.toLowerCase()}`, 'error')
    }
  }

  if (showForm) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{editingItem._id ? 'Edit' : 'Create'} {title}</h2>
          <button
            onClick={() => {
              setShowForm(false)
              setEditingItem(null)
            }}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>

        {fields.map((field: string) => (
          <div key={field}>
            <label className="block text-sm font-semibold text-gray-700 mb-2 capitalize">
              {field.replace(/([A-Z])/g, ' $1').trim()}
            </label>
            {field === 'description' ? (
              <textarea
                value={editingItem[field] || ''}
                onChange={(e) => setEditingItem({ ...editingItem, [field]: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              />
            ) : field === 'technologies' || field === 'achievements' ? (
              <input
                type="text"
                value={(editingItem[field] || []).join(', ')}
                onChange={(e) => setEditingItem({ ...editingItem, [field]: e.target.value.split(',').map((s: string) => s.trim()) })}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
                placeholder="Comma separated values"
              />
            ) : (
              <input
                type="text"
                value={editingItem[field] || ''}
                onChange={(e) => setEditingItem({ ...editingItem, [field]: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black text-black"
              />
            )}
          </div>
        ))}

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded hover:bg-gray-800"
        >
          <Save size={18} />
          Save
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-black">{title}</h2>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          <Plus size={18} />
          Add New
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item: any) => (
          <div key={item._id} className="border border-gray-300 rounded p-4 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-black">{item.title || item.company || item.position}</h3>
              <p className="text-sm text-gray-600">{item.description?.substring(0, 100)}...</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                <Edit size={18} />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <p className="text-gray-500 text-center py-8">No items yet. Click "Add New" to create one.</p>
        )}
      </div>
    </div>
  )
}
