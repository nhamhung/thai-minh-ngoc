const portfolio = {
  brand: "Minh Ngọc",
  name: ["Thái", "Minh Ngọc"],
  location: "VinUniversity · Vietnam",
  intro: "I study at VinUniversity’s College of Arts and Sciences. I’ve raised funds for clean water in Thanh Hóa, shared Vietnamese crafts in France and studied how businesses contribute to Vietnam’s economy.",
  illustration: "A Vietnamese festival stall with silk lanterns, a striped canopy and a basket of yellow flowers by the water.",
  cv: "Thai_Minh_Ngoc_CV.pdf",
  interests: ["Economics", "Fundraising", "Cultural exchange", "Student leadership"],
  sections: [
    {
      id: "projects", nav: "Projects", kind: "projects", title: "Projects I’ve helped lead",
      items: [
        {
          title: "Toucher Arts",
          role: "Sales and event volunteer · France", date: "2024–2025",
          question: "What can a souvenir tell someone about Vietnam?",
          paragraphs: [
            "At our charity markets in France, I introduced more than 200 visitors a day to Vietnamese culture. I arranged the displays and adjusted prices as demand changed.",
            "Together, our workshops and souvenir sales raised VND 110 million for children in Vietnam. In Lorient, I also performed in the sold-out Vibrant Vietnam showcase."
          ],
          image: "assets/festival.webp", alt: "Performers on stage at the Vietnamese cultural showcase in France",
          caption: "See the performance in Lorient",
          links: [["Festival coverage", "https://en.nhandan.vn/festival-celebrates-vietnamese-cultural-allure-in-france-post150243.html"],
            ["Where the funds went", "https://ngaynay.vn/toucher-arts-2025-khi-nguoi-tre-mang-viet-nam-ra-the-gioi-va-tro-ve-bang-nhung-se-chia-post164761.html"]]
        },
        {
          title: "FreshFlow · ECOVISION",
          role: "External relations and finance officer", date: "2023–2024",
          question: "How could we fund water filters for 70 households?",
          paragraphs: [
            "I wrote to prospective sponsors, tailoring each proposal to the company’s priorities. I tracked the funding we expected, the money we received and what we spent.",
            "Over four months, our team raised VND 45 million and supplied ceramic water filters to 70 households in Thanh Hóa."
          ],
          image: "assets/water.webp", alt: "Families receiving boxed water filters during the ECOVISION project",
          caption: "See the filter handover", links: []
        }
      ]
    },
    {
      id: "research", nav: "Research", kind: "research",
      title: "Economic growth and university finance in Vietnam",
      subtitle: "Student researcher · Academy of Finance · 2025–2026",
      papers: [
        {
          title: "Vietnam’s private sector and its impact on economic development",
          role: "Co-author · November 2025",
          summary: "I studied how private companies such as Vingroup contribute to economic growth and government revenue. I presented our findings to academic panels and faculty at the Academy of Finance.",
          authors: "Nguyễn Bá Nguyên and Thái Minh Ngọc",
          citation: "Student Scientific Conference Proceedings, Faculty of Taxation and Customs, Academy of Finance, p. 10."
        },
        {
          title: "International experience in financial risk management at public universities and lessons for Vietnam",
          role: "Research assistant · January 2026",
          summary: "I assisted Hy Thị Hải Yến with a study comparing how public universities abroad manage financial risk and which practices could help universities in Vietnam.",
          authors: "Hy Thị Hải Yến and Thái Minh Ngọc",
          citation: "Journal of Finance and Accounting Research, issue 303, p. 98."
        }
      ]
    },
    {
      id: "experience", nav: "Journey", kind: "journey", title: "Where I’ve learned",
      items: [
        ["VinUniversity", "College of Arts and Sciences · 2026–present", "I’m a full-time undergraduate interested in bringing students together through cultural exchange and fundraising for local causes."],
        ["Square Habitat", "Real estate intern and team lead · Nantes, France · June 2025", "I led five interns in analysing the local housing market. We visited more than 12 properties, took measurements and assessed their condition. I presented proposals to senior management and advised buyers and sellers on pricing."],
        ["Singapore International School", "A Level programme · 2025", "I studied Business, Sociology and Economics. I ranked at the top of my Business cohort and earned an A in Sociology and a B in Economics."]
      ],
      stats: [["7.5", "IELTS overall"], ["8.5", "IELTS Listening"]],
      lists: [["Partnerships", "Sponsor outreach, proposal writing and negotiation"], ["Event planning", "Team coordination, budget tracking and booth management"], ["Tools", "Microsoft Excel, Google Sheets and Canva"]]
    },
    {
      id: "awards", nav: "Honours", kind: "awards", title: "Recognition and affiliations",
      items: [
        ["Honourable Mention", "11th National External Information Awards", "Dec 2025", "Art Space (France) received the award for Toucher Arts 2025. I volunteered at the charity markets and performed in the showcase."],
        ["Member, 13th cohort", "Tax and Customs Club, Academy of Finance", "Sept 2025", "I joined the Academy of Finance’s student club while studying at Singapore International School."],
        ["Best Team", "Outward Bound Vietnam", "2024", "I coordinated daily schedules and tasks for our 20-person team. We completed every assigned route and reached every checkpoint."]
      ]
    },
    {
      id: "community", nav: "Community", kind: "community", title: "Beyond the classroom",
      items: [
        ["The Hands That Keep Traditions Alive", "Documentary team · July 2025", "I helped film and edit a documentary about Vietnamese craft traditions. Both premiere screenings at Cinéville Lorient sold out.", "assets/craft.webp", "A small film crew documenting a workshop in Vietnam"],
        ["School Christmas Fair", "Event lead · 2024–2025", "My classmates and I contributed VND 100,000 each to start a booth selling ice cream floats and s’mores. I led the planning and managed the budget. We earned VND 7 million in net profit for charity.", "assets/fair.webp", "Classmates at the school Christmas fair booth"],
        ["A workshop on Brazil", "Speaker · April 2025", "I introduced Brazilian culture to Vietnamese students in a free online cultural exchange that reached up to 300 participants on Zoom and Facebook Live."]
      ]
    }
  ]
};
