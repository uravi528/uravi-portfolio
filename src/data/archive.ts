
export type ProjectSection = {
  title: string;
  text: string;
  point
export type ProjectSection = {
  title: string;
  text: string;
  points?: string[];
};

export type ProjectEntry = {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  date: string;
  status: string;
  summary: string;
  detail: string;
  tools: string;
  role: string;
  environment: string;
  featured: boolean;
  sections: ProjectSection[];
  technical: {
    name: string;
    description: string;
  }[];
  accessibility: string;
  confidentiality: string;
  reflection: string[];
  lessons: string[];
  limitations: string[];
  next: string[];
  external?: string;
};

import publishedProjects from "./published-projects.json";

export const archive: ProjectEntry[] = publishedProjects;

export const featuredProjects = archive.filter(
  project => project.featured
);

export function getProject(id: string) {
  return archive.find(project => project.id === id);
}s?: string[];
};

export type ProjectEntry = {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  date: string;
  status: string;
  summary: string;
  detail: string;
  tools: string;
  role: string;
  environment: string;
  featured: boolean;
  sections: ProjectSection[];
  technical: {
    name: string;
    description: string;
  }[];
  accessibility: string;
  confidentiality: string;
  reflection: string[];
  lessons: string[];
  limitations: string[];
  next: string[];
  external?: string;
  feedback?: string;
};

