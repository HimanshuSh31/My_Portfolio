export const profile = {
  name: 'Himanshu Sharma',
  email: 'himanshu.sharma3100@gmail.com',
  github: 'https://github.com/HimanshuSh31',
  linkedin: 'https://www.linkedin.com/in/himanshush31/',
  resume: 'assets/Himanshu_Sharma_Resume_Dec_2026.pdf',
  form: 'https://formspree.io/f/xjkowqyp',
  base: 'https://himanshush31.github.io/My_Portfolio/',
  role: 'Python Backend Developer',
  description: 'Himanshu Sharma, Python backend developer in Raipur, India. Explore FastAPI, SQL and PostgreSQL projects with source code, tests and engineering notes.',
  intro: 'I’m Himanshu Sharma. I build Python backends with FastAPI and PostgreSQL, from contract search APIs to checkout systems that keep inventory accurate.'
};

export const studies = [
  {
    slug: 'aegis', name: 'AegisPact.AI', repo: 'AegisPact.AI',
    topic: 'Find a clause and its source page', stack: 'FastAPI · Qdrant',
    title: 'AegisPact.AI – FastAPI contract search',
    description: 'How I built contract search with FastAPI, BM25 and Qdrant, combined keyword and vector rankings, and linked results back to the original PDF page.',
    subtitle: 'Contract analysis with hybrid search',
    problem: 'A reviewer needs to find the clause that answers a question and check its exact wording, even in a long scanned agreement.',
    built: 'I built a pipeline that extracts page content, retrieves relevant passages and attaches source references to each finding. A reviewer can trace a proposed answer back to the document.',
    tools: ['Python', 'FastAPI', 'BM25', 'Qdrant', 'Ragas'],
    example: {
      action: 'See search results',
      label: 'First result · Sample lease · Page 1 of 2',
      question: 'When is rent due?',
      before: '“This lease begins on Jan 1st 2026. The monthly rental rate is $5000. ',
      highlight: 'Rent must be paid by the 5th of each month.', after: '”',
      note: 'I ran the search on a two-page lease from the test suite. Page 1 covers rent. Page 2 covers data security. With Qdrant and Ollama offline, the engine combined BM25 keyword matches with mock vectors stored in memory.',
      comparison: {
        rephrased: 'When must the rent be paid each month?',
        scores: [['0.032787', '0.032258'], ['0.032522', '0.032522']],
        caption: 'The first query ranked the rent clause higher. With the longer question, the keyword and vector rankings disagreed, so the two pages tied. A higher score means a passage ranked closer to the top across both searches.'
      }
    },
    steps: [
      ['Parse the document', 'Extract text and layout, using OCR when a page is scanned.'],
      ['Find passages', 'Rank exact terms with BM25 and related meanings with vector search.'],
      ['Combine results', 'Merge the two rankings using reciprocal rank fusion.'],
      ['Check the source', 'Return a finding with a clause and page for a reviewer to inspect.']
    ],
    decision: 'Why combine two kinds of search?',
    reason: 'A clause number is an excellent keyword, but a reviewer asking about “ending early” may need a passage headed “Termination”. Combining the rankings preserves precise matches while allowing for different wording.',
    limitsTitle: 'What does this run show?',
    limits: 'I checked which passage came back first and whether its page number matched the lease. I did not generate or grade an answer. The mock vectors let me test the ranking code but cannot measure semantic search quality.',
    check: 'To evaluate answers, I would run the same questions with real embeddings and check each generated claim against the cited text.',
    sourcePath: 'backend/tests/test_ocr_chat.py#L57-L63', sourceLabel: 'Sample lease',
    checks: [['Retrieval code', 'blob/main/backend/app/rag_engine.py#L301-L350']]
  },
  {
    slug: 'clinipharm', name: 'Clinipharm IQ', repo: 'Clinipharm_IQ',
    topic: 'Roll back a failed checkout', stack: 'Python · SQL · pytest',
    title: 'Clinipharm IQ – SQL transactions and rollback tests',
    description: 'Follow a failed pharmacy checkout from 100 units to 95 and back to 100. See the SQL transaction, pytest regression test and GitHub Actions workflow.',
    subtitle: 'Keeping stock accurate when checkout fails',
    problem: 'A customer orders two items. The first is in stock, but the second ID no longer exists. If the first stock change survives the failed checkout, the pharmacy loses track of inventory.',
    built: 'I wrote a Python checkout function that saves the order, its line items and the stock changes in one SQL transaction. I tested a missing item and insufficient stock separately.',
    tools: ['Python', 'SQL', 'SQLite', 'PostgreSQL', 'pytest', 'GitHub Actions'],
    capture: {
      extension: 'svg', height: 364,
      alt: 'Aspirin stock starts at 100 units, temporarily drops to 95, then returns to 100 after rollback.',
      caption: 'I traced the update inside SQLite to see the temporary count of 95. The regression test compares the counts before and after checkout. It also checks that ibuprofen stays at 50 units.'
    },
    example: {
      action: 'Checkout walkthrough',
      label: 'Regression test · Order ORD-004',
      question: 'What happens to the first five units?',
      before: 'The first line deducts five units of aspirin. The second uses an unknown product ID. The rollback ',
      highlight: 'restores all five units', after: '.',
      note: 'Checkout returns False. To check for a partial update, I read the inventory again. Both products have their original counts.'
    },
    demo: 'https://clinipharm-iq.streamlit.app/',
    steps: [
      ['Start the order', 'Look up the customer and insert the order header.'],
      ['Update stock', 'Insert each line and subtract its quantity only when enough stock remains.'],
      ['Handle failure', 'If a line fails, roll back the transaction. Commit only after every line succeeds.'],
      ['Check the result', 'Run the test with pytest through GitHub Actions and compare the stock counts.']
    ],
    decision: 'Why check stock in the update?',
    reason: 'A separate check can become stale before the write. The SQL update includes the condition D_Qty >= requested quantity. If it updates zero rows, the function treats that as a failure and rolls back the order.',
    limitsTitle: 'What does this test cover?',
    limits: 'The regression test runs in SQLite and checks the return value and both stock counts. In a separate run, I also checked the order and line-item tables. Neither contained a row for ORD-004 after rollback. I would repeat those checks on PostgreSQL.',
    check: 'Another useful test would have two buyers request the last unit at the same time. Only one order should succeed.',
    sourcePath: 'tests/test_database.py#L200-L218', sourceLabel: 'Rollback test',
    checks: [['Checkout code', 'blob/main/database.py#L767-L838'], ['CI workflow', 'actions/workflows/ci.yml']]
  },
  {
    slug: 'nova', name: 'OnBoard NOVA', repo: 'OnBoard_AI',
    title: 'OnBoard NOVA – Python onboarding assistant',
    description: 'How I built a Python and Streamlit onboarding assistant that matches employee questions to policy documents and passes the selected text to Gemini.',
    topic: 'Onboarding assistant', stack: 'Python · Streamlit',
    subtitle: 'Finding answers during the first week at work',
    problem: 'A new employee knows what they need to do. They may have no idea which policy, checklist or team has the answer.',
    built: 'I built a Streamlit app with a library of onboarding documents and a chat assistant. The assistant routes a question to a document and gives Gemini that text as context for its response.',
    tools: ['Python', 'Streamlit', 'Gemini', 'Document retrieval'],
    capture: {
      height: 725,
      alt: 'Four document cards for payroll, IT setup, tools and a first-week checklist.',
      caption: 'A preview of the document cards using the app’s public styles. New hires can browse guides directly when they know which document they need.'
    },
    example: {
      action: 'Compare questions',
      label: 'Document selection · 16 keywords',
      question: 'Which document does Gemini receive?',
      routes: [
        ['How do I update payroll?', 'payroll_faq.txt', 'The word “payroll” selects the payroll FAQ.'],
        ['Where do I request access to a team folder?', 'allatone.txt', 'None of the 16 keywords match. The app sends the general summary, so the assistant may miss the IT setup guide.']
      ],
      note: 'I tested the routing function by itself. The app uses the selected file as context for Gemini. You can open either file above to check the source text.'
    },
    steps: [
      ['Ask a question', 'Enter a request in the Streamlit chat.'],
      ['Choose a guide', 'Match the wording against onboarding topics.'],
      ['Supply context', 'Load the matching policy or the general handbook summary.'],
      ['Read and verify', 'Review the response and open the relevant guide in the document library.']
    ],
    decision: 'Why route by keyword?',
    reason: 'A small, curated set of guides makes a keyword map easy to inspect. For example, a payroll question can be sent straight to the payroll FAQ. The trade-off is that an unfamiliar phrase may never match a specific guide.',
    limitsTitle: 'What if a policy is missing?',
    limits: 'When no keyword matches, the app uses a general summary. That summary can lack details from the original policy. A plausible reply alone is insufficient evidence of an entitlement or approval.',
    check: 'I would test a known policy, a paraphrase and a question the handbook cannot answer. The last case is where explicit escalation to a human would matter most.',
    sourcePath: 'streamlit_app.py#L202-L234', sourceLabel: 'Routing code'
  },
  {
    slug: 'movie', name: 'Movie Recommendation', repo: 'Movie_Recommendation_System',
    title: 'Movie recommendations with Python and TF-IDF',
    description: 'Explore a Python movie recommender using scikit-learn, TF-IDF and cosine similarity. See how cast, genres and keywords influence the results.',
    topic: 'Content similarity', stack: 'TF-IDF · Cosine',
    subtitle: 'What makes two films similar?',
    problem: 'A viewer can name one movie they love. How can a recommender suggest another film without a history of ratings?',
    built: 'I built a Python notebook that represents each film using its genres, keywords, tagline, cast and director. The system matches a title and returns films with similar metadata.',
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Jupyter'],
    capture: {
      height: 435,
      alt: 'Notebook output for Pacific Rim, followed by Monsters vs Aliens and Hellboy II.',
      caption: 'Raw notebook output. Pacific Rim ranks first because the film matches its own metadata. The list above removes that one ID and keeps the remaining order.'
    },
    example: {
      action: 'See recommendations',
      label: 'Filtered results · Pacific Rim',
      question: 'What should I watch after Pacific Rim?',
      // First four rows of the notebook output, joined to movies.csv by title.
      inputId: 68726,
      ranking: [
        [68726, 'Pacific Rim'],
        [15512, 'Monsters vs Aliens'],
        [11253, 'Hellboy II: The Golden Army'],
        [1487, 'Hellboy']
      ],
      note: 'Pacific Rim and Monsters vs Aliens both have “giant robot” in their keywords. They also share the Adventure and Science Fiction genres. Those terms contribute to the similarity score.'
    },
    steps: [
      ['Collect attributes', 'Join each film’s text features into one description.'],
      ['Weight terms', 'Use TF-IDF to give distinctive terms more influence.'],
      ['Match a title', 'Use fuzzy string matching to account for spelling variations.'],
      ['Rank similar films', 'Sort by cosine similarity. For the list on this page, I exclude the input film by its ID before taking the first three results.']
    ],
    decision: 'Why compare the content?',
    reason: 'Content-based filtering can work with a single favorite title. It also makes the features behind a match easier to inspect. The system cannot infer personal taste from viewing patterns it never receives.',
    limitsTitle: 'Where the ranking can mislead',
    limits: 'Sparse descriptions can leave a director or a common genre doing most of the work. A fuzzy title match can also select the wrong remake. Both problems change the result before a viewer sees it.',
    check: 'A useful check is to compare the same query with and without keywords, inspect what moves in the list and verify which title was selected. The full similarity matrix also grows quadratically with the number of films.',
    sourcePath: 'Movie%20Recommendation%20Project.ipynb', sourceLabel: 'Notebook',
    checks: [['Movie metadata', 'blob/main/movies.csv']]
  }
];

