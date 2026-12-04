export const PORTFOLIO_DATA = {
  student: {
    fullName: "Lorebel V. Cepeda",
    firstName: "Lorebel",
    heroGreeting: "Hi I’m Lorebel",
    role: "Future Educator",
    brand: "Lorebel",
    courseSection: "BTLEd – Home Economics 3A",
    university: "College of Education, University of Camarines Norte",
    shortIntro:
      "Hello! Welcome to my e-portfolio. My name is Lorebel V. Cepeda, a third-year Bachelor of Technology and Livelihood Education (BTLEd) student majoring in Home Economics at the College of Education, University of Camarines Norte. This portfolio showcases my activities, outputs, and reflections for our subject, Technology for Teaching and Learning 1.",
    profileImage: "assets/profile.jpg",
    profileCutout: "assets/profile-cutout.png?v=2",
    music: {
      src: "assets/audio/patuloy-ang-pangarap.mp3",
      title: "Patuloy Ang Pangarap",
      artist: "Angeline Quinto",
    },
  },

  course: {
    tabTitle: "About the Course",
    title: "Technology for Teaching and Learning 1",
    paragraphs: [
      "Technology for Teaching and Learning 1 (TTL 1) introduces pre-service teachers to the foundational principles, frameworks, and practical applications of Information and Communication Technology (ICT) in education.",
      "Through hands-on activities, digital content creation, and critical reflection, the course equips future educators to integrate technology meaningfully, creatively, and ethically into learner-centered classrooms.",
    ],
    meta: [
      {
        icon: "assets/icons/book-open.svg",
        alt: "Course code icon",
        text: "Course Code: PCK2",
      },
      {
        icon: "assets/icons/graduation-cap.svg",
        alt: "Instructor icon",
        text: "Instructor: Aldrin Jake Asis, MAEd",
      },
      {
        icon: "assets/icons/calendar-blank.svg",
        alt: "Semester icon",
        text: "1st Semester / 2026",
      },
    ],
  },

  toc: [
    {
      num: "01",
      title: "About the Course",
      desc: "Course overview, PCK2 details, and TTL 1 learning goals.",
      route: "#subject",
      featured: false,
    },
    {
      num: "02",
      title: "Activities",
      desc: "13 documented tasks, outputs, and personal reflections.",
      route: "#activities",
      featured: true,
    },
    {
      num: "03",
      title: "Reflection",
      desc: "Overall growth and takeaways across the semester.",
      route: "#reflection",
      featured: false,
    },
    {
      num: "04",
      title: "About the Author",
      desc: "Meet Lorebel, her teaching vision, and photo gallery.",
      route: "#about",
      featured: false,
    },
  ],

  activities: [
    {
      id: "act-01",
      number: "01",
      pageNumber: "01",
      title: "AI Experiential Learning Survey",
      subtitle: "Group Research & Classroom Presentation",
      mediaLabel: "Photo",
      cover: "assets/activities/act-01/ai-survey-presentation.jpg",
      coverAlt: "Lorebel and her groupmates presenting their AI survey findings in class",
      media: {
        type: "photo",
        src: "assets/activities/act-01/ai-survey-presentation.jpg",
        alt: "Lorebel and her groupmates presenting their survey findings on the Use of Artificial Intelligence (AI) in Teaching and Learning",
        caption:
          "Group presentation on the Use of Artificial Intelligence (AI) in Teaching and Learning — BTLEd-HE 3A",
      },
      paragraphs: [
        "During our experiential learning survey on the use of Artificial Intelligence (AI) in teaching and learning, I gained a much clearer view of how technology transforms the classroom. Before this, most of us thought of AI as just a simple tool for looking up quick answers online. Surveying 15 secondary teachers from different schools and analyzing their responses showed me how educators actually use AI in their daily work—from making lesson plans and instructional materials to improving their lessons.",
        "Based on our survey responses, I was surprised to see that 100% of the teachers are already familiar with AI tools and use them to save time, while 20% have not attended formal AI training or seminars and 26.7% do not yet use AI with their students in classroom activities. As a third-year Home Economics student, seeing that all surveyed teachers prioritize ethical guidelines and fact-checking reminded me that technology should never replace real effort, critical thinking, and academic honesty. Overall, this survey was a meaningful starting point that prepared me to use AI responsibly both as a student and as a future educator.",
      ],
    },
    {
      id: "act-02",
      number: "02",
      pageNumber: "02",
      title: "Teachable Machine Exploration",
      subtitle: "Training a Machine Learning Model",
      mediaLabel: "To Be Followed",
      pending: true,
      cover: null,
      coverTag: "Teachable Machine · Coming Soon",
      media: {
        type: "upcoming",
        badge: "To Be Followed",
        heading: "Activity Documentation Coming Soon",
        note: "Outputs, screenshots, and reflection for the Teachable Machine activity will be added here once finalized.",
      },
      paragraphs: [
        "Documentation and reflection for Activity 2 (Teachable Machine Exploration) are scheduled to follow. As noted in the overall course reflection, training a model in Teachable Machine demonstrated that building interactive learning tools is possible even without advanced coding skills.",
      ],
    },
    {
      id: "act-03",
      number: "03",
      pageNumber: "03",
      title: "AI-Generated Lesson Plan",
      subtitle: "Bread and Pastry Production · Straight Dough Method",
      mediaLabel: "Document",
      cover: "assets/activities/act-03/page-01.jpg",
      coverAlt: "Bread and Pastry Production Lesson Plan generated with AI",
      media: {
        type: "document",
        pages: [
          {
            src: "assets/activities/act-03/page-01.jpg",
            alt: "Lesson Plan Page 1 — Objectives and Subject Matter on Bread and Pastry Production",
            caption: "Page 1 — Lesson Objectives & Subject Matter",
          },
          {
            src: "assets/activities/act-03/page-02.jpg",
            alt: "Lesson Plan Page 2 — Learning Procedure using 4A's Model",
            caption: "Page 2 — Learning Procedure (4A's Model)",
          },
          {
            src: "assets/activities/act-03/page-03.jpg",
            alt: "Lesson Plan Page 3 — Application, Evaluation Rubric, Assignment, and References",
            caption: "Page 3 — Evaluation Rubric, Assignment & APA References",
          },
        ],
      },
      paragraphs: [
        "During our activity, we needed to create an AI-generated lesson plan. At first, I told myself that this would be easy since we would use AI to quickly generate a lesson, only to realize that it requires a clear prompt so that the lesson plan is generated properly. Choosing a lesson on Bread and Pastry was a huge help because it directly connects to my major in Home Economics, letting me produce a clear outline with learning objectives, motivation, and baking steps in just a few minutes.",
        "However, I also realized that AI cannot replace the knowledge of a real teacher. I learned that I still need to read, review, and edit every part of the plan to ensure that it is accurate and safe before teaching students. As a future BTLEd teacher, knowing how to use AI in lesson planning will save me time while keeping my lessons organized, and this activity taught me to use AI wisely as a helpful partner in preparing Home Economics lessons.",
      ],
    },
    {
      id: "act-04",
      number: "04",
      pageNumber: "04",
      title: "Real Photo to AI-Generated Image",
      subtitle: "Prompt Engineering & Visual Transformation",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-04/03-ai-generated-portrait.jpg",
      coverAlt: "AI-generated crimson studio portrait transformation",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-04/01-original-photo.jpg",
            alt: "Original candid photo before AI transformation",
            caption: "1. Original Reference Photo",
          },
          {
            src: "assets/activities/act-04/02-ai-prompt.jpg",
            alt: "Detailed prompt written to guide the AI image transformation",
            caption: "2. Detailed Prompt Specification",
          },
          {
            src: "assets/activities/act-04/03-ai-generated-portrait.jpg",
            alt: "AI-generated portrait with crimson brown studio backdrop",
            caption: "3. Final AI-Generated Studio Portrait",
          },
        ],
      },
      paragraphs: [
        "Turning a real picture into an AI-generated image was both fun and enjoyable for me. I was amazed at how fast a simple photo could change into a creative artwork or a new visual style. While doing this activity, I learned that the words I write in the prompt directly affect how the final picture looks—when my instructions were too short, the result did not match what I wanted, so I practiced giving clearer details.",
        "Comparing the real photo beside the AI version also made me think about honesty and safety online. Since AI images can look very realistic, it is important to use them respectfully and never use someone's photo without permission. In my future teaching, I can see this tool being useful for creating clean illustrations, posters, or step-by-step guides for students—boosting creativity while practicing responsible digital citizenship.",
      ],
    },
    {
      id: "act-05",
      number: "05",
      pageNumber: "05",
      title: "AI-Generated Presentation via Gamma",
      subtitle: "Bread and Pastries Visual Slide Deck",
      mediaLabel: "Slides",
      cover: "assets/activities/act-05/slides/slide-01.png",
      coverAlt: "Bread and pastries title slide generated via Gamma",
      media: {
        type: "slides",
        slides: [
          {
            src: "assets/activities/act-05/slides/slide-01.png",
            alt: "Slide 1 — Bread and pastries title cover",
            caption: "Slide 1 — Title: Bread and pastries",
          },
          {
            src: "assets/activities/act-05/slides/slide-02.png",
            alt: "Slide 2 — Four ingredients, endless possibilities",
            caption: "Slide 2 — Four ingredients, endless possibilities",
          },
          {
            src: "assets/activities/act-05/slides/slide-03.png",
            alt: "Slide 3 — Fermentation gives bread its life",
            caption: "Slide 3 — Fermentation gives bread its life",
          },
          {
            src: "assets/activities/act-05/slides/slide-04.png",
            alt: "Slide 4 — From dough to shape",
            caption: "Slide 4 — From dough to shape",
          },
          {
            src: "assets/activities/act-05/slides/slide-05.png",
            alt: "Slide 5 — Crust and crumb tell the story",
            caption: "Slide 5 — Crust and crumb tell the story",
          },
          {
            src: "assets/activities/act-05/slides/slide-06.png",
            alt: "Slide 6 — Layers are a feat of precision",
            caption: "Slide 6 — Layers are a feat of precision",
          },
          {
            src: "assets/activities/act-05/slides/slide-07.png",
            alt: "Slide 7 — The pastry family tree",
            caption: "Slide 7 — The pastry family tree",
          },
          {
            src: "assets/activities/act-05/slides/slide-08.png",
            alt: "Slide 8 — Shape changes the experience",
            caption: "Slide 8 — Shape changes the experience",
          },
          {
            src: "assets/activities/act-05/slides/slide-09.png",
            alt: "Slide 9 — Pair texture with contrast",
            caption: "Slide 9 — Pair texture with contrast",
          },
          {
            src: "assets/activities/act-05/slides/slide-10.png",
            alt: "Slide 10 — Good baking is controlled transformation",
            caption: "Slide 10 — Good baking is controlled transformation",
          },
        ],
      },
      paragraphs: [
        "Using the Gamma application to create an AI-generated presentation about Bread and Pastry showed me a faster way to build detailed slides. Previously, I spent a lot of time choosing themes, fixing layouts, and organizing bullet points. With AI, the basic flow and slide design were created quickly, saving significant effort. Even so, I noticed some slides had too much text or overly small fonts, so I edited them to make the words shorter, clearer, and focused on important baking steps and kitchen safety.",
        "I also learned that slides are only a visual guide, and the teacher still needs to explain clearly and demonstrate the topic well for students. Having clean and attractive slides is very helpful in Bread and Pastry lessons so learners can easily follow procedures. Overall, I gained a practical skill for balancing strong visual design with accurate, easy-to-read content.",
      ],
    },
    {
      id: "act-06",
      number: "06",
      pageNumber: "06",
      title: "AI-Generated Educational App",
      subtitle: "Interactive Classroom Application",
      mediaLabel: "To Be Followed",
      pending: true,
      cover: null,
      coverTag: "Educational App · To Be Followed",
      media: {
        type: "upcoming",
        badge: "To Be Followed",
        heading: "Activity Documentation Coming Soon",
        note: "Outputs, screenshots, and reflection for Activity 6 will be added here once finalized.",
      },
      paragraphs: [
        "Documentation and reflection for Activity 6 are scheduled to follow. As noted in the overall course reflection, trying out an AI-generated application showed that creating helpful learning tools is possible even without advanced coding skills.",
      ],
    },
    {
      id: "act-07",
      number: "07",
      pageNumber: "07",
      title: "Oral Recitation on Prompt Engineering",
      subtitle: "Timed Classroom Question & Feedback",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-07/02-recitation-question.jpg",
      coverAlt: "Lorebel standing in class during timed oral recitation",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-07/02-recitation-question.jpg",
            alt: "Lorebel standing in front of the classroom with her prompt engineering recitation question displayed on the TV",
            caption:
              "Prompt engineering question displayed on the classroom monitor during Lorebel's turn",
          },
          {
            src: "assets/activities/act-07/01-recitation-standby.jpg",
            alt: "Lorebel standing in front of the class awaiting the timer and question reveal",
            caption:
              "Standing before the class as the countdown timer prepares the next question",
          },
        ],
      },
      paragraphs: [
        "During our oral recitation, I felt nervous even though I had reviewed and still felt like what I studied wasn't enough. When the recitation started, many classmates struggled or ran out of time, and I kept hoping for a question I could answer right away. When I was called second to last, I stood in the middle shaking as my question flashed on the TV under a strict reading and answering time limit: \"Using the prompt-and-completion model, explain why prompt engineering is considered a crucial competency for modern educators.\"",
        "I was able to answer, though my response felt incomplete and slightly off-topic while I worried about getting it wrong. Afterward, our teacher gave clear feedback so we would understand the full concept. This activity reminded me that I shouldn't review carelessly—I need to think deeply about concepts, move beyond memorizing definitions, and practice applying them clearly.",
      ],
    },
    {
      id: "act-08",
      number: "08",
      pageNumber: "08",
      title: "Online Course Certificate",
      subtitle: "Mindset for Success: Thriving as a Distance Learner Student",
      mediaLabel: "Certificate",
      cover: "assets/activities/act-08/certificate-arden-university.jpg",
      coverAlt: "Certificate of Achievement from Arden University",
      media: {
        type: "document",
        pages: [
          {
            src: "assets/activities/act-08/certificate-arden-university.jpg",
            alt: "Certificate of Achievement awarded to Lorebel Cepeda for completing Mindset for Success: Thriving as a Distance Learner Student by Arden University",
            caption:
              "Certificate of Achievement — Mindset for Success: Thriving as a Distance Learner Student (Arden University)",
          },
        ],
      },
      paragraphs: [
        "Awarded by Arden University for completing the 4-week course \"Mindset for Success: Thriving as a Distance Learner Student,\" covering growth mindset, effective time management, motivation, stress management, and continuous reflection.",
        "Detailed personal reflection for Activity 8 will be added soon.",
      ],
    },
    {
      id: "act-09",
      number: "09",
      pageNumber: "09",
      title: "World Café Collaborative Session",
      subtitle: "Exploring the ASSURE Model Through Small-Group Exchange",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-09/02-world-cafe-discussion.jpg",
      coverAlt: "Lorebel and classmates engaged in a World Café small-group discussion",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-09/02-world-cafe-discussion.jpg",
            alt: "Lorebel and classmates engaged in a lively small-group World Café discussion",
            caption:
              "Active small-group dialogue during the World Café session",
          },
          {
            src: "assets/activities/act-09/01-world-cafe-table.jpg",
            alt: "Students reviewing printed ASSURE Model guides during table rotation",
            caption:
              "Reviewing ASSURE Model concepts and taking notes across tables",
          },
        ],
      },
      paragraphs: [
        "Our World Café activity was a lively and meaningful group learning experience. Moving from one group table to another made the class feel active, welcoming, and full of energy. In a small-group setting, it was much easier to speak up, share thoughts, and ask questions without feeling shy.",
        "I enjoyed listening to different topics and examples from each group, which widened my understanding of the ASSURE Model. I also practiced being an attentive listener and writing down key ideas clearly so nothing important was missed. As a future BTLEd teacher, I would love to use the World Café strategy in my own classroom to build teamwork, respectful sharing, and active communication.",
      ],
    },
    {
      id: "act-10",
      number: "10",
      pageNumber: "10",
      title: "Unit 6: Innovative Technologies",
      subtitle: "Teaching, Learning, and Digital Assessment",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-10/01-unit6-overview.jpg",
      coverAlt: "Unit 6 interactive module screen on innovative technologies",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-10/01-unit6-overview.jpg",
            alt: "Unit 6 interactive module screen: Innovative technologies for teaching, learning, and assessment",
            caption: "Unit 6 Module Overview & Learning Objectives",
          },
          {
            src: "assets/activities/act-10/02-unit6-score.jpg",
            alt: "Unit 6 assessment check showing a score of 5 of 6 on protecting student privacy before using AI tools",
            caption:
              "Module Check — 5 of 6 Score & Student Data Privacy Reflection",
          },
        ],
      },
      paragraphs: [
        "Studying Unit 6 (Innovative Technologies for Teaching, Learning, and Assessment) helped me understand the broader role of technology in modern classrooms—especially how digital tools and AI support teaching, assessment, and student feedback. Reading Lesson 1 (Digital Assessment Tools) and Lesson 3 (AI-Assisted Feedback Systems) showed me that technology can collect learning evidence quickly and help teachers spot who needs extra support early.",
        "One of my most important takeaways is matching the tool to the actual learning purpose—whether for quick formative checks, summative grading, or tracking growth—while still honoring offline alternatives like printed exit tickets and observation checklists when needed. In AI-assisted feedback, I saw how AI speeds up drafting comments, yet careless use brings inaccuracies or privacy risks. Good feedback must stay specific, actionable, and respectful, with the teacher always remaining the final decision-maker.",
      ],
    },
    {
      id: "act-11",
      number: "11",
      pageNumber: "11",
      title: "Unit 7: Digital Citizenship & Ethics",
      subtitle: "Social, Ethical, and Legal Responsibilities in Technology Use",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-11/01-unit7-overview.jpg",
      coverAlt: "Unit 7 module overview on digital and global citizenship",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-11/01-unit7-overview.jpg",
            alt: "Unit 7 overview on social, ethical, and legal responsibilities in technology use",
            caption: "Unit 7 Module Overview — Digital & Global Citizenship",
          },
          {
            src: "assets/activities/act-11/02-unit7-pledge.jpg",
            alt: "Activity 6 personal pledge on practicing Digital Health and Wellness and Personal Responsibility",
            caption:
              "Personal Commitment Pledge — Digital Health and Wellness",
          },
          {
            src: "assets/activities/act-11/03-unit7-score.jpg",
            alt: "Unit 7 module score showing 7 of 7: Excellent grasp of the unit",
            caption: "Final Unit Check — Score: 7 of 7",
          },
        ],
      },
      paragraphs: [
        "Reading about Social, Ethical, and Legal Responsibilities in Technology Use taught me how to be a smarter and kinder person online. Before doing this activity, I thought internet safety was mostly about keeping passwords secret. Sorting statements between digital citizenship and global citizenship showed me that our actions online also connect us to people around the world.",
        "Going through the nine elements—such as Digital Etiquette, Digital Law, Digital Literacy, and Digital Security—made me reflect on my own daily social media habits. It reminded me to verify posts before sharing, use polite words in group chats, and give proper credit when referencing someone else's work. As a third-year Home Economics student and future teacher, I want to guide my future students on respecting others and staying safe online.",
      ],
    },
    {
      id: "act-12",
      number: "12",
      pageNumber: "12",
      title: "Deal or No Deal Review Game",
      subtitle: "Briefcase #8 · Applying TPACK Technology Under Pressure",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-12/01-deal-or-no-deal-highlight.jpg",
      coverAlt: "Lorebel and Instructor Aldrin Jake Asis at Deal or No Deal",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-12/01-deal-or-no-deal-highlight.jpg",
            alt: "Lorebel smiling beside Instructor Aldrin Jake Asis in front of the Week-Talk Deal or No Deal classroom screen",
            caption:
              "With Instructor Aldrin Jake Asis, MAEd after the Deal or No Deal challenge",
          },
          {
            src: "assets/activities/act-12/02-deal-or-no-deal-class.jpg",
            alt: "BTLEd Home Economics 3A class photo in front of the Week-Talk Deal or No Deal game board",
            caption:
              "Class group photo — Week-Talk: Deal or No Deal Version",
          },
        ],
      },
      paragraphs: [
        "Before our \"Deal or No Deal\" activity even started, I was already nervous—especially knowing we only had two minutes to answer whatever question was inside the briefcase. While others were being called, I kept reviewing the topic our teacher gave us to focus on.",
        "When my name was called, I walked to the center and picked briefcase number 8. After reading the question twice, I saw it was about TPACK Technology, and I immediately knew what to answer because I had reviewed it. From this activity, I learned that I shouldn't just memorize terms and definitions—I also need to understand how to apply them in real teaching situations.",
      ],
    },
    {
      id: "act-13",
      number: "13",
      pageNumber: "13",
      title: "Mula sa Screen Hanggang sa Hapag",
      subtitle: "Advocacy Campaign · From Screens to the Christmas Table",
      mediaLabel: "Gallery",
      cover: "assets/activities/act-13/02-behind-the-scenes-team.jpg",
      coverAlt: "Lorebel and her teammates behind the scenes of Mula sa Screen Hanggang sa Hapag",
      media: {
        type: "gallery",
        items: [
          {
            src: "assets/activities/act-13/01-christmas-table-set.jpg",
            alt: "Christmas table set for the Mula sa Screen Hanggang sa Hapag advocacy film",
            caption: "Christmas dinner table set for the campaign shoot (Video link to be followed)",
          },
          {
            src: "assets/activities/act-13/02-behind-the-scenes-team.jpg",
            alt: "Lorebel and her teammates sharing a meal behind the scenes after filming",
            caption: "Team bonding meal behind the scenes",
          },
        ],
      },
      paragraphs: [
        "Through our advocacy campaign, \"Mula sa Screen Hanggang sa Hapag\" (From Screens to the Christmas Table), I learned that technology can become a huge distraction when we are supposed to be spending quality time with our loved ones. In the video campaign we created, we showed how people sometimes prioritize their gadgets over bonding with family during Christmas.",
        "From making this video, I realized that using gadgets is not entirely bad as long as we practice mindful tech use. It is okay to use our phones, but we should set clear boundaries—like putting them away while eating at the table, during family conversations, or when attending to important tasks. Unplugging from our screens allows us to truly reconnect and create meaningful memories with the people who matter most.",
      ],
    },
  ],

  reflection: {
    pill: "Course Reflection",
    title: "Looking Back on TTL 1",
    paragraphs: [
      "Putting together this e-portfolio for Technology for Teaching and Learning 1 helped me look back at how much I have grown as a student and future teacher. As a third-year Bachelor of Technology and Livelihood Education student majoring in Home Economics, I started this subject thinking technology was mostly for using different gadgets, making simple slides, and searching for information online. Over the semester, our activities pushed me to see technology in a much bigger and more useful way.",
      "One of the biggest lessons I learned is that technology can save time and spark creativity when we use it well. Creating an AI-generated lesson plan and presentation about bread and pastry showed me how digital tools can help organize ideas quickly. Training a model in Teachable Machine, turning a real picture into an AI image, and trying out an AI-generated application also showed me that making helpful learning tools is possible even without advanced coding skills. At the same time, I learned that tools are only helpful when we check their work carefully and match lessons to real students and real classroom needs.",
      "Our class activities also taught me that learning is stronger when we stay active, share ideas, and act responsibly. As a Home Economics major, these skills are very helpful because I can use clear visuals, simple digital guides, and responsible online habits when teaching topics like food safety and baking. Lastly, I learned that technology has a huge impact on teachers because it helps both us and our students, but we should not rely on it alone.",
    ],
    signOffName: "Lorebel V. Cepeda",
    signOffMeta: "BTLEd – Home Economics 3A · University of Camarines Norte",
  },

  about: {
    ribbon: "Student Profile",
    paragraphs: [
      "Hello! My name is Lorebel V. Cepeda, and I am a third-year college student pursuing a Bachelor of Technology and Livelihood Education (BTLEd) degree, majoring in Home Economics, at the College of Education, University of Camarines Norte.",
      "Welcome to my e-portfolio! As a future educator, I believe that learning works best when students are actively involved, supported, and given clear guidance to grow at their own pace. I want my future classroom to be a safe and welcoming space where learners feel confident to try new things, make mistakes, and discover their own strengths. I am passionate about sharing these practical skills because they prepare students for real life, helping them become independent, resourceful, and ready for future jobs or businesses.",
      "Through this e-portfolio for Technology for Teaching and Learning 1, I aim to share my progress, outputs, creativity, and personal reflections. This space shows my journey in learning how to use digital tools to make my future lessons more fun, clear, and engaging. Thank you for visiting, and I hope you enjoy looking through my work as I prepare to become a dedicated, compassionate, and innovative teacher!",
    ],
    snapshotsTitle: "Snapshots & Moments",
    snapshotsSubtitle: "Classroom moments & campus snapshots",
    snapshots: [
      {
        src: "assets/activities/act-12/01-deal-or-no-deal-highlight.jpg",
        alt: "Lorebel smiling beside Instructor Aldrin Jake Asis at Week-Talk Deal or No Deal",
        caption: "Deal or No Deal · With Sir Aldrin Jake Asis",
        tag: "Activity 12",
      },
      {
        src: "assets/activities/act-09/02-world-cafe-discussion.jpg",
        alt: "Lorebel and classmates collaborating during the World Café session",
        caption: "World Café · ASSURE Model Discussion",
        tag: "Activity 09",
      },
      {
        src: "assets/activities/act-13/02-behind-the-scenes-team.jpg",
        alt: "Lorebel and her team sharing a meal behind the scenes of the advocacy film",
        caption: "Advocacy Team · Behind the Scenes",
        tag: "Activity 13",
      },
      {
        src: "assets/activities/act-01/ai-survey-presentation.jpg",
        alt: "Lorebel and her groupmates presenting their AI survey findings",
        caption: "AI Survey · Group Presentation",
        tag: "Activity 01",
      },
      {
        src: "assets/activities/act-12/02-deal-or-no-deal-class.jpg",
        alt: "BTLEd Home Economics 3A class photo in front of the Deal or No Deal screen",
        caption: "BTLEd-HE 3A · Class Photo",
        tag: "Activity 12",
      },
      {
        src: "assets/activities/act-04/03-ai-generated-portrait.jpg",
        alt: "AI-generated crimson studio portrait transformation",
        caption: "AI Image Activity · Studio Portrait",
        tag: "Activity 04",
      },
      {
        src: "assets/activities/act-04/01-original-photo.jpg",
        alt: "Original candid photo before AI transformation",
        caption: "Candid Portrait · Original Photo",
        tag: "Activity 04",
      },
      {
        src: "assets/activities/act-07/02-recitation-question.jpg",
        alt: "Lorebel answering the prompt engineering recitation question on the classroom monitor",
        caption: "Oral Recitation · Prompt Engineering",
        tag: "Activity 07",
      },
      {
        src: "assets/activities/act-07/01-recitation-standby.jpg",
        alt: "Lorebel standing before the class waiting for the timer reveal",
        caption: "Oral Recitation · Classroom Session",
        tag: "Activity 07",
      },
      {
        src: "assets/activities/act-09/01-world-cafe-table.jpg",
        alt: "Students reviewing printed ASSURE Model guides during table rotation",
        caption: "World Café · Small-Group Exchange",
        tag: "Activity 09",
      },
      {
        src: "assets/activities/act-13/01-christmas-table-set.jpg",
        alt: "Christmas table set for Mula sa Screen Hanggang sa Hapag advocacy shoot",
        caption: "Mula sa Screen Hanggang sa Hapag · Set",
        tag: "Activity 13",
      },
    ],
  },
};