export const archive: ProjectEntry[] = [
  {
    id: 'community-portal',
    title: 'Beyond the Spreadsheet',
    subtitle: 'Community Portal Bot',
    kind: 'Technology',
    date: '2026',
    status: 'Deployed · evolving',
    summary:
      'Making information accessible without making it public.',
    detail:
      'An independently developed Telegram application connecting existing community records with personalized dashboards, administrative workflows and individual progress tracking.',
    tools:
      'JavaScript · Google Apps Script · Telegram Bot API · Google Sheets',
    role: 'Developer, designer and maintainer',
    environment: 'Private local community',
    featured: true,

    sections: [
      {
        title: 'The problem was not the spreadsheet',
        text:
          'Our team already managed information through Google Docs and Google Sheets. The problem was that the people who needed that information were not necessarily comfortable navigating spreadsheets. Even with filters, finding an individual attendance record could become unnecessarily complicated. Some users also faced barriers accessing spreadsheets on their phones.',
        points: [
          'Repeated individual requests for attendance information.',
          'Manual administrative work.',
          'Different levels of technical familiarity.',
          'The need to protect individual records.'
        ]
      },
      {
        title: 'Choosing familiarity over complexity',
        text:
          'Telegram was already part of the community’s communication routine. Rather than introducing another application, I wanted to bring information into an environment people already understood. I considered Supabase, but Google Apps Script offered a direct connection to the existing spreadsheets without introducing another database to maintain.'
      },
      {
        title: 'My first successful interaction',
        text:
          'One of the first moments that made the project feel real was when the bot retrieved my name from the spreadsheet and greeted me personally. I had previous experience with JavaScript and APIs, but Apps Script was unfamiliar territory. Seeing information travel from the spreadsheet into a conversation made me want to understand what else I could build.'
      },
      {
        title: 'Under the hood',
        text:
          'The application receives Telegram updates through an Apps Script web application. Incoming messages and callback queries are routed to different functions. User information is associated with Telegram chat identifiers, while spreadsheet records and temporary cached state support personalized interactions.',
        points: [
          'Webhook-based message processing.',
          'JSON parsing and HTTP requests.',
          'Inline keyboard callback handling.',
          'Spreadsheet lookups and data normalization.',
          'Temporary conversation state using CacheService.',
          'Scheduled reminders and administrative reports.',
          'Duplicate update detection.'
        ]
      },
      {
        title: 'From attendance to personal progress',
        text:
          'The original goal was to reduce repetitive attendance requests. As I continued developing the application, it expanded into personal reading goals, reminders, reflections, virtual participation and administrative tools. I wanted users to have more ownership over their individual journeys.',
        points: [
          'Personal attendance dashboards.',
          'Reading preferences and progress tracking.',
          'Individual reminder schedules.',
          'Separate local and remote participation workflows.',
          'Administrative announcements and reporting.',
          'Personal data export and deletion controls.'
        ]
      },
      {
        title: 'Stuck in a loop',
        text:
          'One of the most frustrating problems was when the bot repeatedly returned the same message without progressing through the conversation. I would first examine the spreadsheet, then trace the relevant functions and review execution logs. I tested changes through my own Telegram account. Adding new functionality sometimes introduced problems elsewhere in the application.'
      },
      {
        title: 'Working with AI without surrendering understanding',
        text:
          'I used Claude alongside educational resources to learn unfamiliar concepts and accelerate development. One challenge was translating the actual problem into an explanation that an AI assistant could understand. If I could not clearly describe the behavior, the proposed solution would not necessarily address it. This pushed me to become more precise about debugging and technical communication.'
      },
      {
        title: 'I knew the system. They did not.',
        text:
          'Because I developed the application, I could navigate it almost blindly. Other users were encountering it for the first time. Their questions made me recognize the difference between a functional system and an approachable one. I created documentation and introduced the application to help people understand its capabilities independently.'
      },
      {
        title: 'Encouragement rather than judgment',
        text:
          'I wanted the bot to communicate in a more human way rather than simply returning static information. Attendance results could be discouraging, so I wanted the application to encourage improvement. Personal goals and reminders were configurable because those decisions belonged to the individual, not the administrator.'
      },
      {
        title: 'Small scale, real responsibility',
        text:
          'Although the application served a small community, protecting information remained important to me. I introduced individual access mechanisms, security questions and administrative restrictions. My coursework in information management, privacy and data ownership influenced the inclusion of personal data controls. These mechanisms were an initial implementation rather than a complete security solution.'
      },
      {
        title: 'Not everything I built was used',
        text:
          'I expected people to explore more of the features I had developed. When that did not happen, I was disappointed and began questioning whether I had built too much. People already had their own routines, and not every feature was important to them at that moment. Some users expressed appreciation, and I noticed fewer repetitive attendance questions, but I did not formally measure adoption.'
      }
    ],

    technical: [
      {
        name: 'Telegram Bot API',
        description:
          'HTTP-based message delivery, inline keyboards and callback interactions.'
      },
      {
        name: 'Google Apps Script',
        description:
          'JavaScript execution, webhook routing, scheduled triggers and spreadsheet integration.'
      },
      {
        name: 'Google Sheets',
        description:
          'Existing attendance records, user preferences and persistent application data.'
      },
      {
        name: 'Conversation state',
        description:
          'Temporary cached values associate multi-step interactions with individual chat identifiers.'
      },
      {
        name: 'Administrative authorization',
        description:
          'Chat identifier allowlists distinguish administrative operations from regular user workflows.'
      },
      {
        name: 'Data processing',
        description:
          'Attendance calculations, conditional record handling, normalization and structured JSON values.'
      }
    ],

    accessibility:
      'The application reduces dependence on spreadsheets by presenting information through a familiar messaging interface. Personalized workflows, configurable reminders, encouraging messages and onboarding documentation support users with different needs. Formal accessibility testing has not been completed.',

    confidentiality:
      'This application was developed for a private community. Organizational identifiers, member records, credentials, internal communications and live service details are intentionally excluded. Public demonstrations use fictional information.',

    reflection: [
      'I wanted to approach a small-scale application with the same responsibility I would bring to a larger system.',
      'When people did not use everything I had built, I initially felt disappointed. Eventually, I recognized that building something functional and building something people consistently use are different challenges.',
      'If I started again, I would interview users first, sketch their experiences and introduce a smaller version before expanding it. I would spend more time understanding what people need rather than beginning with everything technology can accomplish.',
      'This project strengthened my interest in identity and access management and gave me confidence to pursue independent development.',
      'I do not simply want to create technology because I can. I want to create technology with purpose.'
    ],

    lessons: [
      'Complexity does not always represent progress.',
      'Familiar interfaces can reduce barriers to adoption.',
      'User autonomy matters when designing personal goals.',
      'AI-assisted development still requires technical understanding.',
      'Security responsibilities exist regardless of project scale.',
      'Adoption and technical accomplishment are different measures.'
    ],

    limitations: [
      'Initial testing relied primarily on my own account.',
      'User adoption was not formally measured.',
      'The original application uses a large script and fixed spreadsheet column mappings.',
      'Identity verification and session enforcement require strengthening.',
      'Credential management requires improvement.',
      'Formal security and accessibility audits have not been completed.'
    ],

    next: [
      'Interview users before introducing additional features.',
      'Sketch workflows and prototype a smaller initial experience.',
      'Introduce stronger identity verification.',
      'Centralize authorization and session enforcement.',
      'Move sensitive configuration into protected storage.',
      'Separate application logic into maintainable modules.',
      'Add automated tests and broader usability testing.',
      'Evaluate adoption before expanding functionality.'
    ]
  },

  {
    id: 'undefined-thread',
    title: 'an undefined thread',
    subtitle: 'Experimental electronic literature',
    kind: 'Creative',
    date: 'December 2026',
    status: 'Completed',
    summary:
      'What happens when a system begins to define you?',
    detail:
      'An experimental interactive narrative exploring invisible connections, uncertainty, identity and the relationship between a reader and a digital system.',
    tools: 'Twine · HTML · CSS · JavaScript · Interactive narrative',
    role: 'Writer, developer and experience designer',
    environment: 'Electronic literature coursework',
    featured: true,

    sections: [
      {
        title: 'Something digitally strange',
        text:
          'I wanted to create an unusual digital experience influenced by my own experiences and an electronic literature work exploring depression. Rather than explaining everything through a conventional narrative, I wanted the reader to discover meaning through interaction.'
      },
      {
        title: 'The invisible connection',
        text:
          'The red thread represents a connection that cannot always be seen. It is something you recognize through a feeling, sometimes only becoming aware of its presence after encountering the right moment.'
      },
      {
        title: 'Resisting definition',
        text:
          'I do not like defining everything. The title reflects that resistance, while the narrative introduces a contradiction: the system gradually begins to define the person interacting with it.'
      },
      {
        title: 'The reader becomes the protagonist',
        text:
          'Instead of following a completely separate fictional character, the reader becomes part of the experience. Their interactions, choices and expectations contribute to the way the narrative unfolds.'
      },
      {
        title: 'An ending that refuses to end',
        text:
          'The narrative moves through February, March, April, May, Graduation and Beyond. Graduation appears to offer a conclusion, but the experience continues beyond that apparent ending.',
        points: [
          'Nonlinear passage navigation.',
          'False endings.',
          'Disappearing choices.',
          'Fourth-wall interruptions.',
          'Interactive archives and fragmented memories.'
        ]
      },
      {
        title: 'When the interface becomes the story',
        text:
          'The interface is not simply a container for the writing. Changing typography, interactive mirrors, moving photographs, red thread imagery and unexpected responses contribute to the narrative itself.'
      },
      {
        title: 'Identity, trust and agency',
        text:
          'The project raises questions about how systems interpret users, how interfaces influence decisions and what happens when familiar interaction patterns become unreliable. These themes connect creative technology with questions that also exist within cybersecurity and human-computer interaction.'
      },
      {
        title: 'Recognition',
        text:
          'My instructor recognized the symbolism, interactivity, narrative and thoughtful choices within the experience, and encouraged me to consider pursuing electronic literature and creative work further.'
      }
    ],

    technical: [
      {
        name: 'Twine',
        description:
          'Hypertext authoring and interconnected narrative passages.'
      },
      {
        name: 'CSS',
        description:
          'Typography, visual atmosphere, positioning and animated interface elements.'
      },
      {
        name: 'JavaScript',
        description:
          'Interactive behavior and responses to reader actions.'
      },
      {
        name: 'Narrative state',
        description:
          'Conditional experiences, repeated interactions and unexpected navigation.'
      },
      {
        name: 'Multimedia',
        description:
          'Photography, visual symbolism and sensory interactions integrated into the story.'
      }
    ],

    accessibility:
      'The narrative intentionally introduces uncertainty, but experimental storytelling should not unnecessarily exclude readers. Keyboard navigation, reduced-motion preferences, readable typography and alternatives to sound-dependent interactions are important areas for future review.',

    confidentiality:
      'The work draws on personal experiences and creative interpretations. Some inspirations and symbolic meanings remain intentionally unexplained. Private photographs and correspondence should only be published with appropriate permission.',

    reflection: [
      'There were aspects of the visual design that I wished I could have developed further. My ideas extended beyond what I was able to execute within the project.',
      'However, I was proud of the content itself. I wanted the story and its interactions to communicate something without necessarily explaining everything.',
      'The interface became part of the narrative rather than simply a place to display it.',
      'This experience helped me understand technology as a medium for expression, not only a tool for solving practical problems.'
    ],

    lessons: [
      'Interaction can communicate meaning beyond written language.',
      'Visual symbolism can connect different narrative fragments.',
      'A digital interface can become part of a story.',
      'Creative ambition must be balanced with implementation constraints.',
      'Intentional uncertainty and accessibility require careful consideration.'
    ],

    limitations: [
      'The visual execution did not fully match my original ambitions.',
      'Formal accessibility testing has not been completed.',
      'The exported story requires compatibility testing within the portfolio.',
      'Some experimental interactions require further refinement.'
    ],

    next: [
      'Preserve the original submitted edition.',
      'Explore a separate visually refined edition.',
      'Improve mobile and keyboard experiences.',
      'Explore reduced-motion and sound alternatives.',
      'Investigate electronic literature publication opportunities.',
      'Continue exploring creative technology.'
    ],

    feedback:
      'This is the BEST Twine story I have gotten--ever. Really!'
  },

  {
    id: 'digital-investigations',
    title: 'Following the Digital Trail',
    subtitle: 'Digital Investigations Lab',
    kind: 'Security',
    date: 'December 2026',
    status: 'Ongoing research',
    summary:
      'Examining digital artifacts, reconstructing activity and understanding the limits of evidence.',
    detail:
      'A collection of controlled digital forensic investigations involving file integrity, metadata, command history, network connections and simulated data transfers.',
    tools:
      'PowerShell · Python · SHA-256 · Windows · Metadata analysis',
    role: 'Independent researcher',
    environment: 'Controlled local laboratory',
    featured: true,

    sections: [
      {
        title: 'Ordinary activity leaves extraordinary evidence',
        text:
          'Digital investigations interest me because ordinary computer activity can leave behind information that becomes meaningful when examined in context. Files, timestamps, command histories and network connections can contribute to reconstructing an event.'
      },
      {
        title: 'Beyond the photograph',
        text:
          'I explored photographic metadata and file integrity to understand how an image can contain information beyond its visible content. Comparing preserved and working copies demonstrates why evidence integrity matters.'
      },
      {
        title: 'DFIR-010: Tracing a file transfer',
        text:
          'In a controlled Windows exercise, I used a local HTTP server and PowerShell to simulate the retrieval of a confidential dummy file. I examined the resulting artifacts to understand how a file transfer could be reconstructed.',
        points: [
          'Local Python HTTP server.',
          'PowerShell Invoke-WebRequest.',
          'Retrieved file inspection.',
          'SHA-256 integrity verification.',
          'Command history and persisted history.',
          'File timestamps and network connections.'
        ]
      },
      {
        title: 'Corroborating the evidence',
        text:
          'Different evidence sources answer different questions. A command history can indicate that a command was recorded, while a matching hash supports file-content integrity. Neither independently establishes malicious intent or identifies the person physically responsible.'
      },
      {
        title: 'Observation is not attribution',
        text:
          'A successful local file transfer does not establish that an actual security incident occurred. Investigative conclusions must distinguish observed artifacts, reasonable interpretations and claims requiring additional evidence.'
      }
    ],

    technical: [
      {
        name: 'Get-FileHash',
        description:
          'Computes SHA-256 values for file-content integrity comparisons.'
      },
      {
        name: 'Get-History',
        description:
          'Examines command history available within the PowerShell session.'
      },
      {
        name: 'PSReadLine',
        description:
          'Provides access to persisted PowerShell command history when available.'
      },
      {
        name: 'Get-NetTCPConnection',
        description:
          'Examines TCP connection information and associated process identifiers.'
      },
      {
        name: 'Get-Item',
        description:
          'Retrieves file properties and available filesystem timestamps.'
      },
      {
        name: 'HTTP server logs',
        description:
          'Provide another source for examining simulated file requests.'
      }
    ],

    accessibility:
      'Technical findings should remain understandable to people who have never used forensic tools. Evidence explanations distinguish what an artifact reveals from what it cannot independently prove.',

    confidentiality:
      'All investigations described here are controlled exercises. Personal photographs, identifying metadata, usernames, private file contents and unnecessary device identifiers are excluded or sanitized.',

    reflection: [
      'What interests me about digital forensics is how much information can exist within ordinary computer activity.',
      'Finding information is only one part of an investigation. Understanding what that information means, what it does not mean and how it should be communicated is equally important.',
      'I want to continue developing my investigative abilities while learning to present technical evidence responsibly to nontechnical audiences.'
    ],

    lessons: [
      'Evidence integrity and attribution are separate questions.',
      'Timestamps require context and corroboration.',
      'Multiple artifacts can strengthen an investigative conclusion.',
      'Technical findings should be communicated clearly.',
      'Access to information creates an ethical responsibility.'
    ],

    limitations: [
      'These are simulations rather than real criminal investigations.',
      'Some original execution logs are not available for public presentation.',
      'Local command history alone cannot establish human identity.',
      'The exercises do not constitute a complete forensic examination.'
    ],

    next: [
      'Develop a larger multi-artifact investigation.',
      'Create a complete incident timeline.',
      'Practice formal evidence preservation and documentation.',
      'Explore Windows event logs and additional forensic artifacts.',
      'Produce technical and nontechnical investigation reports.'
    ]
  },

  {
    id: 'windows-pki',
    title: 'Establishing Digital Trust',
    subtitle: 'Windows Server and PKI',
    kind: 'Security',
    date: 'December 2026',
    status: 'Laboratory research',
    summary:
      'Exploring how certificates, server identity and encryption establish trusted communication.',
    detail:
      'Applied laboratory work involving Windows certificate infrastructure, HTTPS configuration, web server bindings and certificate trust.',
    tools: 'Windows Server · IIS · Apache · OpenSSL · PKI · DNS',
    role: 'Student and laboratory researcher',
    environment: 'Controlled web administration laboratories',
    featured: false,

    sections: [
      {
        title: 'Understanding HTTPS',
        text:
          'Rather than treating HTTPS as a simple indicator of security, I explored the infrastructure that supports encrypted communication and server identity verification.'
      },
      {
        title: 'Certificate infrastructure',
        text:
          'My laboratory work included exploring certificate authority creation, certificate issuance and the relationship between certificates, private keys and trusted communication.'
      },
      {
        title: 'Configuring IIS',
        text:
          'I created a self-signed certificate and explored HTTPS bindings on port 443. Testing through localhost helped demonstrate the distinction between enabling encryption and establishing certificate trust.'
      },
      {
        title: 'Exploring Apache and OpenSSL',
        text:
          'Related web administration work introduced private key generation, certificate signing requests and SSL configuration. These exercises helped connect certificate concepts with practical server administration.'
      },
      {
        title: 'Adapting the environment',
        text:
          'When a virtual machine became unavailable, I continued exploring IIS through the host Windows environment. The experience reinforced the importance of adapting laboratory workflows when infrastructure does not behave as expected.'
      },
      {
        title: 'Encryption is not identity',
        text:
          'A connection may support encryption while certificate validation fails. Trusted communication depends on additional checks, including issuer trust, certificate validity and the identity associated with the certificate.'
      }
    ],

    technical: [
      {
        name: 'Certificate authority',
        description:
          'Issues certificates within a public key infrastructure.'
      },
      {
        name: 'IIS HTTPS binding',
        description:
          'Associates a certificate with an HTTPS web server endpoint.'
      },
      {
        name: 'OpenSSL',
        description:
          'Supports private key generation and certificate-related operations.'
      },
      {
        name: 'Certificate validation',
        description:
          'Examines issuer trust, validity periods and server identity.'
      },
      {
        name: 'TLS',
        description:
          'Provides mechanisms for authenticated and encrypted communication.'
      }
    ],

    accessibility:
      'Certificate concepts are explained through visual trust chains and plain-language examples rather than assuming prior knowledge of cryptography.',

    confidentiality:
      'Private keys, certificate authority credentials, internal identifiers and sensitive server configurations are not included in public demonstrations.',

    reflection: [
      'Exploring certificate infrastructure helped me understand what happens behind an HTTPS connection.',
      'Encryption and identity verification are separate responsibilities. A connection can be encrypted without establishing a trusted server identity.',
      'This experience strengthened my interest in authentication, identity and access management, and secure infrastructure.'
    ],

    lessons: [
      'Encryption alone does not establish trusted identity.',
      'Certificate validation depends on multiple checks.',
      'Private key protection is fundamental.',
      'Practical infrastructure work requires adaptability.'
    ],

    limitations: [
      'The work was performed in controlled laboratory environments.',
      'The complete original configuration history has not been recovered.',
      'The demonstration is educational rather than a production certificate validator.'
    ],

    next: [
      'Explore certificate lifecycle management.',
      'Study certificate revocation and renewal.',
      'Investigate mutual TLS.',
      'Explore enterprise certificate services and IAM integration.'
    ]
  },

  {
    id: 'network-analysis',
    title: 'Reading Between the Packets',
    subtitle: 'Network Behavior Analysis',
    kind: 'Security',
    date: 'Fall 2026',
    status: 'Completed',
    summary:
      'Investigating network behavior without packet capture tools.',
    detail:
      'A CYBR 223 research project examining network configuration, connectivity, routing and supplied traffic records through basic diagnostic tools and data analysis.',
    tools: 'ipconfig · ping · tracert · Excel',
    role: 'Student researcher',
    environment: 'CYBR 223 Network Fundamentals',
    featured: false,

    sections: [
      {
        title: 'Working within constraints',
        text:
          'The objective was to examine network behavior without packet capture tools. I combined command-line observations with a separate instructor-provided traffic dataset.'
      },
      {
        title: 'Understanding network configuration',
        text:
          'Using ipconfig /all, I examined the active network adapter and configuration information, including addressing, gateway, DHCP and DNS settings.'
      },
      {
        title: 'Connectivity and routing',
        text:
          'Ping and traceroute provided observations about reachability, round-trip time and responding network hops. Intermediate timeouts did not necessarily prevent successful communication with the destination.'
      },
      {
        title: 'Analyzing 300 traffic records',
        text:
          'The supplied dataset contained 300 records. TCP accounted for 211 records, UDP for 71 and ICMP for 18. These represent record counts rather than verified packet counts or bandwidth utilization.',
        points: [
          'TCP: 70.33 percent.',
          'UDP: 23.67 percent.',
          'ICMP: 6 percent.'
        ]
      },
      {
        title: 'Traffic volume over time',
        text:
          'I grouped recorded byte volumes into five-minute intervals. The highest recorded volume was 27,352 bytes and the lowest was 20,617 bytes. Each interval contained 30 records, so the changes reflected differences in recorded transfer sizes.'
      },
      {
        title: 'Knowing when not to draw a conclusion',
        text:
          'The dataset lacked application details, payloads, ports, TCP flags and link capacity information. Consequently, it could not establish application identity, congestion or malicious activity. Identifying a pattern is not the same as identifying its cause.'
      }
    ],

    technical: [
      {
        name: 'ipconfig /all',
        description:
          'Examines network adapter and addressing configuration.'
      },
      {
        name: 'ping',
        description:
          'Measures observed reachability and round-trip time.'
      },
      {
        name: 'tracert',
        description:
          'Examines responding hops along a network route.'
      },
      {
        name: 'Protocol aggregation',
        description:
          'Groups supplied records by protocol and calculates relative distribution.'
      },
      {
        name: 'Time-series analysis',
        description:
          'Aggregates recorded byte volumes into five-minute intervals.'
      },
      {
        name: 'Excel',
        description:
          'Supports data organization, calculations and visual presentation.'
      }
    ],

    accessibility:
      'Charts, tables and plain-language explanations transform traffic records into information that can be understood without advanced networking knowledge.',

    confidentiality:
      'Private network configuration details, device identifiers and unnecessary addressing information are excluded. Aggregate dataset findings are retained for educational presentation.',

    reflection: [
      'This project helped me recognize how much information can be obtained through basic networking tools.',
      'The limitations of those tools were just as important as their capabilities.',
      'Identifying a pattern does not automatically explain its cause. Sometimes the most responsible conclusion is acknowledging that additional evidence is necessary.'
    ],

    lessons: [
      'Basic diagnostic tools provide useful network observations.',
      'Record counts and packet counts are not interchangeable.',
      'Intermediate timeouts do not independently establish network failure.',
      'Traffic patterns require contextual interpretation.',
      'Analytical conclusions must remain within evidence limitations.'
    ],

    limitations: [
      'Live network observations and supplied traffic records were separate evidence sources.',
      'No packet capture was performed.',
      'The dataset lacked payloads and application details.',
      'Actual link utilization and malicious activity could not be established.'
    ],

    next: [
      'Compare metadata analysis with packet capture observations.',
      'Explore network flow logs.',
      'Develop additional traffic visualizations.',
      'Apply baseline analysis to controlled SOC investigations.'
    ]
  },

  {
    id: 'ai-model-evaluation',
    title: 'Evaluating the Intelligence',
    subtitle: 'Handshake AI',
    kind: 'Technology',
    date: 'February–October 2026',
    status: 'Professional experience',
    summary:
      'Examining AI behavior through structured evaluation and critical analysis.',
    detail:
      'Professional experience in AI model testing, multimodal evaluation, structured assessment and critical examination of model outputs.',
    tools:
      'AI evaluation · Rubric-based assessment · Multimodal testing',
    role: 'AI Model Testing Intern',
    environment: 'Professional AI evaluation',
    featured: false,

    sections: [
      {
        title: 'Entering the AI industry',
        text:
          'Handshake AI introduced me to professional artificial intelligence work and gave me an opportunity to evaluate technology rather than simply use it.'
      },
      {
        title: 'Beyond prompting',
        text:
          'AI evaluation requires examining whether a response satisfies its intended requirements. A convincing or well-written answer does not necessarily represent a successful response.'
      },
      {
        title: 'Structured evaluation',
        text:
          'Working with evaluation criteria encouraged me to separate different dimensions of quality, examine model behavior carefully and communicate assessment decisions clearly.'
      },
      {
        title: 'The cybersecurity connection',
        text:
          'This experience encouraged my interest in AI security, model reliability, adversarial inputs and prompt injection research. These are areas I want to explore further through independent projects.'
      }
    ],

    technical: [
      {
        name: 'Multimodal evaluation',
        description:
          'Examining model behavior across different forms of input.'
      },
      {
        name: 'Rubric-based assessment',
        description:
          'Applying structured criteria to evaluate responses.'
      },
      {
        name: 'Instruction adherence',
        description:
          'Examining whether an output satisfies requested requirements.'
      },
      {
        name: 'Critical analysis',
        description:
          'Recognizing inconsistencies and separating different quality dimensions.'
      },
      {
        name: 'Technical communication',
        description:
          'Explaining evaluation reasoning in a clear and structured manner.'
      }
    ],

    accessibility:
      'Public educational demonstrations explain evaluation concepts using original, approachable examples rather than requiring familiarity with proprietary AI workflows.',

    confidentiality:
      'Internal project names, proprietary rubrics, datasets, client information, screenshots, model outputs and confidential performance metrics are excluded. Portfolio demonstrations are independently created and do not reproduce professional evaluation tasks.',

    reflection: [
      'This experience gave me a different perspective on artificial intelligence.',
      'Rather than simply accepting an output, I began examining how it responded, whether it followed instructions and whether it satisfied the intended requirements.',
      'I want to continue exploring not only what AI systems can accomplish, but also their limitations, vulnerabilities and the responsibilities involved in evaluating them.'
    ],

    lessons: [
      'A convincing response is not necessarily a correct response.',
      'Evaluation requires consistent criteria.',
      'Different dimensions of quality should be assessed separately.',
      'Professional confidentiality must be respected.',
      'AI evaluation connects naturally with security research.'
    ],

    limitations: [
      'Professional work cannot be reproduced publicly.',
      'No proprietary performance statistics are disclosed.',
      'Public demonstrations are fictional educational examples.'
    ],

    next: [
      'Develop independent prompt injection research.',
      'Explore AI trust boundaries.',
      'Study adversarial inputs and information disclosure.',
      'Create original AI security evaluation demonstrations.'
    ]
  },

  {
    id: 'hueman-gallery',
    title: 'The Human Experience',
    subtitle: 'HUEMAN / MIXOFUS',
    kind: 'Photography',
    date: '2026–Present',
    status: 'Ongoing venture',
    summary:
      'Bringing photography, human storytelling and technology together.',
    detail:
      'An independent photography and creative venture supported by a developing digital platform for storytelling, client galleries and photography workflows.',
    tools: 'Photography · React · TypeScript · Supabase · Vercel',
    role: 'Co-creator, photographer and developer',
    environment: 'Independent creative venture',
    featured: false,

    sections: [
      {
        title: 'The human behind the photograph',
        text:
          'HUEMAN is a space for exploring people, experiences and the stories behind photographs. It brings together my interests in photography, creative expression and technology.'
      },
      {
        title: 'The first stories',
        text:
          'Our early photography work included a graduation story and a brand photography project exploring tradition and creative expression. These experiences helped establish the direction of the venture.'
      },
      {
        title: 'Building beyond photography',
        text:
          'Alongside photography, I began developing a digital platform using React and Supabase. The goal is to provide an experience that connects public storytelling with personalized photography galleries.'
      },
      {
        title: 'Designing the client journey',
        text:
          'The planned experience extends from discovering our work to making an inquiry, collaborating on a shoot and revisiting photographs through a private gallery.',
        points: [
          'Public photography stories.',
          'Personalized client experiences.',
          'Booking and availability workflows.',
          'Favorites and shoot planning.',
          'Secure photograph delivery.',
          'A photographer management Studio.'
        ]
      },
      {
        title: 'Privacy is part of the experience',
        text:
          'Photographs can contain personal and sensitive information. Protecting access to private galleries and respecting permission for public publication are important responsibilities when developing a photography platform.'
      },
      {
        title: 'Starting small',
        text:
          'HUEMAN is still developing as both a creative venture and a technical platform. I want its growth to remain connected to the people using it rather than introducing complexity simply because it is possible.'
      }
    ],

    technical: [
      {
        name: 'React',
        description:
          'Component-based photography and client-facing interfaces.'
      },
      {
        name: 'TypeScript',
        description:
          'Typed application development.'
      },
      {
        name: 'Supabase',
        description:
          'Backend infrastructure for application data and media.'
      },
      {
        name: 'Vercel',
        description:
          'Application hosting and deployment.'
      },
      {
        name: 'Photography workflow',
        description:
          'Image capture, editing, curation and storytelling.'
      }
    ],

    accessibility:
      'The platform aims to provide an approachable client experience through clear navigation, responsive galleries and understandable photography workflows. Accessibility remains an ongoing development consideration.',

    confidentiality:
      'Private client galleries, access credentials, unpublished photographs and personal information are not included in this case study. Public photographs should be displayed with appropriate permission.',

    reflection: [
      'Photography allows me to observe things differently. Sometimes it is a person’s expression, a small detail or an experience that would otherwise pass unnoticed.',
      'With HUEMAN, I want to explore more than taking photographs. I want to understand the people behind them and the stories that make those moments meaningful.',
      'Developing the platform allows me to bring my technical and creative interests together.',
      'Technology should support the human experience without becoming the center of it.'
    ],

    lessons: [
      'Technology can support creative entrepreneurship.',
      'Client privacy extends beyond conventional account security.',
      'Photography and interface design both influence storytelling.',
      'A developing business benefits from simplicity and gradual growth.'
    ],

    limitations: [
      'The platform is actively being refined.',
      'Expanded booking and Studio features remain development goals.',
      'The proposed security architecture requires implementation and verification.',
      'Client workflows require further usability testing.'
    ],

    next: [
      'Refine the public photography experience.',
      'Develop the photographer Studio.',
      'Introduce booking and availability workflows.',
      'Strengthen authentication and authorization.',
      'Implement private storage and signed media URLs.',
      'Explore audit logging and rate limiting.',
      'Continue developing photography stories.'
    ],

    external: 'https://hueman-gallery.vercel.app/'
  }
];

export const featuredProjects = archive.filter(
  project => project.featured
);

export function getProject(id: string) {
  return archive.find(project => project.id === id);
}
