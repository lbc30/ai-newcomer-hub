const stateKey = "heritageForumStateV2";
let currentUser = { name: "我", department: "新员工", position: "成员", role: "newcomer" };

const boards = [
  { id: "pitfall", title: "部门避坑指南", kind: "核心上线", desc: "过来人写下部门协作、例会偏好、资料命名、沟通节奏等真实经验。", prompt: "适合发：每周例会老板最看重什么？跨部门找谁确认最快？新人最容易忽略什么？" },
  { id: "archive", title: "时光档案馆", kind: "核心上线", desc: "老照片、老故事、工地记忆和团队变迁，让新老员工自然产生话题。", prompt: "适合发：某年年会、项目现场、搬办公室、第一次通宵攻关背后的故事。" },
  { id: "bounty", title: "悬赏令", kind: "核心上线", desc: "把工作卡点变成可协作的小任务，用积分鼓励回答和方案共创。", prompt: "适合发：一个明确问题、期望结果、你已有材料、悬赏积分。" },
  { id: "toolbox", title: "入职百宝箱", kind: "硬通货", desc: "HR 没空细讲、新人又不敢多问的问题沉淀成 FAQ。", prompt: "适合发：内网密码、报销流程、软件安装、周边生活、常用联系人。" },
  { id: "resources", title: "资源寻宝图", kind: "硬通货", desc: "公共网盘、设计素材、PPT 模板、行业报告、CAD 模块包的索引入口。", prompt: "适合发：资源名、适用场景、入口位置、维护人、是否需要权限。" },
  { id: "friends", title: "老友记访谈录", kind: "情感连接", desc: "每周访谈一位老员工，聊崩溃瞬间、最酷决定、成长转折。", prompt: "适合发：想采访谁、想问什么、对新人有什么启发。" },
  { id: "treehole", title: "匿名树洞", kind: "情绪安全", desc: "允许匿名说出压力、迷茫和真实困惑，也让管理者看到团队情绪。", prompt: "适合发：试用期压力、不会提问、带新人疲惫、需要鼓励。" },
  { id: "swap", title: "技能互换集市", kind: "互动粘性", desc: "新人教 AI、剪视频、做自动化；老员工教流程图、汇报、专业判断。", prompt: "适合发：我能教什么、我想学什么、可约时间。" },
  { id: "pantry", title: "茶水间闲聊", kind: "日常破冰", desc: "非工作话题、午饭拼单、运动搭子、城市生活，让关系轻松长出来。", prompt: "适合发：午饭推荐、运动约局、城市探索、兴趣同好。" }
];

