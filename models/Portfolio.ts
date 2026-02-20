import mongoose, { Schema, model, models } from 'mongoose'

// Hero Section Schema
const HeroSchema = new Schema({
  name: { type: String, required: true },
  title: { type: String, required: true }, // e.g., "Full Stack Developer & Blockchain Engineer"
  marqueeText: { type: String, default: 'FULL STACK' }, // Background animated text
  photoUrl: { type: String }, // Hero photo URL
  scrollIndicatorText: { type: String, default: 'Scroll down' },
  updatedAt: { type: Date, default: Date.now }
})

// About Schema
const SkillSchema = new Schema({
  name: { type: String, required: true },
  level: { type: Number, default: 90 },
  details: { type: String }
}, { _id: false })

const StatSchema = new Schema({
  value: { type: String, required: true },
  label: { type: String, required: true }
}, { _id: false })

const AboutSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  skills: [SkillSchema],
  stats: [StatSchema],
  updatedAt: { type: Date, default: Date.now }
})

// Experience Schema
const ExperienceSchema = new Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  location: { type: String },
  order: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})

// Project Schema
const ProjectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  technologies: [{ type: String }],
  githubUrl: { type: String },
  liveUrl: { type: String },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})

// Certification Schema
const CertificationSchema = new Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: String, required: true },
  credentialId: { type: String },
  credentialUrl: { type: String },
  image: { type: String },
  skills: [{ type: String }],
  order: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})

// Leadership Schema
const LeadershipSchema = new Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true },
  achievements: [{ type: String }],
  projects: [{ type: String }],
  order: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})

// Blog Schema
const BlogSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String },
  author: { type: String, default: 'Yash Rana' },
  category: { type: String, required: true },
  tags: [{ type: String }],
  readTime: { type: String, default: '5 min read' },
  published: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  publishedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

// Contact/Social Schema
const ContactSchema = new Schema({
  email: { type: String, required: true },
  phone: { type: String },
  github: { type: String },
  linkedin: { type: String },
  twitter: { type: String },
  resume: { type: String },
  updatedAt: { type: Date, default: Date.now }
})

// Admin User Schema
const AdminUserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

// Export models
export const Hero = models.Hero || model('Hero', HeroSchema)
export const About = models.About || model('About', AboutSchema)
export const Experience = models.Experience || model('Experience', ExperienceSchema)
export const Project = models.Project || model('Project', ProjectSchema)
export const Certification = models.Certification || model('Certification', CertificationSchema)
export const Leadership = models.Leadership || model('Leadership', LeadershipSchema)
export const Blog = models.Blog || model('Blog', BlogSchema)
export const Contact = models.Contact || model('Contact', ContactSchema)
export const AdminUser = models.AdminUser || model('AdminUser', AdminUserSchema)
