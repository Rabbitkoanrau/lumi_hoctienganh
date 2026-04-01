// LUMI ENGLISH — Lesson Content Data
const LESSONS = {
  day1: {
    title: "Greetings",
    titleVn: "Chào hỏi",
    icon: "👋",
    words: [
      { english: "Hello", vietnamese: "Xin chào", phonetic: "/həˈloʊ/", audio: "heh-LOH" },
      { english: "Goodbye", vietnamese: "Tạm biệt", phonetic: "/ɡʊdˈbaɪ/", audio: "gud-BYE" },
      { english: "Thank you", vietnamese: "Cảm ơn", phonetic: "/θæŋk juː/", audio: "THANK yoo" },
      { english: "Please", vietnamese: "Làm ơn", phonetic: "/pliːz/", audio: "PLEEZ" },
      { english: "Sorry", vietnamese: "Xin lỗi", phonetic: "/ˈsɒri/", audio: "SAH-ree" },
      { english: "Yes", vietnamese: "Vâng / Có", phonetic: "/jɛs/", audio: "YES" },
      { english: "No", vietnamese: "Không", phonetic: "/noʊ/", audio: "NOH" },
      { english: "My name is...", vietnamese: "Tên tôi là...", phonetic: "/maɪ neɪm ɪz/", audio: "my NAYM iz" }
    ]
  },
  day2: {
    title: "Numbers & Feelings",
    titleVn: "Số & Cảm xúc",
    icon: "🔢",
    words: [
      { english: "One", vietnamese: "Một", phonetic: "/wʌn/", audio: "WUN" },
      { english: "Two", vietnamese: "Hai", phonetic: "/tuː/", audio: "TOO" },
      { english: "Three", vietnamese: "Ba", phonetic: "/θriː/", audio: "THREE" },
      { english: "How are you?", vietnamese: "Bạn khỏe không?", phonetic: "/haʊ ɑːr juː/", audio: "how AR yoo" },
      { english: "I'm fine", vietnamese: "Tôi khỏe", phonetic: "/aɪm faɪn/", audio: "aym FYNE" },
      { english: "Good", vietnamese: "Tốt", phonetic: "/ɡʊd/", audio: "GUD" },
      { english: "Happy", vietnamese: "Vui", phonetic: "/ˈhæpi/", audio: "HAP-ee" },
      { english: "Tired", vietnamese: "Mệt", phonetic: "/taɪərd/", audio: "TY-urd" }
    ]
  },
  day3: {
    title: "Daily Things",
    titleVn: "Đồ vật hàng ngày",
    icon: "📱",
    words: [
      { english: "Water", vietnamese: "Nước", phonetic: "/ˈwɔːtər/", audio: "WAH-ter" },
      { english: "Food", vietnamese: "Đồ ăn", phonetic: "/fuːd/", audio: "FOOD" },
      { english: "Phone", vietnamese: "Điện thoại", phonetic: "/foʊn/", audio: "FOHN" },
      { english: "Money", vietnamese: "Tiền", phonetic: "/ˈmʌni/", audio: "MUN-ee" },
      { english: "House", vietnamese: "Nhà", phonetic: "/haʊs/", audio: "HOWS" },
      { english: "Car", vietnamese: "Xe hơi", phonetic: "/kɑːr/", audio: "KAR" },
      { english: "Coffee", vietnamese: "Cà phê", phonetic: "/ˈkɒfi/", audio: "KAW-fee" },
      { english: "Friend", vietnamese: "Bạn bè", phonetic: "/frɛnd/", audio: "FREND" }
    ]
  }
};

// Generate quiz questions from word list
function generateQuiz(dayKey) {
  const day = LESSONS[dayKey];
  if (!day) return [];
  const questions = [];
  const words = [...day.words];
  
  for (let i = 0; i < words.length; i++) {
    const correct = words[i];
    // Get 2 wrong answers
    const wrongPool = words.filter((_, idx) => idx !== i);
    const shuffled = wrongPool.sort(() => Math.random() - 0.5);
    const wrong1 = shuffled[0];
    const wrong2 = shuffled[1];
    
    // Randomly choose question type
    const type = Math.random() > 0.5 ? 'en-to-vn' : 'vn-to-en';
    
    let question, options, correctIdx;
    if (type === 'en-to-vn') {
      question = { text: correct.english, subtext: 'Chọn nghĩa tiếng Việt', phonetic: correct.phonetic };
      const opts = [
        { text: correct.vietnamese, isCorrect: true },
        { text: wrong1.vietnamese, isCorrect: false },
        { text: wrong2.vietnamese, isCorrect: false }
      ].sort(() => Math.random() - 0.5);
      options = opts;
    } else {
      question = { text: correct.vietnamese, subtext: 'Chọn từ tiếng Anh', phonetic: '' };
      const opts = [
        { text: correct.english, isCorrect: true },
        { text: wrong1.english, isCorrect: false },
        { text: wrong2.english, isCorrect: false }
      ].sort(() => Math.random() - 0.5);
      options = opts;
    }
    
    questions.push({ question, options, word: correct });
  }
  
  return questions;
}

