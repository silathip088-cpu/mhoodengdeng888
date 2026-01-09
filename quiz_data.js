const quizData = [
    // Set 1: Green Tech Fundamentals
    [
        {
            question: "Green Technology คืออะไร?",
            options: ["เทคโนโลยีสีเขียวเพื่อสิ่งแวดล้อม", "เทคโนโลยีการเกษตร", "เทคโนโลยีเกี่ยวกับสี", "เทคโนโลยีการทหาร"],
            correct: 0
        },
        {
            question: "ข้อใดคือเป้าหมายหลักของ Green Tech?",
            options: ["เพิ่มกำไรสูงสุด", "ลดผลกระทบต่อสิ่งแวดล้อม", "สร้างอาวุธ", "ขยายเมือง"],
            correct: 1
        },
        {
            question: "ข้อใดเป็นพลังงานสะอาด?",
            options: ["ถ่านหิน", "น้ำมันดิบ", "พลังงานแสงอาทิตย์", "นิวเคลียร์แบบเก่า"],
            correct: 2
        },
        {
            question: "Carbon Footprint หมายถึงอะไร?",
            options: ["รอยเท้าสัตว์", "ปริมาณก๊าซเรือนกระจกที่ปล่อยออกมา", "สีของถ่าน", "จำนวนต้นไม้ที่ปลูก"],
            correct: 1
        },
        {
            question: "ข้อใดช่วยลดโลกร้อนได้ดีที่สุด?",
            options: ["เปิดแอร์ 20 องศา", "ใช้ถุงพลาสติก", "ปลูกต้นไม้และลดการใช้พลังงาน", "ทิ้งขยะลงแม่น้ำ"],
            correct: 2
        },
        {
            question: "รถยนต์ไฟฟ้า (EV) ช่วยสิ่งแวดล้อมอย่างไร?",
            options: ["วิ่งเร็วขึ้น", "ลดการปล่อยมลพิษทางอากาศ", "ราคาแพงขึ้น", "ใช้น้ำมันน้อยลง"],
            correct: 1
        },
        {
            question: "3R ในการจัดการขยะคืออะไร?",
            options: ["Run, Rest, Return", "Reduce, Reuse, Recycle", "Read, Rite, Rist", "Red, Rose, Rice"],
            correct: 1
        },
        {
            question: "พลังงานลม จัดเป็นพลังงานประเภทใด?",
            options: ["พลังงานสิ้นเปลือง", "พลังงานทดแทน", "พลังงานสกปรก", "พลังงานนิวเคลียร์"],
            correct: 1
        },
        {
            question: "Bio-plastic ทำมาจากอะไร?",
            options: ["น้ำมันดิบ", "พืชผลทางการเกษตร", "หิน", "ทราย"],
            correct: 1
        },
        {
            question: "Smart Grid เกี่ยวข้องกับอะไร?",
            options: ["ระบบโครงข่ายไฟฟ้าอัจฉริยะ", "ตารางเรียน", "เกมคอมพิวเตอร์", "การจราจร"],
            correct: 0
        }
    ],
    // Set 2: Technology in Education
    [
        {
            question: "LMS ย่อมาจากอะไร?",
            options: ["Learning Management System", "Long Message Service", "Lost Money System", "Line Master System"],
            correct: 0
        },
        {
            question: "ข้อใดคือประโยชน์ของเทคโนโลยีในการศึกษา?",
            options: ["ทำให้เด็กติดเกม", "เข้าถึงความรู้ได้ทุกที่ทุกเวลา", "ไม่ต้องไปโรงเรียน", "ครูทำงานหนักขึ้น"],
            correct: 1
        },
        {
            question: "การเรียนรู้แบบ Hybrid Learning คืออะไร?",
            options: ["เรียนออนไลน์ 100%", "เรียนในห้องเรียน 100%", "ผสมผสานระหว่างออนไลน์และออฟไลน์", "เรียนด้วยตัวเอง"],
            correct: 2
        },
        {
            question: "ข้อใดเป็นเครื่องมือ Digital สำหรับห้องเรียน?",
            options: ["กระดานดำ", "ชอล์ก", "Tablet/iPad", "สมุด"],
            correct: 2
        },
        {
            question: "Gamification ในการเรียนการสอนคืออะไร?",
            options: ["การห้ามเล่นเกม", "การนำกลไกเกมมาใช้ในการเรียนรู้", "การสอนสร้างเกม", "การแข่ง E-sport"],
            correct: 1
        },
        {
            question: "ข้อใดคือแหล่งเรียนรู้ออนไลน์?",
            options: ["ตลาดนัด", "Coursera / Khan Academy", "ห้างสรรพสินค้า", "โรงภาพยนตร์"],
            correct: 1
        },
        {
            question: "Flipped Classroom หมายถึง?",
            options: ["ห้องเรียนกลับด้าน", "เรียนเนื้อหาที่บ้าน ทำแบบฝึกหัดที่โรงเรียน", "การเรียนบนเพดาน", "การเรียนที่เน้นการท่องจำ"],
            correct: 1
        },
        {
            question: "AR (Augmented Reality) ช่วยในการสอนอย่างไร?",
            options: ["ทำให้มึนหัว", "เห็นภาพเสมือนจริงซ้อนทับโลกจริง", "เข้าไปอยู่ในโลกเสมือน", "ไม่มีประโยชน์"],
            correct: 1
        },
        {
            question: "Cloud Storage มีประโยชน์ต่อนักเรียนอย่างไร?",
            options: ["เก็บงานได้ทุกที่ ไม่ต้องพก Flash Drive", "ทำให้เครื่องช้า", "ราคาแพงมาก", "ใช้ยาก"],
            correct: 0
        },
        {
            question: "Digital Literacy หมายถึงอะไร?",
            options: ["การอ่านออกเขียนได้", "ความฉลาดทางดิจิทัล", "การใช้คอมพิวเตอร์เล่นเกม", "การซ่อมคอมพิวเตอร์"],
            correct: 1
        }
    ],
    // Set 3: AI & Infographics
    [
        {
            question: "Infographic คืออะไร?",
            options: ["ภาพวาดเล่น", "การนำเสนอข้อมูลด้วยภาพและกราฟิก", "ภาพถ่ายวิวทิวทัศน์", "โปรแกรมคอมพิวเตอร์"],
            correct: 1
        },
        {
            question: "หัวใจสำคัญของ Infographic คือ?",
            options: ["ตัวหนังสือเยอะๆ", "สีฉูดฉาด", "ข้อมูลถูกต้อง เข้าใจง่าย สวยงาม", "ใช้เวลาทำนาน"],
            correct: 2
        },
        {
            question: "AI ย่อมาจากอะไร?",
            options: ["Artificial Intelligence", "Alien Invasion", "Auto Income", "All Internet"],
            correct: 0
        },
        {
            question: "Generative AI คืออะไร?",
            options: ["AI ที่สร้างเนื้อหาใหม่ได้", "AI ที่คิดเลข", "AI หุ่นยนต์ดูดฝุ่น", "AI เล่นหมากรุก"],
            correct: 0
        },
        {
            question: "ข้อใดเป็นเครื่องมือสร้างภาพด้วย AI?",
            options: ["Microsoft Word", "Midjourney / DALL-E", "Excel", "Notepad"],
            correct: 1
        },
        {
            question: "Prompt Engineering คือ?",
            options: ["วิศวกรรมโยธา", "ทักษะการสั่งงาน AI ด้วยข้อความ", "การซ่อมคอมพิวเตอร์", "การเขียนโค้ดภาษา C"],
            correct: 1
        },
        {
            question: "ข้อดีของการใช้ AI เขียนแผนการสอน?",
            options: ["ประหยัดเวลาและได้ไอเดียใหม่ๆ", "ขี้เกียจทำงาน", "ลอกงานคนอื่น", "ทำให้นักเรียนเบื่อ"],
            correct: 0
        },
        {
            question: "ChatGPT คือตัวอย่างของอะไร?",
            options: ["Search Engine", "Large Language Model (AI)", "Social Media", "Video Game"],
            correct: 1
        },
        {
            question: "ข้อควรระวังในการใช้ AI?",
            options: ["AI ขโมยข้อมูล", "ตรวจสอบความถูกต้องของข้อมูลเสมอ", "AI จะครองโลก", "ห้ามใช้ตอนกลางคืน"],
            correct: 1
        },
        {
            question: "สีที่เหมาะกับ Green Tech Infographic?",
            options: ["แดง-ดำ", "เขียว-ฟ้า-ขาว", "ม่วง-เหลือง", "ส้ม-ชมพู"],
            correct: 1
        }
    ],
    // Set 4: Advanced Concepts
    [
        {
            question: "ESG ย่อมาจาก?",
            options: ["Environment, Social, Governance", "Energy, Solar, Gas", "World, Sun, Gold", "Eat, Sleep, Game"],
            correct: 0
        },
        {
            question: "Net Zero คือ?",
            options: ["ไม่มีเงิน", "การปล่อยก๊าซเรือนกระจกสุทธิเป็นศูนย์", "อุณหภูมิ 0 องศา", "ไม่มีขยะเลย"],
            correct: 1
        },
        {
            question: "Circular Economy คือ?",
            options: ["เศรษฐกิจวงกลม (หมุนเวียนทรัพยากร)", "เศรษฐกิจฟองสบู่", "การขายตรง", "การหมุนเงิน"],
            correct: 0
        },
        {
            question: "Blockchain ช่วยเรื่อง Sustainability อย่างไร?",
            options: ["ขุด Bitcoin", "ตรวจสอบย้อนกลับ (Traceability) และความโปร่งใส", "ทำให้คอมร้อน", "ไม่มีประโยชน์"],
            correct: 1
        },
        {
            question: "Carbon Credit คือ?",
            options: ["บัตรเครดิตชนิดหนึ่ง", "สิทธิในการปล่อยก๊าซเรือนกระจกที่ซื้อขายได้", "ถ่านหินฟรี", "เงินกู้สีเขียว"],
            correct: 1
        },
        {
            question: "IoT (Internet of Things) ช่วยประหยัดพลังงานอย่างไร?",
            options: ["ปิดไฟอัตโนมัติเมื่อไม่ใช้", "เล่นเน็ตเร็วขึ้น", "กินไฟมากขึ้น", "ทำให้ไฟดับ"],
            correct: 0
        },
        {
            question: "Biomimicry คืออะไร?",
            options: ["การเลียนแบบธรรมชาติเพื่อแก้ปัญหา", "การปลูกป่า", "การโคลนนิ่งสัตว์", "การ์ตูนชีวภาพ"],
            correct: 0
        },
        {
            question: "Vertical Farming เหมาะกับพื้นที่แบบใด?",
            options: ["ทะเลทราย", "เมืองใหญ่ที่มีพื้นที่จำกัด", "ป่าดงดิบ", "บนภูเขา"],
            correct: 1
        },
        {
            question: "ข้อใดเป็นพลังงานสะอาดที่สุด?",
            options: ["แสงอาทิตย์", "ถ่านหิน", "ก๊าซธรรมชาติ", "น้ำมันเตา"],
            correct: 0
        },
        {
            question: "SDGs มีกี่เป้าหมาย?",
            options: ["10", "17", "20", "5"],
            correct: 1
        }
    ]
];
