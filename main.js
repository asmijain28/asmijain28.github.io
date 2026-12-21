/* Asmi Jain portfolio: builds the page and the scroll-driven 3D planet.
   3D scenes are procedural Three.js (r128). Scroll drives the object's pose. */
(function () {
  'use strict';

  // ---------------- content ----------------
  const ME = {
    first: 'Asmi', last: 'Jain',
    role: 'Software Engineer',
    uni: 'B.Tech CSE · Manipal University Jaipur',
    email: 'asmijain2822@gmail.com',
    github: 'https://github.com/asmijain28',
    linkedin: 'https://www.linkedin.com/in/asmi-jain-6045372b2/',
  };
  const LOGOS = [["C++", "<svg viewBox=\"0 0 24 24\"><path fill=\"#4a90d0\" d=\"M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z\"/></svg>"], ["Python", "<svg viewBox=\"0 0 24 24\"><path fill=\"#4f8fd0\" d=\"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088\"/></svg>"], ["SQL", "<svg viewBox=\"0 0 24 24\"><path fill=\"#6f9fd0\" d=\"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z\"/></svg>"], ["JavaScript", "<svg viewBox=\"0 0 24 24\"><path fill=\"#F7DF1E\" d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"/></svg>"], ["AWS", "<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"13.5\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"9.5\" fill=\"#fff\">aws</text><path d=\"M4.2 16.2c4.6 2.7 10.9 2.8 15.4.1\" fill=\"none\" stroke=\"#FF9900\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M17.6 15.2l2.4.9-.6 2.4\" fill=\"none\" stroke=\"#FF9900\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], ["React", "<svg viewBox=\"0 0 24 24\"><path fill=\"#61DAFB\" d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"/></svg>"], ["Node.js", "<svg viewBox=\"0 0 24 24\"><path fill=\"#5FA04E\" d=\"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z\"/></svg>"], ["MongoDB", "<svg viewBox=\"0 0 24 24\"><path fill=\"#47A248\" d=\"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z\"/></svg>"]];
  const PROJECTS = [
    { id: 'cloudledger', shot: 'assets/projects/cloudledger.jpg', name: 'CloudLedger', tag: 'Multi-cloud cost & budget monitoring',
      desc: 'Full-stack MERN platform to track AWS, Azure and GCP spend, with budget alerts and idle-resource detection.',
      tech: ['React', 'Node.js', 'MongoDB', 'Docker', 'CI/CD'],
      live: 'https://cloudledger-sepia.vercel.app', code: 'https://github.com/asmijain28/cloudledger',
      chips: ['Budget alerts', 'Idle-resource detection', '42 automated tests'],
      notes: ['FOCUS-style CSV billing import with row-level validation', 'REST API secured with JWT, bcrypt and Zod', 'Docker Compose + GitHub Actions CI', 'Deployed on Vercel, Render and MongoDB Atlas'] },
    { id: 'summariq', shot: 'assets/projects/summariq.jpg', name: 'SummarIQ', tag: 'AI-powered study assistant',
      desc: 'Turns PDFs, slides and scanned notes into notes, flashcards, quizzes and a document-grounded chatbot.',
      tech: ['React', 'TypeScript', 'Node.js', 'OCR', 'LLMs'],
      live: 'https://asmijain28.github.io/SummarIQ/', liveLabel: 'Demo UI', code: 'https://github.com/asmijain28/SummarIQ',
      chips: ['PDF · PPTX · DOCX', 'OCR for scanned files', 'Multi-LLM fallback'],
      notes: ['Shared extraction pipeline with low-text detection', 'Tesseract.js OCR fallback for scanned PDFs', 'Groq → Gemini → OpenAI provider fallback chain', 'Chatbot grounded in the uploaded document'] },
    { id: 'buyitnow', name: 'BuyItNow', tag: 'Real-time price comparison',
      desc: 'Python microservices behind an API gateway fan each search out to concurrent scrapers and merge the results.',
      tech: ['Python', 'FastAPI', 'Kubernetes', 'Docker', 'asyncio'],
      live: null, code: 'https://github.com/asmijain28/distributed-price-comparison-k8s',
      chips: ['4 concurrent scrapers', 'TTL caching', 'Sub-10s responses'],
      notes: ['FastAPI API gateway with fan-out and aggregation', 'asyncio fault tolerance per scraper', 'Containerized and deployed with Kubernetes manifests'] },
    { id: 'tracker', shot: 'assets/projects/tracker.jpg', name: 'Job Application Tracker', tag: 'Application pipeline dashboard',
      desc: 'MERN app that keeps every job application in one place, with statuses, search, sorting and a dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Docker'],
      live: null, code: 'https://github.com/asmijain28/job-application-tracker',
      chips: ['Status dashboard', 'Debounced search', 'Mobile-ready'],
      notes: ['bcrypt-hashed passwords and JWT sessions', 'Validation in browser and API with field-level errors', 'Dockerized with GitHub Actions CI'] },
  ];

  const ART = {
    cloudledger: '<svg viewBox="0 0 200 110"><rect class="pn" x="6" y="6" width="188" height="98" rx="8"/><text class="tx" x="18" y="28">MONTHLY SPEND</text><text class="tb" x="18" y="46">$4,820</text>' +
      [22, 36, 30, 50, 44, 62, 56, 70].map((h, i) => `<rect class="a" style="opacity:${0.25 + i * 0.09}" x="${18 + i * 17}" y="${96 - h}" width="11" height="${h}" rx="2"/>`).join('') +
      '<line class="ln" x1="14" y1="40" x2="160" y2="40" stroke-dasharray="3 3"/></svg>',
    summariq: '<svg viewBox="0 0 200 110"><rect class="pn" x="46" y="20" width="110" height="74" rx="8" transform="rotate(-8 100 57)"/><rect class="pn" x="46" y="18" width="110" height="74" rx="8" transform="rotate(4 100 55)"/><rect class="pn hi" x="44" y="16" width="112" height="76" rx="8"/><text class="tx" x="56" y="36">FLASHCARD</text><text class="tb" x="56" y="58" style="font-size:12px">How are scanned</text><text class="tb" x="56" y="74" style="font-size:12px">PDFs read?</text></svg>',
    buyitnow: '<svg viewBox="0 0 200 110"><g class="ln" stroke-dasharray="2 3">' + [18, 42, 66, 90].map(y => `<path d="M70 55 C110 55 110 ${y} 140 ${y}"/>`).join('') +
      '</g><rect class="pn hi" x="14" y="40" width="58" height="30" rx="6"/><text class="tx" x="22" y="59">GATEWAY</text>' + [10, 34, 58, 82].map((y, i) => `<rect class="pn" x="140" y="${y}" width="48" height="16" rx="4"/><text class="tx" x="146" y="${y + 11}">scraper ${i + 1}</text>`).join('') + '</svg>',
    tracker: '<svg viewBox="0 0 200 110">' + ['APPLIED', 'INTERVIEW', 'OFFER'].map((t, c) => `<text class="tx" x="${14 + c * 62}" y="20">${t}</text>` +
      [0, 1, 2].slice(0, 3 - c).map(r => `<rect class="pn${c === 2 ? ' hi' : ''}" x="${12 + c * 62}" y="${28 + r * 26}" width="54" height="20" rx="4"/><rect class="a" style="opacity:.6" x="${18 + c * 62}" y="${35 + r * 26}" width="${24 + r * 6}" height="3" rx="1.5"/>`).join('')).join('') + '</svg>',
  };

  // ---------------- helpers ----------------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ico = {
    arrow: '<svg class="i" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    gh: '<svg class="i" viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    in: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    mail: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    cmd: '<svg class="i" viewBox="0 0 24 24"><path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/></svg>',
  };

  function pageHTML(cfg) {
    const center = cfg.hero === 'center';
    const projCards = PROJECTS.map((p, i) => `
      <article class="pc" data-i="${i}" tabindex="0">
        <div class="pc-art${p.shot ? ' shot' : ''}">${p.shot ? `<img src="${p.shot}" alt="${p.name} screenshot" loading="lazy" decoding="async">` : ART[p.id]}</div>
        <div class="pc-b">
          <div class="pc-n">0${i + 1}</div>
          <h3>${p.name}</h3>
          <div class="pc-t">${p.tag}</div>
          <p>${p.desc}</p>
          <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="pc-l">${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${p.liveLabel || 'Live'} ${ico.arrow}</a>` : ''}<a href="${p.code}" target="_blank" rel="noopener">${ico.gh} Code</a></div>
        </div>
      </article>`).join('');
    const tabs = PROJECTS.map((p, i) => `<button class="tab${i ? '' : ' on'}" data-t="${i}" type="button">${p.name}</button>`).join('');

    return `
    <header class="nav">
      <div class="nav-r">
        <button class="kbtn" id="kbtn" type="button">${ico.cmd}<span>Ctrl K</span></button>
        <button class="rm" id="rmode" type="button" aria-pressed="false">Recruiter Mode: Off</button>
      </div>
    </header>

    <section class="hero ${center ? 'c' : ''} ${cfg.hero === 'right' ? 'r' : ''}" id="home">
      <div class="hero-in">
                <h1>Hi, I'm <span class="ac">${ME.first}</span><br><span class="role">${ME.role}<i class="caret" aria-hidden="true">_</i></span></h1>
        <div class="me">
          <div class="av"><img src="assets/asmi.jpg" alt="Portrait of Asmi Jain"><span class="badge">8.11 CGPA</span></div>
          <div><div class="nm">${ME.first} ${ME.last}</div><div class="uni">${ME.uni}</div></div>
        </div>
        <ul class="stack" aria-label="Skills">${LOGOS.map(([n, svg]) => `<li title="${n}" aria-label="${n}" tabindex="0">${svg}<span class="tip">${n}</span></li>`).join('')}</ul>
        <div class="cta"><a class="btn pri" href="#projects-sec" data-jump="projects">View projects</a><button class="btn term" type="button" data-copy>Contact me</button><a class="btn term" href="assets/Asmi_Jain_Resume.pdf" target="_blank" rel="noopener" data-resume hidden>Resume</a></div>
      </div>
      <div class="scroll-hint">scroll</div>
    </section>

    <section class="sec" id="projects">
      <h2 class="h2">Projects</h2>
      <p class="sub">Hover a card to bring it forward.</p>
      <div class="fan ${cfg.cards === 'grid' ? 'grid' : ''}">${projCards}</div>
    </section>

    <section class="sec" id="timeline">
      <h2 class="h2">Project Timeline</h2>
      <div class="tabs">${tabs}</div>
      <div class="panel" id="panel"></div>
    </section>

    <section class="sec" id="experience">
      <h2 class="h2">Experience</h2>
      <div class="xp">
        <div class="xi"><div class="xd">MAY — JUL 2026</div><div class="xc"><h3>Associate Software Intern <span>· Accenture</span></h3>
          <ul><li>Built an AWS Data Lakehouse using S3, Glue, Lambda, Athena, Step Functions, DynamoDB and Apache Iceberg.</li>
          <li>Developed PySpark ETL pipelines for 100K+ records with incremental processing and data validation.</li>
          <li>Automated data quality, monitoring, audit logging and analytics with CloudWatch and Athena.</li></ul></div></div>
        <div class="xi"><div class="xd">JAN — JUL 2024</div><div class="xc"><h3>Junior Coordinator, Editorial <span>· IEEE Student Branch</span></h3>
          <ul><li>Coordinated technical events including a Datathon, contributing to 500+ registrations.</li></ul></div></div>
      </div>
    </section>

    <section class="sec" id="research">
      <h2 class="h2">Research</h2>
      <div class="rs">
        <div class="rc"><b>95%</b><span>accuracy · UCI Parkinson's Voice Dataset</span><h3>Early Detection of Parkinson's Disease using Voice Analysis</h3><p>KNN, SVM, Decision Tree and Random Forest on 195 voice samples with 22 biomedical features, reaching an F1 score of 0.97.</p></div>
        <div class="rc"><b>99.3%</b><span>accuracy · PlantVillage Dataset</span><h3>Apple Leaf Disease Classification using Transfer Learning</h3><p>MobileNetV2 with CLAHE preprocessing, beating a custom CNN baseline.</p></div>
      </div>
    </section>

    <section class="sec end" id="contact">
      <h2 class="h2">Let's build something.</h2>
      <div class="links"><a href="${ME.github}" target="_blank" rel="noopener">${ico.gh} GitHub</a><a href="${ME.linkedin}" target="_blank" rel="noopener">${ico.in} LinkedIn</a><button type="button" data-copy>${ico.mail} ${ME.email}</button><a href="assets/Asmi_Jain_Resume.pdf" target="_blank" rel="noopener" data-resume hidden>${ico.arrow} Resume</a></div>
      <button class="btn term big" type="button" data-copy>${ico.mail} Email me</button>
      <div class="hintline">Click to copy my email.</div>
      <footer>© ${new Date().getFullYear()} Asmi Jain</footer>
    </section>

    <div class="pal" id="pal" hidden><div class="pal-box" role="dialog" aria-label="Command palette">
      <input id="pal-in" placeholder="Type a command…" autocomplete="off"><div id="pal-list"></div></div></div>
    <div class="toast" id="toast" role="status"></div>`;
  }

  // ---------------- 3D ----------------
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); return t;
  }
  let _dot = null;
  function dot() {
    if (_dot) return _dot;
    _dot = canvasTex(64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
    return _dot;
  }
  function starField(n, spread, size, color, op) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) p[i] = (Math.random() - 0.5) * spread;
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ size: size * 1.6, color, map: dot(), transparent: true, opacity: op, depthWrite: false }));
  }
  const C = h => new THREE.Color(h);

  const SCENES = {
    saturn(cfg, touch) {
      const g = new THREE.Group();
      const tex = canvasTex(512, 256, (x, w, h) => {
        const cols = [cfg.ac2, '#f1e4ff', cfg.ac, '#e8d8ff', cfg.ac2, '#ffffff'];
        x.fillStyle = '#efe6ff'; x.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 2) { const v = Math.sin(y * 0.045) * 0.5 + Math.sin(y * 0.17) * 0.3 + Math.sin(y * 0.6) * 0.2; x.fillStyle = cols[Math.abs(Math.floor(v * 3 + 3)) % cols.length]; x.globalAlpha = 0.35 + Math.abs(v) * 0.55; x.fillRect(0, y, w, 2); }
      });
      g.add(new THREE.Mesh(new THREE.SphereGeometry(1.5, touch ? 40 : 64, touch ? 32 : 64), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, color: 0x9a90ad })));
      const ringTex = canvasTex(512, 8, (x, w) => { const gr = x.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.2, cfg.ac2); gr.addColorStop(0.45, 'rgba(255,255,255,.15)'); gr.addColorStop(0.6, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, 8); });
      const rg = new THREE.RingGeometry(2.2, 4.4, touch ? 72 : 128); const pos = rg.attributes.position, uv = rg.attributes.uv, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - 2.2) / 2.2, 0.5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: ringTex, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false }));
      ring.rotation.x = Math.PI / 2; g.add(ring); g.rotation.z = 0.35; g.rotation.x = 0.35;
      return { g, tick: t => { g.children[0].rotation.y = t * 0.15; } };
    },
  };

  // scroll keyframes (x, y, scale, extra rotation)
  const PATHS = {
    left: [[0, 2.9, 0, 1, 0], [0.2, -5.4, 0.4, 0.5, 1.2], [0.42, 5.5, 0.2, 0.46, 2.2], [0.66, -5.5, 0, 0.46, 3.1], [0.84, 5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
    right: [[0, -2.9, 0, 1, 0], [0.2, 5.4, 0.4, 0.5, 1.2], [0.42, -5.5, 0.2, 0.46, 2.2], [0.66, 5.5, 0, 0.46, 3.1], [0.84, -5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
    center: [[0, 0, -0.3, 1.15, 0], [0.2, 5.4, 0.4, 0.5, 1.2], [0.42, -5.5, 0.2, 0.46, 2.2], [0.66, 5.5, 0, 0.46, 3.1], [0.84, -5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
  };
  function samplePath(path, p) {
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i], b = path[i + 1];
      if (p <= b[0]) { let k = (p - a[0]) / (b[0] - a[0]); k = k * k * (3 - 2 * k); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
    }
    return path[path.length - 1].slice(1);
  }

  let state = null;

  function start3D(cfg, root) {
    if (typeof THREE === 'undefined') return null;
    try { const t = document.createElement('canvas'); if (!(window.WebGLRenderingContext && (t.getContext('webgl') || t.getContext('experimental-webgl')))) return null; } catch (e) { return null; }
    const cv = document.createElement('canvas'); cv.className = 'gl'; root.prepend(cv);
    let renderer;
    const touch = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
    try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !touch, alpha: true, powerPreference: touch ? 'low-power' : 'high-performance' }); } catch (e) { cv.remove(); return null; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touch ? 1.25 : 1.75));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 200); cam.position.set(0, 0, 11);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const l1 = new THREE.PointLight(C(cfg.ac2), 2.2, 40); l1.position.set(6, 5, 8); scene.add(l1);
    const l2 = new THREE.PointLight(0xffffff, 1.2, 40); l2.position.set(-6, -3, 6); scene.add(l2);
    const l3 = new THREE.PointLight(C(cfg.ac), 1.4, 40); l3.position.set(0, -6, -4); scene.add(l3);
    if (cfg.stars) { scene.add(starField(touch ? 700 : 1800, 60, 0.05, 0xffffff, 0.75)); scene.add(starField(touch ? 200 : 500, 50, 0.09, C(cfg.ac2), 0.5)); }
    const obj = SCENES[cfg.obj](cfg, touch); scene.add(obj.g);
    const holder = obj.g;
    let mx = 0, my = 0, tx = 0, ty = 0, cur = null, raf = 0, running = true;
    const onMove = e => { tx = (e.clientX / innerWidth - 0.5); ty = (e.clientY / innerHeight - 0.5); };
    // Phones resize the viewport whenever the address bar shows or hides while scrolling.
    // Re-allocating the canvas each time causes jank, so only react to width changes there.
    let lw = 0, lh = 0, H = 1;
    const measure = () => { H = document.documentElement.scrollHeight - innerHeight; };
    const resize = () => {
      const w = innerWidth, h = cv.clientHeight || innerHeight;
      measure();
      if (touch && w === lw && Math.abs(h - lh) < 160) return; // address bar moved: keep the canvas as is
      lw = w; lh = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null; if (ro) ro.observe(document.body);
    if (!touch) addEventListener('mousemove', onMove, { passive: true }); addEventListener('resize', resize); resize();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now(); const baseRot = holder.rotation.clone();
    function frame() {
      if (!running) return;
      const t = reduce ? 0 : (performance.now() - t0) / 1000;
      const prog = H > 0 ? Math.min(1, Math.max(0, scrollY / H)) : 0;
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      if (!obj.static) {
        const mobile = innerWidth < 760;
        const tgt = samplePath(PATHS[PATHS[cfg.hero] ? cfg.hero : 'left'], prog);
        if (mobile) { tgt[0] *= 0.25; tgt[1] += prog < 0.1 ? 1.2 : 0; tgt[2] *= 0.62; } else if (prog > 0.08) { tgt[0] *= Math.min(1.15, Math.max(0.8, cam.aspect / 1.6)); }
        if (!cur) cur = tgt.slice();
        for (let j = 0; j < 4; j++) cur[j] += (tgt[j] - cur[j]) * 0.07;
        holder.position.set(cur[0], cur[1], 0); holder.scale.setScalar(cur[2]);
        holder.rotation.set(baseRot.x + my * 0.4, baseRot.y + cur[3] + mx * 0.6, baseRot.z);
      } else { cam.position.x = mx * 0.8; cam.position.y = -my * 0.4; cam.lookAt(0, 0, -10); }
      obj.tick(t, prog);
      if (obj.fixedHalo) obj.fixedHalo.lookAt(cam.position.clone().sub(holder.position).add(holder.position.clone().multiplyScalar(2)));
      renderer.render(scene, cam);
      raf = requestAnimationFrame(frame);
    }
    frame();
    return {
      pause(v) { if (v) { running = false; cancelAnimationFrame(raf); } else if (!running) { running = true; frame(); } },
      destroy() { running = false; cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); removeEventListener('resize', resize); if (ro) ro.disconnect(); renderer.dispose(); cv.remove(); },
    };
  }

  // ---------------- page behaviour ----------------
  function mount(cfg, root) {
    const r = document.documentElement.style;
    Object.entries({ '--bg': cfg.bg, '--ac': cfg.ac, '--ac2': cfg.ac2, '--fg': cfg.fg || '#f4f2ee', '--mut': cfg.mut || '#9b98a6', '--card': cfg.card || 'rgba(255,255,255,.04)', '--line': cfg.line || 'rgba(255,255,255,.1)', '--hf': cfg.head, '--bf': cfg.body, '--on': cfg.on || '#0b0b0b' })
      .forEach(([k, v]) => r.setProperty(k, v));
    document.body.dataset.bgfx = cfg.bgfx || 'none';
    root.innerHTML = pageHTML(cfg);
    const gl = start3D(cfg, root);
    const off = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); off.push(() => el.removeEventListener(ev, fn, o)); };

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // toast + copy
    const toast = $('#toast', root);
    const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('on'), 2400); };
    async function copyEmail() { try { await navigator.clipboard.writeText(ME.email); say('Email copied: ' + ME.email); } catch (e) { say('Email: ' + ME.email); } }
    $$('[data-copy]', root).forEach(b => on(b, 'click', copyEmail));

    // smooth jumps (avoid hash routing collisions)
    const jump = id => { const el = $('#' + id, root); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
    $$('[data-jump]', root).forEach(a => on(a, 'click', e => { e.preventDefault(); jump(a.dataset.jump); }));

    // fan cards
    const cards = $$('.pc', root), fan = $('.fan', root);
    function layoutFan(active) {
      if (fan.classList.contains('grid') || document.body.classList.contains('recruiter') || innerWidth < 860) { cards.forEach(c => (c.style.transform = '')); return; }
      const n = cards.length, mid = (n - 1) / 2;
      cards.forEach((c, i) => {
        const d = i - mid, a = active == null ? null : i - active;
        let x = d * 150, rot = d * 7, y = Math.abs(d) * 18, z = 10 - Math.abs(d), s = 1;
        if (active != null) { x = d * 150 + (a === 0 ? 0 : Math.sign(a) * 70); rot = a === 0 ? 0 : d * 8; y = a === 0 ? -26 : Math.abs(d) * 18; z = a === 0 ? 50 : 10 - Math.abs(a); s = a === 0 ? 1.06 : 0.97; }
        c.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${s})`; c.style.zIndex = z;
      });
    }
    cards.forEach((c, i) => { on(c, 'mouseenter', () => layoutFan(i)); on(c, 'focus', () => layoutFan(i)); });
    on(fan, 'mouseleave', () => layoutFan(null)); on(window, 'resize', () => layoutFan(null)); layoutFan(null);

    // timeline tabs
    const panel = $('#panel', root);
    function showTab(i) {
      const p = PROJECTS[i];
      $$('.tab', root).forEach((t, k) => t.classList.toggle('on', k === i));
      panel.innerHTML = `<div class="snap"><h3>${p.name} — Impact snapshot</h3><p>${p.desc}</p><div class="chips">${p.chips.map(c => `<span>${c}</span>`).join('')}</div></div>
        <ol class="ms">${p.notes.map(n => `<li><i></i><div>${n}</div></li>`).join('')}</ol>`;
    }
    $$('.tab', root).forEach((t, i) => on(t, 'click', () => showTab(i))); showTab(0);

    // recruiter mode
    const rm = $('#rmode', root); const saved = false; // always start with the full 3D view
    function setRM(v) {
      document.body.classList.toggle('recruiter', v); rm.setAttribute('aria-pressed', String(v)); rm.textContent = 'Recruiter Mode: ' + (v ? 'On' : 'Off');
      if (gl) gl.pause(v); layoutFan(null);
    }
    on(rm, 'click', () => setRM(!document.body.classList.contains('recruiter'))); setRM(saved);

    // command palette
    const pal = $('#pal', root), pin = $('#pal-in', root), plist = $('#pal-list', root);
    const cmds = [
      ['Go to Projects', () => jump('projects')], ['Go to Project Timeline', () => jump('timeline')], ['Go to Experience', () => jump('experience')],
      ['Go to Research', () => jump('research')], ['Go to Contact', () => jump('contact')], ['Toggle Recruiter Mode', () => rm.click()],
      ['Copy email address', copyEmail],
      ['Open resume', () => open('assets/Asmi_Jain_Resume.pdf', '_blank')], ['Open GitHub', () => open(ME.github, '_blank')], ['Open LinkedIn', () => open(ME.linkedin, '_blank')],
    ];
    let sel = 0, shown = cmds;
    function draw() { plist.innerHTML = shown.map((c, i) => `<button type="button" class="${i === sel ? 'on' : ''}" data-i="${i}">${c[0]}</button>`).join('') || '<div class="none">No matches</div>'; }
    function openPal() { pal.hidden = false; pin.value = ''; shown = cmds; sel = 0; draw(); pin.focus(); }
    function closePal() { pal.hidden = true; }
    function run(i) { const c = shown[i]; closePal(); if (c) c[1](); }
    on($('#kbtn', root), 'click', openPal);
    on(pin, 'input', () => { const q = pin.value.toLowerCase(); shown = cmds.filter(c => c[0].toLowerCase().includes(q)); sel = 0; draw(); });
    on(plist, 'click', e => { const b = e.target.closest('button'); if (b) run(+b.dataset.i); });
    on(pal, 'click', e => { if (e.target === pal) closePal(); });
    on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
      if (pal.hidden) return;
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      else if (e.key === 'Enter') run(sel);
    });

    // résumé buttons only when the PDF is deployed next to the page
    fetch('assets/Asmi_Jain_Resume.pdf', { method: 'HEAD' }).then(r => { if (r.ok) $$('[data-resume]', root).forEach(el => (el.hidden = false)); }).catch(() => {});

    // reveal
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
    $$('.sec .h2, .sec .sub, .fan, .tabs, .panel, .xi, .rc, .links, .term.big', root).forEach(el => { el.classList.add('rv'); io.observe(el); });

    return () => { off.forEach(f => f()); io.disconnect(); if (gl) gl.destroy(); document.body.classList.remove('recruiter'); };
  }

  window.Portfolio = {
    mount(cfg, root) { if (state) state(); state = mount(cfg, root); },
    unmount() { if (state) { state(); state = null; } },
  };
})();
