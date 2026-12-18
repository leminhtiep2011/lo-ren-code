/* ============================================================
   THƯ VIỆN NGUỒN HỌC — tuyển chọn, phân loại
   type: docs | course | book | practice | video | tool | roadmap | game | community
   level: 1 = mới bắt đầu, 2 = trung cấp, 3 = nâng cao
   cost: free | freemium | paid       vi: có tiếng Việt
   ============================================================ */
window.RESOURCE_TYPES = {
  docs: 'Tài liệu', course: 'Khoá học', book: 'Sách', practice: 'Luyện tập', video: 'Video',
  tool: 'Công cụ', roadmap: 'Lộ trình', game: 'Trò chơi', community: 'Cộng đồng'
};

window.RESOURCES = [
  // ---------- Tổng hợp / nền tảng ----------
  { id: 'devdocs', name: 'DevDocs', url: 'https://devdocs.io', tags: ['general', 'python', 'html', 'js', 'c', 'sql'], type: 'docs', level: 1, cost: 'free', desc: 'Gom tài liệu chính thức của hàng trăm ngôn ngữ/thư viện vào MỘT giao diện tìm kiếm cực nhanh, dùng được offline. Ghim nó lên thanh dấu trang.', star: true },
  { id: 'fcc', name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn', tags: ['general', 'html', 'js', 'python', 'sql'], type: 'course', level: 1, cost: 'free', desc: 'Chương trình tương tác miễn phí với chứng chỉ: Responsive Web Design, JavaScript, Python, Relational Database, Data Analysis… Hàng nghìn bài tập nhỏ.', star: true },
  { id: 'fcc-yt', name: 'freeCodeCamp (YouTube)', url: 'https://www.youtube.com/@freecodecamp', tags: ['general'], type: 'video', level: 1, cost: 'free', desc: 'Hàng trăm khoá học video dài 2–20 giờ cho gần như mọi công nghệ.' },
  { id: 'mdn', name: 'MDN Web Docs', url: 'https://developer.mozilla.org', tags: ['html', 'js', 'general'], type: 'docs', level: 1, cost: 'free', desc: 'Tài liệu chuẩn mực nhất về HTML, CSS, JavaScript và Web API. Khi nghi ngờ, tra MDN.', star: true },
  { id: 'odin', name: 'The Odin Project', url: 'https://www.theodinproject.com', tags: ['html', 'js', 'git', 'general'], type: 'course', level: 1, cost: 'free', desc: 'Lộ trình full-stack mã nguồn mở theo kiểu “tự xây dự án”, buộc bạn cài môi trường thật và dùng Git từ đầu.', star: true },
  { id: 'cs50x', name: 'Harvard CS50x', url: 'https://cs50.harvard.edu/x/', tags: ['general', 'c', 'python', 'sql', 'html'], type: 'course', level: 1, cost: 'free', desc: 'Khoá nhập môn khoa học máy tính nổi tiếng nhất thế giới: C → Python → SQL → Web. Bài giảng truyền cảm hứng, bài tập rất chất.', star: true },
  { id: 'cs50p', name: 'CS50P — Python', url: 'https://cs50.harvard.edu/python/', tags: ['python'], type: 'course', level: 1, cost: 'free', desc: 'CS50 dành riêng cho Python: hàm, điều kiện, vòng lặp, ngoại lệ, thư viện, unit test, file I/O, regex, OOP.', star: true },
  { id: 'cs50w', name: 'CS50W — Web Programming', url: 'https://cs50.harvard.edu/web/', tags: ['html', 'js', 'python', 'sql'], type: 'course', level: 2, cost: 'free', desc: 'Web với Python (Django) & JavaScript: HTML, CSS, Git, SQL, API, testing, bảo mật.' },
  { id: 'cs50sql', name: 'CS50 SQL', url: 'https://cs50.harvard.edu/sql/', tags: ['sql'], type: 'course', level: 1, cost: 'free', desc: 'Cơ sở dữ liệu với SQLite → PostgreSQL/MySQL: truy vấn, thiết kế, tối ưu, mở rộng.' },
  { id: 'cs50ai', name: 'CS50 AI with Python', url: 'https://cs50.harvard.edu/ai/', tags: ['python', 'ai'], type: 'course', level: 2, cost: 'free', desc: 'Tìm kiếm, tri thức, xác suất, tối ưu, học máy, mạng nơ-ron, xử lý ngôn ngữ — bằng Python.' },
  { id: 'missing', name: 'The Missing Semester (MIT)', url: 'https://missing.csail.mit.edu', tags: ['general', 'git'], type: 'course', level: 1, cost: 'free', desc: 'Những thứ trường học không dạy: shell, terminal, Vim, Git, debug, script. Giúp bạn làm việc nhanh gấp đôi.' },
  { id: 'khan', name: 'Khan Academy — Computing', url: 'https://www.khanacademy.org/computing', tags: ['general', 'js', 'html'], type: 'course', level: 1, cost: 'free', desc: 'Nhập môn cực nhẹ nhàng, có tiếng Việt một phần. Hợp với người rất mới hoặc học sinh.', vi: true },
  { id: 'learnhowtolearn', name: 'Learning How to Learn', url: 'https://www.coursera.org/learn/learning-how-to-learn', tags: ['general'], type: 'course', level: 1, cost: 'free', desc: 'Khoá học về CÁCH học (chế độ tập trung/khuếch tán, chunking, lặp lại ngắt quãng). 15 giờ đáng giá nhất bạn đầu tư.' },
  { id: 'roadmap', name: 'roadmap.sh', url: 'https://roadmap.sh', tags: ['general'], type: 'roadmap', level: 1, cost: 'free', desc: 'Bản đồ tương tác cho từng nghề: Frontend, Backend, DevOps, AI, Data… Dùng để biết “tiếp theo học gì”.', star: true },
  { id: 'fso', name: 'Full Stack Open', url: 'https://fullstackopen.com/en/', tags: ['js', 'general'], type: 'course', level: 2, cost: 'free', desc: 'Khoá của Đại học Helsinki: React, Node.js, MongoDB, GraphQL, TypeScript, testing, CI/CD. Chất lượng đại học, miễn phí.', star: true },
  { id: 'teachyourselfcs', name: 'Teach Yourself CS', url: 'https://teachyourselfcs.com', tags: ['general'], type: 'roadmap', level: 3, cost: 'free', desc: 'Danh sách 9 môn khoa học máy tính cốt lõi kèm sách/bài giảng tốt nhất cho mỗi môn.' },
  { id: 'ossu', name: 'OSSU Computer Science', url: 'https://github.com/ossu/computer-science', tags: ['general'], type: 'roadmap', level: 2, cost: 'free', desc: 'Chương trình cử nhân KHMT tự học hoàn toàn bằng tài nguyên miễn phí.' },
  { id: 'w3schools', name: 'W3Schools', url: 'https://www.w3schools.com', tags: ['html', 'js', 'python', 'sql', 'c'], type: 'docs', level: 1, cost: 'freemium', desc: 'Ví dụ ngắn, “Try it yourself” ngay trên trang. Tốt để tra nhanh cú pháp (nhưng MDN chính xác hơn).' },
  { id: 'scrimba', name: 'Scrimba', url: 'https://scrimba.com', tags: ['html', 'js', 'ai'], type: 'course', level: 1, cost: 'freemium', desc: 'Video tương tác: bạn có thể dừng video và sửa code ngay trong khung hình.' },
  { id: 'vscode', name: 'VS Code Docs', url: 'https://code.visualstudio.com/docs', tags: ['general'], type: 'tool', level: 1, cost: 'free', desc: 'Trình soạn code phổ biến nhất. Học phím tắt, extension, debug.' },
  { id: 'pythontutor', name: 'Python Tutor', url: 'https://pythontutor.com', tags: ['python', 'c', 'js'], type: 'tool', level: 1, cost: 'free', desc: 'Trực quan hoá từng bước chạy code: biến, bộ nhớ, con trỏ. Vũ khí bí mật khi không hiểu code làm gì.', star: true },
  { id: 'regex101', name: 'regex101', url: 'https://regex101.com', tags: ['general', 'python', 'js'], type: 'tool', level: 2, cost: 'free', desc: 'Viết & giải thích biểu thức chính quy (regex) từng ký tự.' },
  { id: 'stackoverflow', name: 'Stack Overflow', url: 'https://stackoverflow.com', tags: ['general'], type: 'community', level: 1, cost: 'free', desc: 'Kho hỏi đáp lập trình lớn nhất. Đọc kỹ cách đặt câu hỏi trước khi hỏi.' },

  // ---------- Tiếng Việt ----------
  { id: 'f8', name: 'F8 — Học lập trình', url: 'https://fullstack.edu.vn', tags: ['html', 'js', 'general'], type: 'course', level: 1, cost: 'freemium', vi: true, desc: 'Khoá học video tiếng Việt về HTML/CSS, JavaScript, ReactJS, Node.js. Rất phổ biến với người mới.' },
  { id: 'howkteam', name: 'Howkteam', url: 'https://howkteam.vn', tags: ['python', 'c', 'sql', 'general'], type: 'course', level: 1, cost: 'free', vi: true, desc: 'Hàng trăm bài học tiếng Việt: C, C++, C#, Python, SQL, cấu trúc dữ liệu.' },
  { id: 'nguyenvanhieu', name: 'Lập trình không khó (Nguyễn Văn Hiếu)', url: 'https://nguyenvanhieu.vn', tags: ['c', 'python', 'general'], type: 'docs', level: 1, cost: 'free', vi: true, desc: 'Blog tiếng Việt với nhiều bài học & bài tập C/C++, thuật toán có lời giải.' },
  { id: 'vnoi', name: 'VNOI Wiki', url: 'https://wiki.vnoi.info', tags: ['algo', 'c'], type: 'docs', level: 2, cost: 'free', vi: true, desc: 'Thư viện thuật toán & cấu trúc dữ liệu tiếng Việt chất lượng cao của cộng đồng Tin học Việt Nam.', star: true },
  { id: 'viblo', name: 'Viblo', url: 'https://viblo.asia', tags: ['general'], type: 'community', level: 2, cost: 'free', vi: true, desc: 'Cộng đồng chia sẻ bài viết kỹ thuật tiếng Việt lớn nhất.' },

  // ---------- Python ----------
  { id: 'pytutorial', name: 'Python Tutorial (chính thức)', url: 'https://docs.python.org/3/tutorial/', tags: ['python'], type: 'docs', level: 1, cost: 'free', desc: 'Hướng dẫn chính thức từ python.org — ngắn gọn, chính xác, luôn cập nhật.', star: true },
  { id: 'futurecoder', name: 'futurecoder', url: 'https://futurecoder.io', tags: ['python'], type: 'course', level: 1, cost: 'free', desc: 'Khoá Python tương tác hoàn toàn trong trình duyệt, gợi ý thông minh, dành riêng cho người mới tuyệt đối.' },
  { id: 'automate', name: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com', tags: ['python'], type: 'book', level: 1, cost: 'free', desc: 'Sách miễn phí: dùng Python tự động hoá việc thật — Excel, PDF, email, web scraping. Động lực tuyệt vời.', star: true },
  { id: 'py4e', name: 'Python for Everybody', url: 'https://www.py4e.com', tags: ['python', 'sql'], type: 'course', level: 1, cost: 'free', desc: 'Khoá của Dr. Chuck: Python, dữ liệu web, SQL. Giảng giải rất dễ hiểu.' },
  { id: 'thinkpython', name: 'Think Python', url: 'https://greenteapress.com/wp/think-python-2e/', tags: ['python'], type: 'book', level: 1, cost: 'free', desc: 'Sách dạy “tư duy như nhà khoa học máy tính” qua Python. Miễn phí.' },
  { id: 'mit6100', name: 'MIT 6.100L (OCW)', url: 'https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/', tags: ['python'], type: 'course', level: 1, cost: 'free', desc: 'Nhập môn KHMT bằng Python của MIT: bài giảng video, bài tập, đề thi.' },
  { id: 'realpython', name: 'Real Python', url: 'https://realpython.com', tags: ['python'], type: 'docs', level: 2, cost: 'freemium', desc: 'Hàng nghìn bài viết Python thực chiến, từ cơ bản tới nâng cao.' },
  { id: 'exercism-py', name: 'Exercism — Python track', url: 'https://exercism.org/tracks/python', tags: ['python'], type: 'practice', level: 1, cost: 'free', desc: 'Bài tập có lộ trình khái niệm + mentor thật review code miễn phí.' },
  { id: 'pep8', name: 'PEP 8 — Style Guide', url: 'https://peps.python.org/pep-0008/', tags: ['python'], type: 'docs', level: 2, cost: 'free', desc: 'Chuẩn viết code Python đẹp. Đọc sau khi đã viết được 500 dòng.' },
  { id: 'fastapi', name: 'FastAPI', url: 'https://fastapi.tiangolo.com', tags: ['python', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'Framework API hiện đại, nhanh, tài liệu xuất sắc dạng tutorial.' },
  { id: 'django', name: 'Django Tutorial', url: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/', tags: ['python', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'Framework web “đủ pin”: ORM, admin, auth. Tutorial chính thức rất bài bản.' },
  { id: 'flask', name: 'Flask', url: 'https://flask.palletsprojects.com', tags: ['python', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'Micro-framework tối giản, tuyệt vời để hiểu web server hoạt động thế nào.' },
  { id: 'numpy', name: 'NumPy — Learn', url: 'https://numpy.org/learn/', tags: ['python', 'ai'], type: 'docs', level: 2, cost: 'free', desc: 'Tính toán mảng số — nền tảng của mọi thư viện khoa học dữ liệu.' },
  { id: 'pandas', name: 'pandas — Getting started', url: 'https://pandas.pydata.org/docs/getting_started/index.html', tags: ['python', 'ai'], type: 'docs', level: 2, cost: 'free', desc: 'Xử lý bảng dữ liệu như Excel nhưng bằng code, mạnh gấp trăm lần.' },
  { id: 'kaggle', name: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', tags: ['python', 'ai', 'sql'], type: 'course', level: 1, cost: 'free', desc: 'Micro-course ngắn: Python, pandas, ML, SQL, visualization — kèm notebook chạy ngay.', star: true },
  { id: 'fastai', name: 'fast.ai — Practical Deep Learning', url: 'https://course.fast.ai', tags: ['python', 'ai'], type: 'course', level: 3, cost: 'free', desc: 'Học deep learning “từ trên xuống”: làm mô hình chạy trước, hiểu lý thuyết sau.' },
  { id: 'karpathy', name: 'Neural Networks: Zero to Hero', url: 'https://karpathy.ai/zero-to-hero.html', tags: ['python', 'ai'], type: 'video', level: 3, cost: 'free', desc: 'Andrej Karpathy tự tay xây mạng nơ-ron và GPT từ con số 0. Huyền thoại.', star: true },
  { id: 'huggingface', name: 'Hugging Face Learn', url: 'https://huggingface.co/learn', tags: ['python', 'ai'], type: 'course', level: 3, cost: 'free', desc: 'Khoá học về LLM, NLP, agent, diffusion với thư viện Transformers.' },
  { id: 'd2l', name: 'Dive into Deep Learning', url: 'https://d2l.ai', tags: ['python', 'ai'], type: 'book', level: 3, cost: 'free', desc: 'Sách deep learning tương tác, mỗi khái niệm đều có code chạy được.' },

  // ---------- HTML & CSS ----------
  { id: 'mdn-learn', name: 'MDN — Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development', tags: ['html'], type: 'course', level: 1, cost: 'free', desc: 'Lộ trình học web chính thức của MDN: HTML, CSS, JS, khả năng tiếp cận, có bài đánh giá.', star: true },
  { id: 'webdev-html', name: 'web.dev — Learn HTML', url: 'https://web.dev/learn/html', tags: ['html'], type: 'course', level: 1, cost: 'free', desc: 'Khoá HTML của đội Chrome: ngữ nghĩa, form, bảng, metadata.' },
  { id: 'webdev-css', name: 'web.dev — Learn CSS', url: 'https://web.dev/learn/css', tags: ['html'], type: 'course', level: 1, cost: 'free', desc: 'Box model, cascade, specificity, flexbox, grid, animation — giải thích sâu và đẹp.' },
  { id: 'webdev-a11y', name: 'web.dev — Learn Accessibility', url: 'https://web.dev/learn/accessibility', tags: ['html'], type: 'course', level: 2, cost: 'free', desc: 'Làm web cho TẤT CẢ mọi người, kể cả người dùng trình đọc màn hình.' },
  { id: 'froggy', name: 'Flexbox Froggy', url: 'https://flexboxfroggy.com', tags: ['html'], type: 'game', level: 1, cost: 'free', desc: 'Trò chơi đưa ếch về lá sen bằng Flexbox. 24 màn = thuộc Flexbox.', vi: true },
  { id: 'gridgarden', name: 'Grid Garden', url: 'https://cssgridgarden.com', tags: ['html'], type: 'game', level: 1, cost: 'free', desc: 'Tưới vườn cà rốt bằng CSS Grid. Có tiếng Việt.', vi: true },
  { id: 'cssdiner', name: 'CSS Diner', url: 'https://flukeout.github.io', tags: ['html'], type: 'game', level: 1, cost: 'free', desc: 'Luyện CSS selector qua trò chơi chọn món ăn.' },
  { id: 'csstricks-flex', name: 'CSS-Tricks: Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', tags: ['html'], type: 'docs', level: 1, cost: 'free', desc: 'Bảng tra Flexbox kinh điển có hình minh hoạ.' },
  { id: 'csstricks-grid', name: 'CSS-Tricks: Guide to Grid', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/', tags: ['html'], type: 'docs', level: 1, cost: 'free', desc: 'Bảng tra CSS Grid đầy đủ nhất.' },
  { id: 'kevinpowell', name: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/@KevinPowell', tags: ['html'], type: 'video', level: 1, cost: 'free', desc: '“Vua CSS” trên YouTube — giúp bạn hết sợ CSS.' },
  { id: 'joshwcomeau', name: 'Josh W. Comeau blog', url: 'https://www.joshwcomeau.com', tags: ['html', 'js'], type: 'docs', level: 2, cost: 'free', desc: 'Bài viết tương tác cực đẹp giải thích CSS & React tận gốc.' },
  { id: 'frontendmentor', name: 'Frontend Mentor', url: 'https://www.frontendmentor.io', tags: ['html', 'js'], type: 'practice', level: 1, cost: 'freemium', desc: 'Thử thách dựng lại giao diện từ bản thiết kế chuyên nghiệp — cách luyện frontend sát thực tế nhất.', star: true },
  { id: 'caniuse', name: 'Can I use', url: 'https://caniuse.com', tags: ['html', 'js'], type: 'tool', level: 2, cost: 'free', desc: 'Kiểm tra tính năng web nào được trình duyệt nào hỗ trợ.' },
  { id: 'validator', name: 'W3C Markup Validator', url: 'https://validator.w3.org', tags: ['html'], type: 'tool', level: 1, cost: 'free', desc: 'Kiểm tra HTML của bạn có hợp chuẩn không.' },
  { id: 'tailwind', name: 'Tailwind CSS', url: 'https://tailwindcss.com/docs', tags: ['html', 'frontend'], type: 'docs', level: 2, cost: 'free', desc: 'Framework CSS utility-first phổ biến nhất hiện nay. Học SAU khi đã vững CSS thuần.' },

  // ---------- JavaScript ----------
  { id: 'javascriptinfo', name: 'javascript.info', url: 'https://javascript.info', tags: ['js'], type: 'docs', level: 1, cost: 'free', desc: 'Giáo trình JavaScript hiện đại hay nhất trên web, từ cơ bản tới nâng cao, có bài tập cuối mỗi chương.', star: true },
  { id: 'eloquent', name: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net', tags: ['js'], type: 'book', level: 2, cost: 'free', desc: 'Sách kinh điển, miễn phí, có sandbox chạy code. Dạy JS và tư duy lập trình sâu sắc.' },
  { id: 'mdn-js', name: 'MDN — JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', tags: ['js'], type: 'docs', level: 1, cost: 'free', desc: 'Hướng dẫn và tham chiếu JavaScript chính xác nhất.' },
  { id: 'ydkjs', name: "You Don't Know JS Yet", url: 'https://github.com/getify/You-Dont-Know-JS', tags: ['js'], type: 'book', level: 3, cost: 'free', desc: 'Loạt sách đào sâu scope, closure, this, prototype, async. Đọc khi muốn thành chuyên gia.' },
  { id: 'javascript30', name: 'JavaScript30', url: 'https://javascript30.com', tags: ['js'], type: 'course', level: 1, cost: 'free', desc: '30 dự án nhỏ trong 30 ngày bằng JS thuần, không framework.' },
  { id: 'jschallenger', name: 'JSchallenger', url: 'https://www.jschallenger.com', tags: ['js'], type: 'practice', level: 1, cost: 'freemium', desc: 'Hàng trăm bài tập JS ngắn, chấm tự động.' },
  { id: 'tshandbook', name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', tags: ['js', 'frontend'], type: 'docs', level: 2, cost: 'free', desc: 'Tài liệu chính thức TypeScript — chuẩn công nghiệp cho dự án JS lớn.' },
  { id: 'react', name: 'react.dev — Learn', url: 'https://react.dev/learn', tags: ['js', 'frontend'], type: 'docs', level: 2, cost: 'free', desc: 'Tài liệu React mới với bài tập tương tác. Thư viện UI phổ biến nhất thế giới.', star: true },
  { id: 'nextjs', name: 'Next.js Learn', url: 'https://nextjs.org/learn', tags: ['js', 'frontend'], type: 'course', level: 2, cost: 'free', desc: 'Khoá học xây dashboard full-stack hoàn chỉnh bằng Next.js.' },
  { id: 'nodejs', name: 'Node.js — Learn', url: 'https://nodejs.org/en/learn', tags: ['js', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'Chạy JavaScript phía server: file, HTTP, module, npm.' },
  { id: 'vue', name: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html', tags: ['js', 'frontend'], type: 'docs', level: 2, cost: 'free', desc: 'Framework UI dễ tiếp cận, tài liệu thân thiện.' },
  { id: 'reactnative', name: 'React Native', url: 'https://reactnative.dev/docs/getting-started', tags: ['js', 'mobile'], type: 'docs', level: 2, cost: 'free', desc: 'Viết app iOS/Android bằng React.' },

  // ---------- C / hệ thống ----------
  { id: 'beej-c', name: "Beej's Guide to C", url: 'https://beej.us/guide/bgc/', tags: ['c'], type: 'book', level: 1, cost: 'free', desc: 'Sách C miễn phí, hài hước, rõ ràng — đặc biệt phần con trỏ.', star: true },
  { id: 'learnc', name: 'learn-c.org', url: 'https://www.learn-c.org', tags: ['c'], type: 'course', level: 1, cost: 'free', desc: 'Bài học C tương tác chạy ngay trên web.' },
  { id: 'cppref-c', name: 'cppreference — C', url: 'https://en.cppreference.com/w/c', tags: ['c'], type: 'docs', level: 2, cost: 'free', desc: 'Tham chiếu chuẩn ngôn ngữ C và thư viện chuẩn.' },
  { id: 'godbolt', name: 'Compiler Explorer', url: 'https://godbolt.org', tags: ['c', 'general'], type: 'tool', level: 2, cost: 'free', desc: 'Viết C/C++/Rust… và xem ngay mã assembly được sinh ra. Hiểu máy tính tận gốc.' },
  { id: 'onlinegdb', name: 'OnlineGDB', url: 'https://www.onlinegdb.com', tags: ['c', 'python'], type: 'tool', level: 1, cost: 'free', desc: 'Biên dịch, chạy và DEBUG C/C++ ngay trên trình duyệt.' },
  { id: 'exercism-c', name: 'Exercism — C track', url: 'https://exercism.org/tracks/c', tags: ['c'], type: 'practice', level: 2, cost: 'free', desc: 'Bài tập C có unit test và mentor.' },
  { id: 'learncpp', name: 'LearnCpp.com', url: 'https://www.learncpp.com', tags: ['c', 'systems'], type: 'course', level: 2, cost: 'free', desc: 'Giáo trình C++ miễn phí tốt nhất, cập nhật C++ hiện đại.' },
  { id: 'nand2tetris', name: 'Nand2Tetris', url: 'https://www.nand2tetris.org', tags: ['c', 'systems', 'general'], type: 'course', level: 3, cost: 'free', desc: 'Tự xây máy tính từ cổng NAND tới hệ điều hành và trò Tetris. Trải nghiệm “giác ngộ”.' },
  { id: 'ostep', name: 'OSTEP — Operating Systems', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', tags: ['c', 'systems'], type: 'book', level: 3, cost: 'free', desc: 'Sách hệ điều hành miễn phí, dễ đọc nhất: tiến trình, bộ nhớ ảo, đồng thời, file system.' },
  { id: 'beej-net', name: "Beej's Guide to Network Programming", url: 'https://beej.us/guide/bgnet/', tags: ['c', 'systems'], type: 'book', level: 3, cost: 'free', desc: 'Lập trình socket mạng bằng C.' },
  { id: 'rustbook', name: 'The Rust Book', url: 'https://doc.rust-lang.org/book/', tags: ['systems'], type: 'book', level: 2, cost: 'free', desc: 'Sách chính thức của Rust — ngôn ngữ hệ thống an toàn bộ nhớ.' },
  { id: 'rustlings', name: 'Rustlings', url: 'https://github.com/rust-lang/rustlings', tags: ['systems'], type: 'practice', level: 2, cost: 'free', desc: 'Bài tập nhỏ sửa lỗi để học Rust.' },
  { id: 'gotour', name: 'A Tour of Go', url: 'https://go.dev/tour', tags: ['systems', 'backend'], type: 'course', level: 2, cost: 'free', desc: 'Tour tương tác chính thức của Go.' },
  { id: 'gobyexample', name: 'Go by Example', url: 'https://gobyexample.com', tags: ['systems', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'Học Go qua ví dụ ngắn có chú thích.' },
  { id: 'javamooc', name: 'Java Programming MOOC', url: 'https://java-programming.mooc.fi', tags: ['general'], type: 'course', level: 1, cost: 'free', desc: 'Khoá Java của ĐH Helsinki với hàng trăm bài tập tự chấm.' },
  { id: 'kotlin', name: 'Kotlin Docs', url: 'https://kotlinlang.org/docs/getting-started.html', tags: ['mobile'], type: 'docs', level: 2, cost: 'free', desc: 'Ngôn ngữ chính thức cho Android.' },
  { id: 'flutter', name: 'Flutter Docs', url: 'https://docs.flutter.dev', tags: ['mobile'], type: 'docs', level: 2, cost: 'free', desc: 'Một codebase cho iOS, Android, web, desktop.' },

  // ---------- SQL ----------
  { id: 'sqlbolt', name: 'SQLBolt', url: 'https://sqlbolt.com', tags: ['sql'], type: 'practice', level: 1, cost: 'free', desc: '18 bài học SQL tương tác ngắn gọn. Bắt đầu SQL ở đây.', star: true },
  { id: 'sqlzoo', name: 'SQLZoo', url: 'https://www.sqlzoo.net', tags: ['sql'], type: 'practice', level: 1, cost: 'free', desc: 'Bài tập SQL từ dễ đến khó trên dữ liệu thật (quốc gia, Nobel, bóng đá).' },
  { id: 'selectstar', name: 'Select Star SQL', url: 'https://selectstarsql.com', tags: ['sql'], type: 'book', level: 1, cost: 'free', desc: 'Sách SQL tương tác dựa trên một bộ dữ liệu thật.' },
  { id: 'sqlmystery', name: 'SQL Murder Mystery', url: 'https://mystery.knightlab.com', tags: ['sql'], type: 'game', level: 1, cost: 'free', desc: 'Phá án mạng bằng truy vấn SQL. Cực cuốn!' },
  { id: 'pgexercises', name: 'PostgreSQL Exercises', url: 'https://pgexercises.com', tags: ['sql'], type: 'practice', level: 2, cost: 'free', desc: 'Bài tập SQL nâng cao: JOIN, subquery, window function.' },
  { id: 'sqlite', name: 'SQLite — SQL syntax', url: 'https://www.sqlite.org/lang.html', tags: ['sql'], type: 'docs', level: 2, cost: 'free', desc: 'Tài liệu cú pháp SQL của SQLite (CSDL dùng trong các bài tập ở đây).' },
  { id: 'postgres', name: 'PostgreSQL Tutorial (chính thức)', url: 'https://www.postgresql.org/docs/current/tutorial.html', tags: ['sql', 'backend'], type: 'docs', level: 2, cost: 'free', desc: 'CSDL quan hệ mã nguồn mở mạnh nhất. Lựa chọn mặc định cho backend.' },

  // ---------- Git ----------
  { id: 'learngitbranching', name: 'Learn Git Branching', url: 'https://learngitbranching.js.org/?locale=vi', tags: ['git'], type: 'game', level: 1, cost: 'free', vi: true, desc: 'Học Git bằng hình ảnh trực quan, có tiếng Việt. Cách tốt nhất để hiểu branch, merge, rebase.', star: true },
  { id: 'progit', name: 'Pro Git (sách)', url: 'https://git-scm.com/book/en/v2', tags: ['git'], type: 'book', level: 1, cost: 'free', desc: 'Sách Git chính thức, miễn phí, đọc online.' },
  { id: 'githubskills', name: 'GitHub Skills', url: 'https://skills.github.com', tags: ['git'], type: 'course', level: 1, cost: 'free', desc: 'Khoá học tương tác ngay trong kho GitHub: PR, Actions, Pages.' },
  { id: 'ohshitgit', name: 'Oh Shit, Git!?!', url: 'https://ohshitgit.com', tags: ['git'], type: 'docs', level: 1, cost: 'free', desc: 'Cách cứu vãn khi lỡ tay làm hỏng Git, viết bằng ngôn ngữ đời thường.' },
  { id: 'githubdocs', name: 'GitHub Docs — Get started', url: 'https://docs.github.com/en/get-started', tags: ['git'], type: 'docs', level: 1, cost: 'free', desc: 'Hướng dẫn chính thức GitHub.' },

  // ---------- Thuật toán & luyện tập ----------
  { id: 'exercism', name: 'Exercism', url: 'https://exercism.org', tags: ['practice', 'python', 'js', 'c', 'algo'], type: 'practice', level: 1, cost: 'free', desc: '70+ ngôn ngữ, bài tập có mentor review miễn phí.' },
  { id: 'codewars', name: 'Codewars', url: 'https://www.codewars.com', tags: ['algo', 'python', 'js', 'c'], type: 'practice', level: 1, cost: 'free', desc: 'Bài tập “kata” xếp hạng kyu; xem lời giải của người khác để học cách viết hay.' },
  { id: 'leetcode', name: 'LeetCode', url: 'https://leetcode.com', tags: ['algo'], type: 'practice', level: 2, cost: 'freemium', desc: 'Nền tảng luyện phỏng vấn thuật toán phổ biến nhất.' },
  { id: 'neetcode', name: 'NeetCode', url: 'https://neetcode.io', tags: ['algo'], type: 'roadmap', level: 2, cost: 'freemium', desc: 'Lộ trình 150 bài LeetCode theo mẫu, có video giải thích từng bài.', star: true },
  { id: 'hackerrank', name: 'HackerRank', url: 'https://www.hackerrank.com', tags: ['algo', 'sql', 'python'], type: 'practice', level: 1, cost: 'free', desc: 'Bài tập theo chủ đề, có track SQL và Python rất tốt.' },
  { id: 'cses', name: 'CSES Problem Set', url: 'https://cses.fi/problemset/', tags: ['algo'], type: 'practice', level: 3, cost: 'free', desc: '300 bài thuật toán kinh điển xếp theo chủ đề.' },
  { id: 'projecteuler', name: 'Project Euler', url: 'https://projecteuler.net', tags: ['algo'], type: 'practice', level: 2, cost: 'free', desc: 'Bài toán toán học + lập trình. Rèn tư duy tối ưu.' },
  { id: 'aoc', name: 'Advent of Code', url: 'https://adventofcode.com', tags: ['algo'], type: 'practice', level: 2, cost: 'free', desc: 'Lịch giải đố lập trình 1–25 tháng 12 hằng năm. Cộng đồng sôi động.' },
  { id: 'visualgo', name: 'VisuAlgo', url: 'https://visualgo.net', tags: ['algo'], type: 'tool', level: 1, cost: 'free', desc: 'Hoạt hình hoá thuật toán sắp xếp, cây, đồ thị. Có tiếng Việt.', vi: true },
  { id: 'thealgorithms', name: 'The Algorithms', url: 'https://the-algorithms.com', tags: ['algo', 'python', 'c', 'js'], type: 'docs', level: 2, cost: 'free', desc: 'Kho cài đặt thuật toán mã nguồn mở bằng mọi ngôn ngữ.' },
  { id: 'techinterview', name: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org', tags: ['career'], type: 'docs', level: 2, cost: 'free', desc: 'Cẩm nang phỏng vấn: CV, thuật toán, hành vi, đàm phán lương.' },
  { id: 'sysdesign', name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', tags: ['backend', 'career'], type: 'docs', level: 3, cost: 'free', desc: 'Học thiết kế hệ thống quy mô lớn: cache, load balancer, sharding…' },

  // ---------- Dự án & sự nghiệp ----------
  { id: 'byox', name: 'Build Your Own X', url: 'https://github.com/codecrafters-io/build-your-own-x', tags: ['general', 'career'], type: 'roadmap', level: 3, cost: 'free', desc: 'Tự xây lại Git, Redis, database, trình duyệt, ngôn ngữ lập trình… “Cái gì tôi không tạo được, tôi không hiểu.”', star: true },
  { id: 'codecrafters', name: 'CodeCrafters', url: 'https://codecrafters.io', tags: ['general', 'career'], type: 'practice', level: 3, cost: 'freemium', desc: 'Thử thách xây Redis, Git, SQLite, HTTP server từng bước, chấm tự động.' },
  { id: 'appideas', name: 'App Ideas', url: 'https://github.com/florinpop17/app-ideas', tags: ['general'], type: 'roadmap', level: 1, cost: 'free', desc: 'Hàng trăm ý tưởng ứng dụng chia 3 cấp độ, có user story rõ ràng.' },
  { id: 'goodfirstissue', name: 'Good First Issue', url: 'https://goodfirstissue.dev', tags: ['career', 'git'], type: 'community', level: 2, cost: 'free', desc: 'Tìm issue dễ trong dự án open source để đóng góp lần đầu.' },
  { id: 'ghpages', name: 'GitHub Pages', url: 'https://pages.github.com', tags: ['html', 'career'], type: 'tool', level: 1, cost: 'free', desc: 'Deploy website tĩnh miễn phí từ kho GitHub.' },
  { id: 'vercel', name: 'Vercel', url: 'https://vercel.com/docs', tags: ['frontend', 'career'], type: 'tool', level: 1, cost: 'freemium', desc: 'Deploy web/Next.js chỉ với một lần push.' },
  { id: 'docker', name: 'Docker — Get started', url: 'https://docs.docker.com/get-started/', tags: ['backend'], type: 'docs', level: 2, cost: 'free', desc: 'Đóng gói ứng dụng vào container chạy giống nhau ở mọi nơi.' },
  { id: 'portswigger', name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', tags: ['security'], type: 'course', level: 2, cost: 'free', desc: 'Học bảo mật web với lab thực hành miễn phí: SQL injection, XSS, CSRF…' },
  { id: 'overthewire', name: 'OverTheWire Wargames', url: 'https://overthewire.org/wargames/', tags: ['security', 'general'], type: 'game', level: 2, cost: 'free', desc: 'Trò chơi bảo mật qua SSH. Bandit là cách vui nhất để thành thạo terminal Linux.' }
];
