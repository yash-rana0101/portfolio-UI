 import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Hero, About, Experience, Project, Certification, Leadership, Blog, Contact } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Protected route to export all data as JSON
export const GET = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()

    const [hero, about, experiences, projects, certifications, leadership, blogs, contact] = await Promise.all([
      Hero.findOne().lean(),
      About.findOne().lean(),
      Experience.find().sort({ order: 1 }).lean(),
      Project.find().sort({ order: 1 }).lean(),
      Certification.find().sort({ order: 1 }).lean(),
      Leadership.find().sort({ order: 1 }).lean(),
      Blog.find().sort({ publishedAt: -1 }).lean(),
      Contact.findOne().lean(),
    ])

    const exportData = {
      hero,
      about,
      experiences,
      projects,
      certifications,
      leadership,
      blogs,
      contact,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    }

    return NextResponse.json({
      success: true,
      data: exportData,
      message: 'Data exported successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// POST - Protected route to import data from JSON
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const importData = await req.json()

    const results = {
      hero: false,
      about: false,
      experiences: 0,
      projects: 0,
      certifications: 0,
      leadership: 0,
      blogs: 0,
      contact: false,
    }

    // Import Hero
    if (importData.hero) {
      await Hero.deleteMany({})
      const { _id, __v, ...heroData } = importData.hero
      await Hero.create(heroData)
      results.hero = true
    }

    // Import About
    if (importData.about) {
      await About.deleteMany({})
      const { _id, __v, ...aboutData } = importData.about
      await About.create(aboutData)
      results.about = true
    }

    // Import Experiences
    if (importData.experiences && Array.isArray(importData.experiences)) {
      await Experience.deleteMany({})
      for (const exp of importData.experiences) {
        const { _id, __v, ...expData } = exp
        await Experience.create(expData)
        results.experiences++
      }
    }

    // Import Projects
    if (importData.projects && Array.isArray(importData.projects)) {
      await Project.deleteMany({})
      for (const proj of importData.projects) {
        const { _id, __v, ...projData } = proj
        await Project.create(projData)
        results.projects++
      }
    }

    // Import Certifications
    if (importData.certifications && Array.isArray(importData.certifications)) {
      await Certification.deleteMany({})
      for (const cert of importData.certifications) {
        const { _id, __v, ...certData } = cert
        await Certification.create(certData)
        results.certifications++
      }
    }

    // Import Leadership
    if (importData.leadership && Array.isArray(importData.leadership)) {
      await Leadership.deleteMany({})
      for (const lead of importData.leadership) {
        const { _id, __v, ...leadData } = lead
        await Leadership.create(leadData)
        results.leadership++
      }
    }

    // Import Blogs
    if (importData.blogs && Array.isArray(importData.blogs)) {
      await Blog.deleteMany({})
      for (const blog of importData.blogs) {
        const { _id, __v, ...blogData } = blog
        await Blog.create(blogData)
        results.blogs++
      }
    }

    // Import Contact
    if (importData.contact) {
      await Contact.deleteMany({})
      const { _id, __v, ...contactData } = importData.contact
      await Contact.create(contactData)
      results.contact = true
    }

    return NextResponse.json({
      success: true,
      results,
      message: 'Data imported successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
