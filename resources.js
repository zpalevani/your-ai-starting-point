// Everything you might want to edit is here. To add a resource, copy one block and change it.
//
// roles: ops, creative, technical, learner
// goals: everyday, automate, create, lead, build
// level: 0 = new to AI, 1 = uses AI chat, 2 = has built something
// time:  0 = under an hour, 1 = an afternoon, 2 = several weeks
// code:  0 = none, 1 = a little (such as installing a tool), 2 = comfortable with code
window.STARTING_POINT = {
  linksChecked: 'December 22, 2026',

  questions: [
    {
      id: 'role', text: 'What would you most like to explore with AI?',
      answers: [
        { value: 'ops', label: 'Organising everyday life, work or a business' },
        { value: 'creative', label: 'Writing, art or creative projects' },
        { value: 'technical', label: 'Technology, coding or data' },
        { value: 'learner', label: 'I’m curious and just want to explore AI' }
      ]
    },
    {
      id: 'level', text: 'How much have you used AI so far?',
      answers: [
        { value: 0, label: 'Barely, I’m just starting' },
        { value: 1, label: 'I use tools like ChatGPT, Claude or Gemini' },
        { value: 2, label: 'I’ve built or automated something with it' }
      ]
    },
    {
      id: 'goal', text: 'What do you want most right now?',
      answers: [
        { value: 'everyday', label: 'Make everyday tasks easier', summary: 'make everyday tasks easier' },
        { value: 'automate', label: 'Save time on repetitive tasks', summary: 'save time on repetitive tasks' },
        { value: 'create', label: 'Create writing, images or other content', summary: 'create writing, images or other content' },
        { value: 'lead', label: 'Understand when AI should help make decisions', summary: 'understand when AI should help with decisions' },
        { value: 'build', label: 'Learn how AI tools and agents are built', summary: 'learn how AI tools and agents are built' }
      ]
    },
    {
      id: 'time', text: 'How much time can you give it?',
      answers: [
        { value: 0, label: 'Under an hour' },
        { value: 1, label: 'An afternoon' },
        { value: 2, label: 'A few hours a week, for several weeks' }
      ]
    },
    {
      id: 'code', text: 'How do you feel about code?',
      answers: [
        { value: 0, label: 'No code, please' },
        { value: 1, label: 'I can follow steps and install things' },
        { value: 2, label: 'I’m comfortable with it' }
      ]
    }
  ],

  resources: [
    {
      title: 'Should AI Make This Decision?', by: 'Zara Palevani', format: 'Interactive tool, about 5 minutes',
      url: 'https://zarapalevani.com/should-ai-make-decision/',
      why: 'Answer six questions to explore which tasks AI can handle, when people should approve, and what should stay a human decision.',
      roles: ['ops', 'creative', 'technical', 'learner'], goals: ['everyday', 'automate', 'lead'], level: 0, time: 0, code: 0
    },
    {
      title: 'A framework for determining when AI can make decisions', by: 'MIT Sloan', format: 'Article, 5 minutes',
      url: 'https://mitsloan.mit.edu/ideas-made-to-matter/a-framework-determining-when-ai-can-make-decisions',
      why: '“Can AI do this?” is the easy question. This helps with the harder one: should it? It sorts decisions by risk and ambiguity.',
      roles: ['ops'], goals: ['lead', 'automate'], level: 0, time: 0, code: 0
    },
    {
      title: 'How to be more ambitious: a tutorial for humans with models', by: 'Felix Rieseberg', format: 'Long read',
      url: 'https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/',
      why: 'Stop handing AI tasks. Give it the outcome. The quarterly review example will feel very familiar.',
      roles: ['ops', 'creative', 'technical'], goals: ['everyday', 'lead', 'create'], level: 1, time: 0, code: 0
    },
    {
      title: 'CS193T: Thinking with AI', by: 'Stanford University', format: 'Free course',
      url: 'https://web.stanford.edu/class/cs193t/',
      why: 'Use AI to think better, not to think less. The lectures and assignments are free to follow along with.',
      roles: ['learner', 'ops', 'creative'], goals: ['everyday'], level: 0, time: 2, code: 0
    },
    {
      title: 'prompts.chat', by: 'Fatih Kadir Akın and community', format: 'Prompt library',
      url: 'https://prompts.chat',
      why: 'Skip the blank page. Find a prompt close to what you need, then make it yours.',
      roles: ['creative', 'learner', 'ops'], goals: ['everyday', 'create'], level: 0, time: 0, code: 0
    },
    {
      title: 'GitHub for non-technical people', by: 'Greg Isenberg', format: 'Video on X, 36 minutes',
      url: 'https://x.com/gregisenberg/status/2135132724583112868',
      why: 'GitHub isn’t just for engineers. A lot of AI tools live there, so it’s worth knowing your way around.',
      roles: ['creative', 'ops', 'learner'], goals: ['automate', 'build'], level: 0, time: 0, code: 0
    },
    {
      title: 'How to get dangerously good with AI agents', by: 'Greg Isenberg', format: 'Long article on X',
      url: 'https://x.com/gregisenberg/status/2128546860163879229',
      why: 'Better prompts only get you so far. This covers the setup around the AI: the brief, the memory, the written instructions and the tests.',
      roles: ['ops', 'creative', 'learner'], goals: ['automate', 'everyday', 'build'], level: 1, time: 1, code: 0
    },
    {
      title: 'OnePromptDesign', by: 'OnePromptDesign', format: 'Design prompt gallery',
      url: 'https://onepromptdesign.com',
      why: 'Hard to describe the look you want? Start from a finished visual and work backwards.',
      roles: ['creative'], goals: ['create'], level: 0, time: 0, code: 0
    },
    {
      title: 'Frontend Design skill', by: 'Anthropic', format: 'Add-on for AI coding tools',
      url: 'https://github.com/anthropics/skills/tree/main/skills/frontend-design',
      why: 'AI left alone makes pages that look like everyone else’s. This gives it a design brief first.',
      roles: ['creative', 'technical'], goals: ['create'], level: 1, time: 0, code: 1
    },
    {
      title: 'Skills for designers and engineers', by: 'Emil Kowalski', format: 'Add-ons for AI coding tools',
      url: 'https://github.com/emilkowalski/skills',
      why: 'AI doesn’t replace taste. This lends it some, especially for animation and interface details.',
      roles: ['creative', 'technical'], goals: ['create'], level: 2, time: 1, code: 1
    },
    {
      title: 'claude-second-brain', by: 'jessepinkman9900', format: 'Free tool to install',
      url: 'https://github.com/jessepinkman9900/claude-second-brain',
      why: 'Saving articles isn’t the same as using them. This turns them into a linked wiki you can question later. Setup includes a download of about 2 GB.',
      roles: ['ops', 'learner', 'technical'], goals: ['everyday', 'automate'], level: 2, time: 1, code: 1
    },
    {
      title: 'AI agents explained: build your first agent in 8 minutes', by: 'Google Cloud Tech', format: 'Video, about 8 minutes',
      url: 'https://www.youtube.com/watch?v=Zqno_vux6d8',
      why: 'Everyone talks about agents. Spend eight minutes seeing one get built, in Python.',
      roles: ['technical', 'learner'], goals: ['build'], level: 1, time: 0, code: 1
    },
    {
      title: 'AI Agents for Beginners', by: 'Microsoft', format: 'Free course, 18 lessons',
      url: 'https://github.com/microsoft/ai-agents-for-beginners',
      why: 'One course instead of twenty open tabs. It runs from the basics through to security.',
      roles: ['technical', 'learner'], goals: ['build'], level: 1, time: 2, code: 2
    },
    {
      title: 'AI Agents 2026 lectures', by: 'Carnegie Mellon University', format: 'Lecture videos',
      url: 'https://www.youtube.com/watch?v=UwfjzyLnvMg',
      why: 'Running an agent is one thing. Knowing why it works is another. These are university lectures for the second part.',
      roles: ['technical', 'learner'], goals: ['build'], level: 2, time: 2, code: 2
    },
    {
      title: 'AI Engineering Roadmap', by: 'CampusX', format: 'Learning path, 16 levels',
      url: 'https://become-ai-engineer-2026.vercel.app',
      why: 'The hard part of learning AI is knowing what comes next. This gives you the order, and most levels end with a project.',
      roles: ['learner', 'technical'], goals: ['build'], level: 0, time: 2, code: 2
    },
    {
      title: 'Learn Harness Engineering', by: 'WalkingLabs', format: 'Project-based course',
      url: 'https://github.com/walkinglabs/learn-harness-engineering',
      why: 'The model isn’t the whole job. The guardrails, state and checks around it are what make an agent reliable.',
      roles: ['technical'], goals: ['build', 'automate'], level: 2, time: 2, code: 2
    },
    {
      title: 'Building always-on agents', by: 'Anthropic', format: 'Technical article',
      url: 'https://claude.com/resources/articles/building-always-on-agents',
      why: 'An agent that works while you sleep needs more than a prompt. This covers the five parts, permissions included.',
      roles: ['technical'], goals: ['build', 'automate'], level: 2, time: 0, code: 2
    },
    {
      title: 'How to build a software factory with Claude Code', by: 'Qudrat Ullah, freeCodeCamp', format: 'Handbook',
      url: 'https://www.freecodecamp.org/news/how-to-build-software-factory-with-claude-code/',
      why: 'Fast code without a process is just faster mistakes. This adds the process: plan, build, test, review.',
      roles: ['technical'], goals: ['automate', 'everyday'], level: 2, time: 1, code: 2
    },
    {
      title: 'Security Audit Skill', by: 'Cloudflare', format: 'Add-on for AI coding tools',
      url: 'https://github.com/cloudflare/security-audit-skill',
      why: 'Whoever finds the problem shouldn’t be the one who signs it off. This checks your code, then checks its own findings. A full audit can cost $17–51 in AI usage, so read the setup notes first.',
      roles: ['technical'], goals: ['automate', 'lead'], level: 2, time: 1, code: 2
    },
    {
      title: 'Skills for Real Engineers', by: 'Matt Pocock', format: 'Add-ons for AI coding tools',
      url: 'https://github.com/mattpocock/skills',
      why: 'Small, focused instructions that keep you in charge of what AI builds.',
      roles: ['technical'], goals: ['everyday', 'automate'], level: 2, time: 0, code: 2
    }
  ]
};