// Chat dialogue trees
const CHAT_DIALOGUES = {
  greetings: {
    title: "Say Hello! 👋",
    titleVn: "Nói xin chào!",
    steps: [
      {
        bot: "Hi there! 😊 Let's practice saying hello!",
        botVn: "Chào bạn! 😊 Hãy tập nói xin chào nhé!",
        choices: null
      },
      {
        bot: "When you meet someone, you say...",
        botVn: "Khi gặp ai đó, bạn nói...",
        choices: [
          { text: "Hello! 👋", correct: true, response: "Perfect! 🎉 'Hello' is the most common greeting!", responseVn: "Tuyệt vời! 🎉 'Hello' là lời chào phổ biến nhất!" },
          { text: "Goodbye! 👋", correct: false, response: "Almost! 'Goodbye' is for when you leave. Try 'Hello'! 😊", responseVn: "Gần đúng rồi! 'Goodbye' dùng khi chia tay. Thử 'Hello' nhé! 😊" },
          { text: "Sorry! 👋", correct: false, response: "Not quite! 'Sorry' is for apologizing. The answer is 'Hello'! 💪", responseVn: "Chưa đúng! 'Sorry' dùng khi xin lỗi. Đáp án là 'Hello'! 💪" }
        ]
      },
      {
        bot: "Great! Now someone asks: 'What's your name?' You say...",
        botVn: "Tốt lắm! Ai đó hỏi: 'What's your name?' Bạn nói...",
        choices: [
          { text: "My name is {name}", correct: true, response: "Awesome! 🌟 Nice to meet you, {name}!", responseVn: "Tuyệt! 🌟 Rất vui được gặp bạn, {name}!" },
          { text: "I'm fine, thank you", correct: false, response: "That's how you answer 'How are you?' - for 'What's your name?', say 'My name is...' 😊", responseVn: "Đó là câu trả lời cho 'How are you?' - với 'What's your name?', hãy nói 'My name is...' 😊" },
          { text: "Yes, please", correct: false, response: "Not quite! For 'What's your name?', try 'My name is {name}' 💪", responseVn: "Chưa đúng! Với 'What's your name?', thử 'My name is {name}' 💪" }
        ]
      },
      {
        bot: "Someone says 'Thank you' to you. You respond...",
        botVn: "Ai đó nói 'Thank you' với bạn. Bạn đáp...",
        choices: [
          { text: "You're welcome! 😊", correct: true, response: "Perfect! 🎉 You're a natural!", responseVn: "Hoàn hảo! 🎉 Bạn giỏi lắm!" },
          { text: "Hello! 😊", correct: false, response: "Hmm, 'Hello' is for greeting. Try 'You're welcome'! 😊", responseVn: "'Hello' là để chào. Thử 'You're welcome' nhé! 😊" },
          { text: "Sorry! 😊", correct: false, response: "Not quite! When someone thanks you, say 'You're welcome'! 💪", responseVn: "Chưa đúng! Khi ai cảm ơn bạn, nói 'You're welcome'! 💪" }
        ]
      },
      {
        bot: "Amazing job, {name}! 🎉 You just had your first English conversation! I'm so proud of you! 🚀",
        botVn: "Tuyệt vời, {name}! 🎉 Bạn vừa có cuộc hội thoại tiếng Anh đầu tiên! Tôi rất tự hào về bạn! 🚀",
        choices: null
      }
    ]
  },
  feelings: {
    title: "How are you? 😊",
    titleVn: "Bạn khỏe không?",
    steps: [
      {
        bot: "Let's learn to talk about feelings! Ready? 😊",
        botVn: "Hãy học cách nói về cảm xúc nhé! Sẵn sàng chưa? 😊",
        choices: null
      },
      {
        bot: "I ask you: 'How are you?' — What do you say?",
        botVn: "Tôi hỏi: 'How are you?' — Bạn nói gì?",
        choices: [
          { text: "I'm fine, thank you! 😊", correct: true, response: "Great answer! 🎉 That's the classic reply!", responseVn: "Câu trả lời hay! 🎉 Đó là cách đáp kinh điển!" },
          { text: "My name is {name}", correct: false, response: "That answers 'What's your name?' — For 'How are you?', try 'I'm fine, thank you' 😊", responseVn: "Đó là trả lời cho 'What's your name?' — Với 'How are you?', thử 'I'm fine, thank you' 😊" },
          { text: "Goodbye!", correct: false, response: "Oops! 'Goodbye' is for leaving. Try 'I'm fine, thank you' 💪", responseVn: "'Goodbye' là để chia tay. Thử 'I'm fine, thank you' 💪" }
        ]
      },
      {
        bot: "Now tell me — are you happy or tired today?",
        botVn: "Giờ nói cho tôi — hôm nay bạn vui hay mệt?",
        choices: [
          { text: "I'm happy! 😄", correct: true, response: "Me too! Talking with you makes me happy! 🌟", responseVn: "Tôi cũng vậy! Nói chuyện với bạn khiến tôi vui! 🌟" },
          { text: "I'm tired 😴", correct: true, response: "That's okay! Rest well after this lesson! You're doing great! 💪", responseVn: "Không sao! Nghỉ ngơi sau bài học nhé! Bạn đang làm tốt lắm! 💪" }
        ]
      },
      {
        bot: "You're doing so well, {name}! 🎉 You can now introduce yourself AND talk about feelings! 🚀",
        botVn: "Bạn giỏi quá, {name}! 🎉 Bạn giờ có thể giới thiệu bản thân VÀ nói về cảm xúc! 🚀",
        choices: null
      }
    ]
  }
};
