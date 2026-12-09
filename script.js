const subjects = [
 {id:"triethoc",name:"Triết học Mác - Lênin",icon:"♨",season:"MÙA HẠ • HỎA",chapters:[
  {name:"Chương 1: Khái luận về triết học",questions:[
   {q:"Triết học nghiên cứu vấn đề gì?",a:["Thế giới và mối quan hệ giữa con người với thế giới","Chỉ nghiên cứu kinh tế","Chỉ nghiên cứu sinh học","Chỉ nghiên cứu lịch sử"],c:0,e:"Đây là cách khái quát phạm vi nghiên cứu của triết học."},
   {q:"Thế giới quan là gì?",a:["Toàn bộ quan điểm của con người về thế giới","Một phương pháp tính toán","Một ngành khoa học tự nhiên","Một quy định pháp luật"],c:0,e:"Thế giới quan là hệ thống quan điểm về thế giới và vị trí con người trong thế giới."}
  ]},
  {name:"Chương 2: Chủ nghĩa duy vật",questions:[
   {q:"Theo quan điểm duy vật, cái nào có trước?",a:["Ý thức","Vật chất","Ngôn ngữ","Cảm xúc"],c:1,e:"Chủ nghĩa duy vật khẳng định vật chất có trước và quyết định ý thức."}
  ]},
  {name:"Chương 3: Phép biện chứng",questions:[
   {q:"Phép biện chứng xem xét sự vật trong trạng thái nào?",a:["Cô lập, bất biến","Liên hệ và vận động, phát triển","Không có quan hệ","Chỉ phụ thuộc ý muốn"],c:1,e:"Phép biện chứng xem xét sự vật trong mối liên hệ, vận động và phát triển."}
  ]}
 ]},
 {id:"kinhdoanh",name:"Chuyển đổi số trong kinh doanh",icon:"🍃",season:"MÙA THU • LÁ VÀNG",chapters:[
  {name:"Chương 1: Tổng quan chuyển đổi số",questions:[
   {q:"Chuyển đổi số trong kinh doanh là gì?",a:["Ứng dụng công nghệ số để thay đổi cách vận hành và tạo giá trị","Chỉ mua máy tính mới","Chỉ quảng cáo trên mạng xã hội","Ngừng sử dụng dữ liệu"],c:0,e:"Chuyển đổi số là quá trình ứng dụng công nghệ và dữ liệu để đổi mới hoạt động, mô hình kinh doanh."},
   {q:"Dữ liệu có vai trò gì trong chuyển đổi số?",a:["Không có vai trò","Hỗ trợ ra quyết định và hiểu khách hàng","Chỉ dùng để lưu trữ ảnh","Thay thế mọi nhân viên"],c:1,e:"Dữ liệu giúp doanh nghiệp phân tích, dự báo và ra quyết định tốt hơn."}
  ]},
  {name:"Chương 2: Công nghệ số",questions:[
   {q:"Điện toán đám mây cung cấp điều gì?",a:["Tài nguyên tính toán qua mạng","Chỉ thiết bị in ấn","Chỉ phần mềm ngoại tuyến","Một loại tiền mặt"],c:0,e:"Điện toán đám mây cung cấp tài nguyên như máy chủ, lưu trữ và phần mềm qua Internet."}
  ]},
  {name:"Chương 3: Mô hình kinh doanh số",questions:[
   {q:"Thương mại điện tử là hoạt động nào?",a:["Mua bán hàng hóa, dịch vụ qua phương tiện điện tử","Chỉ bán hàng tại cửa hàng","Chỉ trao đổi tiền mặt","Chỉ vận chuyển hàng hóa"],c:0,e:"Thương mại điện tử thực hiện một phần hoặc toàn bộ quy trình thương mại bằng phương tiện điện tử."}
  ]}
 ]},
 {id:"nghiencuu",name:"Phương pháp nghiên cứu khoa học",icon:"✿",season:"MÙA XUÂN • HOA ANH ĐÀO",chapters:[
  {name:"Chương 1: Tổng quan nghiên cứu",questions:[
   {q:"Nghiên cứu khoa học hướng đến mục đích nào?",a:["Tìm kiếm tri thức có hệ thống","Chỉ ghi chép tùy ý","Khẳng định mọi ý kiến cá nhân","Tránh kiểm chứng"],c:0,e:"Nghiên cứu khoa học nhằm khám phá, phát triển tri thức bằng phương pháp có hệ thống."}
  ]},
  {name:"Chương 2: Xác định vấn đề",questions:[
   {q:"Một vấn đề nghiên cứu tốt cần có đặc điểm nào?",a:["Rõ ràng và có thể nghiên cứu","Không cần giới hạn","Không liên quan dữ liệu","Không thể kiểm chứng"],c:0,e:"Vấn đề nghiên cứu cần được xác định rõ, phù hợp nguồn lực và có khả năng khảo sát."}
  ]}
 ]},
 {id:"tienganh",name:"Tiếng Anh 2",icon:"❄",season:"MÙA ĐÔNG • BĂNG GIÁ",chapters:[
  {name:"Unit 1: Everyday life",questions:[
   {q:"Choose the correct answer: She ___ a student.",a:["am","is","are","be"],c:1,e:"Use 'is' with the subject 'she' in the present simple of be."},
   {q:"Choose the correct answer: They ___ football every Sunday.",a:["plays","playing","play","is play"],c:2,e:"Use the base verb with 'they' in the present simple."}
  ]},
  {name:"Unit 2: Past experiences",questions:[
   {q:"What is the past form of 'go'?",a:["goed","went","gone","going"],c:1,e:"The simple past form of 'go' is 'went'."}
  ]}
 ]}
];

