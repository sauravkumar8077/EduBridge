import { Course } from './types';
import { parseCourseContentToModules } from './utils/contentParser';

// Helper to store raw HTML content before parsing
const rawCourseContent: { [key: string]: string } = {
  '1': `
      <h2 class="text-2xl font-bold mb-4">Welcome to Basic Math: Building Blocks for Young Minds!</h2>
      <p class="mb-4 text-lg">This comprehensive course is meticulously designed for students in grades 1 through 5, aiming to cultivate a strong and enduring foundation in essential mathematical concepts. We believe that learning math should be an exciting journey, filled with discovery and practical application. We'll start with the very basics of counting and number recognition, progressively building towards more complex operations like multiplication and division, all presented through engaging activities and relatable examples.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Numbers and Counting</h3>
      <p class="mb-2">Before we add or subtract, we need to know our numbers! This module covers:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>Counting objects up to 100.</li>
        <li>Identifying number names and writing numerals.</li>
        <li>Understanding place value (ones, tens, hundreds).</li>
        <li>Comparing numbers (greater than, less than, equal to).</li>
      </ul>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Addition and Subtraction Fundamentals</h3>
      <p class="mb-4">These are the first two operations you'll master! Addition is all about combining quantities, while subtraction is about finding what's left or the difference between two numbers. We use hands-on methods to make these concepts crystal clear.</p>

      <h4 class="text-lg font-medium mb-2">Addition: Putting Things Together</h4>
      <p class="mb-2">When you add, you are combining two or more groups to find a total. Think of it like bringing friends together for a party!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Addition example: If you have 2 red apples and 3 green apples, how many apples in total?
2 + 3 = 5 apples

// Addition with larger numbers:
15 + 7 = 22</code></pre>
      <p class="mb-4">We'll practice with number lines, counting fingers, and even virtual blocks to ensure you grasp addition up to three-digit numbers.</p>

      <h4 class="text-lg font-medium mb-2">Subtraction: Taking Away and Finding Differences</h4>
      <p class="mb-2">Subtraction helps us figure out how many are left after some are taken away, or how much more one number is than another. Imagine sharing your toys!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Subtraction example: If you have 5 cookies and eat 2, how many are left?
5 - 2 = 3 cookies

// Subtraction with borrowing:
45 - 18 = 27</code></pre>
      <p class="mb-4">Our interactive exercises will make subtraction, including regrouping (borrowing), easy to understand and fun to practice.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Introduction to Multiplication and Division</h3>
      <p class="mb-4">As you progress, you'll discover multiplication and division, which are like shortcuts for repeated addition and subtraction. These skills are crucial for more advanced math.</p>

      <h4 class="text-lg font-medium mb-2">Multiplication: Fast Addition!</h4>
      <p class="mb-2">Multiplication is a quicker way to add the same number many times. If you have 3 bags, and each bag has 2 candies, you can say you have 3 groups of 2 candies.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Multiplication example: 3 groups of 2
3 x 2 = 6 candies

// Another example:
4 x 5 = 20</code></pre>
      <p class="mb-4">We'll use engaging visuals and real-world scenarios to help you memorize your times tables and understand the concept behind them.</p>

      <h4 class="text-lg font-medium mb-2">Division: Sharing Equally</h4>
      <p class="mb-2">Division is about splitting a total amount into equal groups. It helps us answer questions like "How many in each group?" or "How many groups can I make?"</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Division example: If you have 6 cookies and 3 friends, how many cookies does each friend get?
6 ÷ 3 = 2 cookies per friend

// Another example:
20 ÷ 4 = 5</code></pre>
      <p class="mb-4">You'll learn about remainders and how division is the inverse of multiplication, solidifying your understanding of these fundamental operations.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Practical Math Skills</h3>
      <p class="mb-4">Math isn't just about numbers; it's about solving real-life problems!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Word Problems:</strong> Applying addition, subtraction, multiplication, and division to everyday stories.</li>
        <li><strong>Basic Geometry:</strong> Identifying 2D shapes (circles, squares, triangles) and 3D shapes (cubes, spheres).</li>
        <li><strong>Measurement:</strong> Understanding length, weight, and volume using simple units.</li>
        <li><strong>Time & Money:</strong> Telling time on analog and digital clocks, and counting coins and bills.</li>
      </ul>

      <p class="mt-6 text-lg">By the end of this course, you'll not only be proficient in basic math operations but also develop critical thinking and problem-solving skills that are essential for future learning. Get ready to become a math superstar!</p>
    `,
  '2': `
      <h2 class="text-2xl font-bold mb-4">Welcome to the World of Computers!</h2>
      <p class="mb-4 text-lg">Have you ever wondered what makes your tablet, phone, or the big screen at school work? This course is your exciting gateway to understanding computers! Designed for curious minds in grades 3 through 5 (and anyone else who wants to learn!), we'll demystify these amazing machines and help you become a confident digital explorer.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is a Computer and Why Do We Use Them?</h3>
      <p class="mb-4">At its core, a computer is a clever electronic device that can take information, store it, process it, and then give us new information back. They help us do so many cool things every day:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Learning:</strong> Finding information, doing homework, watching educational videos.</li>
        <li><strong>Creating:</strong> Drawing pictures, writing stories, making music.</li>
        <li><strong>Playing:</strong> Enjoying video games, puzzles, and interactive apps.</li>
        <li><strong>Connecting:</strong> Talking to friends and family, sharing photos.</li>
      </ul>
      <p class="mb-4">From supercomputers that help scientists explore space to the tiny computer in your smartwatch, they all follow similar basic rules!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Hardware - The Parts You Can Touch!</h3>
      <p class="mb-4">Hardware refers to all the physical pieces of a computer system. If you can see it and touch it, it's hardware! Let's explore the main parts:</p>

      <h4 class="text-lg font-medium mb-2">Input Devices: How We Talk to the Computer</h4>
      <p class="mb-2">These devices allow us to send information and commands *into* the computer.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Keyboard:</strong> Used to type letters, numbers, and symbols.
- <strong>Mouse:</strong> Used to point, click, and select items on the screen.
- <strong>Microphone:</strong> Used to record sound or talk to the computer.
- <strong>Webcam:</strong> Used to capture videos and photos.</code></pre>

      <h4 class="text-lg font-medium mb-2">Output Devices: How the Computer Talks to Us</h4>
      <p class="mb-2">These devices show us the results of the computer's work.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Monitor (Screen):</strong> Displays images and text.
- <strong>Speakers/Headphones:</strong> Play sound.
- <strong>Printer:</strong> Puts digital information onto paper.</code></pre>

      <h4 class="text-lg font-medium mb-2">The Brains and Memory of the Computer</h4>
      <p class="mb-2">Inside the computer's main case (sometimes called the tower or desktop) are the parts that do all the thinking and remembering.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>CPU (Central Processing Unit):</strong> This is the computer's "brain." It does all the calculations and follows instructions.
- <strong>RAM (Random Access Memory):</strong> This is like the computer's short-term memory. It holds information the computer is using *right now* so it can access it quickly.
- <strong>Hard Drive / SSD (Solid State Drive):</strong> This is the computer's long-term memory. It stores all your files, programs, and the operating system even when the computer is turned off.</code></pre>
      <p class="mb-4">Understanding these parts helps you see how a computer receives information, processes it, and then shows you the results!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Software - The Programs That Make it Work!</h3>
      <p class="mb-4">Software is the set of instructions, or programs, that tell the hardware what to do. You can't touch software, but you interact with it constantly!</p>

      <h4 class="text-lg font-medium mb-2">Operating Systems: The Boss of the Computer</h4>
      <p class="mb-2">The Operating System (OS) is the most important software. It manages all the hardware and other software on the computer. It's like the conductor of an orchestra!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Common Operating Systems:
- <strong>Microsoft Windows:</strong> Found on most desktop and laptop computers.
- <strong>macOS:</strong> Used on Apple computers.
- <strong>Android:</strong> Common on smartphones and tablets.
- <strong>iOS:</strong> Used on Apple iPhones and iPads.</code></pre>

      <h4 class="text-lg font-medium mb-2">Applications (Apps): Tools for Specific Tasks</h4>
      <p class="mb-2">Applications are programs that help us do specific tasks or have fun.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto"><code>Examples of Applications:
- <strong>Web Browser:</strong> Used to explore the internet (e.g., Chrome, Firefox, Safari).
- <strong>Word Processor:</strong> Used for writing documents (e.g., Microsoft Word, Google Docs).
- <strong>Photo Editor:</strong> Used to change and enhance pictures.
- <strong>Video Games:</strong> For entertainment!</code></pre>
      <p class="mt-4 text-lg">By the end of this course, you'll have a solid understanding of how computers work, both inside and out. You'll be able to confidently talk about hardware and software, and be well-prepared for more advanced digital adventures!</p>
    `,
  '3': `
      <h2 class="text-2xl font-bold mb-4">Mastering English Grammar: Your Guide to Clear Communication!</h2>
      <p class="mb-4 text-lg">Welcome to English Grammar Fundamentals! This course is your essential toolkit for students in grades 4-7 who want to speak, read, and write English with confidence and clarity. Good grammar isn't just about following rules; it's about effectively sharing your ideas and understanding others. We'll cover the core components of English grammar, making complex topics easy to grasp through practical examples and engaging explanations.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: The Eight Parts of Speech</h3>
      <p class="mb-4">Every word in an English sentence plays a specific role. These roles are called "parts of speech." Understanding them is the first step to building strong sentences.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Nouns:</strong> People, places, things, or ideas (e.g., <em>teacher, school, book, happiness</em>).</li>
        <li><strong>Pronouns:</strong> Words that replace nouns (e.g., <em>he, she, it, they, us</em>).</li>
        <li><strong>Verbs:</strong> Action words or states of being (e.g., <em>run, eat, is, seems</em>).</li>
        <li><strong>Adjectives:</strong> Words that describe nouns or pronouns (e.g., <em>happy, blue, tall, interesting</em>).</li>
        <li><strong>Adverbs:</strong> Words that describe verbs, adjectives, or other adverbs (e.g., <em>quickly, very, happily, yesterday</em>).</li>
        <li><strong>Prepositions:</strong> Words that show relationship between a noun/pronoun and another word (e.g., <em>on, in, under, with</em>).</li>
        <li><strong>Conjunctions:</strong> Words that connect words, phrases, or clauses (e.g., <em>and, but, or, so</em>).</li>
        <li><strong>Interjections:</strong> Words that express strong emotion (e.g., <em>Wow! Oh! Ouch!</em>).</li>
      </ul>
      <p class="mb-4">We'll provide plenty of exercises to help you identify and correctly use each part of speech in sentences.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Building Strong Sentences</h3>
      <p class="mb-4">A sentence is a complete thought. But what makes a sentence "complete" and "strong"? This module delves into sentence structure.</p>

      <h4 class="text-lg font-medium mb-2">Subject and Predicate: The Essentials</h4>
      <p class="mb-2">Every complete sentence must have two main parts:</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Subject:</strong> Who or what the sentence is about (usually a noun or pronoun).
- <strong>Predicate:</strong> What the subject is doing or what is being said about the subject (always contains a verb).

Example: <u>The dog</u> (subject) <u>ran quickly</u> (predicate).
Example: <u>She</u> (subject) <u>is very smart</u> (predicate).</code></pre>
      <p class="mb-4">We'll learn to identify subjects and predicates to ensure your sentences are always complete.</p>

      <h4 class="text-lg font-medium mb-2">Types of Sentences</h4>
      <p class="mb-2">Sentences can serve different purposes:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Declarative:</strong> Makes a statement (e.g., <em>The sun is shining.</em>)</li>
        <li><strong>Interrogative:</strong> Asks a question (e.g., <em>Are you coming?</em>)</li>
        <li><strong>Imperative:</strong> Gives a command (e.g., <em>Close the door.</em>)</li>
        <li><strong>Exclamatory:</strong> Expresses strong emotion (e.g., <em>What a beautiful day!</em>)</li>
      </ul>
      <p class="mb-4">Using a variety of sentence types makes your writing more interesting!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Punctuation Power!</h3>
      <p class="mb-4">Punctuation marks are like road signs for reading; they tell us when to pause, stop, or change tone. Correct punctuation is vital for clarity.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Periods (.):</strong> End declarative and imperative sentences.</li>
        <li><strong>Question Marks (?):</strong> End interrogative sentences.</li>
        <li><strong>Exclamation Marks (!):):</strong> End exclamatory sentences.</li>
        <li><strong>Commas (,):</strong> Used for lists, separating clauses, direct address, and more.</li>
        <li><strong>Apostrophes ('):</strong> Used for contractions (e.g., <em>don't</em>) and possessives (e.g., <em>the cat's toy</em>).</li>
        <li><strong>Quotation Marks (" "):</strong> Used for direct speech.</li>
      </ul>
      <p class="mb-4">We'll practice using each punctuation mark correctly to make your writing easy to understand.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Capitalization Rules</h3>
      <p class="mb-4">Capital letters have important jobs in English:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>Starting a sentence.</li>
        <li>Proper nouns (names of specific people, places, organizations, days of the week, months, holidays).</li>
        <li>The pronoun 'I'.</li>
        <li>Titles of books, movies, songs, etc.</li>
      </ul>

      <p class="mt-6 text-lg">By the end of this course, you'll have a strong command of fundamental English grammar, enabling you to write more clearly, read with deeper understanding, and communicate more effectively in all aspects of your life. Get ready to polish your language skills!</p>
    `,
  '4': `
      <h2 class="text-2xl font-bold mb-4">Navigating the Digital World: Internet Safety & Digital Citizenship</h2>
      <p class="mb-4 text-lg">The internet is a vast and exciting place, full of opportunities for learning, creativity, and connection! But just like crossing a busy street, you need to know the rules to stay safe. This course is designed for students in grades 3-5 and their families to equip you with the knowledge and skills to be a responsible, respectful, and safe digital citizen.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Your Digital Footprint - What You Leave Behind</h3>
      <p class="mb-4">Every time you go online, you leave a "digital footprint" – a trail of all your activities. This includes things you post, photos you share, websites you visit, and even games you play. It's important to understand that:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>Once something is online, it's very hard to remove completely.</li>
        <li>Your digital footprint can be seen by many people, including future teachers or employers.</li>
        <li>It reflects who you are, so make sure it's a positive reflection!</li>
      </ul>
      <p class="mb-4">We'll teach you to think before you click, post, or share, ensuring your online presence is something you're proud of.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Protecting Your Private Information</h3>
      <p class="mb-4">Your personal information is valuable and needs to be protected online. Sharing too much can put you at risk. This module teaches you what to keep private:</p>

      <h4 class="text-lg font-medium mb-2">The "Stop, Think, Act" Rule</h4>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>STOP:</strong> Don't rush to click or respond.</li>
        <li><strong>THINK:</strong> Is this safe? Is it kind? Is it true?</li>
        <li><strong>ACT:</strong> Make the best choice, or ask a trusted adult for help.</li>
      </ul>

      <h4 class="text-lg font-medium mb-2">What NOT to Share Online</h4>
      <p class="mb-2">Never share these details with people you don't know and trust in real life:</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Full Name:</strong> Use a nickname or just your first name.
- <strong>Home Address:</strong> This is private!
- <strong>Phone Number:</strong> Only for trusted contacts.
- <strong>School Name / Class Schedule:</strong> Keep your daily routine private.
- <strong>Passwords:</strong> Never share these with anyone, even best friends!
- <strong>Pictures:</strong> Be careful that photos don't reveal private information (like your street sign).</code></pre>
      <p class="mb-4">We'll also discuss creating strong, unique passwords and why it's important to keep them secret.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Being Kind and Respectful Online (Cyberbullying)</h3>
      <p class="mb-4">The internet connects us with people from all over the world, but it's important to remember that there are real people with real feelings behind every screen. Digital citizenship means being a good and respectful online neighbor.</p>

      <h4 class="text-lg font-medium mb-2">Rules for Positive Online Interaction</h4>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Be Kind:</strong> Post positive comments, not negative ones.
        <li><strong>Think Before You Post:</strong> Would you say this to someone's face? If not, don't type it!</li>
        <li><strong>Respect Others' Privacy:</strong> Don't share someone else's photos or information without their permission.</li>
        <li><strong>Report Cyberbullying:</strong> If you or someone you know is being cyberbullied, tell a trusted adult immediately. Blocking and reporting are important tools.</li>
      </ul>
      <p class="mb-4">We'll explore what cyberbullying looks like and how to respond to it effectively and safely.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Recognizing Online Dangers & Getting Help</h3>
      <p class="mb-4">Not everyone online is who they say they are. It's crucial to be aware of potential dangers and know when and how to seek help.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Strangers Online:</strong> Never agree to meet someone you've only met online in person without a trusted adult.</li>
        <li><strong>Phishing & Scams:</strong> Be wary of messages asking for personal information or offering things that seem too good to be true.</li>
        <li><strong>Inappropriate Content:</strong> If you accidentally see something that makes you uncomfortable, close it and tell an adult.</li>
        <li><strong>"Tell a Trusted Adult":</strong> This is your superpower! If anything online makes you feel sad, scared, confused, or uncomfortable, immediately tell a parent, guardian, teacher, or another trusted adult.</li>
      </ul>

      <p class="mt-6 text-lg">By completing this course, you'll gain the confidence and wisdom to navigate the internet smartly and safely, becoming a truly excellent digital citizen!</p>
    `,
  '5': `
      <h2 class="text-2xl font-bold mb-4">Unleash Your Creativity: Coding for Beginners with Scratch!</h2>
      <p class="mb-4 text-lg">Are you ready to bring your ideas to life and make your own games, stories, and animations? Welcome to "Coding for Beginners with Scratch"! This exciting course is perfect for students in grades 4 and 5 (and anyone else who's curious about coding!). We'll use Scratch, a super fun and easy visual programming language developed by MIT, to learn the magic of computer science without needing to type complicated code.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Getting Started with Scratch - Your Creative Canvas</h3>
      <p class="mb-4">Scratch is like building with LEGOs, but instead of bricks, you use colorful code blocks! Let's get familiar with the Scratch environment:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>The Stage:</strong> This is where your creations come alive! It's the background for your games and stories.</li>
        <li><strong>Sprites:</strong> These are the characters or objects in your project (like the famous Scratch Cat!). You can draw your own or choose from a library.</li>
        <li><strong>Blocks Palette:</strong> This is where all your code blocks are organized by category (Motion, Looks, Sound, Events, etc.).</li>
        <li><strong>Scripts Area:</strong> This is your workspace! You drag blocks from the palette here and snap them together to create scripts that tell your sprites what to do.</li>
      </ul>
      <p class="mb-4">We'll take a guided tour of the interface, so you'll feel right at home before you even write your first line of code!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Bringing Sprites to Life - Motion and Looks</h3>
      <p class="mb-4">Now for the fun part: making your sprites move and interact! This module covers fundamental programming concepts through Scratch's intuitive blocks.</p>

      <h4 class="text-lg font-medium mb-2">Motion Blocks: Making Things Move!</h4>
      <p class="mb-2">These blocks control how your sprites move around the stage.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>When &lt;green flag clicked&gt;  // An "Event" block to start your code
  move (10) steps          // Makes the sprite move forward
  turn right (15) degrees  // Rotates the sprite clockwise
  go to x: (0) y: (0)      // Moves the sprite to a specific spot on the stage (center)
  glide (1) secs to x: (random position) y: (random position) // Smoothly moves the sprite</code></pre>
      <p class="mb-4">You'll learn about X and Y coordinates to precisely position your sprites and create paths for them to follow.</p>

      <h4 class="text-lg font-medium mb-2">Looks Blocks: Changing How Sprites Appear</h4>
      <p class="mb-2">Looks blocks let you change your sprites' appearance, make them talk, and even change their costumes.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  say [Hello!] for (2) seconds // Makes the sprite say a speech bubble
  switch costume to [costume2]  // Changes the sprite's image
  change (color) effect by (25) // Adds cool visual effects
  show / hide                   // Makes the sprite visible or invisible</code></pre>
      <p class="mb-4">Combining motion and looks, you can create a dancing sprite, a talking character, or a sprite that changes expression!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Events, Control, and Sensing - Making it Interactive</h3>
      <p class="mb-4">Great games and stories aren't just about movement; they're about interaction! This module teaches you how to make your projects respond to user input and follow logic.</p>

      <h4 class="text-lg font-medium mb-2">Events: When Things Happen</h4>
      <p class="mb-2">Event blocks are crucial for making your code run when something specific occurs.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  When &lt;green flag clicked&gt;   // Starts the project
  When [space] key pressed     // Responds to keyboard input
  When this sprite clicked    // Responds to mouse clicks on the sprite
  When backdrop switches to [backdrop1] // Responds to background changes</code></pre>

      <h4 class="text-lg font-medium mb-2">Control Blocks: Making Decisions and Repeating Actions</h4>
      <p class="mb-2">These blocks are the core of programming logic, allowing your sprites to make choices and repeat tasks.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  repeat (10) { ... }           // Repeats actions a set number of times
  forever { ... }               // Repeats actions continuously
  if &lt;(condition) &gt; then { ... } // Performs actions only if a condition is true
  wait (1) seconds              // Pauses the script</code></pre>

      <h4 class="text-lg font-medium mb-2">Sensing Blocks: Interacting with the World</h4>
      <p class="mb-2">Sensing blocks allow your sprites to detect things like touching another sprite, a color, or even the mouse pointer.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  &lt;touching [mouse-pointer]?&gt;   // Checks if touching something
  &lt;key [space] pressed?&gt;        // Checks if a key is pressed
  ask [What's your name?] and wait // Gets input from the user</code></pre>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Your First Scratch Projects!</h3>
      <p class="mb-4">We'll guide you through building exciting projects step-by-step:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Interactive Story:</strong> Make characters talk and move through a narrative.</li>
        <li><strong>Catching Game:</strong> Create a simple game where you catch falling objects.</li>
        <li><strong>Animated Scene:</strong> Design a lively scene with multiple sprites and backgrounds.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll not only have created your own awesome Scratch projects but also gained a solid understanding of computational thinking, problem-solving, and the foundational concepts of programming. Get ready to code, create, and inspire!</p>
    `,
  '6': `
      <h2 class="text-2xl font-bold mb-4">Counting Adventures: From 1 to 100!</h2>
      <p class="mb-4 text-lg">Welcome, young explorers, to the exciting world of numbers! This course is specially designed for Grade 1 students to master counting from 1 to 100. Counting is a superpower that helps us understand everything from how many cookies we have to how many friends are playing. Get ready for interactive games, catchy songs, and simple exercises that make learning numbers fun and easy!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Counting Up to 20</h3>
      <p class="mb-4">We'll start with the basics, making sure you're super confident with numbers 1 through 20. This is the foundation for all future math!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Number Recognition:</strong> Quickly identify numbers 1-20.</li>
        <li><strong>One-to-One Correspondence:</strong> Matching one object to one number when counting.</li>
        <li><strong>Counting Forwards:</strong> Practicing 1, 2, 3... all the way to 20.</li>
        <li><strong>Counting Backwards:</strong> Getting ready for subtraction by counting down from 20 to 1.</li>
      </ul>
      <p class="mb-4">We'll use colorful pictures of animals, toys, and fruits to make counting concrete and visual.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Counting by Tens to 100</h3>
      <p class="mb-4">Learning to count by tens is a fantastic shortcut! It helps us count much faster and understand bigger numbers.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>10, 20, 30, 40, 50, 60, 70, 80, 90, 100!</code></pre>
      <p class="mb-4">Imagine counting your fingers and toes in groups of ten! We'll use blocks and bundles to show how numbers are grouped into tens and ones.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Counting Beyond 20 to 100</h3>
      <p class="mb-4">Now it's time to put it all together! We'll practice counting all the numbers up to 100, step by step.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Identifying Patterns:</strong> Noticing how numbers repeat patterns (e.g., 21, 22, 23...).</li>
        <li><strong>Number Charts:</strong> Using 100-charts to find missing numbers and practice counting sequences.</li>
        <li><strong>Skip Counting:</strong> Beyond tens, we'll try counting by twos and fives to get a head start on multiplication!</li>
      </ul>
      <p class="mb-4">You'll soon be able to count any number up to 100 with confidence!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Real-World Counting Challenges</h3>
      <p class="mb-4">Counting is useful everywhere! We'll look at how we use counting in our daily lives.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>Counting steps.</li>
        <li>Counting objects in your room.</li>
        <li>Counting money (simple coins).</li>
        <li>Counting how many days until your birthday!</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll be a counting champion, ready to tackle bigger numbers and exciting new math challenges!</p>
    `,
  '7': `
      <h2 class="text-2xl font-bold mb-4">Discovering Shapes and Colors: A Visual Adventure!</h2>
      <p class="mb-4 text-lg">This delightful course is perfect for Grade 1 students who are just beginning to observe and describe the world around them. Shapes and colors are everywhere—in our toys, food, clothes, and nature! By the end of this course, you'll be able to identify and name common shapes and primary colors, making your world even more exciting to see and talk about.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: The Primary Colors - Red, Yellow, Blue!</h3>
      <p class="mb-4">Let's start with the colors that make all other colors! Primary colors are super special because you can't mix other colors to make them. They are the starting point for every rainbow!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Red:</strong> Think of juicy apples, fire trucks, and stop signs.</li>
        <li><strong>Yellow:</strong> Like a sunny day, bright lemons, and busy school buses.</li>
        <li><strong>Blue:</strong> The color of the vast sky, deep ocean, and calm blueberries.</li>
      </ul>
      <p class="mb-4">We'll play fun matching games and sing color songs to help you remember these important colors.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Exploring Basic 2D Shapes</h3>
      <p class="mb-4">Shapes are all around us! From the round plate you eat on to the square window you look out of. In this module, we'll learn about flat (2D) shapes.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Circle:</strong> Round and round, with no corners! (e.g., a wheel, a coin).</li>
        <li><strong>Square:</strong> Four equal sides and four square corners! (e.g., a window, a cracker).</li>
        <li><strong>Triangle:</strong> Three sides and three corners! (e.g., a slice of pizza, a party hat).</li>
        <li><strong>Rectangle:</strong> Four sides and four square corners, but two sides are longer than the other two! (e.g., a door, a book).</li>
      </ul>
      <p class="mb-4">We'll go on a "shape hunt" in your home and classroom to find examples of each one!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Mixing Colors - Secondary Colors</h3>
      <p class="mb-4">What happens when you mix primary colors? You get secondary colors! It's like magic!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Red + Yellow = Orange
Yellow + Blue = Green
Blue + Red = Purple</code></pre>
      <p class="mb-4">We'll do virtual painting activities to see these color transformations with your own eyes.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Shapes and Colors Together!</h3>
      <p class="mb-4">Now let's combine what we've learned! We'll describe objects using both their shape and color.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>"I see a <strong>red circle</strong>!" (like an apple)</li>
        <li>"That's a <strong>blue square</strong>!" (like a block)</li>
        <li>"Look at the <strong>green triangle</strong>!" (like a Christmas tree)</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, your eyes will be open to all the wonderful shapes and colors around you. You'll be a super observer, ready to describe the beautiful world in a whole new way!</p>
    `,
  '8': `
      <h2 class="text-2xl font-bold mb-4">Alphabet & Phonics Fun: Your First Steps to Reading!</h2>
      <p class="mb-4 text-lg">This enchanting course is designed for Grade 1 students, embarking on their incredible journey to become readers and writers. Learning the ABCs and their sounds (phonics) is like unlocking a secret code to words. Through playful activities, catchy songs, and engaging stories, you'll master letter recognition, letter sounds, and start building your very first words!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Meet the Alphabet - Upper and Lowercase Letters</h3>
      <p class="mb-4">There are 26 special letters in the English alphabet, and each one has a big (uppercase) and a small (lowercase) way of looking. We'll learn to recognize and name all of them!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>A, B, C...:</strong> Learning the letter names in order.</li>
        <li><strong>Matching Pairs:</strong> Matching uppercase letters (A) to their lowercase partners (a).</li>
        <li><strong>Writing Practice:</strong> Tracing and writing each letter correctly.</li>
      </ul>
      <p class="mb-4">We'll use fun visual aids, like animal names starting with each letter, to help you remember.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: The Sounds of Letters - Phonics Power!</h3>
      <p class="mb-4">This is where the magic happens! Each letter makes a special sound (or sometimes more than one!). Knowing these sounds is how you can "sound out" words to read them.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Short Vowel Sounds:</strong> 'a' as in apple, 'e' as in egg, 'i' as in igloo, 'o' as in octopus, 'u' as in umbrella.</li>
        <li><strong>Consonant Sounds:</strong> 'b' as in ball, 'c' as in cat, 'd' as in dog, and so on.</li>
        <li><strong>Letter-Sound Association:</strong> Connecting the letter 'A' with its /a/ sound.</li>
      </ul>
      <p class="mb-4">We'll play "sound detective" games to identify letter sounds in words and sing fun phonics songs.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Blending Sounds to Make Words (CVC Words)</h3>
      <p class="mb-4">Once you know letter sounds, you can put them together, or "blend" them, to read simple words! We'll focus on CVC (Consonant-Vowel-Consonant) words.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>C-A-T = /k/ /a/ /t/ = CAT
D-O-G = /d/ /o/ /g/ = DOG
S-U-N = /s/ /u/ /n/ = SUN</code></pre>
      <p class="mb-4">You'll be amazed at how quickly you start reading words all by yourself!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Building Simple Sentences</h3>
      <p class="mb-4">After reading words, we'll start putting them into short sentences. This is the first step to becoming a great storyteller!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Reading Simple Sentences:</strong> "The cat ran." "I see a big dog."</li>
        <li><strong>Writing Simple Sentences:</strong> Using your knowledge of letters and sounds to write what you want to say.</li>
        <li><strong>Sight Words:</strong> Learning common words that don't always follow phonics rules (e.g., 'the', 'is', 'a').</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll have opened the door to reading and writing, ready to explore countless books and share your own stories with the world!</p>
    `,
  '9': `
      <h2 class="text-2xl font-bold mb-4">My First Words: Reading and Vocabulary Building!</h2>
      <p class="mb-4 text-lg">This exciting course is designed for Grade 1 students who are ready to expand their vocabulary and confidently read simple sentences. You've learned your ABCs and sounds, and now it's time to put those skills to use by recognizing common words instantly (sight words) and understanding short stories. Get ready to boost your reading power!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Super Sight Words</h3>
      <p class="mb-4">Sight words are words that appear very often in books, but they don't always follow the usual phonics rules. It's best to learn to recognize them just by looking!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>High-Frequency Words:</strong> Learning words like 'the', 'a', 'is', 'and', 'I', 'see', 'it'.</li>
        <li><strong>Flashcard Fun:</strong> Using flashcards and games to quickly identify sight words.</li>
        <li><strong>Word Walls:</strong> Creating a personal word wall to practice and review.</li>
      </ul>
      <p class="mb-4">The more sight words you know, the faster and smoother you can read!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Building Words with Word Families</h3>
      <p class="mb-4">Word families are groups of words that share the same ending sound (rhyme!). Learning word families helps you read many words once you know just one.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>-<strong>AT Family:</strong> cat, hat, sat, mat, bat
-<strong>AN Family:</strong> fan, man, can, pan, ran
-<strong>IT Family:</strong> sit, hit, bit, kit, fit</code></pre>
      <p class="mb-4">We'll use colorful visuals and rhyming games to explore different word families and expand your reading ability.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Reading Simple Sentences</h3>
      <p class="mb-4">Now that you know many words, it's time to put them together to read and understand sentences!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Picture Clues:</strong> Using pictures to help understand new words and the meaning of a sentence.</li>
        <li><strong>Reading Fluency:</strong> Practicing reading sentences smoothly and with expression.</li>
        <li><strong>Comprehension Questions:</strong> Answering simple questions about what you've read to show you understood the meaning.</li>
      </ul>
      <p class="mb-4">You'll read fun short stories and develop your confidence as a reader.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Storytelling and Creative Writing</h3>
      <p class="mb-4">Reading goes hand-in-hand with writing! You'll use your new vocabulary to create your own short stories.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Story Starters:</strong> Using prompts to begin your own adventures.</li>
        <li><strong>Drawing and Writing:</strong> Illustrating your stories and writing simple sentences to describe your pictures.</li>
        <li><strong>Sharing Your Work:</strong> Building confidence by sharing your creations with others.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "My First Words," you'll be a confident young reader and writer, eager to explore new books and express your own wonderful ideas!</p>
    `,
  '10': `
      <h2 class="text-2xl font-bold mb-4">Animals Around Us: Exploring the Wild and Wonderful!</h2>
      <p class="mb-4 text-lg">This captivating science course is perfect for Grade 1 students who love to learn about creatures big and small. From the fluffy cat sleeping on your couch to the majestic lion in the jungle, the animal kingdom is full of wonders! We'll discover different types of animals, where they live (their habitats), what they eat, and how they move, all through engaging videos, fun facts, and interactive quizzes.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Pets and Farm Animals</h3>
      <p class="mb-4">Let's start with animals that are familiar to us! Many animals live with people, either in our homes or on farms.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Pets:</strong> Dogs, cats, fish, birds – what makes them good companions?</li>
        <li><strong>Farm Animals:</strong> Cows, chickens, pigs, sheep – what products do they give us?</li>
        <li><strong>Animal Care:</strong> How do we take care of animals and treat them kindly?</li>
      </ul>
      <p class="mb-4">We'll learn about their unique characteristics and the sounds they make!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Wild Animals and Their Habitats</h3>
      <p class="mb-4">Beyond our homes and farms, a vast world of wild animals lives in nature. Each animal lives in a special "home" called a habitat that provides everything it needs to survive.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Forest Animals:</strong> Bears, deer, squirrels – what do they eat in the forest?</li>
        <li><strong>Desert Animals:</strong> Camels, snakes, scorpions – how do they survive in hot, dry places?</li>
        <li><strong>Ocean Animals:</strong> Fish, sharks, whales – how do they breathe and move in water?</li>
        <li><strong>Arctic Animals:</strong> Polar bears, penguins, seals – how do they stay warm in icy lands?</li>
      </ul>
      <p class="mb-4">We'll explore amazing videos showing these animals in their natural environments.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: What Animals Eat (Diet)</h3>
      <p class="mb-4">Just like us, animals need food to grow and have energy! But different animals eat different kinds of food. We categorize them based on their diet:</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Herbivores:</strong> Animals that eat only plants (e.g., rabbits, cows).
- <strong>Carnivores:</strong> Animals that eat only meat (e.g., lions, wolves).
- <strong>Omnivores:</strong> Animals that eat both plants and meat (e.g., bears, humans).</code></pre>
      <p class="mb-4">We'll learn fun facts about animal teeth and how they are adapted for their diets.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: How Animals Move</h3>
      <p class="mb-4">Animals have many amazing ways to get around! Their bodies are specially designed for how they move.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Walk, Run, Jump:</strong> Many land animals move this way (e.g., dogs, kangaroos).</li>
        <li><strong>Fly:</strong> Birds and insects have wings to soar through the air.</li>
        <li><strong>Swim:</strong> Fish, whales, and penguins use fins or flippers to move in water.</li>
        <li><strong>Crawl/Slither:</strong> Snakes and snails move on their bellies.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll be an animal expert, understanding the incredible diversity of life on Earth and appreciating the unique ways animals live and thrive!</p>
    `,
  '11': `
      <h2 class="text-2xl font-bold mb-4">Seasons & Weather: Exploring Our Changing World!</h2>
      <p class="mb-4 text-lg">This exciting general knowledge course is designed for Grade 1 students to understand the wonderful changes happening outside every day. Why does it get cold in winter and hot in summer? What makes the wind blow or the rain fall? We'll explore the four seasons and basic weather phenomena through fun observations, engaging stories, and simple experiments, helping you become a young meteorologist!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: The Four Amazing Seasons</h3>
      <p class="mb-4">Our Earth goes through a cycle of four main seasons, each with its own special characteristics. We'll learn about why we have seasons and what makes each one unique.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Spring:</strong> New life, flowers blooming, baby animals, rain showers.</li>
        <li><strong>Summer:</strong> Hot sunny days, long daylight hours, swimming, vacations.</li>
        <li><strong>Autumn (Fall):</strong> Leaves changing colors, getting cooler, harvesting.</li>
        <li><strong>Winter:</strong> Cold weather, snow (in some places!), shorter daylight hours, warm clothes.</li>
      </ul>
      <p class="mb-4">We'll discuss the clothes we wear, the activities we do, and the changes we see in nature during each season.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: What is Weather?</h3>
      <p class="mb-4">Weather is what the air outside feels like and looks like each day. It can change very quickly!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Temperature:</strong> How hot or cold it is (using words like "warm," "cool," "chilly").</li>
        <li><strong>Sunshine:</strong> Bright and sunny days bring warmth.</li>
        <li><strong>Clouds:</strong> Different types of clouds can tell us about upcoming weather.</li>
        <li><strong>Wind:</strong> Moving air that can be a gentle breeze or a strong gust.</li>
      </ul>
      <p class="mb-4">We'll learn to be weather observers, looking for clues in the sky!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Rain, Snow, and Storms</h3>
      <p class="mb-4">Water plays a big role in our weather! It comes down in different forms.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Rain:</strong> Water falling from clouds. Why is rain important?</li>
        <li><strong>Snow:</strong> Frozen water that falls when it's very cold. What makes snow beautiful?</li>
        <li><strong>Thunderstorms:</strong> Rain, lightning, and thunder! How do we stay safe?</li>
      </ul>
      <p class="mb-4">We'll discuss the water cycle in a simple way – how water goes up, forms clouds, and comes back down.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Predicting Weather and Dressing for It</h3>
      <p class="mb-4">Can we guess what the weather will be like tomorrow? Sometimes! We'll learn how meteorologists (weather scientists) help us.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Weather Reports:</strong> Looking at simple weather forecasts.</li>
        <li><strong>Dressing for the Weather:</strong> Choosing the right clothes for sunny, rainy, or cold days.</li>
        <li><strong>Weather Tools:</strong> Brief introduction to a thermometer (measures temperature) and a windsock (shows wind direction).</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll have a wonderful understanding of seasons and weather, and you'll be able to observe and talk about the natural world with new curiosity!</p>
    `,
  '12': `
      <h2 class="text-2xl font-bold mb-4">Mastering Addition & Subtraction to 20!</h2>
      <p class="mb-4 text-lg">Welcome, Grade 2 mathematicians! This course is all about becoming a superstar at addition and subtraction, especially when numbers go up to 20. We'll go beyond simple counting and learn clever strategies like "making a ten" and "borrowing" (regrouping) to solve problems quickly and correctly. Get ready to build your math confidence with fun games, puzzles, and real-world examples!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Addition Strategies to 20</h3>
      <p class="mb-4">Adding numbers up to 20 becomes much easier with the right strategies. We'll explore a few powerful techniques:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Counting On:</strong> Starting with the larger number and counting up. (e.g., 7 + 3: Start at 7, count 8, 9, 10).</li>
        <li><strong>Making a Ten:</strong> A super useful trick! (e.g., 8 + 5: Make 8 into 10 by taking 2 from 5, so 8+2=10, then add the remaining 3, 10+3=13).</li>
        <li><strong>Doubles and Near Doubles:</strong> Knowing 5+5=10 helps you know 5+6=11.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Example: Making a Ten for 7 + 6
7 + 3 = 10 (take 3 from 6)
10 + 3 = 13 (add the remaining 3 from 6)
So, 7 + 6 = 13</code></pre>
      <p class="mb-4">Practice makes perfect! We'll use interactive number lines and manipulatives to visualize these strategies.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Subtraction Strategies to 20</h3>
      <p class="mb-4">Subtraction can be thought of as "taking away" or "finding the difference." We'll learn effective ways to subtract within 20.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Counting Back:</strong> Starting with the larger number and counting down. (e.g., 10 - 3: Start at 10, count 9, 8, 7).</li>
        <li><strong>Counting Up to Subtract:</strong> Finding the difference by counting up from the smaller number to the larger. (e.g., 12 - 9: Start at 9, count up to 12: 10, 11, 12 - that's 3 steps).</li>
        <li><strong>Fact Families:</strong> If you know 7+3=10, then you also know 10-3=7 and 10-7=3.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Example: Counting Up for 15 - 8
Start at 8, count up to 15:
8 + 2 = 10
10 + 5 = 15
Total steps: 2 + 5 = 7
So, 15 - 8 = 7</code></pre>
      <p class="mb-4">These strategies will help you solve subtraction problems mentally and efficiently.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Mixed Practice and Word Problems</h3>
      <p class="mb-4">Math isn't just about numbers; it's about solving real-life puzzles! This module combines addition and subtraction in fun word problems.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Identifying Keywords:</strong> Learning words that tell you to add (e.g., "in all," "total," "altogether") or subtract (e.g., "how many left," "difference," "how many more").</li>
        <li><strong>Drawing Pictures:</strong> Using simple drawings to represent word problems and find solutions.</li>
        <li><strong>Two-Step Problems:</strong> Solving problems that require both addition and subtraction.</li>
      </ul>
      <p class="mb-4">Example: "Sarah had 10 stickers. She gave 3 to her friend and then bought 5 more. How many stickers does Sarah have now?"</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Reinforcing Skills with Games</h3>
      <p class="mb-4">We believe learning should be engaging! This module includes various games and activities to solidify your understanding:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Online Math Games:</strong> Interactive challenges for quick recall.</li>
        <li><strong>Printable Worksheets:</strong> Practice problems to complete offline.</li>
        <li><strong>DIY Math Tools:</strong> Creating your own flashcards or number lines.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll be a master of addition and subtraction within 20, ready to confidently tackle larger numbers and more complex math challenges in Grade 3!</p>
    `,
  '13': `
      <h2 class="text-2xl font-bold mb-4">Sharing Fairly: An Introduction to Fractions!</h2>
      <p class="mb-4 text-lg">This course uses yummy examples like pizzas, cakes, and apples, along with colorful visual aids, to make learning halves, quarters, and thirds simple and fun.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is a Fraction?</h3>
      <p class="mb-4">A fraction represents a part of a whole. The whole can be one object (like a pizza) or a group of objects (like a bunch of cookies). The most important rule for fractions is that the parts must always be equal!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Whole:</strong> The entire object or group before it's divided.</li>
        <li><strong>Parts:</strong> The pieces you get after dividing the whole.</li>
        <li><strong>Equal Parts:</strong> Each piece must be exactly the same size.</li>
      </ul>
      <p class="mb-4">We'll use animations to show how a whole object can be divided into equal parts.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Halves (1/2)</h3>
      <p class="mb-4">"Half" means one of two equal parts. If you cut something exactly in the middle, you get two halves!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Numerator: 1 (how many parts you have)
Denominator: 2 (how many equal parts make the whole)

Example: 1/2 of an apple</code></pre>
      <p class="mb-4">We'll practice dividing shapes and objects into two equal parts and identifying what one-half looks like.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Quarters (1/4) and Thirds (1/3)</h3>
      <p class="mb-4">Now let's explore dividing things into three or four equal parts!</p>

      <h4 class="text-lg font-medium mb-2">Quarters (or Fourths): 1/4</h4>
      <p class="mb-2">"Quarter" means one of four equal parts. Imagine slicing a cake into four equal pieces for four friends.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Numerator: 1
Denominator: 4

Example: 1/4 of a pizza</code></pre>
      <p class="mb-4">You'll learn to recognize and draw shapes divided into quarters.</p>

      <h4 class="text-lg font-medium mb-2">Thirds: 1/3</h4>
      <p class="mb-2">"Third" means one of three equal parts. If you share a sandwich among three friends, each gets a third.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Numerator: 1
Denominator: 3

Example: 1/3 of a chocolate bar</code></pre>
      <p class="mb-4">We'll practice dividing and coloring parts of a whole to represent thirds.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Practical Fraction Applications</h3>
      <p class="mb-4">Fractions are used everywhere, not just for food! We'll look at real-world examples:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Measuring:</strong> Using 1/2 or 1/4 cups in cooking.</li>
        <li><strong>Time:</strong> "Half past" an hour, "quarter to" the hour.</li>
        <li><strong>Sharing:</strong> Dividing toys or snacks fairly among friends.</li>
        <li><strong>Groups:</strong> Finding 1/2 of a group of 6 students.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of this course, you'll have a clear understanding of what fractions are and how to identify halves, thirds, and quarters. You'll be ready to share and understand parts of things like a true math whiz!</p>
    `,
  '14': `
      <h2 class="text-2xl font-bold mb-4">Reading Simple Stories: Unlocking New Worlds!</h2>
      <p class="mb-4 text-lg">This enchanting course is perfect for Grade 2 students eager to dive into the magical world of books. Reading isn't just about sounding out words; it's about understanding what's happening, who the characters are, and what exciting adventures unfold! Through short, engaging stories, fun questions, and interactive activities, you'll boost your reading comprehension and become a confident, joyful reader.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Meet the Characters and Setting</h3>
      <p class="mb-4">Every good story has characters and a place where the action happens. Learning to identify these helps us understand the story better!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Characters:</strong> Who are the people or animals in the story? What do they look like? What are their names?</li>
        <li><strong>Setting:</strong> Where and when does the story take place? Is it in a forest, a school, or outer space? Is it day or night?</li>
        <li><strong>Using Pictures:</strong> How can the illustrations help us understand the characters and setting?</li>
      </ul>
      <p class="mb-4">We'll read stories and practice describing the characters and setting using descriptive words.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: What Happens Next? - Understanding the Plot</h3>
      <p class="mb-4">The plot is what happens in the story, the sequence of events from beginning to end. Thinking about "what happened first, next, and last" is key to understanding.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Beginning:</strong> How does the story start? What's the initial situation or problem?</li>
        <li><strong>Middle:</strong> What events unfold? What challenges do the characters face?</li>
        <li><strong>End:</strong> How does the story conclude? Is the problem solved? What happens to the characters?</li>
      </ul>
      <p class="mb-4">We'll use story maps to visually track the events and help you retell stories in your own words.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Finding the Main Idea and Details</h3>
      <p class="mb-4">Every story has a main idea – the most important message or what the story is mostly about. Details are the small pieces of information that support the main idea.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>- <strong>Main Idea:</strong> What is the story *mostly* about?
- <strong>Details:</strong> Who, what, where, when, why, how questions that give more information.</code></pre>
      <p class="mb-4">We'll practice identifying the main idea of a paragraph or a short story, and then picking out the important details that tell us more.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Making Connections and Predictions</h3>
      <p class="mb-4">Great readers don't just read the words; they think about them! You'll learn to connect stories to your own life and guess what might happen next.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Text-to-Self Connections:</strong> "This story reminds me of when..."</li>
        <li><strong>Text-to-World Connections:</strong> "This story is like something I saw on TV or learned in school."</li>
        <li><strong>Making Predictions:</strong> Using clues from the story to guess what will happen next.</li>
        <li><strong>Asking Questions:</strong> What questions do *you* have after reading the story?</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Reading Simple Stories," you'll be able to read with greater understanding, enjoy stories more deeply, and share your thoughts about books with confidence. Happy reading!</p>
    `,
  '15': `
      <h2 class="text-2xl font-bold mb-4">Nouns & Verbs: The Superheroes of Sentences!</h2>
      <p class="mb-4 text-lg">This course will introduce you to the two most important types of words in the English language: nouns (naming words) and verbs (doing words). Just like superheroes, they work together to make every sentence complete and understandable. Through fun games, interactive exercises, and simple sentence building, you'll become an expert at identifying and using nouns and verbs to make your writing and speaking clear and exciting!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is a Noun? - Naming Words!</h3>
      <p class="mb-4">A noun is a word that names a person, place, thing, or idea. Look around you right now – almost everything you see can be named with a noun!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>People:</strong> teacher, friend, boy, girl, mom, dad</li>
        <li><strong>Places:</strong> school, park, house, beach, city</li>
        <li><strong>Things:</strong> book, table, car, toy, flower, computer</li>
        <li><strong>Animals:</strong> dog, cat, bird, elephant</li>
      </ul>
      <p class="mb-4">We'll play "I Spy" with nouns and sort picture cards into different noun categories.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Common and Proper Nouns</h3>
      <p class="mb-4">Nouns can be split into two main types:</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Common Nouns:</strong> General names for people, places, or things. They are not capitalized unless they start a sentence. (e.g., <em>dog, park, girl</em>).</li>
        <li><strong>Proper Nouns:</strong> Specific names for people, places, or things. They always start with a capital letter. (e.g., <em>Buddy, Central Park, Sarah</em>).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Common Noun: boy       Proper Noun: Tom
Common Noun: city      Proper Noun: Paris
Common Noun: month     Proper Noun: December</code></pre>
      <p class="mb-4">You'll practice turning common nouns into proper nouns and vice-versa, remembering to always capitalize proper nouns!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: What is a Verb? - Doing Words!</h3>
      <p class="mb-4">A verb is a word that shows action or a state of being. Verbs tell us what the noun is doing!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Action Verbs:</strong> show something a noun can *do* (e.g., <em>run, jump, sing, read, eat</em>).</li>
        <li><strong>Being Verbs:</strong> show a state of being (e.g., <em>is, am, are, was, were</em>).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>The bird <strong>sings</strong> a song. (Action verb)
She <strong>is</strong> happy. (Being verb)</code></pre>
      <p class="mb-4">We'll play charades to act out different verbs and find verbs in short stories.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Nouns and Verbs Working Together in Sentences</h3>
      <p class="mb-4">Every complete sentence needs at least one noun (the subject) and one verb (the predicate). They are best friends!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Subject-Verb Agreement:</strong> Making sure your noun and verb work together correctly (e.g., "The cat *runs*," not "The cat *run*").</li>
        <li><strong>Building Sentences:</strong> Starting with a noun, adding a verb, and then adding more details.</li>
        <li><strong>Expanding Sentences:</strong> Using more descriptive nouns and exciting verbs to make your sentences more interesting.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Noun: The dog
Verb: barks
Sentence: The dog barks.

Noun: Sarah
Verb: reads
Sentence: Sarah reads a book.</code></pre>
      <p class="mt-6 text-lg">By the end of "Nouns & Verbs," you'll be able to confidently identify and correctly use nouns and verbs, building strong and clear sentences like a true grammar champion!</p>
    `,
  '16': `
      <h2 class="text-2xl font-bold mb-4">The Amazing Journey: Plant Life Cycle!</h2>
      <p class="mb-4 text-lg">This course will take you on an incredible adventure to explore the complete life cycle of plants. From germination to growth, flowering, and new seed production, you'll discover the magic of plant growth through captivating videos, hands-on observations, and simple experiments. Get ready to watch nature unfold!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Starting with a Seed</h3>
      <p class="mb-4">Every plant's journey usually begins with a tiny seed. But what's inside a seed, and how does it start to grow?</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>What is a Seed?:</strong> A tiny package containing a baby plant and food for it to start growing.</li>
        <li><strong>Germination:</strong> The process when a seed wakes up and starts to sprout.</li>
        <li><strong>What Seeds Need to Grow:</strong> Water, warmth, and sunlight are essential!</li>
      </ul>
      <p class="mb-4">We'll watch time-lapse videos of seeds sprouting and discuss why some seeds need to be planted in soil.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: From Sprout to Young Plant</h3>
      <p class="mb-4">Once a seed germinates, it sends out roots to hold it in the ground and a shoot towards the sky. This tiny sprout grows into a young plant.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Roots:</strong> Anchor the plant and absorb water and nutrients from the soil.</li>
        <li><strong>Stem:</strong> Supports the plant and carries water and food to the leaves.</li>
        <li><strong>Leaves:</strong> The "food factories" of the plant, where sunlight is used to make food (photosynthesis).</li>
      </ul>
      <p class="mb-4">We'll learn about the important jobs of each part of a young plant and observe how they change over time.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Flowering and Pollination</h3>
      <p class="mb-4">For many plants, the next stage is to grow beautiful flowers! Flowers have a very special job: to make new seeds.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Flowers:</strong> The reproductive part of the plant, often colorful and fragrant to attract pollinators.</li>
        <li><strong>Pollination:</strong> How pollen (a yellow powder) moves from one flower to another, often by bees, butterflies, or wind.</li>
        <li><strong>Fertilization:</strong> When pollen helps create a new seed inside the flower.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Pollinators:
- Bees
- Butterflies
- Hummingbirds
- Wind</code></pre>
      <p class="mb-4">We'll see amazing videos of bees helping flowers, and understand why pollination is so important for growing fruits and vegetables.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Fruit and Seed Dispersal - The Cycle Continues!</h3>
      <p class="mb-4">After pollination, the flower often turns into a fruit, which holds the new seeds inside. Then, these seeds need to travel to new places to grow new plants!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Fruit:</strong> Protects the seeds and often helps them get eaten and spread. (e.g., an apple contains seeds).</li>
        <li><strong>Seed Dispersal:</strong> How seeds travel (by wind, water, animals, or bursting open).</li>
        <li><strong>The Cycle Repeats:</strong> Once new seeds land in a good spot, the whole life cycle can start again!</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Plant Life Cycle," you'll understand the continuous journey of plants and appreciate how they bring beauty, food, and oxygen to our world. You'll be a true nature enthusiast!</p>
    `,
  '17': `
      <h2 class="text-2xl font-bold mb-4">Our Wonderful Community Helpers!</h2>
      <p class="mb-4 text-lg">This course will introduce you to the dedicated men and women who do important jobs every day, from putting out fires to teaching children and keeping our streets clean. You'll learn about their roles, the tools they use, and how they help all of us, fostering appreciation and understanding for the people around you!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Safety Heroes!</h3>
      <p class="mb-4">These helpers keep us safe and sound in our homes and neighborhoods.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Firefighters:</strong> What do they do? Put out fires, rescue people, and educate us about fire safety. (Tools: fire truck, hose, helmet).</li>
        <li><strong>Police Officers:</strong> What do they do? Keep laws, help people, find lost items, and make sure we're safe. (Tools: police car, badge, handcuffs).</li>
        <li><strong>Paramedics/EMTs:</strong> What do they do? Help people who are hurt or sick and take them to the hospital. (Tools: ambulance, stretcher, first-aid kit).</li>
      </ul>
      <p class="mb-4">We'll learn about calling emergency services (like 911) and how these heroes protect us.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Health and Caregivers</h3>
      <p class="mb-4">These helpers make sure we are healthy and happy!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Doctors and Nurses:</strong> What do they do? Help us when we're sick, give us check-ups, and make us feel better. (Tools: stethoscope, thermometer, bandages).</li>
        <li><strong>Dentists:</strong> What do they do? Keep our teeth strong and healthy! (Tools: toothbrush, dental mirror).</li>
        <li><strong>Veterinarians (Vets):</strong> What do they do? Take care of our beloved pets and other animals when they are sick. (Tools: animal-friendly stethoscopes, pet toys).</li>
      </ul>
      <p class="mb-4">We'll discuss why it's important to visit these helpers regularly and how they comfort us.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Education and Community Builders</h3>
      <p class="mb-4">These helpers teach us new things and build a strong, smart community.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Teachers:</strong> What do they do? Help us learn to read, write, and do math at school. (Tools: books, whiteboard, kindness!).</li>
        <li><strong>Librarians:</strong> What do they do? Help us find wonderful books and learn about new topics at the library. (Tools: books, computers, quiet voices).</li>
        <li><strong>Construction Workers:</strong> What do they do? Build our homes, schools, roads, and bridges! (Tools: hard hats, hammers, diggers).</li>
      </ul>
      <p class="mb-4">We'll talk about how these helpers make our learning environment and living spaces better.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Everyday Essential Helpers</h3>
      <p class="mb-4">These are the helpers who ensure our daily lives run smoothly and keep our surroundings pleasant.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Postal Workers:</strong> What do they do? Deliver letters and packages to our homes. (Tools: mailbag, truck).</li>
        <li><strong>Waste Collectors:</strong> What do they do? Pick up our trash and recycling to keep our neighborhoods clean. (Tools: garbage truck, gloves).</li>
        <li><strong>Farmers:</strong> What do they do? Grow our food like fruits, vegetables, and raise animals. (Tools: tractors, seeds, caring hands).</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Our Wonderful Community Helpers," you'll have a deep appreciation for all the people who work tirelessly to make our communities great. You'll see everyday heroes all around you!</p>
    `,
  '18': `
      <h2 class="text-2xl font-bold mb-4">Multiplication Facts (0-10): Become a Times Table Master!</h2>
      <p class="mb-4 text-lg">Welcome, Grade 3 math wizards, to "Multiplication Facts (0-10)"! Learning your times tables is like gaining a superpower in math – it makes so many other calculations faster and easier. This course is dedicated to helping you memorize and confidently apply all multiplication facts from 0x0 up to 10x10. Through engaging songs, interactive games, clever tricks, and plenty of practice, you'll become a multiplication master in no time!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is Multiplication? (Review)</h3>
      <p class="mb-4">Before we dive into memorizing, let's make sure we understand *what* multiplication actually is. It's a quick way to do repeated addition!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Repeated Addition:</strong> 3 + 3 + 3 + 3 = 12 is the same as 4 groups of 3, or 4 x 3 = 12.</li>
        <li><strong>Arrays:</strong> Arranging objects in rows and columns helps visualize multiplication.</li>
        <li><strong>Factors and Product:</strong> In 4 x 3 = 12, 4 and 3 are the factors, and 12 is the product.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>3 groups of 5 apples = 5 + 5 + 5 = 15 apples
Or, more simply: 3 x 5 = 15 apples</code></pre>
      <p class="mb-4">Understanding the concept makes memorization more meaningful!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Easy Facts (0, 1, 2, 5, 10)</h3>
      <p class="mb-4">Let's start with the easiest times tables! These have simple rules that make them quick to learn.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Multiply by 0:</strong> Any number multiplied by 0 is always 0. (e.g., 7 x 0 = 0).</li>
        <li><strong>Multiply by 1:</strong> Any number multiplied by 1 is itself. (e.g., 9 x 1 = 9).</li>
        <li><strong>Multiply by 2:</strong> This is like doubling a number. (e.g., 2 x 6 = 12, which is 6 + 6).</li>
        <li><strong>Multiply by 5:</strong> Count by 5s! The product always ends in 0 or 5. (e.g., 5 x 4 = 20).</li>
        <li><strong>Multiply by 10:</strong> Just add a zero to the end of the number! (e.g., 10 x 7 = 70).</li>
      </ul>
      <p class="mb-4">We'll use fun tricks and practice games to master these facts quickly.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: The Tricky Facts (3, 4, 6, 7, 8, 9)</h3>
      <p class="mb-4">These facts require a bit more practice, but we have some great strategies to help you conquer them!</p>

      <h4 class="text-lg font-medium mb-2">Strategies for "Tricky" Facts:</h4>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Skip Counting:</strong> Practice counting by 3s, 4s, 6s, etc. (e.g., 3, 6, 9, 12...).</li>
        <li><strong>Commutative Property:</strong> Remember that 3 x 4 is the same as 4 x 3! This cuts down on memorization.</li>
        <li><strong>Break Apart Numbers:</strong> For 7 x 8, think of it as (5 x 8) + (2 x 8) = 40 + 16 = 56.</li>
        <li><strong>Nifty Nines Trick:</strong> Use your fingers to easily calculate the 9s times table!</li>
      </ul>
      <p class="mb-4">We'll focus on one fact family at a time, using flashcards, worksheets, and online quizzes.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Application and Speed Practice</h3>
      <p class="mb-4">Once you know your facts, it's time to use them quickly and accurately!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Speed Drills:</strong> Short, timed practices to improve recall speed.</li>
        <li><strong>Multiplication Word Problems:</strong> Applying multiplication to solve real-life scenarios.</li>
        <li><strong>Introduction to Division:</strong> Understanding how multiplication helps with division (fact families again!).</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Multiplication Facts (0-10)," you'll have all your times tables committed to memory, making you a confident and capable mathematician, ready for more advanced math concepts!</p>
    `,
  '19': `
      <h2 class="text-2xl font-bold mb-4">Telling Time & Counting Money: Essential Life Skills!</h2>
      <p class="mb-4 text-lg">This course will cover telling time to the nearest minute, counting coins and bills, and even making change, all through interactive lessons and real-world scenarios!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Understanding Time - Clocks and Calendars</h3>
      <p class="mb-4">Time helps us organize our day, week, and year. Let's start with the basics of how we measure it.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Analog Clocks:</strong> Learning about the hour hand (short) and minute hand (long).</li>
        <li><strong>Digital Clocks:</strong> Reading time displayed with numbers.</li>
        <li><strong>Hours, Minutes, Seconds:</strong> How they relate (60 minutes in an hour, 60 seconds in a minute).</li>
        <li><strong>AM and PM:</strong> Understanding morning and afternoon/evening.</li>
      </ul>
      <p class="mb-4">We'll use virtual clocks and practice telling time to the hour and half-hour.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Telling Time to the Nearest Minute</h3>
      <p class="mb-4">Now it's time to get precise! You'll learn how to read the minute hand when it points to any mark on the clock face.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Counting by Fives:</strong> The big numbers on the clock (1, 2, 3...) represent minutes in groups of five.</li>
        <li><strong>Individual Minute Marks:</strong> Counting the tiny marks between the big numbers to find the exact minute.</li>
        <li><strong>"To the Hour" vs. "Past the Hour":</strong> Understanding concepts like "quarter past" and "quarter to."</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example: Minute hand on the '3' is 15 minutes past.
Minute hand on the '9' is 15 minutes to the next hour.</code></pre>
      <p class="mb-4">Lots of practice with interactive clocks will help you master this skill.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Counting Money - Coins</h3>
      <p class="mb-4">Money is what we use to buy things. In this module, we'll learn about different coins and their values.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Penny:</strong> 1 cent (brown).</li>
        <li><strong>Nickel:</strong> 5 cents.</li>
        <li><strong>Dime:</strong> 10 cents.</li>
        <li><strong>Quarter:</strong> 25 cents.</li>
      </ul>
      <p class="mb-4">We'll practice counting mixed sets of coins, using strategies like counting the largest value coins first.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Counting Money - Bills & Making Change</h3>
      <p class="mb-4">Beyond coins, we use paper money called bills. We'll also learn the important skill of making change.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Dollar Bills:</strong> $1, $5, $10, $20 bills and their values.</li>
        <li><strong>Counting Bills and Coins Together:</strong> Adding up a combination of paper money and coins.</li>
        <li><strong>Making Change:</strong> If something costs $3 and you pay with a $5 bill, how much change do you get back?</li>
        <li><strong>Real-World Shopping Scenarios:</strong> Practicing buying items and calculating total costs.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Telling Time & Counting Money," you'll be confident in reading any clock, counting any amount of money, and making smart financial decisions. These skills will serve you well every day!</p>
    `,
  '20': `
      <h2 class="text-2xl font-bold mb-4">Paragraph Writing Basics: Crafting Your Ideas!</h2>
      <p class="mb-4 text-lg">A paragraph is like a mini-story or a mini-essay, where all the sentences work together to talk about one main idea. Learning to write clear and organized paragraphs is a super important skill for sharing your thoughts in school and beyond. This course will teach you the essential parts of a paragraph – from the topic sentence to supporting details and a strong conclusion – through simple steps, fun examples, and plenty of practice!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is a Paragraph?</h3>
      <p class="mb-4">Think of a paragraph as a group of sentences that all stick together because they're talking about the same thing. It's like a small team of sentences working towards one goal!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>One Main Idea:</strong> All sentences in a paragraph should focus on one central topic.</li>
        <li><strong>Indentation:</strong> The first line of a new paragraph usually starts a little bit in from the margin (indented).</li>
        <li><strong>Clarity:</strong> Good paragraphs are easy to read and understand.</li>
      </ul>
      <p class="mb-4">We'll look at examples of good and not-so-good paragraphs to see the difference.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: The Topic Sentence - Your Paragraph's Main Idea</h3>
      <p class="mb-4">The topic sentence is the most important sentence in your paragraph! It tells the reader exactly what your paragraph will be about. Think of it as the paragraph's "boss."</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Location:</strong> Usually the first sentence of the paragraph.</li>
        <li><strong>Purpose:</strong> Introduces the main subject and sometimes your opinion about it.</li>
        <li><strong>Clear and Concise:</strong> Should be easy to understand and not too long.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example Topic Sentences:
- "Dogs make wonderful pets."
- "My favorite season is summer."
- "Recycling is important for our planet."</code></pre>
      <p class="mb-4">We'll practice writing strong topic sentences for different subjects.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Supporting Details - Making Your Idea Stronger</h3>
      <p class="mb-4">Once you have a topic sentence, you need to add supporting details. These are sentences that give more information, examples, or reasons that explain your main idea.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Give Examples:</strong> If your topic is "Dogs make wonderful pets," you might give examples of what dogs do.</li>
        <li><strong>Add Descriptions:</strong> Describe things related to your topic.</li>
        <li><strong>Provide Reasons:</strong> Explain *why* your main idea is true.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Topic Sentence: Dogs make wonderful pets.
Supporting Detail 1: They are very loyal and always happy to see you.
Supporting Detail 2: Dogs can learn many tricks, like sitting and staying.
Supporting Detail 3: They love to play and go for walks.</code></pre>
      <p class="mb-4">We'll learn to brainstorm ideas and organize them into a logical flow.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: The Concluding Sentence & Putting It All Together</h3>
      <p class="mb-4">Every good paragraph needs a strong ending! The concluding sentence wraps up your thoughts and reminds the reader of your main idea.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Restate Topic:</strong> Say the main idea in a new way.</li>
        <li><strong>Summarize:</strong> Briefly mention the most important details.</li>
        <li><strong>Offer a Final Thought:</strong> End with a feeling or a moral.</li>
      </ul>
      <p class="mb-4">Example Concluding Sentence (for "Dogs make wonderful pets"): "For these reasons, dogs truly are the best companions."</p>
      <p class="mt-6 text-lg">By the end of "Paragraph Writing Basics," you'll be able to confidently plan, write, and revise your own coherent paragraphs, making you a much stronger communicator in all your writing endeavors!</p>
    `,
  '21': `
      <h2 class="text-2xl font-bold mb-4">Adjectives & Adverbs: Adding Sparkle to Your Sentences!</h2>
      <p class="mb-4 text-lg">Are you ready to make your writing sing, dance, and paint incredible pictures in the reader's mind? Adjectives and adverbs are the secret ingredients that add color, detail, and excitement to your sentences. This course will teach you how to use these descriptive words to paint vivid pictures, express actions precisely, and transform simple sentences into engaging stories. Get ready to sprinkle some magic into your language!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is an Adjective? - Describing Nouns!</h3>
      <p class="mb-4">An adjective is a word that describes a noun or a pronoun. It tells us *what kind*, *how many*, or *which one*.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>What Kind?:</strong> (e.g., <em>red</em> car, <em>tall</em> tree, <em>happy</em> child)</li>
        <li><strong>How Many?:</strong> (e.g., <em>two</em> cats, <em>many</em> books, <em>some</em> cookies)</li>
        <li><strong>Which One?:</strong> (e.g., <em>this</em> pencil, <em>that</em> house, <em>every</em> student)</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Simple: I saw a dog.
With Adjective: I saw a <strong>fluffy</strong> dog. (describes what kind of dog)

Simple: She ate cookies.
With Adjective: She ate <strong>three delicious</strong> cookies. (describes how many and what kind of cookies)</code></pre>
      <p class="mb-4">We'll practice finding adjectives in sentences and adding them to make sentences more interesting.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Using Adjectives Effectively</h3>
      <p class="mb-4">Knowing what an adjective is is one thing; using it well is another! We'll learn how to choose the best adjectives.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Sensory Adjectives:</strong> Using words that appeal to sight, sound, smell, taste, and touch (e.g., <em>sparkling</em>, <em>noisy</em>, <em>sweet</em>).</li>
        <li><strong>Order of Adjectives:</strong> Sometimes adjectives have a specific order (e.g., <em>a large, red, old car</em>).</li>
        <li><strong>Comparatives and Superlatives:</strong> Comparing things (e.g., <em>taller, tallest; faster, fastest</em>).</li>
      </ul>
      <p class="mb-4">You'll transform plain sentences into vivid descriptions using a powerful vocabulary of adjectives.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: What is an Adverb? - Describing Verbs and More!</h3>
      <p class="mb-4">An adverb is a word that describes a verb, an adjective, or another adverb. Adverbs tell us *how*, *when*, *where*, or *how often*.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>How?:</strong> (e.g., The boy ran <em>quickly</em>. She sang <em>beautifully</em>.)</li>
        <li><strong>When?:</strong> (e.g., He arrived <em>early</em>. I will go <em>tomorrow</em>.)</li>
        <li><strong>Where?:</strong> (e.g., Sit <em>here</em>. Look <em>up</em>.)</li>
        <li><strong>How Often?:</strong> (e.g., I <em>always</em> brush my teeth. She <em>sometimes</em> reads.)</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Simple: The girl walked.
With Adverb: The girl walked <strong>slowly</strong>. (describes *how* she walked)

Simple: He is happy.
With Adverb: He is <strong>very</strong> happy. (describes *how* happy)</code></pre>
      <p class="mb-4">Many adverbs end in '-ly', but not all! We'll learn to spot them in action.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Combining Adjectives and Adverbs for Dynamic Writing</h3>
      <p class="mb-4">The real fun begins when you combine adjectives and adverbs to create rich, detailed sentences!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Sentence Expansion:</strong> Take a basic sentence and add both adjectives and adverbs to make it more descriptive.</li>
        <li><strong>Story Writing:</strong> Practice writing short paragraphs where you consciously include a variety of adjectives and adverbs.</li>
        <li><strong>Identifying Underused Words:</strong> Learning to replace weak adjectives and adverbs with stronger, more impactful ones.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Basic: The dog ran.
Better: The <strong>small</strong> dog ran <strong>quickly</strong>.
Best: The <strong>tiny, playful</strong> dog ran <strong>very quickly</strong> across the <strong>green</strong> field.</code></pre>
      <p class="mt-6 text-lg">By the end of "Adjectives & Adverbs," you'll have a powerful command over these descriptive words, enabling you to write and speak with greater precision, clarity, and imaginative flair. Your stories will never be boring again!</p>
    `,
  '22': `
      <h2 class="text-2xl font-bold mb-4">States of Matter: Exploring Solids, Liquids, and Gases!</h2>
      <p class="mb-4 text-lg">Everything around us, from the chair you're sitting on to the air you're breathing, is made of "matter." But matter can exist in different forms! This course will take you on an exciting journey to explore the three main states of matter – solids, liquids, and gases – and understand their unique properties. Through fun demonstrations, simple experiments, and engaging videos, you'll discover how matter can change from one state to another and how it behaves in our world!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is Matter?</h3>
      <p class="mb-4">Matter is anything that has mass (takes up space) and takes up space (has volume). Basically, if you can touch it, see it, or feel it, it's matter! Even air is matter, even though we can't always see it.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Mass:</strong> How much "stuff" is in an object.</li>
        <li><strong>Volume:</strong> How much space an object takes up.</li>
        <li><strong>Particles:</strong> All matter is made up of tiny, tiny pieces called particles.</li>
      </ul>
      <p class="mb-4">We'll discuss how matter is everywhere and how we can measure its properties.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Solids - Keeping Their Shape</h3>
      <p class="mb-4">A solid is a state of matter that has a definite shape and a definite volume. The particles in a solid are packed very closely together and vibrate in place.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Definite Shape:</strong> A solid keeps its shape unless you break or cut it. (e.g., a block of ice, a rock, a chair).</li>
        <li><strong>Definite Volume:</strong> It takes up the same amount of space.</li>
        <li><strong>Particles:</strong> Very close, orderly, and only vibrate.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples of Solids:
- Ice cubes
- Wooden table
- Pencil
- Diamond</code></pre>
      <p class="mb-4">We'll observe various solids and discuss why they hold their shape so well.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Liquids - Taking the Shape of Their Container</h3>
      <p class="mb-4">A liquid is a state of matter that has a definite volume but takes the shape of its container. The particles in a liquid are close together but can slide past each other.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>No Definite Shape:</strong> A liquid flows and takes the shape of the cup or bottle it's in. (e.g., water, juice, milk).</li>
        <li><strong>Definite Volume:</strong> It still takes up the same amount of space, even if its shape changes.</li>
        <li><strong>Particles:</strong> Close, but move freely and slide past each other.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples of Liquids:
- Water
- Oil
- Honey
- Juice</code></pre>
      <p class="mb-4">We'll pour liquids into different shaped containers and observe how they adapt.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Gases - Filling Their Container</h3>
      <p class="mb-4">A gas is a state of matter that has no definite shape and no definite volume. It spreads out to fill whatever container it is in. The particles in a gas are very far apart and move around rapidly.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>No Definite Shape:</strong> A gas has no shape of its own. (e.g., air, steam, helium in a balloon).</li>
        <li><strong>No Definite Volume:</strong> It expands to fill the entire container.</li>
        <li><strong>Particles:</strong> Far apart, move quickly and randomly.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples of Gases:
- Air
- Oxygen
- Steam (water vapor)
- Helium</code></pre>
      <p class="mb-4">We'll do simple experiments with balloons and air to demonstrate the properties of gases.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 5: Changing States of Matter</h3>
      <p class="mb-4">Matter can change from one state to another! This usually happens when you add or take away heat.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Melting:</strong> Solid to liquid (e.g., ice to water).</li>
        <li><strong>Freezing:</strong> Liquid to solid (e.g., water to ice).</li>
        <li><strong>Evaporation:</strong> Liquid to gas (e.g., water becoming steam).</li>
        <li><strong>Condensation:</strong> Gas to liquid (e.g., steam turning into water droplets on a cold glass).</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "States of Matter," you'll understand that everything is made of particles that behave differently depending on how much energy they have, making you a keen observer of the physical world!</p>
    `,
  '23': `
      <h2 class="text-2xl font-bold mb-4">Countries & Continents: Your Passport to the World!</h2>
      <p class="mb-4 text-lg">Are you ready for an amazing journey around our beautiful planet Earth? This course will be your passport to discovering the seven large landmasses called continents, and some of the fascinating countries within them. You'll learn to identify them on a map, discover unique facts about different cultures, and develop a global understanding. Get ready to expand your world!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is a Continent?</h3>
      <p class="mb-4">A continent is a very large landmass on Earth. There are seven of them! Think of them as the biggest pieces of a giant puzzle that make up our planet.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Largest to Smallest:</strong> Asia, Africa, North America, South America, Antarctica, Europe, Australia.</li>
        <li><strong>Oceans:</strong> The huge bodies of water that separate the continents.</li>
        <li><strong>Globe vs. Map:</strong> Understanding how to view the world in 3D (globe) and 2D (map).</li>
      </ul>
      <p class="mb-4">We'll use animated maps to show the location and size of each continent.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: North America & South America</h3>
      <p class="mb-4">Let's start close to home for many of us, and then travel south!</p>

      <h4 class="text-lg font-medium mb-2">North America:</h4>
      <p class="mb-2">This continent includes countries like Canada, the United States, and Mexico.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>United States:</strong> Capital is Washington, D.C. Famous for landmarks like the Statue of Liberty.</li>
        <li><strong>Canada:</strong> Capital is Ottawa. Known for its vast forests and maple syrup.</li>
        <li><strong>Mexico:</strong> Capital is Mexico City. Rich in ancient history and vibrant culture.</li>
      </ul>

      <h4 class="text-lg font-medium mb-2">South America:</h4>
      <p class="mb-2">A continent known for its incredible rainforests, mountains, and diverse cultures.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Brazil:</strong> Capital is Brasília. Home to the Amazon rainforest and lively carnivals.</li>
        <li><strong>Argentina:</strong> Capital is Buenos Aires. Famous for tango dancing and delicious beef.</li>
        <li><strong>Peru:</strong> Capital is Lima. Ancient history with sites like Machu Picchu.</li>
      </ul>
      <p class="mb-4">We'll learn fun facts about the animals (like jaguars and llamas!) and geographical features of these continents.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Europe & Asia</h3>
      <p class="mb-4">These two continents share a large landmass but are vastly different in cultures and landscapes.</p>

      <h4 class="text-lg font-medium mb-2">Europe:</h4>
      <p class="mb-2">Known for its many countries, historical cities, and diverse languages.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>France:</strong> Capital is Paris. Famous for the Eiffel Tower and delicious pastries.</li>
        <li><strong>Italy:</strong> Capital is Rome. Known for ancient ruins, pizza, and pasta.</li>
        <li><strong>United Kingdom:</strong> Capital is London. Home to Big Ben and Buckingham Palace.</li>
        <li><strong>Germany:</strong> Capital is Berlin. Famous for its history and engineering.</li>
        <li><strong>Spain:</strong> Capital is Madrid. Known for its art and vibrant traditions.</li>
        <li><strong>Russia:</strong> Capital is Moscow.</li>
      </ul>

      <h4 class="text-lg font-medium mb-2">Asia:</h4>
      <p class="mb-2">The largest continent, with the most people, and home to incredible natural wonders.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>China:</strong> Capital is Beijing. Home of the Great Wall and pandas.</li>
        <li><strong>India:</strong> Capital is New Delhi. Famous for its vibrant festivals and diverse spices.</li>
        <li><strong>Japan:</strong> Capital is Tokyo. Known for its cherry blossoms and advanced technology.</li>
        <li><strong>South Korea:</strong> Capital is Seoul. A hub of modern culture and innovation.</li>
        <li><strong>Thailand:</strong> Capital is Bangkok. Famous for its rich history and beautiful temples.</li>
      </ul>
      <p class="mb-4">We'll identify these countries on a map and learn about some of their unique traditions.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Africa, Australia, & Antarctica</h3>
      <p class="mb-4">Completing our world tour with continents of vast deserts, unique wildlife, and icy extremes!</p>

      <h4 class="text-lg font-medium mb-2">Africa:</h4>
      <p class="mb-2">The second-largest continent, famous for its wildlife, deserts, and ancient civilizations.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Egypt:</strong> Capital is Cairo. Home of the Pyramids and the Sphinx.</li>
        <li><strong>South Africa:</strong> Capital is Pretoria (administrative). Known for safaris and diverse landscapes.</li>
        <li><strong>Kenya:</strong> Capital is Nairobi. Famous for its wildlife reserves and Mount Kilimanjaro.</li>
      </ul>

      <h4 class="text-lg font-medium mb-2">Australia:</h4>
      <p class="mb-2">Often called an "island continent," famous for unique animals.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Australia:</strong> Capital is Canberra. Home to kangaroos, koalas, and the Great Barrier Reef.</li>
        <li><strong>New Zealand:</strong> Capital is Wellington. Known for its stunning natural beauty and Māori culture.</li>
      </ul>

      <h4 class="text-lg font-medium mb-2">Antarctica:</h4>
      <p class="mb-2">The coldest continent, covered in ice, and home to penguins and scientists.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li>No countries, but many research stations!</li>
        <li>Home to penguins, seals, and very cold weather.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Countries & Continents," you'll be a world-savvy student, able to navigate a map and appreciate the incredible diversity of our global home!</p>
    `,
  '24': `
      <h2 class="text-2xl font-bold mb-4">Long Division Made Easy: Conquering Multi-Digit Division!</h2>
      <p class="mb-4 text-lg">Long division might look challenging at first, but it's just a step-by-step method for breaking big numbers into equal groups. This course will guide you through each stage of long division with multi-digit numbers, using clear explanations, memorable acronyms, and plenty of practice problems. Get ready to conquer long division and boost your confidence in solving complex math problems!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Reviewing Division Basics</h3>
      <p class="mb-4">Before we tackle "long" division, let's refresh our memory on simple division concepts.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Division as Sharing:</strong> Splitting a total into equal groups.</li>
        <li><strong>Parts of a Division Problem:</strong>
          <ul>
            <li><strong>Dividend:</strong> The number being divided (e.g., 12 in 12 ÷ 3).</li>
            <li><strong>Divisor:</strong> The number you are dividing by (e.g., 3 in 12 ÷ 3).</li>
            <li><strong>Quotient:</strong> The answer to a division problem (e.g., 4 in 12 ÷ 3 = 4).</li>
            <li><strong>Remainder:</strong> Any amount left over after dividing (e.g., 1 in 13 ÷ 3 = 4 R 1).</li>
          </ul>
        </li>
        <li><strong>Fact Families:</strong> How multiplication facts help with division (e.g., 3 x 4 = 12, so 12 ÷ 3 = 4).</li>
      </ul>
      <p class="mb-4">We'll use simple examples to ensure these terms and concepts are clear.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: The Steps of Long Division - "Does McDonald's Sell Burgers?"</h3>
      <p class="mb-4">Long division has a clear sequence of steps. We'll use a helpful acronym to remember them: **D**ivide, **M**ultiply, **S**ubtract, **B**ring down (and then **R**epeat or Remainder!).</p>

      <h4 class="text-lg font-medium mb-2">Let's look at an example: 84 ÷ 4</h4>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Step 1: <strong>Divide</strong> (Does)
  How many 4s go into 8? (8 ÷ 4 = 2)
  Write 2 above the 8.

Step 2: <strong>Multiply</strong> (McDonald's)
  Multiply the number you just wrote (2) by the divisor (4). (2 x 4 = 8)
  Write 8 under the 8.

Step 3: <strong>Subtract</strong> (Sell)
  Subtract the number you just wrote (8) from the number above it (8). (8 - 8 = 0)
  Write 0 below.

Step 4: <strong>Bring Down</strong> (Burgers)
  Bring down the next digit from the dividend (4).
  Now you have 04, or just 4.

Step 5: <strong>Repeat (or Remainder)</strong>
  Now we start again with our new number (4).
  <strong>Divide:</strong> How many 4s go into 4? (4 ÷ 4 = 1)
  Write 1 next to the 2 (so your quotient starts with 21).
  <strong>Multiply:</strong> (1 x 4 = 4)
  Write 4 under the 4.
  <strong>Subtract:</strong> (4 - 4 = 0)
  Write 0 below.
  <strong>Bring Down:</strong> No more digits to bring down!

Our answer (quotient) is 21 with a remainder of 0.
So, 84 ÷ 4 = 21.</code></pre>
      <p class="mb-4">We'll practice this process with single-digit divisors until you feel confident.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Long Division with Remainders</h3>
      <p class="mb-4">Sometimes, numbers don't divide perfectly, and you'll have a remainder. This is perfectly normal!</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example: 85 ÷ 4

Following the steps (Does McDonald's Sell Burgers?):
...
When you get to the last "Subtract" step, if you have a number left over that is smaller than your divisor, that's your Remainder!

In 85 ÷ 4, the steps will lead you to a quotient of 21 with a remainder of 1.
So, 85 ÷ 4 = 21 R 1.</code></pre>
      <p class="mb-4">You'll learn how to write remainders correctly and what they mean in real-world problems.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Two-Digit Divisors (Introduction) & Word Problems</h3>
      <p class="mb-4">As you become a pro with single-digit divisors, we'll introduce the concept of dividing by two-digit numbers, which uses the same steps but requires a bit more estimation.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Estimation:</strong> Rounding numbers to make it easier to guess how many times the divisor goes into the dividend.</li>
        <li><strong>Word Problems:</strong> Applying long division to solve real-life scenarios, like sharing a large number of items among many people.</li>
        <li><strong>Checking Your Work:</strong> Using multiplication to check if your division answer is correct (Quotient x Divisor + Remainder = Dividend).</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Long Division Made Easy," you'll have the skills and confidence to tackle any long division problem, becoming a formidable force in Grade 4 mathematics!</p>
    `,
  '25': `
      <h2 class="text-2xl font-bold mb-4">Geometry: Angles & Lines - The Building Blocks of Shapes!</h2>
      <p class="mb-4 text-lg">Geometry is the study of shapes, sizes, positions, and properties of objects in space. It's all around us – in buildings, art, nature, and even your video games! This course will introduce you to the fundamental building blocks of geometry: points, lines, and various types of angles. Through visual examples, hands-on activities, and drawing exercises, you'll learn to identify and understand these basic concepts, preparing you for more complex geometric explorations!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Points, Lines, Line Segments, and Rays</h3>
      <p class="mb-4">Let's start with the absolute basics. Everything in geometry is built from these simple elements.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Point:</strong> A specific location in space. It has no size, just position. (Represented by a dot, e.g., Point A).</li>
        <li><strong>Line:</strong> A perfectly straight path that goes on forever in two opposite directions. It has no thickness. (Represented by arrows on both ends).</li>
        <li><strong>Line Segment:</strong> A part of a line with two endpoints. It has a definite start and end. (e.g., Segment AB).</li>
        <li><strong>Ray:</strong> A part of a line that has one endpoint and goes on forever in one direction. (Represented by an arrow on one end).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>.A  (Point A)
<----->  (Line)
A-------B (Line Segment AB)
A-----> (Ray AB)</code></pre>
      <p class="mb-4">We'll practice drawing and labeling these different components.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Types of Lines - Parallel, Intersecting, and Perpendicular</h3>
      <p class="mb-4">Lines can interact with each other in different ways. Understanding these relationships is key to describing shapes.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Parallel Lines:</strong> Two lines that are always the same distance apart and will never ever meet, no matter how far they extend. (Think of train tracks).</li>
        <li><strong>Intersecting Lines:</strong> Two lines that cross each other at one point.</li>
        <li><strong>Perpendicular Lines:</strong> A special type of intersecting lines that cross to form a "square corner" or a right angle (90 degrees). (Think of a perfect cross or the corner of a room).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>// Parallel Lines:
-----
-----

// Intersecting Lines:
\ /
 X
/ \

// Perpendicular Lines:
 |
-- --
 |</code></pre>
      <p class="mb-4">We'll identify examples of these lines in shapes and in the real world around us.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: What is an Angle?</h3>
      <p class="mb-4">An angle is formed when two rays share a common endpoint. That endpoint is called the "vertex," and the two rays are called the "sides" or "arms" of the angle.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Vertex:</strong> The point where the two rays meet (the "corner").</li>
        <li><strong>Rays/Sides:</strong> The two lines that form the angle.</li>
        <li><strong>Measuring Angles:</strong> Angles are measured in degrees (using a tool called a protractor, which we'll briefly introduce).</li>
      </ul>
      <p class="mb-4">We'll use arms and body movements to demonstrate different angle openings.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Types of Angles - Right, Acute, and Obtuse</h3>
      <p class="mb-4">Angles come in different "sizes" or openings. Knowing these types helps us describe shapes more accurately.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Right Angle:</strong> Measures exactly 90 degrees. It looks like a perfect square corner. (Think of the corner of a book).</li>
        <li><strong>Acute Angle:</strong> Measures less than 90 degrees. It's "cute" and small! (Think of a bird's beak).</li>
        <li><strong>Obtuse Angle:</strong> Measures more than 90 degrees but less than 180 degrees. It's wide open! (Think of an open book).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  L  (Right Angle)
  <  (Acute Angle)
  >  (Obtuse Angle - opened wider)</code></pre>
      <p class="mt-6 text-lg">By the end of "Geometry: Angles & Lines," you'll have a strong grasp of the foundational concepts of geometry, enabling you to better understand and describe the shapes and structures in the world around you. You'll be seeing lines and angles everywhere!</p>
    `,
  '26': `
      <h2 class="text-2xl font-bold mb-4">Understanding Main Idea & Details: Becoming a Super Reader!</h2>
      <p class="mb-4 text-lg">When you read, it's not just about understanding every single word; it's about figuring out the most important message and the smaller facts that support it. This course will teach you strategies to identify the main idea of any text and spot the key supporting details. Through engaging stories, informative articles, and practical exercises, you'll boost your reading comprehension and become a much smarter, more efficient reader!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is the Main Idea?</h3>
      <p class="mb-4">The main idea is the central point or most important message an author wants to convey. It's what the text is *mostly* about. Think of it like the umbrella that covers all the other information.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Key Question:</strong> "What is the author trying to tell me?" or "What is the topic of this paragraph/text?"</li>
        <li><strong>Often Stated:</strong> Sometimes the main idea is clearly written in a sentence (the topic sentence, often at the beginning or end).</li>
        <li><strong>Implied Main Idea:</strong> Sometimes you have to figure it out by looking at all the details.</li>
      </ul>
      <p class="mb-4">We'll start with short paragraphs where the main idea is easy to spot.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Identifying Supporting Details</h3>
      <p class="mb-4">Supporting details are the facts, examples, reasons, or descriptions that explain, prove, or elaborate on the main idea. They give more information about it.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Answer "Who, What, Where, When, Why, How":</strong> Details often answer these questions about the main idea.</li>
        <li><strong>Provide Evidence:</strong> They give examples or evidence to back up the main point.</li>
        <li><strong>Describe:</strong> They help you visualize or understand the main idea better.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Main Idea: Dogs make wonderful pets.
Supporting Detail 1: They are very loyal.
Supporting Detail 2: Dogs can learn many tricks.
Supporting Detail 3: They love to play.</code></pre>
      <p class="mb-4">You'll practice reading a text and listing all the important details that relate to the main idea.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Strategies for Finding Main Idea & Details</h3>
      <p class="mb-4">We'll equip you with a toolkit of strategies to confidently find the main idea and details in any text.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Look at Titles and Headings:</strong> They often give clues about the main topic.</li>
        <li><strong>Read the First and Last Sentences:</strong> Often, the topic sentence is found here.</li>
        <li><strong>Look for Repeated Words:</strong> Words that are repeated often are usually important to the main idea.</li>
        <li><strong>Summarize in Your Own Words:</strong> If you can explain what the paragraph is about in one sentence, that's likely the main idea.</li>
      </ul>
      <p class="mb-4">We'll work through examples together, applying each strategy to different types of texts.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Practice with Various Texts</h3>
      <p class="mb-4">To become a true expert, you need to practice! This module provides opportunities to apply your skills to a range of materials.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Informational Texts:</strong> Articles about science, history, or animals.</li>
        <li><strong>Narrative Texts:</strong> Short stories and excerpts from books.</li>
        <li><strong>Reading Comprehension Quizzes:</strong> Questions that test your ability to find the main idea and details.</li>
        <li><strong>Graphic Organizers:</strong> Using charts to visually organize the main idea and its supporting details.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Understanding Main Idea & Details," you'll be able to read with purpose, grasp the core message of any text, and recall important information, making you a powerful and discerning reader!</p>
    `,
  '27': `
      <h2 class="text-2xl font-bold mb-4">Writing Persuasive Paragraphs: Convince and Influence!</h2>
      <p class="mb-4 text-lg">Have you ever wanted to convince someone to agree with your idea, or explain why your opinion is the best? Persuasive writing is the art of doing just that! This course will teach you how to construct strong, convincing paragraphs that present your point of view clearly and support it with good reasons. Get ready to master the power of persuasion and express your ideas effectively!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is Persuasive Writing?</h3>
      <p class="mb-4">Persuasive writing tries to convince the reader to believe or do something. It's used in many places, like advertisements, speeches, and even when you try to convince your parents for an extra cookie!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Purpose:</strong> To influence, convince, or make someone agree with your stance.</li>
        <li><strong>Opinion + Reasons:</strong> You state your opinion and back it up with evidence.</li>
        <li><strong>Audience:</strong> Thinking about who you are trying to convince helps you choose the best arguments.</li>
      </ul>
      <p class="mb-4">We'll look at examples of everyday persuasion and analyze what makes them effective.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Crafting a Strong Opinion Statement (Topic Sentence)</h3>
      <p class="mb-4">Just like in any paragraph, a persuasive paragraph needs a clear topic sentence. In persuasive writing, this is your "opinion statement" or "claim."</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Clear Stance:</strong> Your opinion statement should make it obvious what side you are on.</li>
        <li><strong>Appears Early:</strong> Usually the first sentence of your paragraph.</li>
        <li><strong>Focuses the Argument:</strong> Tells the reader exactly what you will try to convince them of.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example Opinion Statements:
- "School uniforms should be mandatory for all students."
- "Recess time should be longer to improve student focus."
- "Eating vegetables is the most important part of a healthy diet."</code></pre>
      <p class="mb-4">We'll brainstorm opinions on various topics and practice turning them into strong topic sentences.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Providing Convincing Reasons and Evidence (Supporting Details)</h3>
      <p class="mb-4">An opinion is just an opinion until you back it up with good reasons! These are your supporting details.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Logical Reasons:</strong> Think of 2-3 strong reasons why your opinion is true.</li>
        <li><strong>Facts/Examples:</strong> Can you provide any facts, examples, or stories that support your reasons?</li>
        <li><strong>Elaboration:</strong> Explain *how* your details connect to your topic sentence and overall thesis.</li>
        <li><strong>Transition Words:</strong> Use words like "first," "next," "in addition," "for example," "consequently" to connect your ideas smoothly.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Opinion: Eating vegetables is the most important part of a healthy diet.
Reason 1: Vegetables provide essential vitamins and minerals. (Detail: "For example, carrots give us Vitamin A for good eyesight.")
Reason 2: They are full of fiber, which helps our bodies digest food. (Detail: "Eating lots of broccoli can keep your stomach happy.")</code></pre>
      <p class="mb-4">You'll learn to distinguish between strong and weak reasons, and how to make your arguments impactful.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Crafting a Call to Action or Concluding Statement</h3>
      <p class="mb-4">A powerful persuasive paragraph ends with a concluding statement that summarizes your main point and might even encourage the reader to take action.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Restate Opinion:</strong> Remind the reader of your main argument.</li>
        <li><strong>Summarize Reasons:</strong> Briefly recap the key reasons from your body paragraphs.</li>
        <li><strong>Concluding Statement:</strong> Offer a final thought, a prediction, or a call to action. Leave the reader thinking!</li>
      </ul>
      <p class="mb-4">Example Concluding Statement (for "Eating vegetables..."): "Therefore, making vegetables a main part of your meals is crucial for staying strong and healthy."</p>
      <p class="mt-6 text-lg">By the end of "Writing Persuasive Paragraphs," you'll be a skilled persuader, able to construct well-reasoned arguments and clearly articulate your point of view in writing, a valuable skill for school and life!</p>
    `,
  '28': `
      <h2 class="text-2xl font-bold mb-4">Ecosystems & Food Chains: Nature's Interconnected Web!</h2>
      <p class="mb-4 text-lg">Have you ever noticed how plants, animals, and even the weather in a particular area all seem to work together? That's an ecosystem in action! This course will take you on a fascinating journey to understand how living things interact with each other and their non-living environment, and how energy flows through these systems in amazing food chains. Get ready to discover the intricate balance of nature and become a keen observer of the world around you!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is an Ecosystem?</h3>
      <p class="mb-4">An ecosystem is a community of living organisms (like plants and animals) interacting with their non-living environment (like air, water, soil, and sunlight). It can be as big as an ocean or as small as a puddle!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Living (Biotic) Factors:</strong> All the plants, animals, fungi, and bacteria.</li>
        <li><strong>Non-Living (Abiotic) Factors:</strong> Sunlight, water, air, soil, temperature.</li>
        <li><strong>Interdependence:</strong> All parts of an ecosystem depend on each other.</li>
      </ul>
      <p class="mb-4">We'll look at different types of ecosystems, like forests, deserts, ponds, and grasslands.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Producers, Consumers, and Decomposers</h3>
      <p class="mb-4">Every living thing in an ecosystem has a role in how energy and nutrients move around.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Producers:</strong> Organisms (mostly plants) that make their own food using sunlight through photosynthesis. They are the base of almost all food chains. (e.g., grass, trees, algae).</li>
        <li><strong>Consumers:</strong> Organisms that get energy by eating other organisms.
          <ul>
            <li><strong>Herbivores:</strong> Eat only plants (e.g., rabbits, deer).</li>
            <li><strong>Carnivores:</strong> Eat only meat (e.g., lions, eagles).</li>
            <li><strong>Omnivores:</strong> Eat both plants and meat (e.g., bears, humans).</li>
          </ul>
        </li>
        <li><strong>Decomposers:</strong> Organisms (like fungi and bacteria) that break down dead plants and animals, returning nutrients to the soil. (e.g., worms, mushrooms).</li>
      </ul>
      <p class="mb-4">We'll learn about these roles and how they keep the ecosystem healthy.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Food Chains - Who Eats Whom?</h3>
      <p class="mb-4">A food chain shows how energy flows from one living thing to another. It always starts with a producer and shows who eats whom.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Sun -> Grass (Producer) -> Rabbit (Primary Consumer/Herbivore) -> Fox (Secondary Consumer/Carnivore)</code></pre>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Arrows Mean "Is Eaten By":</strong> The arrow points from the organism being eaten to the organism that eats it.</li>
        <li><strong>Energy Transfer:</strong> When one organism eats another, energy is transferred.</li>
        <li><strong>Food Web (Brief Intro):</strong> Real ecosystems have many interconnected food chains, forming a complex food web.</li>
      </ul>
      <p class="mb-4">We'll create our own food chains using different animals and plants.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: How Humans Impact Ecosystems</h3>
      <p class="mb-4">Humans are also part of ecosystems, and our actions can have a big impact, both positive and negative.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Positive Impacts:</strong> Planting trees, recycling, protecting endangered animals.</li>
        <li><strong>Negative Impacts:</strong> Pollution (air, water, land), deforestation (cutting down too many trees), littering.</li>
        <li><strong>Conservation:</strong> Learning ways to protect and preserve our natural world.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Ecosystems & Food Chains," you'll understand the delicate balance of nature and your role in keeping our planet healthy. You'll become a responsible steward of the environment!</p>
    `,
  '29': `
      <h2 class="text-2xl font-bold mb-4">Historical Figures for Kids: Heroes Who Changed the World!</h2>
      <p class="mb-4 text-lg">History is full of amazing people who did incredible things that changed the world forever. This course will introduce you to some of the most famous and influential historical figures, from brave explorers and brilliant inventors to inspiring leaders and advocates for change. You'll learn about their lives, their challenges, and their lasting contributions, sparking your curiosity about the past and inspiring you to make a difference in your own future!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Trailblazers and Explorers</h3>
      <p class="mb-4">These courageous individuals ventured into the unknown, expanding our maps and our understanding of the world.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Christopher Columbus:</strong> Sailed across the Atlantic, opening new routes to the Americas.</li>
        <li><strong>Ferdinand Magellan:</strong> Led the first expedition to circumnavigate the Earth.</li>
        <li><strong>Amelia Earhart:</strong> A fearless pilot who broke barriers in aviation, including being the first woman to fly solo across the Atlantic Ocean.</li>
      </ul>
      <p class="mb-4">We'll look at maps and photographs to visualize their incredible journeys.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Brilliant Inventors and Scientists</h3>
      <p class="mb-4">These creative thinkers solved problems and made discoveries that changed how we live, work, and learn.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Thomas Edison:</strong> Invented the practical light bulb, phonograph, and motion picture camera, bringing light and entertainment to millions.</li>
        <li><strong>Alexander Graham Bell:</strong> Invented the telephone, revolutionizing communication.</li>
        <li><strong>Marie Curie:</strong> A pioneering scientist who discovered radioactivity and won two Nobel Prizes.</li>
      </ul>
      <p class="mb-4">We'll discuss how their inventions still impact our lives today.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Leaders and Peacemakers</h3>
      <p class="mb-4">These inspiring figures led their people, fought for justice, and worked tirelessly for peace and equality.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>George Washington:</strong> The first President of the United States, a key leader in the American Revolution.</li>
        <li><strong>Abraham Lincoln:</strong> A U.S. President who led the country through the Civil War and abolished slavery.</li>
        <li><strong>Martin Luther King Jr.:</strong> A civil rights leader who advocated for equal rights through nonviolent protest.</li>
        <li><strong>Nelson Mandela:</strong> Fought against apartheid in South Africa and became its first democratically elected president.</li>
      </ul>
      <p class="mb-4">We'll learn about the challenges they faced and the courage they showed.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Artists, Writers, and Storytellers</h3>
      <p class="mb-4">These creative minds enriched our lives with their art, stories, and ideas, often reflecting their times.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>William Shakespeare:</strong> A famous playwright and poet who wrote timeless plays like "Romeo and Juliet."</li>
        <li><strong>Leonardo da Vinci:</strong> A genius artist and inventor known for the "Mona Lisa" and countless scientific drawings.</li>
        <li><strong>Harriet Tubman:</strong> A brave abolitionist who led many enslaved people to freedom through the Underground Railroad, and was also a talented storyteller.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Historical Figures for Kids," you'll have met a cast of incredible characters from the past, gaining a deeper understanding of how their actions shaped the world we live in and igniting your own potential to make history!</p>
    `,
  '30': `
      <h2 class="text-2xl font-bold mb-4">Decimals & Percentages: Mastering Parts of a Whole!</h2>
      <p class="mb-4 text-lg">Building on your knowledge of fractions, this course will introduce you to two new powerful ways to represent parts of a whole: decimals and percentages. These concepts are used everywhere – from prices in stores and sports statistics to weather forecasts and sale discounts! Through clear explanations, visual models, and plenty of real-world examples, you'll learn to confidently read, write, convert, and calculate with decimals and percentages, becoming a financial and data wizard!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Understanding Decimals</h3>
      <p class="mb-4">Decimals are a special way to write fractions whose denominators are powers of ten (10, 100, 1000, etc.). They use a decimal point to separate the whole number part from the fractional part.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Place Value:</strong> Understanding tenths, hundredths, and thousandths after the decimal point.</li>
        <li><strong>Reading Decimals:</strong> How to correctly say decimal numbers (e.g., 0.5 is "five tenths," 0.25 is "twenty-five hundredths").</li>
        <li><strong>Comparing and Ordering Decimals:</strong> Which decimal is bigger? How do we put them in order?</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- $1.50 (one dollar and fifty cents)
- 0.75 (seventy-five hundredths)
- 3.14 (three and fourteen hundredths)</code></pre>
      <p class="mb-4">We'll use money and visual models (like grids) to make decimal place value clear.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Operations with Decimals (Addition, Subtraction)</h3>
      <p class="mb-4">Adding and subtracting decimals is very similar to adding and subtracting whole numbers, with one key rule: always line up the decimal points!</p>

      <h4 class="text-lg font-medium mb-2">Adding Decimals:</h4>
      <p class="mb-2">Just like adding whole numbers, but keep the decimal points aligned.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  2.35
+ 1.62
------
  3.97</code></pre>

      <h4 class="text-lg font-medium mb-2">Subtracting Decimals:</h4>
      <p class="mb-2">Same rule – line up the decimal points, and you might need to add zeros as placeholders.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>  5.00  (We added two zeros to 5 to make it 5.00)
- 2.75
------
  2.25</code></pre>
      <p class="mb-4">We'll practice these operations using real-world scenarios like calculating grocery bills.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Introducing Percentages</h3>
      <p class="mb-4">A percentage is another way to represent a part of a whole, specifically "out of one hundred." The symbol "%" means "per hundred."</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Meaning:</strong> 50% means 50 out of 100.</li>
        <li><strong>Real-World Uses:</strong> Discounts (20% off!), grades (85% on a test), statistics.</li>
        <li><strong>Visualizing Percentages:</strong> Using 100-grids to represent different percentages.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- 100% (the whole thing)
- 50% (half of the thing)
- 25% (a quarter of the thing)</code></pre>
      <p class="mb-4">You'll learn what different percentages look like and mean.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Converting Between Fractions, Decimals, and Percentages</h3>
      <p class="mb-4">The amazing thing is that fractions, decimals, and percentages are all different ways to show the same value! This module teaches you how to convert between them.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Fraction to Decimal:</strong> Divide the numerator by the denominator. (e.g., 1/2 = 1 ÷ 2 = 0.5).</li>
        <li><strong>Decimal to Percentage:</strong> Move the decimal point two places to the right and add the "%" sign. (e.g., 0.5 = 50%).</li>
        <li><strong>Percentage to Fraction:</strong> Write the percentage over 100 and simplify. (e.g., 50% = 50/100 = 1/2).</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>1/4 = 0.25 = 25%
3/4 = 0.75 = 75%
1/10 = 0.1 = 10%</code></pre>
      <p class="mt-6 text-lg">By the end of "Decimals & Percentages," you'll have a complete understanding of how these powerful tools work, enabling you to solve real-world math problems, interpret data, and make smarter decisions every day!</p>
    `,
  '31': `
      <h2 class="text-2xl font-bold mb-4">Algebra Readiness: Unlocking the Power of Variables!</h2>
      <p class="mb-4 text-lg">Are you ready to take your math skills to the next level? Algebra is a super exciting part of math where we use letters to stand for unknown numbers. This course is your perfect introduction to the world of variables and simple algebraic expressions. Through puzzles, patterns, and problem-solving, you'll learn to think algebraically and lay a strong foundation for future math success!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: What is Algebra?</h3>
      <p class="mb-4">Algebra is like solving a mystery! It's a branch of math where we use letters or symbols (called variables) to represent numbers that we don't know yet. It helps us describe patterns, solve puzzles, and understand relationships between numbers.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Beyond Numbers:</strong> Moving from just numbers to using letters as placeholders.</li>
        <li><strong>Solving Puzzles:</strong> Using algebra to find missing numbers in equations.</li>
        <li><strong>Real-World Problems:</strong> Algebra helps us solve everyday problems in a structured way.</li>
      </ul>
      <p class="mb-4">We'll start with simple number puzzles you might already be familiar with.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Introducing Variables - The Mystery Letters!</h3>
      <p class="mb-4">A variable is a letter or symbol that represents an unknown number or a number that can change. It's like a blank space waiting for a number to fill it!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Common Variables:</strong> We often use letters like 'x', 'y', 'a', or 'n'.</li>
        <li><strong>Placeholder:</strong> A variable holds the place for a number.</li>
        <li><strong>Finding the Value:</strong> The goal is often to figure out what number the variable stands for.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example:
What number makes this true?
5 + __ = 10

In algebra, we write:
5 + x = 10
Here, 'x' is the variable. What is the value of x? (Answer: x = 5)</code></pre>
      <p class="mb-4">We'll practice identifying variables in simple equations and solving for their values.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Writing Simple Algebraic Expressions</h3>
      <p class="mb-4">An algebraic expression is a mathematical phrase that can contain numbers, variables, and operation signs (+, -, ×, ÷). It does NOT have an equal sign.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Translating Words to Algebra:</strong> Converting phrases like "a number plus three" into algebraic expressions (n + 3).</li>
        <li><strong>Understanding Operation Signs:</strong>
          <ul>
            <li>Addition: "sum of," "plus," "increased by"</li>
            <li>Subtraction: "difference between," "minus," "decreased by"</li>
            <li>Multiplication: "product of," "times," "multiplied by" (often written as 3x or 3 * x)</li>
            <li>Division: "quotient of," "divided by"</li>
          </ul>
        </li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Word Phrase         Algebraic Expression
"a number plus 7"     x + 7
"5 times a number"    5n (or 5 * n)
"a number minus 2"    y - 2
"a number divided by 3"  a / 3 (or a ÷ 3)</code></pre>
      <p class="mb-4">You'll practice writing expressions for various word phrases.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Evaluating Expressions and Introduction to Equations</h3>
      <p class="mb-4">To evaluate an expression means to find its value when you are given a specific number for the variable. An equation is an algebraic statement that says two expressions are equal (it *does* have an equal sign!).</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Evaluating Expressions:</strong> If x = 4, what is the value of x + 7? (Answer: 4 + 7 = 11).</li>
        <li><strong>Simple Equations:</strong> Understanding that an equation must be balanced (what's on one side of the '=' sign must equal what's on the other). (e.g., x + 5 = 12).</li>
        <li><strong>Solving for Variables:</strong> Using your knowledge of inverse operations to find the value of the variable in simple equations.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Algebra Readiness: Variables," you'll have a strong grasp of what variables are, how to write and evaluate simple algebraic expressions, and the basic idea of an equation. You'll be well on your way to becoming an algebra whiz!</p>
    `,
  '32': `
      <h2 class="text-2xl font-bold mb-4">Figurative Language Fun: Making Words Sparkle!</h2>
      <p class="mb-4 text-lg">Are you ready to make your writing sing, dance, and paint incredible pictures in the reader's mind? Figurative language is a special way of using words that go beyond their literal meaning to create vivid imagery, evoke emotions, and add excitement. This course will introduce you to fantastic tools like similes, metaphors, personification, and hyperbole, helping you transform ordinary sentences into extraordinary expressions. Get ready to sprinkle some magic into your stories and poems!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Similes - "Like" or "As" Comparisons</h3>
      <p class="mb-4">A simile is a figure of speech that compares two different things using the words "like" or "as." It helps the reader understand something by relating it to something else they already know.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Direct Comparison:</strong> Clearly states the comparison.</li>
        <li><strong>Uses "like" or "as":</strong> These are your clue words!</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- The runner was <strong>as fast as a cheetah</strong>.
- Her smile was <strong>like sunshine</strong>.
- The cloud looked <strong>like a fluffy white sheep</strong>.</code></pre>
      <p class="mb-4">We'll practice completing similes and creating our own to describe people, places, and things.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: Metaphors - "Is" Comparisons</h3>
      <p class="mb-4">A metaphor is also a comparison between two unlike things, but instead of using "like" or "as," it *states* that one thing *is* another. It's a stronger, more direct comparison.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Implied Comparison:</strong> Doesn't use "like" or "as."</li>
        <li><strong>States "is" or "are":</strong> One thing *is* another.</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- The classroom <strong>was a zoo</strong>. (Comparing a noisy classroom to a zoo).
- Her eyes <strong>are sparkling jewels</strong>. (Comparing eyes to jewels).
- Life <strong>is a rollercoaster</strong>. (Comparing life's ups and downs to a rollercoaster).</code></pre>
      <p class="mb-4">You'll learn to distinguish between similes and metaphors and how to use metaphors to create powerful imagery.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Personification & Hyperbole</h3>
      <p class="mb-4">Let's add even more flair! Personification gives human qualities to non-human things, and hyperbole uses extreme exaggeration.</p>

      <h4 class="text-lg font-medium mb-2">Personification: Giving Life to Objects</h4>
      <p class="mb-2">This is when you give human characteristics, feelings, or actions to animals or inanimate objects.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- The wind <strong>whispered</strong> secrets through the trees.
- The old house <strong>groaned</strong> in the storm.
- My alarm clock <strong>screamed</strong> at me this morning.</code></pre>
      <p class="mb-4">You'll have fun making objects come alive in your writing!</p>

      <h4 class="text-lg font-medium mb-2">Hyperbole: Over-the-Top Exaggeration</h4>
      <p class="mb-2">Hyperbole is an exaggerated statement or claim not meant to be taken literally. It's used for emphasis or effect.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Examples:
- I'm so hungry I could <strong>eat a horse</strong>!
- My backpack weighs <strong>a ton</strong>.
- I've told you <strong>a million times</strong>!</code></pre>
      <p class="mb-4">We'll explore how hyperbole can make your writing funny or dramatic.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Writing with Figurative Language</h3>
      <p class="mb-4">Now it's time to put all your new tools into practice! You'll transform simple descriptions into dazzling literary pieces.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Sentence Transformations:</strong> Rewrite basic sentences using similes, metaphors, personification, and hyperbole.</li>
        <li><strong>Creative Writing Prompts:</strong> Use prompts to write short stories or poems that incorporate various forms of figurative language.</li>
        <li><strong>Analyzing Texts:</strong> Identifying figurative language in famous poems and story excerpts.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Figurative Language Fun," you'll not only understand these powerful literary devices but also master their use, making your writing more imaginative, expressive, and captivating for any reader!</p>
    `,
  '33': `
      <h2 class="text-2xl font-bold mb-4">Essay Writing Strategies: Crafting Powerful Multi-Paragraph Essays!</h2>
      <p class="mb-4 text-lg">Writing a multi-paragraph essay might seem like a big task, but it's just about breaking down your ideas into organized parts. This course is your complete guide to planning, drafting, and revising compelling essays, helping you express your thoughts clearly and persuasively. You'll learn the structure of an essay, how to develop strong arguments, and how to refine your writing to truly shine. Get ready to become a confident and articulate essay writer!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Understanding the Essay Structure</h3>
      <p class="mb-4">A standard essay is like a sandwich: it has a beginning (introduction), a middle (body paragraphs), and an end (conclusion). Each part has a specific job.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Introduction:</strong> Hooks the reader, provides background, and states your main point (thesis statement).</li>
        <li><strong>Body Paragraphs (3+):</strong> Each paragraph discusses one main reason or idea that supports your thesis.</li>
        <li><strong>Conclusion:</strong> Summarizes your points and offers a final thought or call to action.</li>
      </ul>
      <p class="mb-4">We'll use a visual outline to see how all the parts of an essay fit together.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: The Introduction - Hook, Background, and Thesis!</h3>
      <p class="mb-4">The introduction is your chance to grab the reader's attention and tell them what your essay will be about.</p>

      <h4 class="text-lg font-medium mb-2">The Hook:</h4>
      <p class="mb-2">Start with something interesting to make the reader want to continue. This could be a question, a surprising fact, or a strong statement.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example Hooks:
- "Imagine a world without music." (Question)
- "Did you know that bees dance to tell each other where flowers are?" (Fact)</code></pre>

      <h4 class="text-lg font-medium mb-2">Background Information:</h4>
      <p class="mb-2">Give the reader enough context to understand your topic.</p>

      <h4 class="text-lg font-medium mb-2">Thesis Statement: Your Main Argument</h4>
      <p class="mb-2">This is the most important sentence in your essay! It clearly states your main argument or the point you will prove. It usually appears at the end of your introduction.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example Thesis Statement: "Dogs are excellent pets because they are loyal, playful, and protective."</code></pre>
      <p class="mb-4">You'll practice writing introductions for various essay topics.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: Developing Body Paragraphs - Topic, Details, and Elaboration</h3>
      <p class="mb-4">Each body paragraph supports one of the reasons or ideas from your thesis statement. They are the "meat" of your essay.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Topic Sentence:</strong> The first sentence of a body paragraph, stating its main idea (one of your reasons from the thesis).</li>
        <li><strong>Supporting Details:</strong> Facts, examples, evidence, or descriptions that prove your topic sentence.</li>
        <li><strong>Elaboration:</strong> Explain *how* your details connect to your topic sentence and overall thesis.</li>
        <li><strong>Transition Words:</strong> Use words like "first," "next," "in addition," "for example," "consequently" to connect your ideas smoothly.</li>
      </ul>
      <p class="mb-4">We'll focus on developing one strong body paragraph at a time, ensuring each one has a clear focus.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: The Conclusion - Summarize and Final Thought</h3>
      <p class="mb-4">The conclusion brings your essay to a satisfying close. It doesn't introduce new information but wraps up what you've already discussed.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Restate Thesis (in new words):</strong> Remind the reader of your main argument.</li>
        <li><strong>Summarize Main Points:</strong> Briefly recap the key reasons from your body paragraphs.</li>
        <li><strong>Concluding Statement:</strong> Offer a final thought, a prediction, or a call to action. Leave the reader thinking!</li>
      </ul>
      <pre class="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto mb-4"><code>Example Concluding Statement: "Ultimately, the loyalty, playfulness, and protective nature of dogs undeniably solidify their position as humanity's most cherished companions."</code></pre>
      <p class="mt-6 text-lg">By the end of "Essay Writing Strategies," you'll have a clear roadmap for writing organized, well-supported, and engaging multi-paragraph essays, a foundational skill for academic success and effective communication!</p>
    `,
  '34': `
      <h2 class="text-2xl font-bold mb-4">Solar System & Planets: A Journey Through Our Cosmic Neighborhood!</h2>
      <p class="mb-4 text-lg">Have you ever looked up at the night sky and wondered about the sparkling stars and distant planets? This course will take you on an awe-inspiring journey through our very own solar system! You'll explore the Sun, discover all eight planets and their unique characteristics, learn about moons, asteroids, and comets, and understand what makes our Earth so special. Get ready to blast off into space and uncover the mysteries of our cosmic neighborhood!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: Our Star - The Sun!</h3>
      <p class="mb-4">At the very center of our solar system is the Sun, a gigantic star that gives us light and heat. Without the Sun, there would be no life on Earth!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>What is a Star?:</strong> A massive ball of hot, glowing gas.</li>
        <li><strong>Source of Energy:</strong> The Sun provides the energy for plants to grow and keeps our planet warm.</li>
        <li><strong>Size and Distance:</strong> How big is the Sun compared to Earth? How far away is it?</li>
      </ul>
      <p class="mb-4">We'll explore amazing facts about the Sun and its importance to our solar system.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: The Inner (Rocky) Planets - Mercury, Venus, Earth, Mars</h3>
      <p class="mb-4">These four planets are closest to the Sun. They are called "rocky planets" because they are mostly made of rock and metal.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Mercury:</strong> The smallest planet and closest to the Sun, with extreme temperatures.</li>
        <li><strong>Venus:</strong> Earth's "twin" in size, but incredibly hot with a thick, toxic atmosphere.</li>
        <li><strong>Earth:</strong> Our home! The only known planet with liquid water and life.</li>
        <li><strong>Mars:</strong> The "Red Planet," known for its rusty surface and polar ice caps, a target for future human exploration.</li>
      </ul>
      <p class="mb-4">We'll compare their sizes, surfaces, and atmospheres, and discuss why Earth is unique.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: The Outer (Gas Giant) Planets - Jupiter, Saturn, Uranus, Neptune</h3>
      <p class="mb-4">Beyond Mars lies the asteroid belt, and then the four "gas giants" – enormous planets made mostly of gas (hydrogen and helium) with small rocky cores.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Jupiter:</strong> The largest planet, famous for its Great Red Spot (a giant storm).</li>
        <li><strong>Saturn:</strong> Known for its magnificent system of rings made of ice and rock.</li>
        <li><strong>Uranus:</strong> An "ice giant" that spins on its side!</li>
        <li><strong>Neptune:</strong> The farthest planet from the Sun, a cold and windy ice giant.</li>
      </ul>
      <p class="mb-4">You'll learn about their unique features, moons, and why they are so different from the inner planets.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Beyond the Planets - Moons, Asteroids, and Comets</h3>
      <p class="mb-4">Our solar system is much more than just the Sun and planets! It's filled with other fascinating objects.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Moons:</strong> Natural satellites that orbit planets (Earth has one, Jupiter has many!).</li>
        <li><strong>Asteroids:</strong> Rocky leftovers from the early solar system, mostly found in the asteroid belt between Mars and Jupiter.</li>
        <li><strong>Comets:</strong> "Dirty snowballs" of ice, dust, and rock that orbit the Sun, often developing a long tail when they get close.</li>
        <li><strong>Dwarf Planets (Brief Intro):</strong> Like Pluto, which is not considered a full planet anymore but is still an important celestial body.</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "Solar System & Planets," you'll have an incredible understanding of our cosmic home, inspiring you to keep looking up and wondering about the vast universe beyond!</p>
    `,
  '35': `
      <h2 class="text-2xl font-bold mb-4">World Capitals Challenge: Global Knowledge Test!</h2>
      <p class="mb-4 text-lg">How well do you know the world's most important cities? This course is designed to test and expand your knowledge of capital cities from every continent. A capital city is usually the center of a country's government and often its culture and economy. Through interactive quizzes, map drills, and fascinating facts, you'll become a true expert in global geography and impress your friends and family with your knowledge of cities around the globe!</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 1: North American Capitals</h3>
      <p class="mb-4">Let's start with our continent and its neighbors!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>United States:</strong> Washington, D.C.</li>
        <li><strong>Canada:</strong> Ottawa</li>
        <li><strong>Mexico:</strong> Mexico City</li>
        <li><strong>Cuba:</strong> Havana</li>
        <li><strong>Jamaica:</strong> Kingston</li>
      </ul>
      <p class="mb-4">We'll use a map to locate these countries and their capitals, learning interesting facts about each city.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 2: South American Capitals</h3>
      <p class="mb-4">Journey south to discover the vibrant capital cities of South America!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Brazil:</strong> Brasília</li>
        <li><strong>Argentina:</strong> Buenos Aires</li>
        <li><strong>Peru:</strong> Lima</li>
        <li><strong>Chile:</strong> Santiago</li>
        <li><strong>Colombia:</strong> Bogotá</li>
      </ul>
      <p class="mb-4">You'll learn about the unique culture and history found in these diverse cities.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 3: European Capitals</h3>
      <p class="mb-4">Europe is home to many famous capital cities, each with centuries of history.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>France:</strong> Paris</li>
        <li><strong>Italy:</strong> Rome</li>
        <li><strong>United Kingdom:</strong> London</li>
        <li><strong>Germany:</strong> Berlin</li>
        <li><strong>Spain:</strong> Madrid</li>
        <li><strong>Russia:</strong> Moscow</li>
      </ul>
      <p class="mb-4">We'll explore famous landmarks in each capital, like the Eiffel Tower, Colosseum, and Big Ben.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 4: Asian Capitals</h3>
      <p class="mb-4">Asia is the largest continent, with many ancient and modern capital cities.</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>China:</strong> Beijing</li>
        <li><strong>India:</strong> New Delhi</li>
        <li><strong>Japan:</strong> Tokyo</li>
        <li><strong>South Korea:</strong> Seoul</li>
        <li><strong>Thailand:</strong> Bangkok</li>
        <li><strong>Indonesia:</strong> Jakarta</li>
      </ul>
      <p class="mb-4">You'll discover fascinating cultural insights and key facts about these bustling cities.</p>

      <h3 class="text-xl font-semibold mb-3 mt-6">Module 5: African & Australian Capitals</h3>
      <p class="mb-4">Rounding out our global tour with the capitals of Africa and Australia!</p>
      <ul class="list-disc list-inside mb-4 ml-4">
        <li><strong>Egypt:</strong> Cairo</li>
        <li><strong>South Africa:</strong> Pretoria (administrative), Cape Town (legislative), Bloemfontein (judicial) - focusing on Pretoria for simplicity</li>
        <li><strong>Kenya:</strong> Nairobi</li>
        <li><strong>Australia:</strong> Canberra</li>
        <li><strong>New Zealand:</strong> Wellington</li>
      </ul>
      <p class="mt-6 text-lg">By the end of "World Capitals Challenge," you'll have an impressive knowledge of global geography, allowing you to better understand world news, travel, and the incredible diversity of human civilization. Get ready to put your knowledge to the test!</p>
    `,
};


