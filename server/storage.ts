import { type User, type InsertUser, type Contact, type InsertContact, type Project, type InsertProject, type Skill, type InsertSkill } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
  
  getAllProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  getAllSkills(): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private projects: Map<string, Project>;
  private skills: Map<string, Skill>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.projects = new Map();
    this.skills = new Map();
    
    // Initialize with sample portfolio data
    this.initializePortfolioData();
  }

  private initializePortfolioData() {
    // Projects from the reference site
    const projectsData: (InsertProject & { id: string })[] = [
      {
        id: "1",
        title: "CoogRMart",
        description: "Full-stack marketplace platform enabling 500+ university students to buy and sell items. Features secure authentication, real-time messaging, and payment integration.",
        imageUrl: "https://zainbaig.netlify.app/cougar.gif",
        technologies: ["React", "Node.js", "MongoDB", "Express"],
        githubUrl: "https://github.com/zainbaig0529",
        liveUrl: null,
        order: 1
      },
      {
        id: "2",
        title: "Modern Portfolio Website",
        description: "Professional portfolio built with React, TypeScript, and Express.js. Features glassmorphism UI, animated interactions, dark/light themes, and direct recruiter contact system with FormSubmit integration.",
        imageUrl: "https://zainbaig.netlify.app/resume.gif",
        technologies: ["React", "TypeScript", "Express.js", "TailwindCSS"],
        githubUrl: "https://github.com/zainbaig0529/Personal-Portfolio",
        liveUrl: "https://zain-baig.replit.app/",
        order: 2
      },
      {
        id: "3",
        title: "AI Image Restoration Tool",
        description: "Computer vision application using OpenCV and Python to restore damaged images. Implemented advanced algorithms for color correction and noise reduction.",
        imageUrl: "https://zainbaig.netlify.app/image.gif",
        technologies: ["Python", "OpenCV", "NumPy", "Tkinter"],
        githubUrl: "https://github.com/zainbaig0529/Image-Processing-and-Color-Restoration-Processing",
        liveUrl: null,
        order: 3
      },
      {
        id: "4",
        title: "Fuel Management System",
        description: "Enterprise-grade fuel management system with real-time inventory tracking, dynamic pricing, and customer analytics. Built with Java Spring and MySQL.",
        imageUrl: "https://zainbaig.netlify.app/fuel1.gif",
        technologies: ["Java", "Spring", "MySQL", "Bootstrap"],
        githubUrl: "https://github.com/zainbaig0529/Group-71-COSC-4353/tree/david",
        liveUrl: null,
        order: 4
      },
      {
        id: "5",
        title: "COVID-19 Data Analytics",
        description: "Machine learning model for COVID-19 trend prediction using Python, Pandas, and Scikit-learn. Achieved 85% accuracy in forecasting infection rates.",
        imageUrl: "https://zainbaig.netlify.app/covid1.gif",
        technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
        githubUrl: "https://colab.research.google.com/drive/1QexeYOUQKVtlDpCmEvGMfRd-07w6GWLX",
        liveUrl: "https://zainbaig.netlify.app/2ndDeliverable.pdf",
        order: 5
      },
      {
        id: "6",
        title: "Intelligent FAQ Chatbot",
        description: "NLP-powered chatbot using Python and NLTK for automated customer support. Deployed on Render with 95% query resolution accuracy.",
        imageUrl: "https://zainbaig.netlify.app/chatbot.gif",
        technologies: ["Python", "NLTK", "Flask", "SQLite"],
        githubUrl: "https://github.com/zainbaig0529/faq-chatbot",
        liveUrl: "https://faq-chatbot-czyy.onrender.com/",
        order: 6
      }
    ];

    projectsData.forEach(project => {
      this.projects.set(project.id, project as Project);
    });

    // Skills data
    const skillsData: (InsertSkill & { id: string })[] = [
      { id: "1", name: "JavaScript", percentage: 90, category: "frontend", icon: "fab fa-js-square" },
      { id: "2", name: "React", percentage: 85, category: "frontend", icon: "fab fa-react" },
      { id: "3", name: "Python", percentage: 80, category: "backend", icon: "fab fa-python" },
      { id: "4", name: "Java", percentage: 75, category: "backend", icon: "fab fa-java" },
      { id: "5", name: "Node.js", percentage: 80, category: "backend", icon: "fab fa-node-js" },
      { id: "6", name: "Database", percentage: 75, category: "backend", icon: "fas fa-database" },
      { id: "7", name: "Git", percentage: 85, category: "tools", icon: "fab fa-git-alt" },
      { id: "8", name: "Docker", percentage: 70, category: "tools", icon: "fab fa-docker" }
    ];

    skillsData.forEach(skill => {
      this.skills.set(skill.id, skill as Skill);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject, 
      id,
      order: insertProject.order ?? null,
      technologies: insertProject.technologies ?? null,
      githubUrl: insertProject.githubUrl ?? null,
      liveUrl: insertProject.liveUrl ?? null
    };
    this.projects.set(id, project);
    return project;
  }

  async getAllSkills(): Promise<Skill[]> {
    return Array.from(this.skills.values());
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const skill: Skill = { 
      ...insertSkill, 
      id,
      icon: insertSkill.icon ?? null
    };
    this.skills.set(id, skill);
    return skill;
  }
}

export const storage = new MemStorage();