const defaultState = {
  points: 260,
  selectedBoard: "pitfall",
  posts: [
    { id: 1, board: "pitfall", badge: "最佳答案", title: "第一次参加部门周例会，汇报要注意什么？", body: "新人容易把过程讲太细。建议先讲结论，再讲风险和需要协调的事项；如果没结论，也要讲下一步怎么推进。", author: "线路所老员工", anonymous: false, time: "今天 09:20", likes: 28, bounty: 0, solved: true, replies: [{ author: "2026 新员工", text: "这个太救命了，我之前一直不知道该讲到什么粒度。", best: false }, { author: "项目经理", text: "补充一点：不要只报喜，风险提前说清楚反而更专业。", best: true }] },
    { id: 2, board: "archive", badge: "老照片", title: "2018 年，我们在项目现场吃过的那顿盒饭", body: "那天临时改方案，大家蹲在临建旁边边吃边讨论。现在看照片很普通，但那是我第一次感到团队真的能扛事。", author: "桥隧前辈", anonymous: false, time: "昨天 18:10", likes: 42, bounty: 0, solved: false, replies: [{ author: "新人小李", text: "这种故事比宣传片更能让我理解团队。", best: false }] },
    { id: 3, board: "bounty", badge: "悬赏 50", title: "求一个 CAD 图块包分类和命名方案", body: "图块包越来越乱，想做一个新人也能看懂的目录。希望能按专业、用途、版本维护人组织。", author: "制图新人", anonymous: false, time: "昨天 15:42", likes: 17, bounty: 50, solved: false, replies: [] },
    { id: 4, board: "treehole", badge: "匿名", title: "试用期感觉自己什么都不会，正常吗？", body: "每天都在吸收新东西，怕问太多显得能力差。想听听大家刚入职时怎么熬过来的。", author: "匿名新人", anonymous: true, time: "周二 22:31", likes: 35, bounty: 0, solved: false, replies: [{ author: "匿名老员工", text: "非常正常。你不是要立刻会所有东西，而是要学会把问题问清楚。", best: false }] },
    { id: 5, board: "swap", badge: "互换", title: "我教 ChatGPT 提示词，想学专业流程图", body: "我会用 AI 整理会议纪要、写学习计划，也会做简单自动化。想找前辈教我怎么画专业流程图。", author: "AI 兴趣组新人", anonymous: false, time: "周一 16:00", likes: 21, bounty: 0, solved: false, replies: [{ author: "总图前辈", text: "可以约半小时，我拿一个脱敏案例讲。", best: false }] }
  ],
  resources: [
    { id: 1, type: "资料入口", title: "公共资料入口索引", desc: "把公共网盘、模板库、常用制度入口集中成一个新人导航页。", owner: "资料管理员", saves: 31 },
    { id: 2, type: "模板素材", title: "新人汇报 PPT 模板", desc: "适合培训汇报、阶段复盘、项目学习笔记的结构模板。", owner: "青年工作组", saves: 26 },
    { id: 3, type: "工具教程", title: "CAD 图层与图块管理入门", desc: "用脱敏示例讲清图层命名、图块分类、版本维护。", owner: "制图小组", saves: 19 },
    { id: 4, type: "行业资料", title: "城市轨道交通入门阅读清单", desc: "公开资料链接合集，适合新员工建立行业背景。", owner: "老友记访谈组", saves: 12 }
  ],
  memories: [
    { id: 1, title: "搬进新办公区的第一天", story: "有人负责搬资料，有人负责调试设备，中午大家围在临时桌子旁吃饭。", year: "2016", author: "办公室前辈" },
    { id: 2, title: "项目现场的雨夜讨论", story: "方案卡住的时候，最有用的不是喊口号，而是每个人把自己的专业边界讲清楚。", year: "2019", author: "桥隧前辈" },
    { id: 3, title: "第一次青年技术沙龙", story: "一开始没人敢提问，后来一个新人问了最基础的问题，反而打开了全场。", year: "2023", author: "青年社团" }
  ]
};

let state = loadState();
const boardGrid = document.querySelector("#boardGrid");
const boardDetail = document.querySelector("#boardDetail");
const postList = document.querySelector("#postList");
const postSearch = document.querySelector("#postSearch");
const postCategory = document.querySelector("#postCategory");
const bountyList = document.querySelector("#bountyList");
const memoryGrid = document.querySelector("#memoryGrid");
const resourceGrid = document.querySelector("#resourceGrid");
const resourceSearch = document.querySelector("#resourceSearch");
const resourceType = document.querySelector("#resourceType");
const composeDialog = document.querySelector("#composeDialog");
const composeForm = document.querySelector("#composeForm");
const composeTitle = document.querySelector("#composeTitle");
const composeCategory = document.querySelector("#composeCategory");
const postDialog = document.querySelector("#postDialog");
const postDetail = document.querySelector("#postDetail");
const resourceDialog = document.querySelector("#resourceDialog");
const resourceDetail = document.querySelector("#resourceDetail");
const resourceFormDialog = document.querySelector("#resourceFormDialog");
const resourceForm = document.querySelector("#resourceForm");
const memoryDialog = document.querySelector("#memoryDialog");
const memoryForm = document.querySelector("#memoryForm");
const leaderDialog = document.querySelector("#leaderDialog");
const leaderboard = document.querySelector("#leaderboard");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatLog = document.querySelector("#chatLog");