export const archive = [
  { name: 'Customer is King', summary: 'A brokerage simulation in which players make financial decisions as markets change.', stack: 'Unity · C# · Firebase' },
  { name: 'Personal Wealth Manager', summary: 'An offline desktop app for importing bank statements and charting personal finances.', stack: 'PyQt6 · SQLite · Plotly' },
  { name: 'Bike Showroom Management', summary: 'A desktop application for tracking showroom inventory, sales and customer records.', stack: 'Visual Basic .NET · Access', repo: 'Bike_Showroom_Management' },
  { name: 'Face Detection', summary: 'A comparison of Haar cascades, HOG and neural networks for face detection.', stack: 'Python · OpenCV · Dlib', repo: 'Face-Detection' },
  { name: 'Music Recommendation', summary: 'A recommender combining popular songs and item-based collaborative filtering.', stack: 'Python · Pandas · NumPy', repo: 'Music_Recommendation_System' },
  { name: 'Tic-Tac-Toe', summary: 'A two-player browser game with a space-themed board.', stack: 'HTML · CSS · JavaScript', repo: 'Tic_Tac_Toe' },
  { name: 'Stone Paper Scissors', summary: 'A browser game with a computer opponent and a running score.', stack: 'HTML · CSS · JavaScript', repo: 'Stone_Paper_Scissor' }
];