const $ = id => document.getElementById(id);
let activeSubject=null, activeChapter=null, qIndex=0, correct=0, locked=false;
const saved=JSON.parse(localStorage.getItem("studyProgress")||'{"answered":0,"correct":0,"last":null}');
function persist(){localStorage.setItem("studyProgress",JSON.stringify(saved));renderStats();}
function renderStats(){
 $("totalAnswered").textContent=saved.answered;
 $("totalCorrect").textContent=saved.correct;
 $("accuracy").textContent=(saved.answered?Math.round(saved.correct/saved.answered*100):0)+"%";
 const last=saved.last;
 $("resumeTitle").textContent=last?last.subject:"Chưa có bài đang làm";
 $("resumeMeta").textContent=last?last.chapter+" • Câu "+(last.index+1):"Chọn một môn học để bắt đầu nhé.";
 $("resumeBtn").disabled=!last;
}
function renderCourses(){
 $("courses").innerHTML="";
 subjects.forEach((s,i)=>{
  const el=document.createElement("button");el.className="course";
  el.style.setProperty("--accent",["#ff713e","#f5a000","#e66bb7","#38bce9"][i]);
  el.style.setProperty("--tint",["#592c3d","#4c3924","#472b50","#23465e"][i]);
  el.innerHTML=`<span class="course-icon">${s.icon}</span><span class="course-content"><span class="season">${s.season}</span><h2>${s.name}</h2><p>${s.chapters.length} chương • ${s.chapters.reduce((n,c)=>n+c.questions.length,0)} câu mẫu</p></span><span class="arrow">›</span>`;
  el.addEventListener("click",()=>openSubject(s.id));$("courses").appendChild(el);
 });
}
function openSubject(id){
 activeSubject=subjects.find(s=>s.id===id);activeChapter=null;
 $("workspaceTitle").textContent=activeSubject.name;$("courseEyebrow").textContent="CHỌN CHƯƠNG ĐỂ LUYỆN TẬP";
 $("chapterArea").hidden=false;$("quizArea").hidden=true;$("resultArea").hidden=true;$("chapterArea").innerHTML="";
 activeSubject.chapters.forEach((ch,i)=>{
  const b=document.createElement("button");b.className="chapter";
  b.innerHTML=`<b>${ch.name}</b><small>${ch.questions.length} câu hỏi mẫu · Bắt đầu luyện →</small>`;
  b.onclick=()=>startChapter(i);$("chapterArea").appendChild(b);
 });
 $("workspace").scrollIntoView({behavior:"smooth"});
}
function startChapter(i){
 activeChapter=activeSubject.chapters[i];qIndex=0;correct=0;
 $("chapterArea").hidden=true;$("quizArea").hidden=false;$("resultArea").hidden=true;
 showQuestion();
}
function showQuestion(){
 locked=false;const q=activeChapter.questions[qIndex];
 $("quizChapter").textContent=activeChapter.name;
 $("quizCount").textContent=`Câu ${qIndex+1}/${activeChapter.questions.length}`;
 $("progressBar").style.width=((qIndex)/activeChapter.questions.length*100)+"%";
 $("questionText").textContent=q.q;$("feedback").textContent="";$("nextBtn").disabled=true;
 $("nextBtn").textContent=qIndex===activeChapter.questions.length-1?"Xem kết quả →":"Câu tiếp theo →";
 $("answerList").innerHTML="";
 q.a.forEach((answer,i)=>{
  const b=document.createElement("button");b.className="answer";
  b.textContent=String.fromCharCode(65+i)+". "+answer;
  b.onclick=()=>chooseAnswer(i,b);$("answerList").appendChild(b);
 });
 saved.last={subject:activeSubject.name,chapter:activeChapter.name,index:qIndex};persist();
}
function chooseAnswer(i,button){
 if(locked)return;locked=true;const q=activeChapter.questions[qIndex];
 [...$("answerList").children].forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add("correct");});
 saved.answered++;
 if(i===q.c){correct++;saved.correct++;$("feedback").textContent="✓ Chính xác! "+q.e;}
 else{button.classList.add("wrong");$("feedback").textContent="Chưa chính xác. "+q.e;}
 persist();$("nextBtn").disabled=false;
}
function nextQuestion(){
 if(!locked)return;
 if(qIndex<activeChapter.questions.length-1){qIndex++;showQuestion();}
 else showResult();
}
function showResult(){
 $("quizArea").hidden=true;$("resultArea").hidden=false;
 $("scoreText").textContent=`Bạn trả lời đúng ${correct}/${activeChapter.questions.length} câu.`;
 $("resultDetail").textContent=`Tỷ lệ đúng: ${Math.round(correct/activeChapter.questions.length*100)}%. Hãy tiếp tục cố gắng nhé!`;
 $("progressBar").style.width="100%";saved.last=null;persist();
}
$("nextBtn").onclick=nextQuestion;
$("backBtn").onclick=()=>{if(activeSubject)openSubject(activeSubject.id);else $("courses").scrollIntoView({behavior:"smooth"});};
$("quitBtn").onclick=()=>{if(activeSubject)openSubject(activeSubject.id);};
$("retryBtn").onclick=()=>startChapter(activeSubject.chapters.indexOf(activeChapter));
$("chaptersBtn").onclick=()=>openSubject(activeSubject.id);
$("resumeBtn").onclick=()=>{const s=subjects.find(x=>x.name===saved.last?.subject);if(s){openSubject(s.id);const i=s.chapters.findIndex(c=>c.name===saved.last.chapter);startChapter(Math.max(0,i));qIndex=Math.min(saved.last.index,activeChapter.questions.length-1);showQuestion();}};
$("soundBtn").onclick=()=>{$("soundBtn").textContent=$("soundBtn").textContent==="♫"?"♪":"♫";};
renderCourses();renderStats();
