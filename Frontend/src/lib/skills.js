// Skill catalogue used for: resume skill extraction, match score, skill-gap learning links
// and mock interview questions.
// key = canonical name (same spelling as job "technologies")

const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q + ' tutorial')}`

export const SKILLS = {
  java: {
    label: 'Java', aliases: ['core java', 'java 17', 'java8', 'java 8'], learn: 'https://dev.java/learn/',
    questions: [
      'What is the difference between JDK, JRE and JVM?',
      'Explain the four pillars of OOP with Java examples.',
      'What is the difference between HashMap and ConcurrentHashMap?',
      'How does garbage collection work in Java?',
    ],
  },
  spring: {
    label: 'Spring', aliases: ['spring framework', 'spring mvc'], learn: 'https://spring.io/guides',
    questions: [
      'What is Dependency Injection and why is it useful?',
      'Explain the difference between @Component, @Service and @Repository.',
      'What is a Spring Bean and what are bean scopes?',
    ],
  },
  springboot: {
    label: 'Spring Boot', aliases: ['spring boot', 'spring-boot'], learn: 'https://spring.io/guides/gs/spring-boot',
    questions: [
      'What does @SpringBootApplication do?',
      'How does Spring Boot auto-configuration work?',
      'How do you handle exceptions globally in a Spring Boot REST API?',
      'What is the difference between application.properties and profiles?',
    ],
  },
  'spring security': {
    label: 'Spring Security', aliases: [], learn: 'https://spring.io/guides/gs/securing-web',
    questions: [
      'How does authentication differ from authorization?',
      'Explain the Spring Security filter chain.',
      'How would you secure a REST API with JWT?',
    ],
  },
  hibernate: {
    label: 'Hibernate', aliases: ['jpa', 'spring data jpa'], learn: 'https://hibernate.org/orm/documentation/',
    questions: [
      'What is the difference between JPA and Hibernate?',
      'Explain lazy vs eager loading.',
      'What is the N+1 query problem and how do you fix it?',
    ],
  },
  jdbc: {
    label: 'JDBC', aliases: [], learn: yt('java jdbc'),
    questions: ['What are the steps to connect to a database using JDBC?', 'Statement vs PreparedStatement - which is safer and why?'],
  },
  microservices: {
    label: 'Microservices', aliases: ['microservice'], learn: yt('microservices architecture'),
    questions: [
      'What are the advantages and challenges of microservices over a monolith?',
      'How do microservices communicate with each other?',
      'What is an API gateway and service discovery?',
    ],
  },
  'rest api': {
    label: 'REST API', aliases: ['rest', 'restful', 'rest apis', 'restful api', 'restful apis'], learn: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
    questions: [
      'What are the main HTTP methods and when do you use each?',
      'What is the difference between PUT and PATCH?',
      'Which HTTP status codes would you return for create, not found and validation errors?',
    ],
  },
  kafka: {
    label: 'Kafka', aliases: ['apache kafka'], learn: 'https://kafka.apache.org/quickstart',
    questions: ['What are topics, partitions and consumer groups in Kafka?', 'How does Kafka guarantee message ordering?'],
  },
  junit: {
    label: 'JUnit', aliases: ['junit5', 'junit 5'], learn: 'https://junit.org/junit5/docs/current/user-guide/',
    questions: ['What is the difference between unit and integration tests?', 'How do you mock dependencies with Mockito?'],
  },
  kotlin: {
    label: 'Kotlin', aliases: [], learn: 'https://kotlinlang.org/docs/getting-started.html',
    questions: ['How does Kotlin handle null safety?', 'What are data classes in Kotlin?'],
  },
  android: {
    label: 'Android', aliases: ['android studio'], learn: 'https://developer.android.com/courses',
    questions: ['Explain the Android Activity lifecycle.', 'What is the difference between an Activity and a Fragment?'],
  },
  firebase: {
    label: 'Firebase', aliases: ['firestore'], learn: 'https://firebase.google.com/docs',
    questions: ['How does Firebase Authentication work?', 'Firestore vs Realtime Database - when would you use each?'],
  },
  html: {
    label: 'HTML', aliases: ['html5'], learn: 'https://developer.mozilla.org/en-US/docs/Learn/HTML',
    questions: ['What are semantic HTML elements and why do they matter?', 'What is the difference between block and inline elements?'],
  },
  css: {
    label: 'CSS', aliases: ['css3'], learn: 'https://developer.mozilla.org/en-US/docs/Learn/CSS',
    questions: ['Explain the CSS box model.', 'Flexbox vs Grid - when would you use each?', 'How does CSS specificity work?'],
  },
  javascript: {
    label: 'JavaScript', aliases: ['js', 'es6', 'ecmascript'], learn: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    questions: [
      'What is the difference between let, const and var?',
      'Explain closures with an example.',
      'How does the event loop work?',
      'What is the difference between == and ===?',
    ],
  },
  typescript: {
    label: 'TypeScript', aliases: ['ts'], learn: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    questions: ['What is the difference between an interface and a type alias?', 'What are generics and why use them?'],
  },
  react: {
    label: 'React', aliases: ['reactjs', 'react.js', 'react js'], learn: 'https://react.dev/learn',
    questions: [
      'What is the virtual DOM and how does React use it?',
      'Explain useState and useEffect with examples.',
      'Why are keys important when rendering lists?',
      'What is the difference between props and state?',
    ],
  },
  angular: {
    label: 'Angular', aliases: ['angularjs'], learn: 'https://angular.dev/tutorials',
    questions: ['What are components, modules and services in Angular?', 'Explain Angular change detection.'],
  },
  rxjs: {
    label: 'RxJS', aliases: [], learn: 'https://rxjs.dev/guide/overview',
    questions: ['What is an Observable?', 'Explain switchMap vs mergeMap.'],
  },
  vite: {
    label: 'Vite', aliases: [], learn: 'https://vite.dev/guide/',
    questions: ['Why is Vite faster than older bundlers during development?'],
  },
  tailwind: {
    label: 'Tailwind CSS', aliases: ['tailwindcss', 'tailwind css'], learn: 'https://tailwindcss.com/docs',
    questions: ['What is utility-first CSS?', 'How do you make a layout responsive in Tailwind?'],
  },
  figma: {
    label: 'Figma', aliases: [], learn: 'https://help.figma.com/hc/en-us',
    questions: ['How do you hand off a Figma design to developers?', 'What are components and auto layout in Figma?'],
  },
  nodejs: {
    label: 'Node.js', aliases: ['node.js', 'node js', 'node'], learn: 'https://nodejs.org/en/learn',
    questions: ['How is Node.js single-threaded yet able to handle many requests?', 'What is middleware in Express?'],
  },
  express: {
    label: 'Express', aliases: ['express.js', 'expressjs'], learn: 'https://expressjs.com/en/starter/installing.html',
    questions: ['How do you create a REST API with Express?', 'How do you handle errors in Express?'],
  },
  mongodb: {
    label: 'MongoDB', aliases: ['mongo'], learn: 'https://learn.mongodb.com/',
    questions: ['SQL vs NoSQL - when would you choose MongoDB?', 'What is an index and how does it speed up queries?', 'What is the aggregation pipeline?'],
  },
  mysql: {
    label: 'MySQL', aliases: [], learn: 'https://www.w3schools.com/mysql/',
    questions: ['What are the different types of JOIN?', 'What is normalization?', 'What is the difference between DELETE, TRUNCATE and DROP?'],
  },
  sql: {
    label: 'SQL', aliases: ['postgresql', 'postgres', 'oracle sql', 'pl/sql'], learn: 'https://www.w3schools.com/sql/',
    questions: ['Write a query to find the second highest salary.', 'What is the difference between WHERE and HAVING?', 'What is an index?'],
  },
  redis: {
    label: 'Redis', aliases: [], learn: 'https://redis.io/learn',
    questions: ['What is Redis typically used for?', 'How would you use Redis as a cache?'],
  },
  python: {
    label: 'Python', aliases: ['python3'], learn: 'https://docs.python.org/3/tutorial/',
    questions: ['What is the difference between a list and a tuple?', 'What are decorators?', 'Explain list comprehensions.'],
  },
  pandas: {
    label: 'Pandas', aliases: [], learn: 'https://pandas.pydata.org/docs/getting_started/index.html',
    questions: ['How do you handle missing values in a DataFrame?', 'What is the difference between merge and concat?'],
  },
  numpy: {
    label: 'NumPy', aliases: [], learn: 'https://numpy.org/learn/',
    questions: ['Why are NumPy arrays faster than Python lists?', 'What is broadcasting?'],
  },
  excel: {
    label: 'Excel', aliases: ['ms excel', 'microsoft excel'], learn: yt('excel for data analysis'),
    questions: ['How does VLOOKUP / XLOOKUP work?', 'How would you summarise data with a pivot table?'],
  },
  'power bi': {
    label: 'Power BI', aliases: ['powerbi'], learn: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi',
    questions: ['What is DAX?', 'How do you build a relationship between tables in Power BI?'],
  },
  'machine learning': {
    label: 'Machine Learning', aliases: ['ml'], learn: 'https://developers.google.com/machine-learning/crash-course',
    questions: ['What is overfitting and how do you prevent it?', 'Supervised vs unsupervised learning?', 'Explain precision vs recall.'],
  },
  tensorflow: {
    label: 'TensorFlow', aliases: ['keras'], learn: 'https://www.tensorflow.org/tutorials',
    questions: ['What is a tensor?', 'How do you train a simple neural network in TensorFlow/Keras?'],
  },
  pytorch: {
    label: 'PyTorch', aliases: ['torch'], learn: 'https://pytorch.org/tutorials/',
    questions: ['What is autograd in PyTorch?', 'How does a PyTorch training loop look?'],
  },
  'scikit-learn': {
    label: 'scikit-learn', aliases: ['sklearn', 'scikit learn'], learn: 'https://scikit-learn.org/stable/getting_started.html',
    questions: ['How do you split data into train and test sets?', 'What is cross-validation?'],
  },
  mlflow: {
    label: 'MLflow', aliases: [], learn: 'https://mlflow.org/docs/latest/index.html',
    questions: ['How does MLflow help track experiments?'],
  },
  llm: {
    label: 'LLMs', aliases: ['llms', 'large language model', 'large language models'], learn: yt('large language models explained'),
    questions: ['What is a token and a context window?', 'What causes hallucinations and how can you reduce them?'],
  },
  'generative ai': {
    label: 'Generative AI', aliases: ['genai', 'gen ai'], learn: yt('generative ai for beginners'),
    questions: ['What is prompt engineering?', 'What are common risks of generative AI in production?'],
  },
  rag: {
    label: 'RAG', aliases: ['retrieval augmented generation'], learn: yt('retrieval augmented generation'),
    questions: ['Explain how Retrieval-Augmented Generation works.', 'What is a vector database?'],
  },
  langchain: {
    label: 'LangChain', aliases: [], learn: 'https://python.langchain.com/docs/tutorials/',
    questions: ['What are chains and agents in LangChain?'],
  },
  openai: {
    label: 'OpenAI API', aliases: ['openai api', 'chatgpt api'], learn: yt('openai api'),
    questions: ['How would you keep API keys safe when calling an AI API?'],
  },
  docker: {
    label: 'Docker', aliases: ['dockerfile', 'docker compose'], learn: 'https://docs.docker.com/get-started/',
    questions: ['What is the difference between an image and a container?', 'What is a multi-stage Dockerfile?', 'Docker vs virtual machine?'],
  },
  kubernetes: {
    label: 'Kubernetes', aliases: ['k8s'], learn: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
    questions: ['What are Pods, Deployments and Services?', 'How does Kubernetes do rolling updates?'],
  },
  jenkins: {
    label: 'Jenkins', aliases: [], learn: 'https://www.jenkins.io/doc/tutorials/',
    questions: ['What is a Jenkins pipeline?', 'How would you trigger a build on every Git push?'],
  },
  'ci cd': {
    label: 'CI/CD', aliases: ['ci/cd', 'cicd', 'continuous integration', 'github actions'], learn: 'https://docs.github.com/en/actions',
    questions: ['What is the difference between continuous delivery and continuous deployment?', 'What stages would you put in a CI pipeline?'],
  },
  aws: {
    label: 'AWS', aliases: ['amazon web services', 'ec2', 's3'], learn: 'https://aws.amazon.com/getting-started/',
    questions: ['What is the difference between EC2 and Lambda?', 'What is S3 used for?', 'What is an IAM role?'],
  },
  azure: {
    label: 'Azure', aliases: ['microsoft azure'], learn: 'https://learn.microsoft.com/en-us/training/azure/',
    questions: ['What is an Azure Resource Group?', 'Azure App Service vs Azure Functions?'],
  },
  terraform: {
    label: 'Terraform', aliases: [], learn: 'https://developer.hashicorp.com/terraform/tutorials',
    questions: ['What is Infrastructure as Code?', 'What is Terraform state?'],
  },
  linux: {
    label: 'Linux', aliases: ['ubuntu', 'shell scripting', 'bash'], learn: 'https://linuxjourney.com/',
    questions: ['How do you check running processes and free memory?', 'Explain Linux file permissions (chmod 755).'],
  },
  git: {
    label: 'Git', aliases: ['github', 'gitlab'], learn: 'https://git-scm.com/book/en/v2',
    questions: ['What is the difference between merge and rebase?', 'How do you resolve a merge conflict?', 'git fetch vs git pull?'],
  },
  jwt: {
    label: 'JWT', aliases: ['json web token'], learn: 'https://jwt.io/introduction',
    questions: ['What are the three parts of a JWT?', 'Where should a frontend store a JWT and why?'],
  },
  postman: {
    label: 'Postman', aliases: [], learn: 'https://learning.postman.com/docs/introduction/overview/',
    questions: ['How do you write tests for an API in Postman?'],
  },
  'api testing': {
    label: 'API Testing', aliases: [], learn: yt('api testing'),
    questions: ['What would you check when testing a REST endpoint?', 'Positive vs negative test cases?'],
  },
  selenium: {
    label: 'Selenium', aliases: ['selenium webdriver'], learn: 'https://www.selenium.dev/documentation/',
    questions: ['What are locators in Selenium?', 'Implicit vs explicit waits?'],
  },
  automation: {
    label: 'Test Automation', aliases: ['automation testing', 'test automation'], learn: yt('test automation'),
    questions: ['When should a test be automated and when should it stay manual?'],
  },
  'ethical hacking': {
    label: 'Ethical Hacking', aliases: ['penetration testing', 'pentesting'], learn: yt('ethical hacking for beginners'),
    questions: ['What are the phases of a penetration test?'],
  },
  'network security': {
    label: 'Network Security', aliases: ['firewall'], learn: yt('network security fundamentals'),
    questions: ['What is the difference between IDS and IPS?', 'How does TLS protect data in transit?'],
  },
  owasp: {
    label: 'OWASP', aliases: ['owasp top 10'], learn: 'https://owasp.org/www-project-top-ten/',
    questions: ['Name three OWASP Top 10 risks and how to prevent them.', 'What is SQL injection?'],
  },
  siem: {
    label: 'SIEM', aliases: ['splunk'], learn: yt('siem explained'),
    questions: ['What does a SIEM tool do?'],
  },
}

// alias -> canonical key
const ALIAS = {}
for (const [key, s] of Object.entries(SKILLS)) {
  ALIAS[key] = key
  ALIAS[s.label.toLowerCase()] = key
  for (const a of s.aliases) ALIAS[a.toLowerCase()] = key
}

export function canonical(skill) {
  const s = String(skill || '').trim().toLowerCase()
  return ALIAS[s] || s
}

export function skillLabel(skill) {
  const key = canonical(skill)
  return SKILLS[key]?.label || skill
}

export function learnLink(skill) {
  const key = canonical(skill)
  return SKILLS[key]?.learn || yt(skill)
}

// Short aliases that appear in normal English - not used when scanning a resume
const AMBIGUOUS = ['rest', 'ts', 'ml', 'node', 'torch', 'mongo', 'automation', 'firewall']

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

/** Find known skills mentioned in free text (resume text). extra = more skill names to look for. */
export function extractSkills(text, extra = []) {
  const hay = ' ' + String(text || '').toLowerCase().replace(/\s+/g, ' ') + ' '
  const terms = new Set([...Object.keys(ALIAS), ...extra.map((e) => String(e).toLowerCase())])
  for (const word of AMBIGUOUS) terms.delete(word)
  const found = new Set()
  for (const term of terms) {
    if (term.length < 2) continue
    const re = new RegExp(`(^|[^a-z0-9+#])${escape(term)}(?![a-z0-9+#])`)
    if (re.test(hay)) found.add(canonical(term))
  }
  return [...found]
}

/** Compare a user's skills with a job's technologies. */
export function matchJob(userSkills = [], job) {
  const required = [...new Set((job?.technologies || []).map(canonical))]
  if (required.length === 0) return null
  const have = new Set(userSkills.map(canonical))
  const matched = required.filter((s) => have.has(s))
  const missing = required.filter((s) => !have.has(s))
  return { score: Math.round((matched.length / required.length) * 100), matched, missing }
}

export function interviewQuestions(job) {
  const out = []
  for (const tech of job?.technologies || []) {
    const key = canonical(tech)
    const qs = SKILLS[key]?.questions || [
      `What is ${tech} and where have you used it?`,
      `Describe a problem you solved using ${tech}.`,
    ]
    out.push({ skill: skillLabel(tech), questions: qs })
  }
  out.push({
    skill: 'HR / General',
    questions: [
      'Tell me about yourself.',
      `Why do you want to join ${job?.company || 'our company'}?`,
      'Walk us through the best project you have built.',
      'Where do you see yourself in 3 years?',
    ],
  })
  return out
}