export const roles = [
  ['Mar – Apr 2026', 'IPCS Global', 'AI & Automation Intern', 'I created 120+ audio and video lessons on technical topics. I also used generative AI tools for educational projects and wrote technical reports on AI and industrial automation.'],
  ['Jan – Jun 2024', 'Soul AI', 'Freelance Prompt Engineer', 'I reviewed 60+ prompts and model responses for coding and analytical tasks. I flagged gaps in the reasoning, refined prompts and wrote reference answers.'],
  ['Jul – Dec 2023', 'Outlier', 'Freelance Python Developer', 'I reviewed 45+ Python tasks for correctness, efficiency and edge cases. I wrote and debugged scripts and unit tests, then explained the trade-offs between execution time and memory use.']
];

export const certificates = [
  ['Data Analytics Job Simulation', 'Deloitte Australia · May 2025', 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_iuL7YGJQAZoEt5Tm2_1746544004623_completion_certificate.pdf'],
  ['Technology Job Simulation', 'Deloitte Australia · May 2025', 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_iuL7YGJQAZoEt5Tm2_1747806699371_completion_certificate.pdf'],
  ['Introduction to Internet of Things', 'IIT Bombay · Dec 2024', 'https://www.coursera.org/account/accomplishments/verify/LJNS1OTREEAL'],
  ['Introduction to LLMs', 'Google Cloud · Dec 2024', 'https://www.coursera.org/account/accomplishments/verify/FQV27RI7PEPM'],
  ['IoT Concept and Application', 'TDRA Academy · Feb 2024 · ID 268840']
];

export const badges = [
  ['Introduction to Cybersecurity', '284ab5a3-fdc4-4cf4-b4bb-a88c815bd93c'],
  ['Introduction to IoT', 'f5f15550-714b-4a65-a6e8-3057546c3ef7'],
  ['Share Data Using Google Data Cloud', '73cf626a-1cba-42f7-bc3c-4466f1176fb6']
];