function clone(obj){ return JSON.parse(JSON.stringify(obj)); }
function loadState(){ try { return Object.assign(clone(defaultState), JSON.parse(localStorage.getItem(stateKey)) || {}); } catch { return clone(defaultState); } }
function saveState(){ localStorage.setItem(stateKey, JSON.stringify(state)); }
function boardById(id){ return boards.find(function(board){ return board.id === id; }); }
function esc(text){ return String(text).replace(/[&<>"]/g, function(ch){ return ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[ch]; }); }

function updateMetrics(){
  const answers = state.posts.reduce(function(sum, post){ return sum + post.replies.length; }, 0);
  document.querySelector("#postCount").textContent = state.posts.length;
  document.querySelector("#answerCount").textContent = answers;
  document.querySelector("#resourceCount").textContent = state.resources.length;
  document.querySelector("#pointCount").textContent = state.points;
}

function renderBoardOptions(){
  postCategory.innerHTML = '<option value="all">全部版块</option>' + boards.map(function(board){ return '<option value="' + board.id + '">' + board.title + '</option>'; }).join('');
  composeCategory.innerHTML = boards.map(function(board){ return '<option value="' + board.id + '">' + board.title + '</option>'; }).join('');
}

function renderBoards(){
  boardGrid.innerHTML = boards.map(function(board){ return '<button type="button" class="board-card ' + (state.selectedBoard === board.id ? 'active' : '') + '" data-board="' + board.id + '"><span>' + board.kind + '</span><strong>' + board.title + '</strong><p>' + board.desc + '</p></button>'; }).join('');
  const selected = boardById(state.selectedBoard);
  boardDetail.innerHTML = '<strong>' + selected.title + '</strong><p>' + selected.prompt + '</p>';
}

function postCard(post){
  const board = boardById(post.board);
  return '<button type="button" class="post-card" data-post="' + post.id + '"><div class="post-top"><span class="badge">' + post.badge + '</span><span>' + board.title + '</span></div><h3>' + esc(post.title) + '</h3><p>' + esc(post.body) + '</p><div class="post-meta"><span>' + (post.anonymous ? '匿名用户' : esc(post.author)) + '</span><span>' + post.time + '</span><span>' + post.likes + ' 赞</span><span>' + post.replies.length + ' 回复</span></div></button>';
}
function renderPosts(){
  const keyword = postSearch.value.trim().toLowerCase();
  const category = postCategory.value;
  const filtered = state.posts.filter(function(post){
    const categoryMatch = category === 'all' ? post.board === state.selectedBoard : post.board === category;
    const keywordMatch = (post.title + post.body + post.author + boardById(post.board).title).toLowerCase().includes(keyword);
    return categoryMatch && keywordMatch;
  });
  postList.innerHTML = filtered.map(postCard).join('') || '<div class="empty-state">这个版块还没有相关内容，适合发第一帖。</div>';
  updateMetrics();
}

function renderPostDetail(id){
  const post = state.posts.find(function(item){ return item.id === id; });
  const board = boardById(post.board);
  const replies = post.replies.length ? post.replies.map(function(reply, index){ return '<article class="reply ' + (reply.best ? 'best' : '') + '"><strong>' + esc(reply.author) + (reply.best ? ' · 最佳答案' : '') + '</strong><p>' + esc(reply.text) + '</p>' + (!reply.best ? '<button type="button" data-best-reply="' + post.id + ':' + index + '">设为最佳</button>' : '') + '</article>'; }).join('') : '<div class="empty-state">还没有回复。这个状态适合展示“等待老员工答疑”的真实流程。</div>';
  postDetail.innerHTML = '<span class="badge">' + board.title + '</span><h2>' + esc(post.title) + '</h2><p>' + esc(post.body) + '</p><div class="post-meta"><span>' + (post.anonymous ? '匿名发布' : '作者：' + esc(post.author)) + '</span><span>' + post.time + '</span><span>' + post.likes + ' 赞</span><span>' + (post.bounty ? '悬赏 ' + post.bounty + ' 分' : '无悬赏') + '</span></div><div class="detail-actions"><button type="button" data-like-post="' + post.id + '">点赞</button><button type="button" data-collect-post="' + post.id + '">收藏经验</button>' + (post.board === 'bounty' && !post.solved ? '<button type="button" data-solve-post="' + post.id + '">标记已解决</button>' : '') + '</div><h3>回复与传承</h3><div class="reply-list">' + replies + '</div><form class="reply-form" data-reply-form="' + post.id + '"><label>添加回复<textarea name="reply" rows="3" placeholder="写一条经验、安慰、方法或资源线索"></textarea></label><button type="submit">提交回复</button></form>';
}
function openPost(id){ renderPostDetail(id); if(!postDialog.open) postDialog.showModal(); }

function renderBounties(){
  const bounties = state.posts.filter(function(post){ return post.board === 'bounty'; });
  bountyList.innerHTML = bounties.map(function(post){ return '<button type="button" class="compact-item" data-post="' + post.id + '"><strong>' + esc(post.title) + '</strong><span>' + (post.solved ? '已解决' : '悬赏 ' + (post.bounty || 30) + ' 分') + ' · ' + post.replies.length + ' 回复</span></button>'; }).join('');
}
function renderMemories(){
  memoryGrid.innerHTML = state.memories.map(function(memory){ return '<article class="memory-card"><span>' + esc(memory.year) + '</span><h3>' + esc(memory.title) + '</h3><p>' + esc(memory.story) + '</p><small>' + esc(memory.author) + '</small></article>'; }).join('');
}
function renderResources(){
  const keyword = resourceSearch.value.trim().toLowerCase();
  const type = resourceType.value;
  const filtered = state.resources.filter(function(item){ return (type === 'all' || item.type === type) && (item.title + item.desc + item.owner + item.type).toLowerCase().includes(keyword); });
  resourceGrid.innerHTML = filtered.map(function(item){ return '<article class="resource-card"><span class="badge">' + item.type + '</span><h3>' + esc(item.title) + '</h3><p>' + esc(item.desc) + '</p><div class="post-meta"><span>' + esc(item.owner) + '</span><span>' + item.saves + ' 收藏</span></div><button type="button" data-resource="' + item.id + '">查看资源</button></article>'; }).join('') || '<div class="empty-state">没有找到资源，可以上传一个入口。</div>';
  updateMetrics();
}
function openResource(id){
  const item = state.resources.find(function(resource){ return resource.id === id; });
  resourceDetail.innerHTML = '<span class="badge">' + item.type + '</span><h2>' + esc(item.title) + '</h2><p>' + esc(item.desc) + '</p><ul class="detail-list"><li>维护人：' + esc(item.owner) + '</li><li>收藏次数：' + item.saves + '</li><li>正式版建议：增加权限校验、链接有效性、脱敏状态和版本维护记录。</li></ul><button type="button" data-save-resource="' + item.id + '">收藏资源</button>';
  if(!resourceDialog.open) resourceDialog.showModal();
}
function openCompose(type){
  composeForm.reset();
  composeTitle.textContent = type === 'first' ? '发布新人第一帖' : type === 'bounty' ? '发布悬赏令' : '发布新帖';
  composeCategory.value = type === 'first' ? 'toolbox' : type === 'bounty' ? 'bounty' : state.selectedBoard;
  if(type === 'first'){ composeForm.elements.title.value = '新人第一帖：我的三个兴趣标签'; composeForm.elements.body.placeholder = '建议包含：姓名/昵称、专业方向、3 个兴趣标签、一个想请教老员工的问题。'; }
  if(type === 'bounty'){ composeForm.elements.title.placeholder = '例如：悬赏 50 分，求 CAD 图块命名方案'; composeForm.elements.body.placeholder = '写清问题背景、期望结果、已有材料、悬赏积分。'; }
  composeDialog.showModal();
}
function addChatMessage(text, type){ const node = document.createElement('div'); node.className = 'message ' + type; node.textContent = text; chatLog.appendChild(node); chatLog.scrollTop = chatLog.scrollHeight; }
function answerPrompt(text){
  if(text.includes('第一帖')) return '可以这样写：大家好，我是某专业新人。我的兴趣标签是摄影、AI 工具、羽毛球。最想请教的问题是：新人如何快速看懂一个项目的协作关系？';
  if(text.includes('匿名') || text.includes('压力')) return '可以发到匿名树洞：先描述感受，再说具体触发场景，最后写你希望获得安慰、建议还是资源。不要包含个人隐私和具体未公开项目。';
  if(text.includes('悬赏')) return '悬赏令建议包含四项：问题背景、你已经尝试过什么、希望得到什么结果、愿意给多少积分。这样别人更容易帮你。';
  return '我建议先把问题说出来，再整理成：背景是什么、卡在哪里、希望谁来回答、有没有敏感信息需要脱敏。让AI帮你开第一声，也让交流更清晰得体。';
}
function renderLeaderboard(){ leaderboard.innerHTML = '<span class="badge">本月榜单</span><h2>薪火传递榜</h2><ul class="detail-list"><li>线路所老员工：180 分 · 最佳传承官</li><li>桥隧前辈：145 分 · 时光档案贡献者</li><li>AI 兴趣组新人：120 分 · 技能互换达人</li><li>制图小组：98 分 · 资源猎人</li></ul>'; leaderDialog.showModal(); }

document.addEventListener('click', function(event){
  const boardButton = event.target.closest('[data-board]'); if(boardButton){ state.selectedBoard = boardButton.dataset.board; postCategory.value = 'all'; renderBoards(); renderPosts(); }
  const postButton = event.target.closest('[data-post]'); if(postButton) openPost(Number(postButton.dataset.post));
  const resourceButton = event.target.closest('[data-resource]'); if(resourceButton) openResource(Number(resourceButton.dataset.resource));
  const promptButton = event.target.closest('[data-prompt]'); if(promptButton){ addChatMessage(promptButton.dataset.prompt, 'user'); addChatMessage(answerPrompt(promptButton.dataset.prompt), 'bot'); }
  const composeButton = event.target.closest('[data-open-compose]'); if(composeButton) openCompose(composeButton.dataset.composeType || '');
  if(event.target.closest('[data-open-resource]')) resourceFormDialog.showModal();
  if(event.target.closest('[data-open-memory]')) memoryDialog.showModal();
  if(event.target.closest('[data-show-leaderboard]')) renderLeaderboard();
  const closeButton = event.target.closest('[data-close-modal]'); if(closeButton) closeButton.closest('dialog').close();
  const likeButton = event.target.closest('[data-like-post]'); if(likeButton){ const post = state.posts.find(function(item){ return item.id === Number(likeButton.dataset.likePost); }); post.likes += 1; state.points += 2; saveState(); renderPosts(); renderPostDetail(post.id); updateMetrics(); }
  const bestButton = event.target.closest('[data-best-reply]'); if(bestButton){ const parts = bestButton.dataset.bestReply.split(':').map(Number); const post = state.posts.find(function(item){ return item.id === parts[0]; }); post.replies.forEach(function(reply){ reply.best = false; }); post.replies[parts[1]].best = true; state.points += 20; saveState(); renderPostDetail(parts[0]); updateMetrics(); }
  const solveButton = event.target.closest('[data-solve-post]'); if(solveButton){ const post = state.posts.find(function(item){ return item.id === Number(solveButton.dataset.solvePost); }); post.solved = true; state.points += post.bounty || 30; saveState(); renderBounties(); renderPostDetail(post.id); updateMetrics(); }
  const saveResource = event.target.closest('[data-save-resource]'); if(saveResource){ const resource = state.resources.find(function(item){ return item.id === Number(saveResource.dataset.saveResource); }); resource.saves += 1; state.points += 10; saveState(); renderResources(); openResource(resource.id); }
});

document.addEventListener('submit', function(event){
  const replyForm = event.target.closest('[data-reply-form]'); if(!replyForm) return;
  event.preventDefault(); const id = Number(replyForm.dataset.replyForm); const text = new FormData(replyForm).get('reply').trim(); if(!text) return;
  const post = state.posts.find(function(item){ return item.id === id; }); post.replies.push({ author: currentUser.name, text: text, best: false }); state.points += 15; saveState(); renderPosts(); renderBounties(); renderPostDetail(id); updateMetrics();
});
composeForm.addEventListener('submit', function(event){
  event.preventDefault(); const data = new FormData(composeForm); const board = data.get('category'); const anonymous = data.get('anonymous') === 'on';
  state.posts.unshift({ id: Date.now(), board: board, badge: board === 'bounty' ? '悬赏 30' : board === 'archive' ? '老照片' : board === 'treehole' || anonymous ? '匿名' : '新帖', title: data.get('title').trim(), body: data.get('body').trim() || '这个帖子还没有补充正文，等待大家追问和补充。', author: anonymous ? '匿名用户' : currentUser.name, anonymous: anonymous, time: '刚刚', likes: 0, bounty: board === 'bounty' ? 30 : 0, solved: false, replies: [] });
  state.points += board === 'toolbox' ? 15 : 8; state.selectedBoard = board; saveState(); composeDialog.close(); renderAll();
});
resourceForm.addEventListener('submit', function(event){
  event.preventDefault(); const data = new FormData(resourceForm); state.resources.unshift({ id: Date.now(), type: data.get('type'), title: data.get('title').trim(), desc: data.get('desc').trim() || '新上传的资源入口，正式版需要补充维护人、权限和脱敏说明。', owner: currentUser.name, saves: 0 }); state.points += 12; saveState(); resourceForm.reset(); resourceFormDialog.close(); renderResources();
});
memoryForm.addEventListener('submit', function(event){
  event.preventDefault(); const data = new FormData(memoryForm); state.memories.unshift({ id: Date.now(), title: data.get('title').trim(), story: data.get('story').trim() || '这是一段等待补充的老故事。', year: '回忆', author: currentUser.name }); state.points += 18; saveState(); memoryForm.reset(); memoryDialog.close(); renderMemories(); updateMetrics();
});
chatForm.addEventListener('submit', function(event){ event.preventDefault(); const text = chatInput.value.trim(); if(!text) return; addChatMessage(text, 'user'); addChatMessage(answerPrompt(text), 'bot'); chatInput.value = ''; });
postSearch.addEventListener('input', renderPosts);
postCategory.addEventListener('change', function(){ state.selectedBoard = postCategory.value === 'all' ? state.selectedBoard : postCategory.value; renderBoards(); renderPosts(); });
resourceSearch.addEventListener('input', renderResources); resourceType.addEventListener('change', renderResources);
document.querySelectorAll('.nav-list a').forEach(function(link){ link.addEventListener('click', function(){ document.querySelectorAll('.nav-list a').forEach(function(item){ item.classList.remove('active'); }); if(!link.getAttribute('href').startsWith('/')) link.classList.add('active'); }); });
function renderAll(){ renderBoardOptions(); renderBoards(); renderPosts(); renderBounties(); renderMemories(); renderResources(); updateMetrics(); }
function showUser(user){
  currentUser = user;
  document.querySelector('#userInfo').innerHTML = '<h3>' + esc(user.name) + '</h3><p>' + esc(user.department) + '</p><p>' + esc(user.position) + '</p>';
}

fetch('/checkLogin').then(function(res){ return res.json(); }).then(function(data){
  if(!data.login){
    showUser({ name:'访客体验账号', department:'公开演示版', position:'可直接浏览和互动' });
    renderAll();
    return;
  }
  showUser(data.user);
  renderAll();
}).catch(function(){
  showUser({ name:'访客体验账号', department:'公开演示版', position:'可直接浏览和互动' });
  renderAll();
});
