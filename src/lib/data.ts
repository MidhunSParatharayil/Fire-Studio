import { Terminal, Code, Play, FileCode, Network, FlaskConical, type LucideIcon } from 'lucide-react';

export type Skill = {
  name: string;
  icon: LucideIcon;
};

export const skills: Skill[] = [
  { name: 'Selenium', icon: Terminal },
  { name: 'Cypress', icon: Code },
  { name: 'Playwright', icon: Play },
  { name: 'Java', icon: FileCode },
  { name: 'Postman', icon: Network },
  { name: 'JUnit', icon: FlaskConical },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  githubUrl: string;
  projectUrl?: string;
};

export const projects: Project[] = [
  {
    id: 'e-commerce-automation',
    title: 'E-commerce Test Automation',
    description: 'Developed a comprehensive suite of automated tests for an e-commerce platform using Selenium and Java, covering user registration, product search, and checkout processes.',
    imageId: 'ecommerce-project',
    githubUrl: 'https://github.com',
    projectUrl: '#',
  },
  {
    id: 'api-testing-framework',
    title: 'API Testing Framework',
    description: 'Built a REST API testing framework with Postman and Newman for a social media application, ensuring data integrity and endpoint reliability through automated contract and integration tests.',
    imageId: 'api-testing-project',
    githubUrl: 'https://github.com',
  },
  {
    id: 'mobile-app-testing',
    title: 'Mobile App Testing Suite',
    description: 'Led the creation of an automated testing suite for a native mobile application using Appium, improving regression testing efficiency by 40%.',
    imageId: 'mobile-testing-project',
    githubUrl: 'https://github.com',
    projectUrl: '#',
  },
  {
    id: 'performance-testing',
    title: 'Load & Performance Testing',
    description: 'Executed load and stress tests using JMeter to identify performance bottlenecks in a high-traffic web application, providing actionable recommendations for optimization.',
    imageId: 'performance-testing-project',
    githubUrl: 'https://github.com',
  },
];
