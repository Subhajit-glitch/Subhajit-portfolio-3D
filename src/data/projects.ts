
export interface Project {
  number: string
  title: string
  category: string
  description: string
  technologies: string[]
  github: string
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'FLAPPY BIRD CLONE',
    category: 'GAME DEVELOPMENT',
    description:
      'A browser-based recreation of the classic Flappy Bird game, featuring real-time animation, gravity-based movement, obstacle generation, collision detection and score tracking. Built using JavaScript and HTML5 Canvas.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'HTML5 Canvas',
      'Game Physics',
    ],
    github: 'https://github.com/Subhajit-glitch/flappy-bird',
  },
  {
    number: '02',
    title: 'MY OWN SHELL',
    category: 'SYSTEMS PROGRAMMING',
    description:
      'A command-line shell implemented in Java as part of the CodeCrafters Build Your Own Shell challenge. The project explores command parsing, process execution and core concepts behind how command-line interfaces interact with an operating system.',
    technologies: [
      'Java',
      'OOP',
      'Command Line',
      'Process Execution',
      'Git',
    ],
    github: 'https://github.com/Subhajit-glitch/My-Own-Shell',
  },
  {
    number: '03',
    title: 'CARDIOTWINN',
    category: 'HEALTHCARE / IOT',
    description:
      'A healthcare monitoring project integrating ECG data processing, an ESP32-based hardware system and a FastAPI backend. It supports real-time data communication through WebSockets and explores automated heartbeat analysis using an ONNX model.',
    technologies: [
      'Python',
      'FastAPI',
      'ESP32',
      'WebSockets',
      'ONNX',
      'IoT',
    ],
    github: 'https://github.com/Subhajit-glitch/CardioTwinn',
  },
  {
    number: '04',
    title: 'AI FOLEY STUDIO',
    category: 'AI / DESKTOP APPLICATION',
    description:
      'An AI-powered desktop application designed to generate context-aware sound effects for video content. It combines a Kotlin Compose Desktop frontend with a Python FastAPI backend, integrating video understanding and generative audio capabilities through AI models.',
    technologies: [
      'Kotlin',
      'Compose Desktop',
      'Python',
      'FastAPI',
      'MMAudio',
      'AI / ML',
    ],
    github: 'https://github.com/codebysaswata/Ai-Foley-Studio',
  },
]