export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Basic Math for Grades 1-5',
    description: 'Learn fundamental math skills like addition, subtraction, multiplication, and division, with engaging examples and exercises for young learners. This course helps build strong number sense and problem-solving abilities essential for everyday challenges.',
    imageUrl: 'https://picsum.photos/400/250?random=11', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/Pj15e96x-J0', // Basic math for kids
    modules: parseCourseContentToModules(rawCourseContent['1']).map((module, index) => {
      // Example quizzes for Course 1
      if (index === 0) { // Module 1: Numbers and Counting
        return {
          ...module,
          quiz: [
            {
              question: "What is the largest number you can count to in Module 1?",
              options: ["10", "50", "100"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which of these is NOT a concept covered in Module 1?",
              options: ["Identifying number names", "Understanding place value", "Basic algebra"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which operation helps you find what's left?",
              options: ["Addition", "Subtraction", "Multiplication"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 1) { // Module 2: Addition and Subtraction Fundamentals
        return {
          ...module,
          quiz: [
            {
              question: "If you have 5 apples and get 3 more, how many do you have?",
              options: ["7", "8", "9"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which operation is about combining quantities?",
              options: ["Subtraction", "Addition", "Division"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is 15 - 7?",
              options: ["8", "7", "9"],
              correctAnswerIndex: 0,
            },
          ],
        };
      } else if (index === 2) { // Module 3: Introduction to Multiplication and Division
        return {
          ...module,
          quiz: [
            {
              question: "Multiplication is a quicker way to do what?",
              options: ["Repeated subtraction", "Repeated addition", "Counting backwards"],
              correctAnswerIndex: 1,
            },
            {
              question: "If you have 10 cookies and share them equally among 5 friends, how many does each friend get?",
              options: ["2", "3", "5"],
              correctAnswerIndex: 0,
            },
            {
              question: "What is 4 x 3?",
              options: ["7", "10", "12"],
              correctAnswerIndex: 2,
            },
          ],
        };
      } else if (index === 3) { // Module 4: Practical Math Skills
        return {
          ...module,
          quiz: [
            {
              question: "Which shape has three sides and three corners?",
              options: ["Square", "Circle", "Triangle"],
              correctAnswerIndex: 2,
            },
            {
              question: "What tool do we use to measure length?",
              options: ["Thermometer", "Ruler", "Scale"],
              correctAnswerIndex: 1,
            },
            {
              question: "How many minutes are in an hour?",
              options: ["30", "60", "100"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1', '2', '3', '4', '5'],
  },
  {
    id: '2',
    title: 'Introduction to Computers',
    description: 'Discover the basic parts of a computer, how they work together, and essential computer terms for beginners of all ages. You\'ll gain foundational digital literacy and confidence to navigate the world of technology.',
    imageUrl: 'https://picsum.photos/400/250?random=12', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/AYC-8q-H4_0', // Intro to computers
    modules: parseCourseContentToModules(rawCourseContent['2']).map((module, index) => {
      // Example quizzes for Course 2
      if (index === 0) { // Module 1: What is a Computer
        return {
          ...module,
          quiz: [
            {
              question: "What is the main function of a computer?",
              options: ["To cook food", "To process information", "To fly"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is NOT a common use for computers mentioned?",
              options: ["Learning", "Creating", "Cleaning your house"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is the general term for the physical parts of a computer?",
              options: ["Software", "Data", "Hardware"],
              correctAnswerIndex: 2,
            },
          ],
        };
      } else if (index === 1) { // Module 2: Hardware
        return {
          ...module,
          quiz: [
            {
              question: "Which of these is an input device?",
              options: ["Monitor", "Keyboard", "Printer"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the 'brain' of the computer?",
              options: ["Hard Drive", "RAM", "CPU"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which device shows you images and text?",
              options: ["Speakers", "Monitor", "Microphone"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 2) { // Module 3: Software
        return {
          ...module,
          quiz: [
            {
              question: "What is the most important software that manages hardware?",
              options: ["Application", "Operating System", "Web Browser"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is an example of an application?",
              options: ["Windows", "macOS", "Microsoft Word"],
              correctAnswerIndex: 2,
            },
            {
              question: "Can you touch software?",
              options: ["Yes", "No"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4', '5'],
  },
  {
    id: '3',
    title: 'English Grammar Fundamentals (Grades 4-7)',
    description: 'A comprehensive guide to essential English grammar, covering parts of speech, sentence structure, punctuation, and more, perfect for middle school students. Master the rules to write and speak English with precision and confidence.',
    imageUrl: 'https://picsum.photos/400/250?random=13', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/N0c4L2kI7fE', // English grammar for kids
    modules: parseCourseContentToModules(rawCourseContent['3']).map((module, index) => {
      // Example quizzes for Course 3
      if (index === 0) { // Module 1: The Eight Parts of Speech
        return {
          ...module,
          quiz: [
            {
              question: "Which part of speech names a person, place, thing, or idea?",
              options: ["Verb", "Adjective", "Noun"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which word is a pronoun?",
              options: ["Run", "Happy", "She"],
              correctAnswerIndex: 2,
            },
            {
              question: "What does an adverb describe?",
              options: ["Nouns", "Verbs, adjectives, or other adverbs", "Prepositions"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 1) { // Module 2: Building Strong Sentences
        return {
          ...module,
          quiz: [
            {
              question: "Every complete sentence must have a subject and a what?",
              options: ["Adverb", "Predicate", "Conjunction"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which type of sentence asks a question?",
              options: ["Declarative", "Imperative", "Interrogative"],
              correctAnswerIndex: 2,
            },
            {
              question: "In 'The cat sleeps', what is the subject?",
              options: ["sleeps", "cat", "The"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 2) { // Module 3: Punctuation Power!
        return {
          ...module,
          quiz: [
            {
              question: "What punctuation mark ends a question?",
              options: [".", "!", "?"],
              correctAnswerIndex: 2,
            },
            {
              question: "An apostrophe is used for contractions and what else?",
              options: ["Declarations", "Possessives", "Interjections"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which punctuation mark is used for lists?",
              options: ["Period", "Comma", "Exclamation mark"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 3) { // Module 4: Capitalization Rules
        return {
          ...module,
          quiz: [
            {
              question: "Which of these should always be capitalized?",
              options: ["Common nouns", "Verbs", "Proper nouns"],
              correctAnswerIndex: 2,
            },
            {
              question: "When should the word 'I' be capitalized?",
              options: ["Only at the start of a sentence", "Never", "Always"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which is correctly capitalized?",
              options: ["tuesday", "January", "book"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'], // Assuming 7 is beyond primary grades for now
  },
  {
    id: '4',
    title: 'Internet Safety & Digital Citizenship',
    description: 'Learn how to stay safe online, understand privacy, and become a responsible digital citizen. Essential lessons for students and families to navigate the digital world securely and ethically.',
    imageUrl: 'https://picsum.photos/400/250?random=14', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/z4a_gCqL4u4', // Internet safety for kids
    modules: parseCourseContentToModules(rawCourseContent['4']).map((module, index) => {
      // Example quiz for Module 2: Protecting Your Private Information
      if (index === 1) {
        return {
          ...module,
          quiz: [
            {
              question: "Which of these should you NEVER share with strangers online?",
              options: ["Your favorite color", "Your full home address", "Your favorite animal"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the 'Stop, Think, Act' rule primarily for?",
              options: ["To play games online", "To make quick decisions online", "To stay safe and make good choices online"],
              correctAnswerIndex: 2,
            },
            {
              question: "Who should you tell if something online makes you feel uncomfortable?",
              options: ["No one", "A friend your age", "A trusted adult"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4', '5'],
  },
  {
    id: '5',
    title: 'Coding for Beginners with Scratch',
    description: 'An exciting introduction to computer programming using Scratch, a visual block-based coding language. Create your own games, stories, and animations while developing critical logical thinking and problem-solving skills.',
    imageUrl: 'https://picsum.photos/400/250?random=15', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/F6yQ1fJ-u4o', // Scratch tutorial for beginners
    modules: parseCourseContentToModules(rawCourseContent['5']).map((module, index) => {
      // Example quizzes for Course 5
      if (index === 0) { // Module 1: Getting Started with Scratch
        return {
          ...module,
          quiz: [
            {
              question: "What are the characters or objects in a Scratch project called?",
              options: ["Stages", "Blocks", "Sprites"],
              correctAnswerIndex: 2,
            },
            {
              question: "Where do you drag and snap code blocks together in Scratch?",
              options: ["The Stage", "Blocks Palette", "Scripts Area"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which company developed Scratch?",
              options: ["Google", "Microsoft", "MIT"],
              correctAnswerIndex: 2,
            },
          ],
        };
      } else if (index === 1) { // Module 2: Bringing Sprites to Life
        return {
          ...module,
          quiz: [
            {
              question: "Which block makes a sprite move forward?",
              options: ["turn (15) degrees", "move (10) steps", "say [Hello!]"],
              correctAnswerIndex: 1,
            },
            {
              question: "What do 'Looks Blocks' primarily control?",
              options: ["Sprite movement", "Sprite appearance", "Sound effects"],
              correctAnswerIndex: 1,
            },
            {
              question: "What do X and Y coordinates help you do?",
              options: ["Change sprite color", "Position sprites precisely", "Make sprites talk"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 2) { // Module 3: Events, Control, and Sensing
        return {
          ...module,
          quiz: [
            {
              question: "Which block starts your entire Scratch project?",
              options: ["When [space] key pressed", "When this sprite clicked", "When <green flag clicked>"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which type of block is used for making decisions?",
              options: ["Motion", "Sensing", "Control"],
              correctAnswerIndex: 2,
            },
            {
              question: "The 'wait (1) seconds' block does what?",
              options: ["Makes the sprite invisible", "Pauses the script", "Repeats an action"],
              correctAnswerIndex: 1,
            },
          ],
        };
      } else if (index === 3) { // Module 4: Your First Scratch Projects!
        return {
          ...module,
          quiz: [
            {
              question: "What is a key skill learned when creating Scratch projects?",
              options: ["Advanced typing", "Computational thinking", "Memorizing definitions"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which type of project can you build in Scratch?",
              options: ["Spreadsheets", "Games", "Long essays"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is Scratch designed to be for beginners?",
              options: ["Difficult and text-based", "Visual and easy to use", "Only for math projects"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  // --- New Courses for Grades 1-5 ---

  // Grade 1 - Math
  {
    id: '6',
    title: 'Counting 1 to 100',
    description: 'Master counting numbers up to 100 with interactive games and simple exercises. This foundational course builds strong number sense and prepares young learners for more advanced math concepts.',
    imageUrl: 'https://picsum.photos/400/250?random=16', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/S_T16kL3lH4',
    modules: parseCourseContentToModules(rawCourseContent['6']).map((module, index) => {
      // Example quiz for Module 1: Counting Up to 20
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is 'one-to-one correspondence' in counting?",
              options: ["Counting only even numbers", "Matching one object to one number", "Counting very fast"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the highest number you learn to count to in Module 1?",
              options: ["10", "20", "100"],
              correctAnswerIndex: 1,
            },
            {
              question: "Counting backwards is good practice for which operation?",
              options: ["Addition", "Subtraction", "Multiplication"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },
  {
    id: '7',
    title: 'Basic Shapes & Colors',
    description: 'Identify and differentiate basic geometric shapes and primary colors. Develop essential observational skills and vocabulary to describe the visual world around you.',
    imageUrl: 'https://picsum.photos/400/250?random=17', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/tjV2sP6r_V0',
    modules: parseCourseContentToModules(rawCourseContent['7']).map((module, index) => {
      // Example quiz for Module 1: The Primary Colors - Red, Yellow, Blue!
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "Which of these is a primary color?",
              options: ["Green", "Orange", "Red"],
              correctAnswerIndex: 2,
            },
            {
              question: "You can make primary colors by mixing other colors.",
              options: ["True", "False"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which primary color is often associated with the sky or ocean?",
              options: ["Yellow", "Blue", "Red"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },
  // Grade 1 - English
  {
    id: '8',
    title: 'Alphabet & Phonics Fun',
    description: 'Learn the ABCs, letter sounds, and simple word building. This course is your fun first step towards becoming a confident reader and writer.',
    imageUrl: 'https://picsum.photos/400/250?random=18', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/bX_QcI9kGvY',
    modules: parseCourseContentToModules(rawCourseContent['8']).map((module, index) => {
      // Example quiz for Module 1: Meet the Alphabet - Upper and Lowercase Letters
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "How many letters are in the English alphabet?",
              options: ["20", "26", "30"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is 'A' an example of?",
              options: ["Lowercase letter", "Uppercase letter", "Number"],
              correctAnswerIndex: 1,
            },
            {
              question: "Matching uppercase letters to their lowercase partners helps with what?",
              options: ["Counting", "Number recognition", "Letter recognition"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },
  {
    id: '9',
    title: 'My First Words',
    description: 'Recognize and read common sight words and simple sentences. Expand your vocabulary and gain fluency, unlocking the joy of reading early stories.',
    imageUrl: 'https://picsum.photos/400/250?random=19', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/j_h3D9qQ27Q',
    modules: parseCourseContentToModules(rawCourseContent['9']).map((module, index) => {
      // Example quiz for Module 1: Super Sight Words
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is a 'sight word'?",
              options: ["A word you sound out", "A word you recognize instantly", "A word you only see in pictures"],
              correctAnswerIndex: 1,
            },
            {
              question: "Do sight words always follow phonics rules?",
              options: ["Yes", "No"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is a common sight word?",
              options: ["Elephant", "The", "Bicycle"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },
  // Grade 1 - Science
  {
    id: '10',
    title: 'Animals Around Us',
    description: 'Discover different types of animals and their habitats. Explore the fascinating world of wildlife and understand how creatures adapt to their environments.',
    imageUrl: 'https://picsum.photos/400/250?random=20', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/EwP_rG87Sg8',
    modules: parseCourseContentToModules(rawCourseContent['10']).map((module, index) => {
      // Example quiz for Module 1: Pets and Farm Animals
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "Which of these is typically a pet?",
              options: ["Lion", "Cow", "Dog"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is an example of an animal product we get from farm animals?",
              options: ["Cars", "Milk", "Trees"],
              correctAnswerIndex: 1,
            },
            {
              question: "How should we treat animals?",
              options: ["Kindly", "Roughly", "Ignore them"],
              correctAnswerIndex: 0,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },
  // Grade 1 - General Knowledge
  {
    id: '11',
    title: 'Seasons & Weather',
    description: 'Understand the four seasons and basic weather phenomena. Become a junior meteorologist by observing and predicting changes in our natural world.',
    imageUrl: 'https://picsum.photos/400/250?random=21', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/n7wL_S4_l80',
    modules: parseCourseContentToModules(rawCourseContent['11']).map((module, index) => {
      // Example quiz for Module 1: The Four Amazing Seasons
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "How many main seasons are there?",
              options: ["2", "3", "4"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which season typically has flowers blooming and baby animals?",
              options: ["Summer", "Winter", "Spring"],
              correctAnswerIndex: 2,
            },
            {
              question: "What happens to leaves in Autumn (Fall)?",
              options: ["They bloom", "They change colors", "They grow bigger"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['1'],
  },

  // Grade 2 - Math
  {
    id: '12',
    title: 'Addition & Subtraction to 20',
    description: 'Practice addition and subtraction within 20 with carry-over and borrowing. Develop quick mental math strategies and a solid foundation for more complex arithmetic.',
    imageUrl: 'https://picsum.photos/400/250?random=22', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/F4q9M7V5K2E',
    modules: parseCourseContentToModules(rawCourseContent['12']).map((module, index) => {
      // Example quiz for Module 1: Addition Strategies to 20
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is 'Counting On' strategy?",
              options: ["Counting backwards", "Starting with the larger number and counting up", "Doubling a number"],
              correctAnswerIndex: 1,
            },
            {
              question: "Using 'Making a Ten' for 8 + 5, what do you first make 8 into?",
              options: ["5", "10", "13"],
              correctAnswerIndex: 1,
            },
            {
              question: "If you know 5+5=10, it helps you know 5+6=11. What is this called?",
              options: ["Counting back", "Doubles and Near Doubles", "Fact Families"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },
  {
    id: '13',
    title: 'Introduction to Fractions',
    description: 'Understand basic fractions like halves and quarters through visual aids. Learn the fundamental concept of sharing and parts of a whole in a fun, intuitive way.',
    imageUrl: 'https://picsum.photos/400/250?random=23', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/DnZ_9rP_Iuw',
    modules: parseCourseContentToModules(rawCourseContent['13']).map((module, index) => {
      // Example quiz for Module 1: What is a Fraction?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What does a fraction represent?",
              options: ["A whole number", "A part of a whole", "An entire object"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the most important rule for fractions regarding their parts?",
              options: ["They must be different sizes", "They must always be equal", "They must be small"],
              correctAnswerIndex: 1,
            },
            {
              question: "The entire object or group before it's divided is called the what?",
              options: ["Part", "Half", "Whole"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },
  // Grade 2 - English
  {
    id: '14',
    title: 'Reading Simple Stories',
    description: 'Improve reading comprehension with short, engaging stories and questions. Enhance your ability to understand characters, plot, and main ideas, fostering a love for reading.',
    imageUrl: 'https://picsum.photos/400/250?random=24', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/oK3tY7eM-9o',
    modules: parseCourseContentToModules(rawCourseContent['14']).map((module, index) => {
      // Example quiz for Module 1: Meet the Characters and Setting
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "Who are the characters in a story?",
              options: ["The places where it happens", "The people or animals in the story", "The problems in the story"],
              correctAnswerIndex: 1,
            },
            {
              question: "What does the 'setting' of a story tell us?",
              options: ["Who is in the story", "Where and when the story takes place", "What happens in the story"],
              correctAnswerIndex: 1,
            },
            {
              question: "How can illustrations help us understand characters and setting?",
              options: ["They tell us the entire plot", "They provide visual clues", "They always tell us the main idea"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },
  {
    id: '15',
    title: 'Nouns & Verbs',
    description: 'Identify and use nouns and verbs in sentences. Master these essential building blocks of language to construct clear and grammatically correct sentences.',
    imageUrl: 'https://picsum.photos/400/250?random=25', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/QxQjWwU-g3Q',
    modules: parseCourseContentToModules(rawCourseContent['15']).map((module, index) => {
      // Example quiz for Module 1: What is a Noun? - Naming Words!
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "A noun names a person, place, thing, or what?",
              options: ["Action", "Idea", "Description"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is a noun?",
              options: ["Run", "Happy", "Teacher"],
              correctAnswerIndex: 2,
            },
            {
              question: "Is 'park' a noun?",
              options: ["Yes, it's a place", "No, it's an action", "No, it's a description"],
              correctAnswerIndex: 0,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },
  // Grade 2 - Science
  {
    id: '16',
    title: 'Plant Life Cycle',
    description: 'Explore how plants grow from seeds to full-grown plants. Understand the amazing natural processes of germination, growth, and reproduction that sustain life on Earth.',
    imageUrl: 'https://picsum.photos/400/250?random=26', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/oK3tY7eM-9o',
    modules: parseCourseContentToModules(rawCourseContent['16']).map((module, index) => {
      // Example quiz for Module 1: Starting with a Seed
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is 'germination'?",
              options: ["A fully grown plant", "When a seed starts to sprout", "A type of flower"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is NOT something a seed needs to grow?",
              options: ["Water", "Warmth", "Darkness"],
              correctAnswerIndex: 2,
            },
            {
              question: "What does a seed contain besides a baby plant?",
              options: ["A small rock", "Food for it to start growing", "Another seed"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },
  // Grade 2 - General Knowledge
  {
    id: '17',
    title: 'Community Helpers',
    description: 'Learn about the important jobs people do in our community. Develop an appreciation for various professions and understand how they contribute to a thriving society.',
    imageUrl: 'https://picsum.photos/400/250?random=27', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/u1s3L52aJqU',
    modules: parseCourseContentToModules(rawCourseContent['17']).map((module, index) => {
      // Example quiz for Module 1: Safety Heroes!
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What do firefighters primarily do?",
              options: ["Teach children", "Put out fires", "Deliver mail"],
              correctAnswerIndex: 1,
            },
            {
              question: "Who helps people who are hurt or sick and takes them to the hospital?",
              options: ["Police Officers", "Paramedics/EMTs", "Teachers"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is a tool a police officer uses?",
              options: ["Stethoscope", "Hose", "Badge"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['2'],
  },

  // Grade 3 - Math
  {
    id: '18',
    title: 'Multiplication Facts (0-10)',
    description: 'Memorize and apply multiplication facts up to 10x10. Master your times tables with fun strategies and games, essential for faster calculations and future math success.',
    imageUrl: 'https://picsum.photos/400/250?random=28', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/Dp5Y_XoF_wQ', // Multiplication table song
    modules: parseCourseContentToModules(rawCourseContent['18']).map((module, index) => {
      // Example quizzes for Module 1: What is Multiplication? (Review)
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is multiplication a quick way to do?",
              options: ["Repeated subtraction", "Repeated addition", "Counting backwards"],
              correctAnswerIndex: 1,
            },
            {
              question: "In 4 x 3 = 12, what are 4 and 3 called?",
              options: ["Products", "Quotients", "Factors"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is the product of 5 x 0?",
              options: ["5", "0", "50"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3'],
  },
  {
    id: '19',
    title: 'Telling Time & Counting Money: Essential Life Skills!',
    description: 'This course will cover telling time to the nearest minute, counting coins and bills, and even making change, all through interactive lessons and real-world scenarios!',
    imageUrl: 'https://picsum.photos/400/250?random=29', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/fqhM3-0D-Xw', // Telling time and money for kids
    modules: parseCourseContentToModules(rawCourseContent['19']).map((module, index) => {
      // Example quiz for Module 1: Understanding Time - Clocks and Calendars
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What does the short hand on an analog clock tell us?",
              options: ["Minutes", "Seconds", "Hour"],
              correctAnswerIndex: 2,
            },
            {
              question: "How many minutes are in one hour?",
              options: ["30", "60", "100"],
              correctAnswerIndex: 1,
            },
            {
              question: "What does AM refer to?",
              options: ["Afternoon", "Evening", "Morning"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3'],
  },
  // Grade 3 - English
  {
    id: '20',
    title: 'Paragraph Writing Basics: Crafting Your Ideas!',
    description: 'This course teaches the essential parts of a paragraph – from the topic sentence to supporting details and a strong conclusion – through simple steps, fun examples, and plenty of practice!',
    imageUrl: 'https://picsum.photos/400/250?random=30', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/V6W32d847E4', // Paragraph writing for kids
    modules: parseCourseContentToModules(rawCourseContent['20']).map((module, index) => {
      // Example quiz for Module 1: What is a Paragraph?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is the main characteristic of a paragraph?",
              options: ["It has only one sentence", "All sentences talk about one main idea", "It must be very long"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the usual purpose of indenting the first line of a paragraph?",
              options: ["To make it stand out more", "To hide information", "To show it's a new paragraph"],
              correctAnswerIndex: 2,
            },
            {
              question: "Good paragraphs are easy to read and what?",
              options: ["Confusing", "Difficult", "Understand"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4'],
  },
  {
    id: '21',
    title: 'Adjectives & Adverbs: Adding Sparkle to Your Sentences!',
    description: 'This course will teach you how to use these descriptive words to paint vivid pictures, express actions precisely, and transform simple sentences into engaging stories. Get ready to sprinkle some magic into your language!',
    imageUrl: 'https://picsum.photos/400/250?random=31', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/c10VnGlQJ-0', // Adjectives and adverbs song
    modules: parseCourseContentToModules(rawCourseContent['21']).map((module, index) => {
      // Example quiz for Module 1: What is an Adjective? - Describing Nouns!
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What does an adjective describe?",
              options: ["A verb", "An adverb", "A noun or a pronoun"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which question does an adjective answer?",
              options: ["How?", "When?", "What kind?"],
              correctAnswerIndex: 2,
            },
            {
              question: "In the phrase 'the red car,' what is the adjective?",
              options: ["the", "red", "car"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4'],
  },
  // Grade 3 - Science
  {
    id: '22',
    title: 'States of Matter: Exploring Solids, Liquids, and Gases!',
    description: 'This course explores the three main states of matter – solids, liquids, and gases – and understands their unique properties through fun demonstrations, simple experiments, and engaging videos.',
    imageUrl: 'https://picsum.photos/400/250?random=32', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/npHkfU8WJ_g', // States of matter for kids
    modules: parseCourseContentToModules(rawCourseContent['22']).map((module, index) => {
      // Example quiz for Module 1: What is Matter?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is matter?",
              options: ["Anything that is light", "Anything that has mass and takes up space", "Something you can only see"],
              correctAnswerIndex: 1,
            },
            {
              question: "What are the tiny pieces that all matter is made up of called?",
              options: ["Elements", "Molecules", "Particles"],
              correctAnswerIndex: 2,
            },
            {
              question: "Can air be considered matter?",
              options: ["Yes", "No"],
              correctAnswerIndex: 0,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4'],
  },
  // Grade 3 - General Knowledge
  {
    id: '23',
    title: 'Countries & Continents: Your Passport to the World!',
    description: 'This course helps you discover the seven large landmasses called continents, and some of the fascinating countries within them. You\'ll learn to identify them on a map, discover unique facts about different cultures, and develop a global understanding.',
    imageUrl: 'https://picsum.photos/400/250?random=33', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/K6DSMZ8b3LE', // Continents and Oceans for kids
    modules: parseCourseContentToModules(rawCourseContent['23']).map((module, index) => {
      // Example quiz for Module 1: What is a Continent?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is a continent?",
              options: ["A small island", "A very large landmass on Earth", "A type of ocean"],
              correctAnswerIndex: 1,
            },
            {
              question: "How many continents are there on Earth?",
              options: ["5", "6", "7"],
              correctAnswerIndex: 2,
            },
            {
              question: "What are the huge bodies of water that separate the continents called?",
              options: ["Lakes", "Rivers", "Oceans"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['3', '4'],
  },

  // Grade 4 - Math
  {
    id: '24',
    title: 'Long Division Made Easy: Conquering Multi-Digit Division!',
    description: 'This course guides you through each stage of long division with multi-digit numbers, using clear explanations, memorable acronyms, and plenty of practice problems. Get ready to conquer long division and boost your confidence in solving complex math problems!',
    imageUrl: 'https://picsum.photos/400/250?random=34', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/eXbN0yG1M_g', // Long division explained
    modules: parseCourseContentToModules(rawCourseContent['24']).map((module, index) => {
      // Example quiz for Module 1: Reviewing Division Basics
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "In 12 ÷ 3 = 4, what is the number 12 called?",
              options: ["Divisor", "Quotient", "Dividend"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is the answer to a division problem called?",
              options: ["Remainder", "Product", "Quotient"],
              correctAnswerIndex: 2,
            },
            {
              question: "If 3 x 4 = 12, then what is 12 ÷ 4?",
              options: ["3", "4", "12"],
              correctAnswerIndex: 0,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  {
    id: '25',
    title: 'Geometry: Angles & Lines - The Building Blocks of Shapes!',
    description: 'This course introduces you to the fundamental building blocks of geometry: points, lines, and various types of angles. Through visual examples, hands-on activities, and drawing exercises, you\'ll learn to identify and understand these basic concepts, preparing you for more complex geometric explorations!',
    imageUrl: 'https://picsum.photos/400/250?random=35', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/N-YqV9_1yS8', // Angles and Lines for Kids
    modules: parseCourseContentToModules(rawCourseContent['25']).map((module, index) => {
      // Example quiz for Module 1: Points, Lines, Line Segments, and Rays
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "A specific location in space with no size, just position, is called a what?",
              options: ["Line", "Point", "Ray"],
              correctAnswerIndex: 1,
            },
            {
              question: "What goes on forever in two opposite directions?",
              options: ["Line Segment", "Ray", "Line"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is a part of a line with two endpoints called?",
              options: ["Line", "Ray", "Line Segment"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  // Grade 4 - English
  {
    id: '26',
    title: 'Understanding Main Idea & Details: Becoming a Super Reader!',
    description: 'This course teaches you strategies to identify the main idea of any text and spot the key supporting details. Through engaging stories, informative articles, and practical exercises, you\'ll boost your reading comprehension and become a much smarter, more efficient reader!',
    imageUrl: 'https://picsum.photos/400/250?random=36', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/n30Dk7d1J6A', // Main Idea and Details for kids
    modules: parseCourseContentToModules(rawCourseContent['26']).map((module, index) => {
      // Example quiz for Module 1: What is the Main Idea?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is the main idea of a text?",
              options: ["Every single word", "The central point or most important message", "Only the pictures"],
              correctAnswerIndex: 1,
            },
            {
              question: "What question helps you find the main idea?",
              options: ["'How many words are there?'", "'What is the author trying to tell me?'", "'What color is the text?'"],
              correctAnswerIndex: 1,
            },
            {
              question: "Where is the main idea often stated in a paragraph?",
              options: ["Only in the middle", "At the very end only", "At the beginning or end"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  {
    id: '27',
    title: 'Writing Persuasive Paragraphs: Convince and Influence!',
    description: 'This course teaches you how to construct strong, convincing paragraphs that present your point of view clearly and support it with good reasons. Get ready to master the power of persuasion and express your ideas effectively!',
    imageUrl: 'https://picsum.photos/400/250?random=37', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/2_B9s0k9p8c', // Persuasive writing for kids
    modules: parseCourseContentToModules(rawCourseContent['27']).map((module, index) => {
      // Example quiz for Module 1: What is Persuasive Writing?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is the main purpose of persuasive writing?",
              options: ["To tell a story", "To convince the reader to believe or do something", "To describe something in detail"],
              correctAnswerIndex: 1,
            },
            {
              question: "What two things does persuasive writing combine?",
              options: ["Numbers and symbols", "Opinion + Reasons", "Characters and setting"],
              correctAnswerIndex: 1,
            },
            {
              question: "What should you consider when choosing arguments for persuasive writing?",
              options: ["Your favorite color", "The audience you are trying to convince", "The time of day"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  // Grade 4 - Science
  {
    id: '28',
    title: 'Ecosystems & Food Chains: Nature\'s Interconnected Web!',
    description: 'This course helps you understand how living things interact with each other and their non-living environment, and how energy flows through these systems in amazing food chains. Get ready to discover the intricate balance of nature and become a keen observer of the world around you!',
    imageUrl: 'https://picsum.photos/400/250?random=38', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/sL1vjV8Wn2o', // Food chains and ecosystems for kids
    modules: parseCourseContentToModules(rawCourseContent['28']).map((module, index) => {
      // Example quiz for Module 1: What is an Ecosystem?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is an ecosystem?",
              options: ["A single plant", "A community of living organisms interacting with their non-living environment", "Only animals in a specific area"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which of these is a living (biotic) factor in an ecosystem?",
              options: ["Sunlight", "Water", "Plants"],
              correctAnswerIndex: 2,
            },
            {
              question: "Which of these is a non-living (abiotic) factor in an ecosystem?",
              options: ["Animals", "Fungi", "Air"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },
  // Grade 4 - Social Studies/History
  {
    id: '29',
    title: 'Historical Figures for Kids: Heroes Who Changed the World!',
    description: 'This course introduces you to some of the most famous and influential historical figures, from brave explorers and brilliant inventors to inspiring leaders and advocates for change. You\'ll learn about their lives, their challenges, and their lasting contributions, sparking your curiosity about the past and inspiring you to make a difference in your own future!',
    imageUrl: 'https://picsum.photos/400/250?random=39', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/Y-X02E40dGk', // Famous historical figures for kids
    modules: parseCourseContentToModules(rawCourseContent['29']).map((module, index) => {
      // Example quiz for Module 1: Trailblazers and Explorers
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "Who led the first expedition to circumnavigate the Earth?",
              options: ["Christopher Columbus", "Ferdinand Magellan", "Amelia Earhart"],
              correctAnswerIndex: 1,
            },
            {
              question: "Who was a fearless pilot who broke barriers in aviation?",
              options: ["George Washington", "Marie Curie", "Amelia Earhart"],
              correctAnswerIndex: 2,
            },
            {
              question: "Christopher Columbus opened new routes to which continent?",
              options: ["Asia", "Africa", "The Americas"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['4', '5'],
  },

  // Grade 5 - Math
  {
    id: '30',
    title: 'Decimals & Percentages: Mastering Parts of a Whole!',
    description: 'This course introduces you to decimals and percentages. You\'ll learn to confidently read, write, convert, and calculate with decimals and percentages, becoming a financial and data wizard!',
    imageUrl: 'https://picsum.photos/400/250?random=40', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/Lh61q3j70w0', // Decimals and percentages for kids
    modules: parseCourseContentToModules(rawCourseContent['30']).map((module, index) => {
      // Example quiz for Module 1: Understanding Decimals
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "How do decimals separate the whole number part from the fractional part?",
              options: ["With a plus sign", "With a decimal point", "With a comma"],
              correctAnswerIndex: 1,
            },
            {
              question: "What place value is immediately after the decimal point?",
              options: ["Ones", "Tenths", "Hundredths"],
              correctAnswerIndex: 1,
            },
            {
              question: "How would you correctly say the decimal number 0.25?",
              options: ["Zero point two five", "Twenty-five", "Twenty-five hundredths"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
  {
    id: '31',
    title: 'Algebra Readiness: Unlocking the Power of Variables!',
    description: 'This course is your perfect introduction to the world of variables and simple algebraic expressions. Through puzzles, patterns, and problem-solving, you\'ll learn to think algebraically and lay a strong foundation for future math success!',
    imageUrl: 'https://picsum.photos/400/250?random=41', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/eXbN0yG1M_g', // Intro to Algebra for kids
    modules: parseCourseContentToModules(rawCourseContent['31']).map((module, index) => {
      // Example quiz for Module 1: What is Algebra?
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What do we use letters or symbols to represent in algebra?",
              options: ["Known numbers", "Unknown numbers", "Only actions"],
              correctAnswerIndex: 1,
            },
            {
              question: "Algebra helps us describe what?",
              options: ["Colors", "Patterns", "Animals"],
              correctAnswerIndex: 1,
            },
            {
              question: "Is algebra used to solve puzzles?",
              options: ["Yes", "No"],
              correctAnswerIndex: 0,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
  // Grade 5 - English
  {
    id: '32',
    title: 'Figurative Language Fun: Making Words Sparkle!',
    description: 'This course introduces you to fantastic tools like similes, metaphors, personification, and hyperbole, helping you transform ordinary sentences into extraordinary expressions. Get ready to sprinkle some magic into your stories and poems!',
    imageUrl: 'https://picsum.photos/400/250?random=42', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/A0hB78e1oP4', // Figurative language song
    modules: parseCourseContentToModules(rawCourseContent['32']).map((module, index) => {
      // Example quiz for Module 1: Similes - "Like" or "As" Comparisons
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What words are used to compare two different things in a simile?",
              options: ["'is' or 'are'", "'like' or 'as'", "'if' or 'then'"],
              correctAnswerIndex: 1,
            },
            {
              question: "The sentence 'The runner was as fast as a cheetah' is an example of what?",
              options: ["A metaphor", "A simile", "Personification"],
              correctAnswerIndex: 1,
            },
            {
              question: "What type of comparison is a simile?",
              options: ["Indirect comparison", "Hidden comparison", "Direct comparison"],
              correctAnswerIndex: 2,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
  {
    id: '33',
    title: 'Essay Writing Strategies: Crafting Powerful Multi-Paragraph Essays!',
    description: 'This course is your complete guide to planning, drafting, and revising compelling essays, helping you express your thoughts clearly and persuasively. You\'ll learn the structure of an essay, how to develop strong arguments, and how to refine your writing to truly shine. Get ready to become a confident and articulate essay writer!',
    imageUrl: 'https://picsum.photos/400/250?random=43', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/Oel4W8Xm1oQ', // How to write an essay for kids
    modules: parseCourseContentToModules(rawCourseContent['33']).map((module, index) => {
      // Example quiz for Module 1: Understanding the Essay Structure
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What are the three main parts of a standard essay?",
              options: ["Beginning, middle, end", "Introduction, body paragraphs, conclusion", "Plot, characters, setting"],
              correctAnswerIndex: 1,
            },
            {
              question: "What is the purpose of the introduction in an essay?",
              options: ["To summarize the entire essay", "To hook the reader, provide background, and state your main point (thesis statement)", "To list all supporting details"],
              correctAnswerIndex: 1,
            },
            {
              question: "Which part of the essay discusses one main reason or idea that supports your thesis?",
              options: ["Introduction", "Body paragraphs", "Conclusion"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
  // Grade 5 - Science
  {
    id: '34',
    title: 'Solar System & Planets: A Journey Through Our Cosmic Neighborhood!',
    description: 'This course takes you on an awe-inspiring journey through our very own solar system! You\'ll explore the Sun, discover all eight planets and their unique characteristics, learn about moons, asteroids, and comets, and understand what makes our Earth so special. Get ready to blast off into space and uncover the mysteries of our cosmic neighborhood!',
    imageUrl: 'https://picsum.photos/400/250?random=44', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/lcjP_e7rWgs', // Planets of the solar system for kids
    modules: parseCourseContentToModules(rawCourseContent['34']).map((module, index) => {
      // Example quiz for Module 1: Our Star - The Sun!
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is at the very center of our solar system?",
              options: ["Earth", "The Moon", "The Sun"],
              correctAnswerIndex: 2,
            },
            {
              question: "What does the Sun provide for Earth?",
              options: ["Only light", "Only heat", "Light and heat"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is a star?",
              options: ["A cold rock", "A massive ball of hot, glowing gas", "A small planet"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
  // Grade 5 - Social Studies/Geography
  {
    id: '35',
    title: 'World Capitals Challenge: Global Knowledge Test!',
    description: 'This course is designed to test and expand your knowledge of capital cities from every continent. A capital city is usually the center of a country\'s government and often its culture and economy. Through interactive quizzes, map drills, and fascinating facts, you\'ll become a true expert in global geography and impress your friends and family with your knowledge of cities around the globe!',
    imageUrl: 'https://picsum.photos/400/250?random=45', // Reverted to random
    videoUrl: 'https://www.youtube.com/embed/c8_QfL_s_1Y', // World capitals quiz
    modules: parseCourseContentToModules(rawCourseContent['35']).map((module, index) => {
      // Example quiz for Module 1: North American Capitals
      if (index === 0) {
        return {
          ...module,
          quiz: [
            {
              question: "What is the capital of the United States?",
              options: ["New York City", "Los Angeles", "Washington, D.C."],
              correctAnswerIndex: 2,
            },
            {
              question: "What is the capital of Canada?",
              options: ["Toronto", "Vancouver", "Ottawa"],
              correctAnswerIndex: 2,
            },
            {
              question: "What is the capital of Mexico?",
              options: ["Cancun", "Mexico City", "Guadalajara"],
              correctAnswerIndex: 1,
            },
          ],
        };
      }
      return module;
    }),
    gradeLevels: ['5'],
  },
];