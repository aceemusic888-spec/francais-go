/* ═══════════════════════════════════════════════════════════════
   js/data-lessons.js — Leçons FR/EN/ZH, quiz, textes de compréhension
═══════════════════════════════════════════════════════════════ */

const TITLES_ZH = {

  85:{title:'模拟测试 — 阅读理解',desc:'30 题，45 分钟，7 篇文本，计时进行'},
  75:{title:'发音基础',desc:'字母表、元音、字母组合与连诵'},
  0:{title:'问候语',desc:'你好，再见，谢谢…'},
  1:{title:'数字 1–20',desc:'轻松用法语数数'},
  2:{title:'颜色',desc:'红色、蓝色、绿色…及变形'},
  3:{title:'家庭',desc:'父母、兄弟姐妹…'},
  4:{title:'数字 20–1000',desc:'大数字的法语表达'},
  5:{title:'现在时（-er动词）',desc:'基础动词变位规则'},
  6:{title:'复合过去时',desc:'最常用的法语过去时'},
  7:{title:'表达喜好',desc:'用法语说你的好恶'},
  8:{title:'未完成过去时',desc:'描述过去的习惯与状态'},
  9:{title:'近将来时',desc:'表达即将发生的事'},
  10:{title:'简单将来时',desc:'预测与承诺'},
  11:{title:'冠词',desc:'le, la, les, un, une, des的用法'},
  12:{title:'否定式',desc:'ne…pas与各种否定表达'},
  13:{title:'提问',desc:'三种法语疑问句形式'},
  14:{title:'食物与餐饮',desc:'餐厅里的法语'},
  15:{title:'服装',desc:'购物时的法语'},
  16:{title:'城市与交通',desc:'问路与出行'},
  17:{title:'人体',desc:'描述身体与健康'},
  18:{title:'情绪与感受',desc:'用法语表达情绪'},
  19:{title:'天气与季节',desc:'描述法国的天气'},
  20:{title:'命令式',desc:'发布命令、建议和指示'},
  21:{title:'直接和间接宾语代词',desc:'用代词替换名词，避免重复'},
  22:{title:'比较级',desc:'比较人、物和行为'},
  23:{title:'房子',desc:'房间、家具和方位表达'},
  24:{title:'职业',desc:'谈论工作和职业'},
  25:{title:'动物',desc:'宠物、农场动物和野生动物'},
  26:{title:'运动与爱好',desc:'谈论你喜欢的活动'},
  27:{title:'健康',desc:'症状、医生和药物'},
  28:{title:'在餐厅',desc:'点餐、付款和法国餐饮文化'},
  29:{title:'在药店',desc:'药品、建议和健康产品'},
  30:{title:'电话与邮件',desc:'用法语进行专业沟通'},
  31:{title:'购物',desc:'商店、付款和打折活动'},
  32:{title:'惯用表达',desc:'日常法语中的形象化表达'},
  33:{title:'假朋友',desc:'看起来像英语但意思不同的词'},
  34:{title:'法国文化',desc:'了解法国的文化规范'},
  35:{title:'了解TCF/TEF加拿大',desc:'结构、CLB分数和联邦移民'},
  36:{title:'听力理解——备考策略',desc:'听力部分成功的技巧'},
  37:{title:'阅读理解——备考策略',desc:'高效阅读，准确答题'},
  38:{title:'书面表达——写作方法',desc:'信件、观点和评分写作'},
  39:{title:'口语表达——三项任务',desc:'流利表达口头部分'},
  40:{title:'加拿大生活——机构与社会',desc:'了解加拿大移民和考试所需知识'},
  41:{title:'TCF主题词汇——社会与环境',desc:'TCF/TEF文本中的常见主题'},
  42:{title:'TCF/TEF进阶语法',desc:'让你脱颖而出的语法结构'},
  43:{title:'表达方式与语言风格',desc:'从口语到正式书面语'},
  44:{title:'按题型分类的应试策略',desc:'按题目类型逐一拆解应试方法'},
  45:{title:'现在虚拟式',desc:'表达怀疑、意愿和情感'},
  46:{title:'条件式',desc:'礼貌用语、假设和想象情境'},
  47:{title:'间接引语',desc:'转述他人话语'},
  48:{title:'关系代词',desc:'qui、que、dont、où及复合形式'},
  49:{title:'时态一致性',desc:'掌握复杂句子中的时态'},
  50:{title:'被动语态',desc:'将主动句转换为被动句'},
  51:{title:'现在分词与副动词',desc:'表达同时性与方式'},
  52:{title:'愈过去时',desc:'表达过去两个动作的先后顺序'},
  53:{title:'语言风格',desc:'正式、标准与非正式法语'},
  54:{title:'简单过去时',desc:'文学叙述与正式文本的专用时态'},
  55:{title:'移民词汇 — 快速通道',desc:'加拿大联邦移民申请核心词汇'},
  56:{title:'语音与发音',desc:'联诵、省音与法语发音规则'},
  57:{title:'逻辑连接词',desc:'TCF写作：论证与组织观点'},
  58:{title:'主题词汇 — 健康、教育、科技',desc:'TCF/TEF高频主题词汇'},
  59:{title:'TCF/TEF 模拟练习 2',desc:'真实风格题目综合测试'},

  60:{title:'时间与日期',desc:'法语报时、星期与月份'},
  61:{title:'形容词',desc:'形容词的性数配合与位置规则'},
  62:{title:'代词式动词',desc:'Se lever, s\'appeler, se coucher…'},
  63:{title:'副词',desc:'构成与使用法语副词'},
  64:{title:'Pouvoir/Vouloir/Devoir',desc:'三个核心情态动词'},
  65:{title:'现在时 — 第一组动词',desc:'掌握-ER动词的现在时变位'},
  66:{title:'形容词的性数配合',desc:'阴阳性与单复数的配合规则'},
  67:{title:'填空 — 介词练习',desc:'掌握地点、时间与方向介词'},
  68:{title:'逻辑连词 — 递进与转折',desc:'de plus、cependant、en revanche…'},
  69:{title:'逻辑连词 — 因果关系',desc:'car、donc、par conséquent…'},
  70:{title:'虚拟式过去时',desc:'表达过去的假设与情感'},
  71:{title:'法语惯用表达',desc:'掌握地道的法语日常表达'},
  72:{title:'高级否定句',desc:'ne…que、ne…aucun、ne…nulle part等'},
  73:{title:'假设与条件句',desc:'si条件句、pourvu que、à condition de'},
  74:{title:'修辞手法',desc:'比喻、夸张、拟人与反语'},
  76:{title:'法语惯用语',desc:'日常法语人真正使用的表达'},
  77:{title:'商务法语',desc:'专业场合必备词汇'},
  78:{title:'法语俚语与口语',desc:'年轻法国人日常使用的表达'},
  79:{title:'高级关系代词',desc:'dont、lequel、auquel、duquel的用法'},
  80:{title:'现在虚拟式',desc:'表达愿望、怀疑与情感'},
  81:{title:'书面表达 —— 任务一：写短信息',desc:'结构、常用表达和范文（60–120 词）。'},
  82:{title:'书面表达 —— 任务二：文章',desc:'面向读者叙述并评论（120–150 词）。'},
  83:{title:'书面表达 —— 任务三：论证',desc:'先中立概括，再论证观点（120–180 词）。'},
  84:{title:'口语表达 —— 三个任务',desc:'面谈、互动与观点表达：12 分钟逐项拆解。'},
};

const CONTENT_ZH = {
  85: `<h2>⏱️ 模拟测试 — 阅读理解</h2>
<p><b>30 题 · 45 分钟 · 7 篇文本</b></p>
<p>本次模拟沿用 TCF Canada 的真实节奏：正式考试为 60 分钟 39 题，约每题 92 秒。
这里是 45 分钟 30 题，每题 90 秒。节奏相同，时长更短。</p>
<table><tr><th>规则</th><th>原因</th></tr>
<tr><td>采用总计时</td><td>与考试一致：时间由你自己在整套题中分配</td></tr>
<tr><td>结束前不显示对错</td><td>你不会知道自己答得对不对——考试当天正是如此</td></tr>
<tr><td>文本和题目均为法语</td><td>翻译会让练习比真实考试更容易</td></tr>
<tr><td>文本由易到难</td><td>这是真实试卷的编排方式</td></tr></table>
<h3>开始之前</h3>
<table><tr><th>建议</th><th>说明</th></tr>
<tr><td>先看题，再读文</td><td>带着目标去找，而不是通读全文</td></tr>
<tr><td>绝不卡在一题上</td><td>难题和易题分值相同。作答后立刻推进。</td></tr>
<tr><td>警惕原词重现</td><td>照搬文中词语的选项往往是陷阱</td></tr>
<tr><td>一次性做完</td><td>45 分钟不中断，否则练习没有意义</td></tr></table>
<p><b>结束后</b>会显示你的分数以及每道题的详细解析。
24/30 及以上，说明你的阅读能力处于 NCLC 7 的预期区间。</p>`,
  75:`<h2>🔤 发音基础</h2>
<p>学说法语之前，先了解法语的发音规则。本课覆盖字母表、重音符号、鼻化元音、常见字母组合和联诵规则。</p>

<h3>1. 法语字母表（26个字母）</h3>
<table class="vocab-table">
<tr><th>字母</th><th>发音名称</th><th>例词</th></tr>
<tr><td>A a</td><td>[a]</td><td><strong>a</strong>mi（朋友），v<strong>a</strong>che（奶牛）</td></tr>
<tr><td>B b</td><td>[be]</td><td><strong>b</strong>onjour（你好），ta<strong>b</strong>le（桌子）</td></tr>
<tr><td>C c</td><td>[se]</td><td><strong>c</strong>hat[ʃa]（猫，a/o/u前），<strong>c</strong>iel[sjɛl]（天空，e/i前）</td></tr>
<tr><td>D d</td><td>[de]</td><td><strong>d</strong>eux（二），bon<strong>d</strong>ir（跳跃）</td></tr>
<tr><td>E e</td><td>[ø]</td><td>词末常不发音：tabl<u>e</u></td></tr>
<tr><td>F f</td><td>[ɛf]</td><td><strong>f</strong>emme（女人），che<strong>f</strong>（主厨）</td></tr>
<tr><td>G g</td><td>[ʒe]</td><td><strong>g</strong>are[gaʁ]（车站，硬音），<strong>g</strong>irafe[ʒiʁaf]（长颈鹿，软音）</td></tr>
<tr><td>H h</td><td>[aʃ]</td><td>永远不发音——哑H（可联诵）与浊H（不联诵）</td></tr>
<tr><td>I i</td><td>[i]</td><td><strong>i</strong>ci（这里），mid<strong>i</strong>（中午）</td></tr>
<tr><td>J j</td><td>[ʒi]</td><td><strong>j</strong>our[ʒuʁ]（白天），<strong>j</strong>amais（从不）</td></tr>
<tr><td>K k</td><td>[ka]</td><td><strong>k</strong>ilo（公斤），tic<strong>k</strong>et（票）</td></tr>
<tr><td>L l</td><td>[ɛl]</td><td><strong>l</strong>une（月亮），vi<strong>ll</strong>e（城市）</td></tr>
<tr><td>M m</td><td>[ɛm]</td><td><strong>m</strong>ain（手），fe<strong>mm</strong>e（女人）</td></tr>
<tr><td>N n</td><td>[ɛn]</td><td><strong>n</strong>ous（我们），bo<strong>nn</strong>e（好的）</td></tr>
<tr><td>O o</td><td>[o]</td><td>m<strong>o</strong>t（词），ph<strong>o</strong>to（照片）</td></tr>
<tr><td>P p</td><td>[pe]</td><td><strong>p</strong>ain（面包），a<strong>pp</strong>el（呼叫）</td></tr>
<tr><td>Q q</td><td>[ky]</td><td><strong>qu</strong>i[ki]（谁），<strong>qu</strong>and[kɑ̃]（何时）</td></tr>
<tr><td>R r</td><td>[ɛʁ]</td><td><strong>r</strong>ue（街道）——喉音R，在喉咙深处发出</td></tr>
<tr><td>S s</td><td>[ɛs]</td><td><strong>s</strong>oir（傍晚）；两个元音之间读[z]：mai<strong>s</strong>on（房子）</td></tr>
<tr><td>T t</td><td>[te]</td><td><strong>t</strong>emps（时间），pe<strong>t</strong>it（小的）</td></tr>
<tr><td>U u</td><td>[y]</td><td>l<strong>u</strong>ne[lyn]（月亮）——嘴唇收圆，再发“衣”音</td></tr>
<tr><td>V v</td><td>[ve]</td><td><strong>v</strong>ous（您），a<strong>v</strong>ril（四月）</td></tr>
<tr><td>W w</td><td>[dublœve]</td><td><strong>w</strong>eek-end（周末），<strong>w</strong>agon[vagɔ̃]（车厢）</td></tr>
<tr><td>X x</td><td>[iks]</td><td>si<strong>x</strong>[sis]（六），di<strong>x</strong>[dis]（十）</td></tr>
<tr><td>Y y</td><td>[igʁɛk]</td><td><strong>y</strong>eux[jø]（眼睛），st<strong>y</strong>lo（笔）</td></tr>
<tr><td>Z z</td><td>[zɛd]</td><td><strong>z</strong>éro（零），dou<strong>z</strong>e（十二）</td></tr>
</table>

<h3>2. 重音符号</h3>
<table class="vocab-table">
<tr><th>符号</th><th>字母</th><th>发音</th><th>例词</th></tr>
<tr><td>急重音（aigu）</td><td>é</td><td>[e] 闭口</td><td>café, été</td></tr>
<tr><td>沉重音（grave）</td><td>è, à, ù</td><td>[ɛ] 开口</td><td>mère, à, où</td></tr>
<tr><td>扬抑符（circonflexe）</td><td>â ê î ô û</td><td>稍微拉长</td><td>fête, hôtel</td></tr>
<tr><td>软音符（cédille）</td><td>ç</td><td>[s]（在a/o/u前）</td><td>français, garçon</td></tr>
<tr><td>分音符（tréma）</td><td>ë, ï, ü</td><td>两个元音分开发</td><td>Noël, naïf</td></tr>
</table>

<h3>3. 鼻化元音</h3>
<table class="vocab-table">
<tr><th>拼写</th><th>音标</th><th>例词</th></tr>
<tr><td>an / am / en / em</td><td>[ɑ̃]</td><td>enfant（孩子），temps（时间）</td></tr>
<tr><td>on / om</td><td>[ɔ̃]</td><td>maison（房子），bombe（炸弹）</td></tr>
<tr><td>in / im / ain / ein</td><td>[ɛ̃]</td><td>vin（酒），main（手）</td></tr>
<tr><td>un / um</td><td>[œ̃]</td><td>un（一），parfum（香水）</td></tr>
</table>
<div class="tip-box"><strong>⚠️ 注意：</strong>若鼻化元音后跟另一个元音或双写n/m，则不鼻化。如：anneau[ano]，immense[imɑ̃s]。</div>

<h3>4. 常见字母组合</h3>
<table class="vocab-table">
<tr><th>字母组合</th><th>发音</th><th>例词</th></tr>
<tr><td>ch</td><td>[ʃ] 类似英语"sh"</td><td>chat（猫），cheval（马）</td></tr>
<tr><td>ou</td><td>[u] 类似英语"oo"</td><td>rouge（红色），tout（所有）</td></tr>
<tr><td>eau / au</td><td>[o] 闭口"哦"</td><td>beau（美丽），chaud（热）</td></tr>
<tr><td>ai / ei</td><td>[ɛ] 开口"哎"</td><td>maison（房子），neige（雪）</td></tr>
<tr><td>oi</td><td>[wa]</td><td>moi（我），voiture（汽车）</td></tr>
<tr><td>eu / œu</td><td>[ø] 或 [œ]</td><td>feu（火），cœur（心）</td></tr>
<tr><td>gn</td><td>[ɲ] 类似西班牙语"ñ"</td><td>montagne（山），vigne（葡萄藤）</td></tr>
<tr><td>ph</td><td>[f]</td><td>photo（照片），téléphone（电话）</td></tr>
<tr><td>qu</td><td>[k]</td><td>qui（谁），quand（何时）</td></tr>
<tr><td>th</td><td>[t]</td><td>théâtre（剧院），thé（茶）</td></tr>
</table>

<h3>5. 联诵与省音</h3>
<table class="vocab-table">
<tr><th>规则</th><th>例子</th><th>发音</th></tr>
<tr><td>必须联诵</td><td>les_enfants</td><td>[lezɑ̃fɑ̃]</td></tr>
<tr><td>必须联诵</td><td>nous_avons</td><td>[nuzavɔ̃]</td></tr>
<tr><td>省音（le/la→l\'）</td><td>l\'ami, l\'école</td><td>[lami], [lekɔl]</td></tr>
<tr><td>哑H→可联诵</td><td>les_hôtels</td><td>[lezotɛl]</td></tr>
<tr><td>浊H→不联诵</td><td>les / haricots</td><td>[le aʁiko]</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>法语词末辅音通常不发音：par<u>t</u>、gran<u>d</u>、tro<u>p</u>。例外记忆口诀：CaReFuL（C、R、F、L在词末通常发音）。</div>`,
  0:`<h2>🤝 问候语</h2>
<p>问候语是法语对话的基础。以下是最重要的表达！</p>
<h3>基本问候</h3>
<table class="vocab-table">
<tr><td>Bonjour</td><td>你好 / 早上好</td></tr>
<tr><td>Bonsoir</td><td>晚上好</td></tr>
<tr><td>Bonne nuit</td><td>晚安</td></tr>
<tr><td>Au revoir</td><td>再见</td></tr>
<tr><td>Salut !</td><td>嗨！（非正式）</td></tr>
<tr><td>À bientôt</td><td>很快再见</td></tr>
<tr><td>À demain</td><td>明天见</td></tr>
</table>
<h3>自我介绍</h3>
<table class="vocab-table">
<tr><td>Je m'appelle…</td><td>我叫……</td></tr>
<tr><td>Comment vous appelez-vous ?</td><td>您叫什么名字？（正式）</td></tr>
<tr><td>Tu t'appelles comment ?</td><td>你叫什么名字？（非正式）</td></tr>
<tr><td>Enchanté(e) !</td><td>很高兴认识你！</td></tr>
</table>
<h3>询问近况</h3>
<table class="vocab-table">
<tr><td>Comment allez-vous ?</td><td>您好吗？（正式）</td></tr>
<tr><td>Ça va ?</td><td>你好吗？（非正式）</td></tr>
<tr><td>Très bien, merci !</td><td>很好，谢谢！</td></tr>
<tr><td>Pas mal.</td><td>还不错。</td></tr>
<tr><td>Comme ci, comme ça.</td><td>马马虎虎。</td></tr>
</table>
<div class="tip-box"><strong>💡 提示：</strong>在法国，开始对话或进入商店前必须说"Bonjour"，这是基本礼貌！</div>
<div class="example-box">— Bonjour ! Je m'appelle Marie.（你好！我叫Marie。）<br>— Bonjour Marie ! Enchanté !（你好Marie！很高兴认识你！）</div>`,
  1:`<h2>🔢 数字 1 到 20</h2>
<p>学会数字对于说时间、价格和年龄至关重要。</p>
<h3>1 到 10</h3>
<table class="vocab-table">
<tr><td>1 — un / une</td><td>2 — deux</td></tr>
<tr><td>3 — trois</td><td>4 — quatre</td></tr>
<tr><td>5 — cinq</td><td>6 — six</td></tr>
<tr><td>7 — sept</td><td>8 — huit</td></tr>
<tr><td>9 — neuf</td><td>10 — dix</td></tr>
</table>
<h3>11 到 20</h3>
<table class="vocab-table">
<tr><td>11 — onze</td><td>12 — douze</td></tr>
<tr><td>13 — treize</td><td>14 — quatorze</td></tr>
<tr><td>15 — quinze</td><td>16 — seize</td></tr>
<tr><td>17 — dix-sept</td><td>18 — dix-huit</td></tr>
<tr><td>19 — dix-neuf</td><td>20 — vingt</td></tr>
</table>
<div class="tip-box"><strong>💡 规律：</strong>17到19是组合数字：dix-sept = 10 + 7，非常有规律！</div>
<div class="example-box">J'ai <strong>dix-huit</strong> ans.（我18岁。）<br>Il y a <strong>quinze</strong> élèves.（有15名学生。）</div>`,
  2:`<h2>🎨 颜色</h2>
<p>法语形容词要与名词的性别和数量一致。</p>
<h3>主要颜色</h3>
<table class="vocab-table">
<tr><td>rouge</td><td>红色</td></tr>
<tr><td>bleu / bleue</td><td>蓝色</td></tr>
<tr><td>vert / verte</td><td>绿色</td></tr>
<tr><td>jaune</td><td>黄色</td></tr>
<tr><td>orange</td><td>橙色（不变）</td></tr>
<tr><td>blanc / blanche</td><td>白色</td></tr>
<tr><td>noir / noire</td><td>黑色</td></tr>
<tr><td>gris / grise</td><td>灰色</td></tr>
<tr><td>rose</td><td>粉色</td></tr>
<tr><td>violet / violette</td><td>紫色</td></tr>
<tr><td>marron</td><td>棕色（不变）</td></tr>
</table>
<div class="tip-box"><strong>💡 变化规则：</strong>颜色形容词要与名词一致：<em>un chat noir</em>（黑猫）→ <em>une robe noire</em>（黑裙子）。<br>例外：orange 和 marron 永远不变化。</div>
<div class="example-box">Le ciel est <strong>bleu</strong>.（天空是蓝色的。）<br>La fleur est <strong>rouge</strong>.（花是红色的。）</div>`,
  3:`<h2>👨‍👩‍👧‍👦 家庭</h2>
<h3>直系家庭</h3>
<table class="vocab-table">
<tr><td>le père / la mère</td><td>父亲 / 母亲</td></tr>
<tr><td>les parents</td><td>父母</td></tr>
<tr><td>le frère / la sœur</td><td>兄弟 / 姐妹</td></tr>
<tr><td>le fils / la fille</td><td>儿子 / 女儿</td></tr>
<tr><td>le mari / la femme</td><td>丈夫 / 妻子</td></tr>
</table>
<h3>大家庭</h3>
<table class="vocab-table">
<tr><td>le grand-père / la grand-mère</td><td>祖父 / 祖母</td></tr>
<tr><td>l'oncle / la tante</td><td>叔叔/舅舅 / 阿姨</td></tr>
<tr><td>le cousin / la cousine</td><td>堂兄弟 / 堂姐妹</td></tr>
<tr><td>le neveu / la nièce</td><td>侄子 / 侄女</td></tr>
</table>
<div class="tip-box"><strong>💡 注意：</strong><em>les parents</em> 在法语中只表示"父母"，不是"亲戚"！</div>
<div class="example-box">J'ai un frère et deux sœurs.（我有一个兄弟和两个姐妹。）<br>Ma grand-mère s'appelle Hélène.（我奶奶叫Hélène。）</div>`,
  4:`<h2>🔢 数字 20 到 1000</h2>
<h3>十位数</h3>
<table class="vocab-table">
<tr><td>20 — vingt</td><td>30 — trente</td></tr>
<tr><td>40 — quarante</td><td>50 — cinquante</td></tr>
<tr><td>60 — soixante</td><td>70 — soixante-dix</td></tr>
<tr><td>80 — quatre-vingts</td><td>90 — quatre-vingt-dix</td></tr>
</table>
<h3>中间数字</h3>
<table class="vocab-table">
<tr><td>21 — vingt et un</td><td>22 — vingt-deux</td></tr>
<tr><td>71 — soixante et onze</td><td>81 — quatre-vingt-un</td></tr>
</table>
<h3>百位和千位</h3>
<table class="vocab-table">
<tr><td>100 — cent</td><td>200 — deux cents</td></tr>
<tr><td>1 000 — mille</td><td>2 000 — deux mille</td></tr>
</table>
<div class="tip-box"><strong>💡 特殊规则：</strong><br>
• 70 = 60+10（soixante-dix）<br>
• 80 = 4×20（quatre-vingts）<br>
• 90 = 4×20+10（quatre-vingt-dix）<br>
• cents单独使用时加s：<em>deux cents</em>，但后面有数字时不加：<em>deux cent un</em>
</div>
<div class="example-box">J'ai <strong>quatre-vingt-cinq</strong> euros.（我有85欧元。）<br>Il y a <strong>trois cents</strong> élèves.（有300名学生。）</div>`,
  5:`<h2>✏️ 直陈式现在时（-er动词）</h2>
<p>法语第一组动词（以<strong>-er</strong>结尾）最为常见。去掉-er，加上词尾变化。</p>
<h3>示例：PARLER（说话）</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>e</strong></td><td>我说</td></tr>
<tr><td>Tu parl<strong>es</strong></td><td>你说</td></tr>
<tr><td>Il/Elle parl<strong>e</strong></td><td>他/她说</td></tr>
<tr><td>Nous parl<strong>ons</strong></td><td>我们说</td></tr>
<tr><td>Vous parl<strong>ez</strong></td><td>您/你们说</td></tr>
<tr><td>Ils/Elles parl<strong>ent</strong></td><td>他们/她们说</td></tr>
</table>
<h3>常用-er动词</h3>
<table class="vocab-table">
<tr><td>aimer</td><td>喜欢 / 爱</td></tr>
<tr><td>manger</td><td>吃</td></tr>
<tr><td>travailler</td><td>工作</td></tr>
<tr><td>habiter</td><td>住（某处）</td></tr>
<tr><td>regarder</td><td>看</td></tr>
<tr><td>écouter</td><td>听</td></tr>
</table>
<div class="tip-box"><strong>💡 规则：</strong>不定式 − er + 词尾：<em>-e, -es, -e, -ons, -ez, -ent</em></div>
<div class="example-box">J'<strong>aime</strong> le chocolat.（我喜欢巧克力。）<br>Nous <strong>habitons</strong> à Paris.（我们住在巴黎。）</div>`,
  6:`<h2>⏮️ 复合过去时</h2>
<p>法语口语中最常用的过去时。构成：<strong>avoir</strong>或<strong>être</strong>（现在时）+ <strong>过去分词</strong>。</p>
<h3>用AVOIR（大多数动词）</h3>
<table class="vocab-table">
<tr><td>J'ai mangé</td><td>我吃了</td></tr>
<tr><td>Tu as parlé</td><td>你说了</td></tr>
<tr><td>Il a fini</td><td>他结束了</td></tr>
<tr><td>Nous avons regardé</td><td>我们看了</td></tr>
</table>
<h3>常用过去分词</h3>
<table class="vocab-table">
<tr><td>parler → parlé（说）</td><td>finir → fini（结束）</td></tr>
<tr><td>manger → mangé（吃）</td><td>faire → fait（做）</td></tr>
<tr><td>avoir → eu（有）</td><td>voir → vu（看见）</td></tr>
</table>
<h3>用ÊTRE（位移动词）</h3>
<table class="vocab-table">
<tr><td>Je suis allé(e)</td><td>我去了</td></tr>
<tr><td>Elle est venue</td><td>她来了</td></tr>
<tr><td>Ils sont partis</td><td>他们离开了</td></tr>
</table>
<div class="tip-box"><strong>💡 与être配合：</strong>过去分词要与主语一致：<em>Elle est allée</em>（女性主语加e）。</div>
<div class="example-box">Hier, j'<strong>ai mangé</strong> une pizza.（昨天，我吃了一个披萨。）<br>Elle <strong>est arrivée</strong> à 8h.（她8点到达了。）</div>`,
  7:`<h2>❤️ 表达喜好</h2>
<h3>喜好表达（从强到弱）</h3>
<table class="vocab-table">
<tr><td>J'adore…</td><td>我非常爱……</td></tr>
<tr><td>J'aime beaucoup…</td><td>我很喜欢……</td></tr>
<tr><td>J'aime bien…</td><td>我还挺喜欢……</td></tr>
<tr><td>J'aime…</td><td>我喜欢……</td></tr>
<tr><td>Je n'aime pas trop…</td><td>我不太喜欢……</td></tr>
<tr><td>Je n'aime pas…</td><td>我不喜欢……</td></tr>
<tr><td>Je déteste…</td><td>我讨厌……</td></tr>
</table>
<h3>其他表达</h3>
<table class="vocab-table">
<tr><td>Je préfère…</td><td>我更喜欢……</td></tr>
<tr><td>Ça me plaît.</td><td>我喜欢它。</td></tr>
<tr><td>Ça m'ennuie.</td><td>这让我无聊。</td></tr>
<tr><td>C'est délicieux !</td><td>太好吃了！</td></tr>
</table>
<div class="tip-box"><strong>💡 注意：</strong>"J'aime bien"比"J'aime"语气弱——与英语相反！</div>
<div class="example-box">J'<strong>adore</strong> le football ! Mais je <strong>déteste</strong> le tennis.（我非常喜欢足球！但我讨厌网球。）</div>`,
  8:`<h2>⏳ 未完成过去时（L'imparfait）</h2>
<p>用于描述<strong>过去的习惯</strong>、<strong>过去的状态/描述</strong>或被打断的持续动作。</p>
<h3>构成方法</h3>
<div class="tip-box"><strong>词干：</strong>取现在时"nous"形式，去掉-ons，加上词尾。</div>
<h3>词尾变化</h3>
<table class="vocab-table">
<tr><td>je / j'</td><td><strong>-ais</strong></td></tr>
<tr><td>tu</td><td><strong>-ais</strong></td></tr>
<tr><td>il / elle</td><td><strong>-ait</strong></td></tr>
<tr><td>nous</td><td><strong>-ions</strong></td></tr>
<tr><td>vous</td><td><strong>-iez</strong></td></tr>
<tr><td>ils / elles</td><td><strong>-aient</strong></td></tr>
</table>
<h3>示例：PARLER（说话）</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>ais</strong></td><td>我（过去）常说</td></tr>
<tr><td>Il parl<strong>ait</strong></td><td>他（过去）在说</td></tr>
<tr><td>Nous parl<strong>ions</strong></td><td>我们（过去）在说</td></tr>
</table>
<h3>特例：ÊTRE（是）</h3>
<table class="vocab-table">
<tr><td>j'étais（我曾是）</td><td>il était（他曾是）</td></tr>
<tr><td>nous étions（我们曾是）</td><td>ils étaient（他们曾是）</td></tr>
</table>
<div class="tip-box"><strong>💡 使用场景：</strong><br>
• 过去的习惯：<em>Quand j'étais enfant, je mangeais des bonbons.</em>（小时候我常吃糖果。）<br>
• 过去的描述：<em>Il faisait beau.</em>（天气很好。）</div>`,
  9:`<h2>🔜 近将来时（Le futur proche）</h2>
<p>用于表示<strong>计划中的或即将发生的</strong>未来动作，是法语中最简单的将来时！</p>
<h3>构成方法</h3>
<div class="tip-box"><strong>公式：</strong><em>aller</em>（现在时变位）+ 任意动词不定式</div>
<h3>ALLER的现在时变位</h3>
<table class="vocab-table">
<tr><td>Je <strong>vais</strong>（我要去）</td><td>Nous <strong>allons</strong>（我们要去）</td></tr>
<tr><td>Tu <strong>vas</strong>（你要去）</td><td>Vous <strong>allez</strong>（您要去）</td></tr>
<tr><td>Il/Elle <strong>va</strong>（他/她要去）</td><td>Ils/Elles <strong>vont</strong>（他们要去）</td></tr>
</table>
<h3>例句</h3>
<table class="vocab-table">
<tr><td>Je vais manger.</td><td>我要去吃饭。</td></tr>
<tr><td>Elle va travailler.</td><td>她要去工作。</td></tr>
<tr><td>Nous allons voyager.</td><td>我们要去旅行。</td></tr>
<tr><td>Ils vont jouer.</td><td>他们要去玩。</td></tr>
</table>
<h3>否定形式</h3>
<table class="vocab-table">
<tr><td>Je ne vais pas manger.</td><td>我不打算吃。</td></tr>
<tr><td>Il ne va pas venir.</td><td>他不打算来。</td></tr>
</table>`,
  10:`<h2>🔮 简单将来时（Le futur simple）</h2>
<p>用于预测、承诺或描述未来事件。</p>
<h3>规则变位</h3>
<div class="tip-box"><strong>公式：</strong>不定式 + 词尾 <em>-ai, -as, -a, -ons, -ez, -ont</em></div>
<h3>示例：PARLER（说话）</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>erai</strong></td><td>我将会说</td></tr>
<tr><td>Tu parl<strong>eras</strong></td><td>你将会说</td></tr>
<tr><td>Il parl<strong>era</strong></td><td>他将会说</td></tr>
<tr><td>Nous parl<strong>erons</strong></td><td>我们将会说</td></tr>
<tr><td>Vous parl<strong>erez</strong></td><td>您将会说</td></tr>
<tr><td>Ils parl<strong>eront</strong></td><td>他们将会说</td></tr>
</table>
<h3>不规则词干（需要记忆！）</h3>
<table class="vocab-table">
<tr><td>être → <strong>ser-</strong></td><td>je serai（我将会是）</td></tr>
<tr><td>avoir → <strong>aur-</strong></td><td>j'aurai（我将会有）</td></tr>
<tr><td>aller → <strong>ir-</strong></td><td>j'irai（我将会去）</td></tr>
<tr><td>faire → <strong>fer-</strong></td><td>je ferai（我将会做）</td></tr>
<tr><td>venir → <strong>viendr-</strong></td><td>je viendrai（我将会来）</td></tr>
<tr><td>voir → <strong>verr-</strong></td><td>je verrai（我将会看见）</td></tr>
</table>`,
  11:`<h2>📌 冠词（Les articles）</h2>
<p>法语中每个名词都需要一个冠词，表示其性别（阴/阳性）和数量（单/复数）。</p>
<h3>定冠词（相当于"这个/那个"）</h3>
<table class="vocab-table">
<tr><td>le</td><td>阳性单数 → le chat（猫），le livre（书）</td></tr>
<tr><td>la</td><td>阴性单数 → la maison（房子），la fleur（花）</td></tr>
<tr><td>l'</td><td>元音/哑音h前 → l'ami（朋友），l'hôtel（酒店）</td></tr>
<tr><td>les</td><td>所有复数 → les enfants（孩子们）</td></tr>
</table>
<h3>不定冠词（相当于"一个"）</h3>
<table class="vocab-table">
<tr><td>un</td><td>阳性单数 → un chien（一只狗）</td></tr>
<tr><td>une</td><td>阴性单数 → une femme（一位女性）</td></tr>
<tr><td>des</td><td>复数 → des livres（一些书）</td></tr>
</table>
<div class="tip-box"><strong>💡 省音规则：</strong>le和la在元音或哑音h前变为l'：<em>l'école</em>（学校），<em>l'homme</em>（男人）。</div>
<div class="example-box">Le chien joue avec une balle.（狗在玩一个球。）<br>Des enfants mangent des pommes.（一些孩子在吃苹果。）</div>`,
  12:`<h2>🚫 否定式</h2>
<p>法语否定式将动词"夹在中间"，用两个词表达否定。</p>
<h3>基本否定：ne…pas（不）</h3>
<table class="vocab-table">
<tr><td>Je mange.（我吃。）</td><td>Je <strong>ne</strong> mange <strong>pas</strong>.（我不吃。）</td></tr>
<tr><td>Il parle.（他说。）</td><td>Il <strong>ne</strong> parle <strong>pas</strong>.（他不说。）</td></tr>
<tr><td>Vous avez faim.</td><td>Vous <strong>n'</strong>avez <strong>pas</strong> faim.（您不饿。）</td></tr>
</table>
<h3>其他否定形式</h3>
<table class="vocab-table">
<tr><td>ne…jamais</td><td>从不 → Je ne mange jamais de viande.（我从不吃肉。）</td></tr>
<tr><td>ne…plus</td><td>不再 → Il ne fume plus.（他不再抽烟了。）</td></tr>
<tr><td>ne…rien</td><td>什么都不 → Je ne vois rien.（我什么都看不见。）</td></tr>
<tr><td>ne…personne</td><td>没有人 → Elle ne connaît personne.（她不认识任何人。）</td></tr>
</table>
<div class="tip-box"><strong>💡 语序：</strong>ne放在动词前，pas/jamais/plus/rien放在动词后。在元音前：ne → n'（n'aime pas）。</div>`,
  13:`<h2>❓ 提问</h2>
<h3>三种提问方式</h3>
<table class="vocab-table">
<tr><td>语调上扬</td><td>Tu parles français ? ↗（你说法语？）</td></tr>
<tr><td>Est-ce que…</td><td>Est-ce que tu parles français ?（你说法语吗？）</td></tr>
<tr><td>倒装</td><td>Parles-tu français ?（正式/书面）</td></tr>
</table>
<h3>疑问词</h3>
<table class="vocab-table">
<tr><td>Qui ?</td><td>谁？→ Qui est-ce ?（这是谁？）</td></tr>
<tr><td>Que / Quoi ?</td><td>什么？→ Que fais-tu ?</td></tr>
<tr><td>Où ?</td><td>在哪里？→ Où habitez-vous ?</td></tr>
<tr><td>Quand ?</td><td>什么时候？→ Quand arrives-tu ?</td></tr>
<tr><td>Comment ?</td><td>怎么？→ Comment allez-vous ?</td></tr>
<tr><td>Pourquoi ?</td><td>为什么？→ Pourquoi pleures-tu ?</td></tr>
<tr><td>Combien ?</td><td>多少？→ Combien ça coûte ?</td></tr>
<tr><td>Quel(le) ?</td><td>哪个？→ Quelle heure est-il ?</td></tr>
</table>
<div class="tip-box"><strong>💡 提示：</strong>日常口语中最常用语调上扬或est-ce que。倒装主要用于正式场合和书面语。</div>`,
  14:`<h2>🍎 食物与餐饮</h2>
<h3>水果</h3>
<table class="vocab-table">
<tr><td>une pomme</td><td>苹果</td></tr>
<tr><td>une banane</td><td>香蕉</td></tr>
<tr><td>une orange</td><td>橙子</td></tr>
<tr><td>une fraise</td><td>草莓</td></tr>
<tr><td>un citron</td><td>柠檬</td></tr>
</table>
<h3>蔬菜</h3>
<table class="vocab-table">
<tr><td>une carotte</td><td>胡萝卜</td></tr>
<tr><td>une tomate</td><td>西红柿</td></tr>
<tr><td>une pomme de terre</td><td>土豆</td></tr>
<tr><td>de la salade</td><td>生菜 / 沙拉</td></tr>
</table>
<h3>餐饮与饮料</h3>
<table class="vocab-table">
<tr><td>le pain</td><td>面包</td></tr>
<tr><td>le fromage</td><td>奶酪</td></tr>
<tr><td>la viande</td><td>肉</td></tr>
<tr><td>le poisson</td><td>鱼</td></tr>
<tr><td>l'eau</td><td>水</td></tr>
<tr><td>le café</td><td>咖啡</td></tr>
<tr><td>le vin</td><td>葡萄酒</td></tr>
</table>
<h3>在餐厅</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>我想要……</td></tr>
<tr><td>L'addition, s'il vous plaît.</td><td>请结账。</td></tr>
<tr><td>C'est délicieux !</td><td>太好吃了！</td></tr>
</table>
<div class="tip-box"><strong>💡 法国的用餐：</strong>le petit-déjeuner（早餐），le déjeuner（午餐——最主要的一餐！），le dîner（晚餐）。</div>`,
  15:`<h2>👗 服装</h2>
<h3>常见服装</h3>
<table class="vocab-table">
<tr><td>un t-shirt</td><td>T恤</td></tr>
<tr><td>une chemise</td><td>衬衫</td></tr>
<tr><td>un pantalon</td><td>裤子</td></tr>
<tr><td>une robe</td><td>连衣裙</td></tr>
<tr><td>une jupe</td><td>半身裙</td></tr>
<tr><td>un pull</td><td>毛衣</td></tr>
<tr><td>un manteau</td><td>大衣</td></tr>
<tr><td>des chaussures</td><td>鞋子</td></tr>
<tr><td>des chaussettes</td><td>袜子</td></tr>
<tr><td>un chapeau</td><td>帽子</td></tr>
<tr><td>une veste</td><td>夹克</td></tr>
<tr><td>un jean</td><td>牛仔裤</td></tr>
</table>
<h3>购物用语</h3>
<table class="vocab-table">
<tr><td>Quelle est votre taille ?</td><td>您穿多大码？</td></tr>
<tr><td>Je fais du 38.</td><td>我穿38码。</td></tr>
<tr><td>Est-ce que je peux essayer ?</td><td>我能试穿吗？</td></tr>
<tr><td>C'est trop grand / petit.</td><td>太大了 / 太小了。</td></tr>
<tr><td>Ça me va bien.</td><td>很合身。</td></tr>
</table>
<div class="tip-box"><strong>💡 Porter与Mettre：</strong><em>Porter</em> = 穿着（习惯性），<em>Mettre</em> = 穿上（动作）。</div>`,
  16:`<h2>🏙️ 城市与交通</h2>
<h3>城市地点</h3>
<table class="vocab-table">
<tr><td>la gare</td><td>火车站</td></tr>
<tr><td>l'aéroport</td><td>机场</td></tr>
<tr><td>la pharmacie</td><td>药店</td></tr>
<tr><td>la boulangerie</td><td>面包店</td></tr>
<tr><td>la mairie</td><td>市政厅</td></tr>
<tr><td>l'hôpital</td><td>医院</td></tr>
<tr><td>la banque</td><td>银行</td></tr>
<tr><td>le supermarché</td><td>超市</td></tr>
<tr><td>l'école</td><td>学校</td></tr>
<tr><td>le musée</td><td>博物馆</td></tr>
</table>
<h3>交通工具</h3>
<table class="vocab-table">
<tr><td>le métro</td><td>地铁</td></tr>
<tr><td>le bus</td><td>公共汽车</td></tr>
<tr><td>le train</td><td>火车</td></tr>
<tr><td>le taxi</td><td>出租车</td></tr>
<tr><td>la voiture</td><td>汽车</td></tr>
<tr><td>le vélo</td><td>自行车</td></tr>
<tr><td>à pied</td><td>步行</td></tr>
</table>
<h3>问路</h3>
<table class="vocab-table">
<tr><td>Où est… ?</td><td>……在哪里？</td></tr>
<tr><td>Tournez à gauche / à droite.</td><td>向左转 / 向右转。</td></tr>
<tr><td>Allez tout droit.</td><td>一直走。</td></tr>
<tr><td>C'est loin / près ?</td><td>远吗 / 近吗？</td></tr>
</table>`,
  17:`<h2>🧍 人体</h2>
<h3>头部</h3>
<table class="vocab-table">
<tr><td>la tête</td><td>头</td></tr>
<tr><td>les cheveux</td><td>头发</td></tr>
<tr><td>les yeux / l'œil</td><td>眼睛 / 眼</td></tr>
<tr><td>le nez</td><td>鼻子</td></tr>
<tr><td>la bouche</td><td>嘴</td></tr>
<tr><td>les oreilles</td><td>耳朵</td></tr>
</table>
<h3>身体</h3>
<table class="vocab-table">
<tr><td>le cou</td><td>脖子</td></tr>
<tr><td>l'épaule</td><td>肩膀</td></tr>
<tr><td>le bras</td><td>手臂</td></tr>
<tr><td>la main</td><td>手</td></tr>
<tr><td>le dos</td><td>背部</td></tr>
<tr><td>le ventre</td><td>肚子</td></tr>
<tr><td>la jambe</td><td>腿</td></tr>
<tr><td>le pied</td><td>脚</td></tr>
</table>
<h3>谈论健康</h3>
<table class="vocab-table">
<tr><td>J'ai mal à la tête.</td><td>我头痛。</td></tr>
<tr><td>J'ai mal au dos.</td><td>我背痛。</td></tr>
<tr><td>J'ai de la fièvre.</td><td>我发烧了。</td></tr>
<tr><td>Je suis fatigué(e).</td><td>我累了。</td></tr>
<tr><td>J'ai besoin d'un médecin.</td><td>我需要看医生。</td></tr>
</table>
<div class="tip-box"><strong>💡 J'ai mal à…：</strong>"à + le" → au（j'ai mal <em>au</em> dos），"à + la" 保持不变（j'ai mal <em>à la</em> tête）。</div>`,
  18:`<h2>😊 情绪与感受</h2>
<h3>积极情绪</h3>
<table class="vocab-table">
<tr><td>heureux / heureuse</td><td>快乐的</td></tr>
<tr><td>content(e)</td><td>满意的 / 高兴的</td></tr>
<tr><td>enthousiaste</td><td>热情的</td></tr>
<tr><td>surpris(e)</td><td>惊讶的</td></tr>
<tr><td>fier / fière</td><td>骄傲的</td></tr>
<tr><td>amoureux / amoureuse</td><td>恋爱中的</td></tr>
</table>
<h3>消极情绪</h3>
<table class="vocab-table">
<tr><td>triste</td><td>悲伤的</td></tr>
<tr><td>en colère</td><td>生气的</td></tr>
<tr><td>fatigué(e)</td><td>疲惫的</td></tr>
<tr><td>stressé(e)</td><td>压力大的</td></tr>
<tr><td>déçu(e)</td><td>失望的</td></tr>
<tr><td>inquiet / inquiète</td><td>担心的</td></tr>
<tr><td>jaloux / jalouse</td><td>嫉妒的</td></tr>
</table>
<h3>表达情绪</h3>
<table class="vocab-table">
<tr><td>Je suis heureux / heureuse.</td><td>我很快乐。</td></tr>
<tr><td>Je me sens triste.</td><td>我感到悲伤。</td></tr>
<tr><td>Il est en colère.</td><td>他很生气。</td></tr>
<tr><td>Je suis aux anges !</td><td>我非常开心！</td></tr>
</table>
<div class="tip-box"><strong>💡 性别一致：</strong>情绪形容词要与主语一致：<em>Il est heureux</em>（他）/ <em>Elle est heureuse</em>（她）。</div>`,
  19:`<h2>⛅ 天气与季节</h2>
<h3>四季</h3>
<table class="vocab-table">
<tr><td>le printemps</td><td>春天</td></tr>
<tr><td>l'été</td><td>夏天</td></tr>
<tr><td>l'automne</td><td>秋天</td></tr>
<tr><td>l'hiver</td><td>冬天</td></tr>
</table>
<h3>天气表达（用"il fait"）</h3>
<table class="vocab-table">
<tr><td>Il fait beau.</td><td>天气很好。</td></tr>
<tr><td>Il fait chaud.</td><td>天气热。</td></tr>
<tr><td>Il fait froid.</td><td>天气冷。</td></tr>
<tr><td>Il fait du vent.</td><td>有风。</td></tr>
<tr><td>Il fait gris.</td><td>天空阴沉。</td></tr>
</table>
<h3>其他天气表达</h3>
<table class="vocab-table">
<tr><td>Il pleut.</td><td>下雨了。</td></tr>
<tr><td>Il neige.</td><td>下雪了。</td></tr>
<tr><td>Il y a du soleil.</td><td>有阳光。</td></tr>
<tr><td>Il y a des nuages.</td><td>多云。</td></tr>
<tr><td>Il y a de l'orage.</td><td>有暴风雨。</td></tr>
</table>
<h3>温度</h3>
<table class="vocab-table">
<tr><td>Il fait 20 degrés.</td><td>现在20度。</td></tr>
<tr><td>Quelle température fait-il ?</td><td>现在几度？</td></tr>
</table>
<div class="tip-box"><strong>💡 季节介词：</strong><em>au printemps</em>（春天），<em>en été</em>（夏天），<em>en automne</em>（秋天），<em>en hiver</em>（冬天）。</div>`,
  20:`<h2>👆 命令式（L'impératif）</h2>
<p>命令式用于发出<strong>命令</strong>、<strong>建议</strong>或<strong>指示</strong>。共有3个人称：tu、nous、vous。</p>
<h3>构成方法</h3>
<table class="vocab-table">
<tr><td>-er动词（tu）</td><td>去掉现在时的-s → <strong>Parle！</strong>（说！）</td></tr>
<tr><td>-er动词（nous）</td><td>与现在时相同 → <strong>Parlons！</strong>（让我们说！）</td></tr>
<tr><td>-er动词（vous）</td><td>与现在时相同 → <strong>Parlez！</strong>（说！）</td></tr>
<tr><td>-ir动词（tu）</td><td>与现在时相同 → <strong>Finis！</strong>（完成！）</td></tr>
</table>
<h3>常见例句</h3>
<table class="vocab-table">
<tr><td>Mange tes légumes !</td><td>吃你的蔬菜！</td></tr>
<tr><td>Écoute bien !</td><td>认真听！</td></tr>
<tr><td>Allons-y !</td><td>走吧！</td></tr>
<tr><td>Venez ici !</td><td>到这里来！</td></tr>
</table>
<h3>不规则动词</h3>
<table class="vocab-table">
<tr><td>être（是）</td><td>Sois / Soyons / Soyez</td></tr>
<tr><td>avoir（有）</td><td>Aie / Ayons / Ayez</td></tr>
<tr><td>aller（去）</td><td>Va / Allons / Allez</td></tr>
</table>
<h3>否定命令式</h3>
<table class="vocab-table">
<tr><td>Ne parle pas !</td><td>不要说话！</td></tr>
<tr><td>Ne touchez pas !</td><td>不要触摸！</td></tr>
<tr><td>N'ayez pas peur !</td><td>不要害怕！</td></tr>
</table>
<div class="tip-box"><strong>💡 -er动词（tu）：</strong>去掉现在时的-s → "tu parles" → "Parle！"。例外："Va！"在y前面保留-s → "Vas-y！"（去吧！）</div>
<div class="example-box">Soyez à l'heure!（要准时！）<br>Mangeons ensemble!（让我们一起吃！）<br>N'oublie pas ton passeport!（别忘了你的护照！）</div>`,
  21:`<h2>🔄 直接和间接宾语代词</h2>
<p>代词用来替换名词，避免重复。在法语中，代词放在<strong>动词之前</strong>。</p>
<h3>直接宾语代词（COD）</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>我 → Il me regarde.（他看着我。）</td></tr>
<tr><td>te / t'</td><td>你 → Elle te comprend.（她理解你。）</td></tr>
<tr><td>le / l'</td><td>他/它 → Je le vois.（我看见它。）</td></tr>
<tr><td>la / l'</td><td>她/它 → Je la mange.（我吃它。）</td></tr>
<tr><td>nous</td><td>我们 → Vous nous appelez.（你打电话给我们。）</td></tr>
<tr><td>les</td><td>他们/她们 → Je les adore.（我喜欢他们。）</td></tr>
</table>
<h3>间接宾语代词（COI）</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>对我 → Il me parle.（他对我说。）</td></tr>
<tr><td>lui</td><td>对他/她 → Je lui écris.（我写信给他/她。）</td></tr>
<tr><td>nous</td><td>对我们 → Il nous explique.（他向我们解释。）</td></tr>
<tr><td>leur</td><td>对他们 → Il leur envoie.（他发给他们。）</td></tr>
</table>
<div class="tip-box"><strong>💡 区分COD和COI：</strong>COD回答"什么？"或"谁？"。COI回答"给谁？"（带介词<em>à</em>）。<br>Je mange <em>la pomme</em> → Je <strong>la</strong> mange.（COD）<br>Je parle <em>à Marie</em> → Je <strong>lui</strong> parle.（COI）</div>
<div class="example-box">— 你看过那部电影了吗？<br>— 是的，我昨天<strong>看过了</strong>（je l'ai vu）。<br>— 你和妈妈说过了吗？<br>— 是的，我和<strong>她</strong>说过了（je lui ai parlé）。</div>`,
  22:`<h2>⚖️ 比较级（La comparaison）</h2>
<p>法语使用简单的结构来比较人、事物和行为。</p>
<h3>比较级形式</h3>
<table class="vocab-table">
<tr><td>plus… que</td><td>比……更… → Il est <strong>plus</strong> grand <strong>que</strong> moi.（他比我高。）</td></tr>
<tr><td>moins… que</td><td>比……少/不… → Elle est <strong>moins</strong> rapide <strong>que</strong> lui.（她比他慢。）</td></tr>
<tr><td>aussi… que</td><td>和……一样… → Je suis <strong>aussi</strong> fort <strong>que</strong> toi.（我和你一样强。）</td></tr>
</table>
<h3>动词/行为的比较</h3>
<table class="vocab-table">
<tr><td>plus que</td><td>Je mange <strong>plus que</strong> toi.（我吃得比你多。）</td></tr>
<tr><td>moins que</td><td>Il travaille <strong>moins que</strong> nous.（他工作比我们少。）</td></tr>
<tr><td>autant que</td><td>Elle dort <strong>autant que</strong> moi.（她睡得和我一样多。）</td></tr>
</table>
<h3>最高级</h3>
<table class="vocab-table">
<tr><td>le/la/les plus + 形容词</td><td>C'est <strong>le plus beau</strong> film.（这是最美的电影。）</td></tr>
<tr><td>le/la/les moins + 形容词</td><td>C'est <strong>la moins chère</strong>.（这是最便宜的。）</td></tr>
</table>
<h3>不规则形式</h3>
<table class="vocab-table">
<tr><td>bon → meilleur</td><td>Ce gâteau est <strong>meilleur</strong>.（这个蛋糕更好。）</td></tr>
<tr><td>bien → mieux</td><td>Elle chante <strong>mieux</strong>.（她唱得更好。）</td></tr>
</table>
<div class="tip-box"><strong>💡 bon vs bien：</strong><em>meilleur</em> = "bon"（形容词）的比较级。<em>mieux</em> = "bien"（副词）的比较级。</div>
<div class="example-box">巴黎比里昂大。（Paris est plus grand que Lyon.）<br>这家餐厅是城里最好的。（C'est le meilleur de la ville.）</div>`,
  23:`<h2>🏠 房子（La maison）</h2>
<p>房屋词汇对于描述居住地和日常交流非常重要。</p>
<h3>房间</h3>
<table class="vocab-table">
<tr><td>le salon / le séjour</td><td>客厅</td></tr>
<tr><td>la cuisine</td><td>厨房</td></tr>
<tr><td>la chambre</td><td>卧室</td></tr>
<tr><td>la salle de bains</td><td>浴室</td></tr>
<tr><td>les toilettes</td><td>卫生间</td></tr>
<tr><td>la salle à manger</td><td>餐厅</td></tr>
<tr><td>le bureau</td><td>书房/办公室</td></tr>
<tr><td>le jardin / le garage</td><td>花园/车库</td></tr>
<tr><td>le sous-sol</td><td>地下室</td></tr>
</table>
<h3>家具和物品</h3>
<table class="vocab-table">
<tr><td>le canapé</td><td>沙发</td></tr>
<tr><td>le lit</td><td>床</td></tr>
<tr><td>la table / la chaise</td><td>桌子/椅子</td></tr>
<tr><td>l'armoire</td><td>衣柜</td></tr>
<tr><td>le réfrigérateur</td><td>冰箱</td></tr>
<tr><td>l'évier</td><td>水槽</td></tr>
<tr><td>la douche / la baignoire</td><td>淋浴/浴缸</td></tr>
</table>
<h3>方位表达</h3>
<table class="vocab-table">
<tr><td>dans</td><td>在……里 → dans la cuisine</td></tr>
<tr><td>sur / sous</td><td>在……上/下 → sur la table</td></tr>
<tr><td>à côté de</td><td>在……旁边</td></tr>
<tr><td>devant / derrière</td><td>在……前面/后面</td></tr>
</table>
<div class="tip-box"><strong>💡 住房类型：</strong>un appartement（公寓），une maison（房子），un studio（单间），une colocation（合租）。</div>
<div class="example-box">我住在3楼的公寓里。（J'habite dans un appartement au 3ème étage.）<br>沙发在客厅里，靠近窗户。（Le canapé est dans le salon, à côté de la fenêtre.）</div>`,
  24:`<h2>💼 职业（Les métiers）</h2>
<p>谈论工作是法语对话的基础。</p>
<h3>常见职业</h3>
<table class="vocab-table">
<tr><td>médecin</td><td>医生</td></tr>
<tr><td>professeur</td><td>老师/教授</td></tr>
<tr><td>ingénieur(e)</td><td>工程师</td></tr>
<tr><td>avocat(e)</td><td>律师</td></tr>
<tr><td>infirmier/infirmière</td><td>护士</td></tr>
<tr><td>cuisinier/cuisinière</td><td>厨师</td></tr>
<tr><td>architecte</td><td>建筑师</td></tr>
<tr><td>journaliste</td><td>记者</td></tr>
<tr><td>informaticien(ne)</td><td>IT专家/程序员</td></tr>
<tr><td>pompier</td><td>消防员</td></tr>
<tr><td>comptable</td><td>会计师</td></tr>
</table>
<h3>谈论工作</h3>
<table class="vocab-table">
<tr><td>Je suis médecin.</td><td>我是医生。（être后不加冠词！）</td></tr>
<tr><td>Je travaille comme…</td><td>我作为……工作</td></tr>
<tr><td>Je cherche un emploi.</td><td>我在找工作。</td></tr>
<tr><td>Je suis au chômage.</td><td>我失业了。</td></tr>
<tr><td>Je suis à mon compte.</td><td>我是自由职业者。</td></tr>
</table>
<div class="tip-box"><strong>💡 不加冠词：</strong>在"être"之后，不加冠词 → <em>Je suis professeur</em>（不是"un professeur"）。但有形容词时需加冠词：<em>Je suis un bon professeur.</em></div>
<div class="example-box">— 您从事什么职业？（Qu'est-ce que vous faites dans la vie？）<br>— 我是建筑师。（Je suis architecte.）</div>`,
  25:`<h2>🐾 动物（Les animaux）</h2>
<p>动物词汇对于日常对话和描述自然界非常有用。</p>
<h3>宠物</h3>
<table class="vocab-table">
<tr><td>le chien / la chienne</td><td>狗</td></tr>
<tr><td>le chat / la chatte</td><td>猫</td></tr>
<tr><td>le lapin</td><td>兔子</td></tr>
<tr><td>le poisson</td><td>鱼</td></tr>
<tr><td>l'oiseau</td><td>鸟</td></tr>
<tr><td>la tortue</td><td>乌龟</td></tr>
</table>
<h3>农场动物</h3>
<table class="vocab-table">
<tr><td>la vache</td><td>奶牛</td></tr>
<tr><td>le cochon</td><td>猪</td></tr>
<tr><td>le mouton</td><td>羊</td></tr>
<tr><td>la poule / le coq</td><td>母鸡/公鸡</td></tr>
<tr><td>le cheval</td><td>马</td></tr>
</table>
<h3>野生动物</h3>
<table class="vocab-table">
<tr><td>le lion / la lionne</td><td>狮子</td></tr>
<tr><td>l'éléphant</td><td>大象</td></tr>
<tr><td>le tigre</td><td>老虎</td></tr>
<tr><td>l'ours</td><td>熊</td></tr>
<tr><td>le dauphin / le requin</td><td>海豚/鲨鱼</td></tr>
</table>
<h3>动物的叫声</h3>
<table class="vocab-table">
<tr><td>aboyer</td><td>吠叫（狗）</td></tr>
<tr><td>miauler</td><td>喵喵叫（猫）</td></tr>
<tr><td>rugir</td><td>咆哮（狮子）</td></tr>
</table>
<div class="tip-box"><strong>💡 动物相关表达：</strong><br>• <em>Il pleut des cordes</em> = 大雨倾盆（字面意思：绳子在落）<br>• <em>Poser un lapin</em> = 放鸽子（字面意思：放一只兔子）</div>
<div class="example-box">我有一只狗和两只猫。（J'ai un chien et deux chats.）<br>狮子是动物之王。（Le lion est le roi des animaux.）</div>`,
  26:`<h2>⚽ 运动与爱好（Les sports et loisirs）</h2>
<p>谈论你喜欢的活动是与法国人交朋友的关键。</p>
<h3>运动</h3>
<table class="vocab-table">
<tr><td>le football / le foot</td><td>足球</td></tr>
<tr><td>le tennis</td><td>网球</td></tr>
<tr><td>la natation</td><td>游泳</td></tr>
<tr><td>le vélo</td><td>骑自行车</td></tr>
<tr><td>le basketball</td><td>篮球</td></tr>
<tr><td>la course à pied</td><td>跑步</td></tr>
<tr><td>le ski</td><td>滑雪</td></tr>
<tr><td>le yoga / la gym</td><td>瑜伽/健身</td></tr>
</table>
<h3>爱好</h3>
<table class="vocab-table">
<tr><td>la musique / la danse</td><td>音乐/舞蹈</td></tr>
<tr><td>la lecture</td><td>阅读</td></tr>
<tr><td>le cinéma</td><td>电影</td></tr>
<tr><td>les jeux vidéo</td><td>电子游戏</td></tr>
<tr><td>les voyages</td><td>旅行</td></tr>
<tr><td>la photographie</td><td>摄影</td></tr>
</table>
<h3>如何谈论活动</h3>
<table class="vocab-table">
<tr><td>Je joue au foot.</td><td>我踢足球。（球类/拍类运动）</td></tr>
<tr><td>Je fais du vélo.</td><td>我骑自行车。（faire du/de la）</td></tr>
<tr><td>Je joue aux jeux vidéo.</td><td>我玩电子游戏。</td></tr>
</table>
<div class="tip-box"><strong>💡 Jouer à 还是 Faire du？</strong>球类/拍类运动用 jouer <em>à</em>（jouer au foot，jouer au tennis）。大多数其他活动用 faire <em>du/de la</em>（faire du vélo，faire de la natation）。</div>
<div class="example-box">我每周打两次网球。（Je joue au tennis deux fois par semaine.）<br>我最喜欢的爱好是阅读。（Mon loisir préféré, c'est la lecture.）</div>`,
  27:`<h2>🏥 健康（La santé）</h2>
<p>了解如何谈论健康并理解医疗指示是必不可少的。</p>
<h3>常见症状</h3>
<table class="vocab-table">
<tr><td>J'ai de la fièvre.</td><td>我发烧了。</td></tr>
<tr><td>Je tousse.</td><td>我在咳嗽。</td></tr>
<tr><td>J'ai le rhume / la grippe.</td><td>我感冒了/得了流感。</td></tr>
<tr><td>J'ai mal à la gorge.</td><td>我喉咙痛。</td></tr>
<tr><td>J'ai mal au ventre / à la tête.</td><td>我肚子痛/头痛。</td></tr>
<tr><td>Je suis allergique à…</td><td>我对……过敏。</td></tr>
</table>
<h3>在诊所</h3>
<table class="vocab-table">
<tr><td>prendre rendez-vous</td><td>预约</td></tr>
<tr><td>la salle d'attente</td><td>候诊室</td></tr>
<tr><td>l'ordonnance</td><td>处方</td></tr>
<tr><td>les médicaments</td><td>药物</td></tr>
<tr><td>les comprimés / les cachets</td><td>药片</td></tr>
<tr><td>le pansement</td><td>创可贴/绷带</td></tr>
</table>
<h3>医疗建议</h3>
<table class="vocab-table">
<tr><td>Vous devez vous reposer.</td><td>您需要休息。</td></tr>
<tr><td>Prenez ce médicament 3x/jour.</td><td>每天服用3次这种药。</td></tr>
<tr><td>Buvez beaucoup d'eau.</td><td>多喝水。</td></tr>
</table>
<div class="tip-box"><strong>💡 法国急救电话：</strong><br>• 15 = SAMU（医疗急救）<br>• 17 = 警察<br>• 18 = 消防（pompiers）<br>• 112 = 欧洲紧急电话</div>
<div class="example-box">— 医生您好，我已经发烧两天了。（J'ai de la fièvre depuis deux jours.）<br>— 我给您开一些药。（Je vais vous prescrire des médicaments.）</div>`,
  28:`<h2>🍽️ 在餐厅（Au restaurant）</h2>
<p>在餐厅用餐是法国的核心文化体验。</p>
<h3>菜单</h3>
<table class="vocab-table">
<tr><td>l'entrée</td><td>开胃菜/前菜</td></tr>
<tr><td>le plat principal</td><td>主菜</td></tr>
<tr><td>le dessert</td><td>甜点</td></tr>
<tr><td>la formule / le menu</td><td>套餐</td></tr>
<tr><td>la carte</td><td>单点菜单</td></tr>
<tr><td>le plat du jour</td><td>今日特色菜</td></tr>
</table>
<h3>点餐</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>我想要……</td></tr>
<tr><td>Je vais prendre…</td><td>我要……</td></tr>
<tr><td>Qu'est-ce que vous recommandez ?</td><td>您有什么推荐？</td></tr>
<tr><td>Sans gluten / végétarien</td><td>无麸质/素食</td></tr>
</table>
<h3>用餐期间和之后</h3>
<table class="vocab-table">
<tr><td>L'addition, s'il vous plaît.</td><td>请结账。</td></tr>
<tr><td>Le service est compris ?</td><td>含服务费吗？</td></tr>
<tr><td>C'est délicieux !</td><td>太好吃了！</td></tr>
<tr><td>bien cuit / à point / saignant</td><td>全熟/五成熟/三成熟</td></tr>
</table>
<div class="tip-box"><strong>💡 文化知识：</strong>在法国，小费（服务费）通常已包含在账单中（15%）。如果服务好，多留1-2欧元会受到欢迎，不需要像美国那样留20%！</div>
<div class="example-box">— 晚上好，请给我两个人的桌子。（Bonsoir, une table pour deux, s'il vous plaît.）<br>— 我要25欧套餐——今日前菜和五成熟牛排。</div>`,
  29:`<h2>💊 在药店（À la pharmacie）</h2>
<p>在法国，药店（可以通过<strong>绿色发光十字</strong>识别）是处理小健康问题的第一站。</p>
<h3>常见药物</h3>
<table class="vocab-table">
<tr><td>l'aspirine / le paracétamol</td><td>阿司匹林/扑热息痛</td></tr>
<tr><td>le sirop pour la toux</td><td>止咳糖浆</td></tr>
<tr><td>les antihistaminiques</td><td>抗组胺药（过敏）</td></tr>
<tr><td>la crème / la pommade</td><td>乳膏/软膏</td></tr>
<tr><td>le désinfectant</td><td>消毒剂</td></tr>
</table>
<h3>健康用品</h3>
<table class="vocab-table">
<tr><td>le pansement</td><td>创可贴/绷带</td></tr>
<tr><td>la crème solaire</td><td>防晒霜</td></tr>
<tr><td>le thermomètre</td><td>体温计</td></tr>
</table>
<h3>实用短语</h3>
<table class="vocab-table">
<tr><td>Avez-vous quelque chose contre… ?</td><td>您有什么可以治……的吗？</td></tr>
<tr><td>C'est sur ordonnance ?</td><td>这需要处方吗？</td></tr>
<tr><td>Quelle est la posologie ?</td><td>服药剂量是多少？</td></tr>
<tr><td>Y a-t-il des effets secondaires ?</td><td>有副作用吗？</td></tr>
</table>
<div class="tip-box"><strong>💡 法国药店：</strong>药剂师可以在不需要处方的情况下为小问题提供建议。许多药物可以由法国社会保险报销。绿色发光十字 = 药店！</div>
<div class="example-box">— 我喉咙痛又发烧，您有什么推荐吗？（Avez-vous quelque chose contre ça？）<br>— 我建议您服用这种糖浆和扑热息痛，每天三次。</div>`,
  30:`<h2>📱 电话与邮件（Au téléphone et par email）</h2>
<p>法语职场沟通需要特定的表达方式。</p>
<h3>电话用语</h3>
<table class="vocab-table">
<tr><td>Allô ?</td><td>喂？（接电话）</td></tr>
<tr><td>Je voudrais parler à M./Mme…</td><td>我想和……先生/女士通话</td></tr>
<tr><td>C'est de la part de qui ?</td><td>请问您是哪位？</td></tr>
<tr><td>Ne quittez pas.</td><td>请稍候。</td></tr>
<tr><td>Il/Elle n'est pas disponible.</td><td>他/她现在不方便接听。</td></tr>
<tr><td>Je rappellerai plus tard.</td><td>我稍后再打。</td></tr>
</table>
<h3>通话问题</h3>
<table class="vocab-table">
<tr><td>La ligne est mauvaise.</td><td>信号不好。</td></tr>
<tr><td>Pouvez-vous répéter ?</td><td>请您重复一遍好吗？</td></tr>
<tr><td>On a été coupés.</td><td>电话断线了。</td></tr>
</table>
<h3>邮件格式</h3>
<table class="vocab-table">
<tr><td>Madame, Monsieur,</td><td>尊敬的女士/先生，</td></tr>
<tr><td>Je me permets de vous contacter…</td><td>冒昧打扰您，关于……</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>期待您的回复，</td></tr>
<tr><td>Cordialement,</td><td>此致，</td></tr>
</table>
<div class="tip-box"><strong>💡 正式邮件：</strong>法国职业邮件比英文更正式。以"Madame, Monsieur,"开头，以"Cordialement,"结尾。</div>
<div class="example-box">— 喂，您好，我想找杜邦女士。（Je voudrais parler à Madame Dupont.）<br>— 请问您是哪位？（C'est de la part de qui？）<br>— 我是保罗·马丁。（C'est Paul Martin.）</div>`,
  31:`<h2>🛍️ 购物（Faire des achats）</h2>
<p>无论在商店、市场还是网上，购物词汇都不可或缺。</p>
<h3>在商店里</h3>
<table class="vocab-table">
<tr><td>Je cherche…</td><td>我在找……</td></tr>
<tr><td>Je fais du M / L / XL.</td><td>我穿M/L/XL号。</td></tr>
<tr><td>C'est combien ?</td><td>这多少钱？</td></tr>
<tr><td>C'est trop cher.</td><td>太贵了。</td></tr>
<tr><td>Je vais le/la prendre.</td><td>我要买这个。</td></tr>
</table>
<h3>付款</h3>
<table class="vocab-table">
<tr><td>payer en espèces</td><td>付现金</td></tr>
<tr><td>payer par carte</td><td>刷卡</td></tr>
<tr><td>le reçu</td><td>收据</td></tr>
<tr><td>le remboursement</td><td>退款</td></tr>
<tr><td>l'échange</td><td>换货</td></tr>
</table>
<h3>促销活动</h3>
<table class="vocab-table">
<tr><td>les soldes</td><td>打折季（法国：1月和7月）</td></tr>
<tr><td>la réduction / la remise</td><td>折扣</td></tr>
<tr><td>deux pour le prix d'un</td><td>买一送一</td></tr>
<tr><td>gratuit</td><td>免费</td></tr>
</table>
<div class="tip-box"><strong>💡 法国打折季：</strong>每年两次——<strong>1月</strong>和<strong>7月</strong>，由法律规定。是淘便宜货的最佳时机！</div>
<div class="example-box">— 您好，我在找一件M号的夹克。（Je cherche une veste en taille M.）<br>— 这件正在促销，49欧，原价80欧。</div>`,
  32:`<h2>💬 惯用表达（Expressions idiomatiques）</h2>
<p>惯用表达能让你的法语更生动自然！千万不要逐字翻译。</p>
<h3>心情与状态</h3>
<table class="vocab-table">
<tr><td>avoir le cafard</td><td>情绪低落（字面：有蟑螂）</td></tr>
<tr><td>avoir le coup de foudre</td><td>一见钟情（字面：雷击）</td></tr>
<tr><td>être aux anges</td><td>欣喜若狂（字面：与天使在一起）</td></tr>
<tr><td>tomber dans les pommes</td><td>晕倒（字面：掉进苹果堆）</td></tr>
</table>
<h3>社交情景</h3>
<table class="vocab-table">
<tr><td>poser un lapin à qqn</td><td>放某人鸽子（字面：放一只兔子）</td></tr>
<tr><td>mettre les pieds dans le plat</td><td>说错话，失言</td></tr>
<tr><td>se creuser la tête</td><td>绞尽脑汁</td></tr>
</table>
<h3>其他常用表达</h3>
<table class="vocab-table">
<tr><td>il pleut des cordes</td><td>大雨倾盆（字面：像绳子在下落）</td></tr>
<tr><td>c'est du gâteau</td><td>小菜一碟（字面：是蛋糕）</td></tr>
<tr><td>coûter les yeux de la tête</td><td>贵得要命（字面：要花掉眼睛）</td></tr>
<tr><td>en avoir marre</td><td>受够了，厌烦</td></tr>
<tr><td>ça coule de source</td><td>不言而喻（字面：自然流淌）</td></tr>
</table>
<div class="tip-box"><strong>💡 学习技巧：</strong>将这些表达作为整体意义单位来学习。avoir le "cafard"（蟑螂）在实际生活中与蟑螂无关——完全是比喻！</div>
<div class="example-box">今天早上我心情很低落，外面大雨倾盆。（J'ai le cafard ce matin, il pleut des cordes.）<br>他放了我的鸽子——真烦人！（Il m'a posé un lapin!）</div>`,
  33:`<h2>⚠️ 假朋友（Les faux amis）</h2>
<p>"假朋友"是指那些看起来像英语单词但意思不同的法语词汇。要特别小心！</p>
<h3>常见假朋友</h3>
<table class="vocab-table">
<tr><td>actuellement</td><td>目前，现在（≠ actually → 事实上 = en réalité）</td></tr>
<tr><td>librairie</td><td>书店（≠ library → 图书馆 = bibliothèque）</td></tr>
<tr><td>sensible</td><td>敏感的（≠ sensible → 理性的 = raisonnable）</td></tr>
<tr><td>large</td><td>宽的，广的（≠ large → 大的 = grand）</td></tr>
<tr><td>chance</td><td>运气（≠ chance/机会 → occasion）</td></tr>
<tr><td>raisin</td><td>葡萄（≠ raisin → 葡萄干 = raisin sec）</td></tr>
<tr><td>collège</td><td>初中（11-15岁）（≠ college → 大学 = université）</td></tr>
</table>
<h3>更多重要假朋友</h3>
<table class="vocab-table">
<tr><td>sympathique</td><td>友好的（≠ sympathetic → 富有同情心的）</td></tr>
<tr><td>déception</td><td>失望（≠ deception → 欺骗 = tromperie）</td></tr>
<tr><td>assister à</td><td>出席，参加（≠ to assist → 帮助 = aider）</td></tr>
<tr><td>rester</td><td>留下，停留（≠ to rest → 休息 = se reposer）</td></tr>
<tr><td>éventuellement</td><td>可能（≠ eventually → 最终 = finalement）</td></tr>
</table>
<div class="tip-box"><strong>💡 建议：</strong>当你看到一个与英语词汇相似的法语词时，不要假设它们的意思相同！请务必查字典。</div>
<div class="example-box">❌ 我去图书馆借书（不能说librairie）<br>✓ Je vais à la <strong>bibliothèque</strong> pour emprunter un livre.<br>❌ "现在"不是actuellement的正确用法（表示"事实上"时）<br>✓ <strong>En réalité</strong>, je suis surpris.（事实上，我很惊讶。）</div>`,
  35:`<h2>🍁 TCF与TEF加拿大——核心要点</h2>
<p><strong>TCF加拿大</strong>和<strong>TEF加拿大</strong>是加拿大联邦移民官方认可的两项法语考试。</p>
<h3>TCF加拿大 vs TEF加拿大</h3>
<table class="vocab-table">
<tr><td><strong>TCF加拿大</strong></td><td>法语语言中心（CIEP/法国教育国际）</td></tr>
<tr><td><strong>TEF加拿大</strong></td><td>巴黎法兰西岛商工会</td></tr>
<tr><td>有效期</td><td>两者均为2年</td></tr>
<tr><td>用途</td><td>快速通道、省提名计划、家庭团聚</td></tr>
</table>
<h3>4项评估技能</h3>
<table class="vocab-table">
<tr><td>🎧 听力理解（CO）</td><td>听对话并回答选择题</td></tr>
<tr><td>📖 阅读理解（CE）</td><td>阅读文章并回答选择题</td></tr>
<tr><td>✍️ 书面表达（EE）</td><td>撰写文章（信件、观点、描述）</td></tr>
<tr><td>🗣️ 口语表达（EO）</td><td>与考官面对面进行口头表达</td></tr>
</table>
<h3>CEFR等级与CLB对应</h3>
<table class="vocab-table">
<tr><td>B1</td><td>CLB 4-5（部分项目的最低要求）</td></tr>
<tr><td>B2</td><td>CLB 7-8（快速通道推荐水平）</td></tr>
<tr><td>C1</td><td>CLB 9-10（CRS加分显著）</td></tr>
<tr><td>C2</td><td>CLB 11-12（最高分数）</td></tr>
</table>
<h3>CLB分数与快速通道CRS积分</h3>
<table class="vocab-table">
<tr><td>CLB 7（B2）</td><td>每项技能约16分（共64分）</td></tr>
<tr><td>CLB 9（C1）</td><td>每项技能约32分（共128分）</td></tr>
<tr><td>CLB 10+（C1/C2）</td><td>每项技能约34分（共136分）</td></tr>
</table>
<div class="tip-box"><strong>💡 TCF与TEF有何区别？</strong>两者均可用于快速通道申请。CO和CE均为选择题形式。选择在你附近考试中心提供的考试即可！</div>
<div class="example-box">目标B2 = CLB 7-8 → 约64-128个CRS语言积分<br>目标C1 = CLB 9-10 → CRS排名显著提升</div>
<h3>📎 官方来源</h3>
<table><tr><td>TEF Canada</td><td><a href="https://www.lefrancaisdesaffaires.fr/tests-diplomes/test-evaluation-francais-tef/tef-canada/" target="_blank" rel="noopener">Le français des affaires（巴黎大区工商会）</a></td></tr><tr><td>TCF 与 TEF Canada 官方要求</td><td><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html" target="_blank" rel="noopener">加拿大移民、难民及公民部（IRCC）</a></td></tr></table>
<div class="tip-box"><strong>⚠️ 重要声明。</strong> FrenchGo 是一款独立的备考应用。本应用与任何政府机构均无隶属、认可或关联关系，不代表加拿大移民、难民及公民部（IRCC），也不代表 France Éducation international 或 Le français des affaires。本应用不组织任何官方考试，也不提供移民咨询。考试形式、分数标准和移民要求请务必以上述官方来源为准。</div>`,
  36:`<h2>👂 听力理解——制胜策略</h2>
<p>听力是TCF/TEF的重要组成部分。以下是核心策略。</p>
<h3>考试形式</h3>
<table class="vocab-table">
<tr><td>TCF加拿大</td><td>39题——约35分钟</td></tr>
<tr><td>TEF加拿大</td><td>60题——40分钟</td></tr>
<tr><td>形式</td><td>选择题（3或4个选项）——不可回退</td></tr>
<tr><td>材料类型</td><td>广播通知、对话、采访、广播节目</td></tr>
</table>
<h3>听之前</h3>
<table class="vocab-table">
<tr><td>先阅读题目</td><td>提前预判主题和需要捕捉的关键词</td></tr>
<tr><td>浏览选项</td><td>在脑海中排除不可能的答案</td></tr>
<tr><td>注意常见陷阱</td><td>同义词、改述、否定句</td></tr>
</table>
<h3>听的过程中</h3>
<table class="vocab-table">
<tr><td>记录关键词</td><td>数字、专有名词、动作动词</td></tr>
<tr><td>注意连接词</td><td>mais、pourtant、cependant → 含义转折</td></tr>
<tr><td>警惕陷阱</td><td>听到的词 ≠ 一定是正确答案</td></tr>
<tr><td>相信直觉</td><td>犹豫太久就不要改答案了</td></tr>
</table>
<div class="tip-box"><strong>💡 练习建议：</strong>每天收听RFI（法国国际广播电台）、TV5Monde或法语播客。从RFI的"法语简易日报"开始——非常适合提高水平！</div>
<div class="example-box">小技巧：在TCF中，如果不确定，选一个答案然后继续。答错没有扣分！</div>`,
  37:`<h2>📖 阅读理解——制胜策略</h2>
<p>阅读理解考察你阅读和理解各类法语文本的能力。</p>
<h3>考试形式</h3>
<table class="vocab-table">
<tr><td>TCF加拿大</td><td>39题——60分钟</td></tr>
<tr><td>TEF加拿大</td><td>50题——60分钟</td></tr>
<tr><td>文本类型</td><td>文章、广告、信件、说明书、论坛帖</td></tr>
</table>
<h3>快速阅读技巧</h3>
<table class="vocab-table">
<tr><td>略读（skimming）</td><td>快速阅读，把握文本大意</td></tr>
<tr><td>扫读（scanning）</td><td>在文中查找特定信息/词汇/数字</td></tr>
<tr><td>利用上下文</td><td>根据上下文推断生词含义</td></tr>
</table>
<h3>常见题型</h3>
<table class="vocab-table">
<tr><td>主旨大意</td><td>"这篇文章的主要话题是什么？"</td></tr>
<tr><td>具体信息</td><td>"根据文章，时间/地点/数量是？"</td></tr>
<tr><td>推断</td><td>"可以推断出……"/"作者暗示……"</td></tr>
<tr><td>上下文词汇</td><td>"文中'X'一词的意思是……"</td></tr>
<tr><td>文章目的</td><td>"这篇文章旨在……（告知/说服/描述）"</td></tr>
</table>
<h3>需掌握的逻辑连接词</h3>
<table class="vocab-table">
<tr><td>Car / Parce que</td><td>原因（因为）</td></tr>
<tr><td>Donc / C'est pourquoi</td><td>结果（所以/因此）</td></tr>
<tr><td>Bien que / Même si</td><td>让步（虽然/即使）</td></tr>
<tr><td>Par ailleurs / De plus</td><td>递进（此外/而且）</td></tr>
</table>
<div class="tip-box"><strong>💡 关键策略：</strong>不要一开始就逐字阅读全文。先看问题，再在文中寻找答案。时间管理：每题约2分钟。</div>
<div class="example-box">推断题：正确答案绝不会一字不差地出现在原文中——它一定是改述过的。警惕直接复制原文的选项！</div>`,
  38:`<h2>✍️ 书面表达——方法与结构</h2>
<p>书面表达是最有挑战性的技能——由人工考官评分。</p>
<h3>考试形式</h3>
<table class="vocab-table">
<tr><td>TCF加拿大</td><td>3项任务——共60分钟</td></tr>
<tr><td>任务1</td><td>短篇信息（信件、电邮）——60-120词</td></tr>
<tr><td>任务2</td><td>文章或经历叙述——120-150词</td></tr><tr><td>任务3</td><td>对比两篇材料并表达观点——120-180词</td></tr>
<tr><td>评分标准</td><td>完成任务、连贯性、词汇、语法</td></tr>
</table>
<h3>正式信件结构</h3>
<table class="vocab-table">
<tr><td>主题（Objet）：</td><td>信件主题</td></tr>
<tr><td>Madame, Monsieur,</td><td>开头问候语</td></tr>
<tr><td>正文</td><td>传达信息的段落</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>过渡语</td></tr>
<tr><td>Veuillez agréer… salutations distinguées,</td><td>正式结尾语</td></tr>
</table>
<h3>观点文章结构</h3>
<table class="vocab-table">
<tr><td>引言</td><td>介绍话题+表明立场</td></tr>
<tr><td>论点1</td><td>+具体例子或事实</td></tr>
<tr><td>论点2</td><td>+具体例子或事实</td></tr>
<tr><td>结论</td><td>重申立场</td></tr>
</table>
<h3>论证常用句式</h3>
<table class="vocab-table">
<tr><td>À mon avis / Selon moi</td><td>依我看来</td></tr>
<tr><td>D'une part… d'autre part…</td><td>一方面……另一方面……</td></tr>
<tr><td>En conclusion / Pour conclure</td><td>总而言之</td></tr>
<tr><td>C'est pourquoi je pense que…</td><td>因此我认为……</td></tr>
</table>
<div class="tip-box"><strong>💡 实用建议：</strong><br>• 严格遵守字数要求<br>• 最后检查性别和数的一致性<br>• 使用多样化词汇，避免重复<br>• 用逻辑连接词组织文章结构</div>
<div class="example-box">典型题目："您读到一篇文章说电动汽车是交通的未来。请给报纸写一封信表达您的观点。"</div>`,
  39:`<h2>🗣️ 口语表达——通过口试</h2>
<p>你将与考官一对一进行12分钟的考试，共三项任务，顺序固定。</p>
<h3>考试形式</h3>
<table class="vocab-table">
<tr><td>TCF加拿大口语</td><td>3项任务——约12分钟</td></tr>
<tr><td>任务1（2分钟）</td><td>引导式面谈，无准备时间：介绍自己并回答考官的问题</td></tr>
<tr><td>任务2（5分30秒，含2分钟准备）</td><td>互动练习：在日常情境中向考官提问，获取信息</td></tr>
<tr><td>任务3（4分30秒）</td><td>表达观点，无准备时间：回答一个问题并捍卫你的立场</td></tr>
</table>
<h3>评分标准</h3>
<table class="vocab-table">
<tr><td>完成任务</td><td>是否回答了所问的内容？</td></tr>
<tr><td>流利度</td><td>表达是否自然，无过多停顿？</td></tr>
<tr><td>词汇</td><td>是否使用了多样且恰当的词汇？</td></tr>
<tr><td>语法</td><td>句子是否正确？</td></tr>
<tr><td>语音</td><td>发音是否清晰可理解？</td></tr>
</table>
<h3>争取思考时间的表达</h3>
<table class="vocab-table">
<tr><td>C'est une bonne question…</td><td>这是个好问题……</td></tr>
<tr><td>Permettez-moi de réfléchir…</td><td>让我想一想……</td></tr>
<tr><td>Pour ma part, je pense que…</td><td>就我而言，我认为……</td></tr>
</table>
<h3>提问的表达（任务2）</h3>
<table class="vocab-table">
<tr><td>Bonjour, je vous appelle au sujet de…</td><td>您好，我来电是想咨询……</td></tr>
<tr><td>Pourriez-vous me dire… ?</td><td>您能告诉我……吗？</td></tr>
<tr><td>J'aimerais savoir si…</td><td>我想知道是否……</td></tr>
<tr><td>Et en ce qui concerne le prix ?</td><td>那么价格方面呢？</td></tr>
</table>
<div class="tip-box"><strong>💡 关键技巧：</strong>不认识某个词？改述它！考官很欣赏这种能力。例如：如果不知道"bicyclette"，可以说"le véhicule à deux roues"（两轮交通工具）。</div>
<div class="example-box">表达观点的结构：<br>1. 陈述立场："À mon avis…"<br>2. 给出论点："En effet, …"<br>3. 举例："Par exemple, …"<br>4. 结论："C'est pourquoi je suis convaincu(e) que…"</div>`,
  40:`<h2>🏛️ 加拿大生活——必备知识</h2>
<p>与加拿大生活相关的话题经常出现在TCF/TEF文本中，了解这些也有助于融入当地。</p>
<h3>政治架构</h3>
<table class="vocab-table">
<tr><td>联邦政府</td><td>管辖全加拿大（首都：渥太华）</td></tr>
<tr><td>省份</td><td>10个省（包括魁北克和安大略省）</td></tr>
<tr><td>地区</td><td>3个地区（育空、西北地区、努纳武特）</td></tr>
<tr><td>总理</td><td>联邦政府首脑</td></tr>
</table>
<h3>移民——核心词汇</h3>
<table class="vocab-table">
<tr><td>la résidence permanente（RP）</td><td>永久居留权</td></tr>
<tr><td>la citoyenneté</td><td>公民身份</td></tr>
<tr><td>le permis de travail</td><td>工作许可证</td></tr>
<tr><td>l'IRCC</td><td>加拿大移民、难民和公民部</td></tr>
<tr><td>Express Entry</td><td>联邦永久居民申请选拔系统</td></tr>
<tr><td>le CRS</td><td>综合排名系统</td></tr>
</table>
<h3>魁北克特色</h3>
<table class="vocab-table">
<tr><td>101号法案</td><td>法语宪章——法语为官方语言</td></tr>
<tr><td>La CSQ</td><td>魁北克选拔证书</td></tr>
<tr><td>Le CLSC</td><td>社区医疗服务中心（魁北克）</td></tr>
<tr><td>Le joual</td><td>魁北克法语俚语/口语方言</td></tr>
</table>
<div class="tip-box"><strong>💡 加拿大法语表达：</strong><br>• "Dépanneur" = 便利店（魁北克）<br>• "Tuque" = 毛线帽<br>• "Présentement" = 目前（魁北克用语）<br>• "Char" = 汽车（魁北克非正式用语）</div>
<div class="example-box">联邦移民 → 快速通道 → 必须参加TCF加拿大或TEF加拿大<br>魁北克 → CSQ → 需参加TEFAQ或TCF加拿大（含口语/写作模块）</div>`,
  41:`<h2>💡 主题词汇——社会与环境</h2>
<p>这些主题在TCF/TEF文本和材料中出现非常频繁。</p>
<h3>环境与生态</h3>
<table class="vocab-table">
<tr><td>le réchauffement climatique</td><td>全球变暖</td></tr>
<tr><td>le développement durable</td><td>可持续发展</td></tr>
<tr><td>les énergies renouvelables</td><td>可再生能源</td></tr>
<tr><td>l'empreinte carbone</td><td>碳足迹</td></tr>
<tr><td>le tri sélectif</td><td>垃圾分类/回收</td></tr>
<tr><td>la biodiversité</td><td>生物多样性</td></tr>
</table>
<h3>社会与经济</h3>
<table class="vocab-table">
<tr><td>le chômage / l'emploi</td><td>失业/就业</td></tr>
<tr><td>le pouvoir d'achat</td><td>购买力</td></tr>
<tr><td>les inégalités sociales</td><td>社会不平等</td></tr>
<tr><td>le télétravail</td><td>远程办公</td></tr>
<tr><td>l'intelligence artificielle（IA）</td><td>人工智能（AI）</td></tr>
<tr><td>la santé mentale</td><td>心理健康</td></tr>
</table>
<h3>教育与家庭</h3>
<table class="vocab-table">
<tr><td>la garde d'enfants</td><td>儿童托管</td></tr>
<tr><td>le congé parental</td><td>育儿假</td></tr>
<tr><td>la formation continue</td><td>继续教育/终身学习</td></tr>
</table>
<div class="tip-box"><strong>💡 备考建议：</strong>每周阅读这些主题的法语文章。<em>Le Devoir</em>、<em>La Presse</em>（魁北克）和<em>Le Monde</em>是备战TCF/TEF文本的绝佳资源。</div>
<div class="example-box">典型TCF话题："远程办公——对员工和企业的利弊分析"<br>典型TEF话题："应该禁止汽车进入市中心吗？"</div>`,
  42:`<h2>📋 进阶语法——B2/C1级别</h2>
<p>这些语法结构是TCF/TEF B2和C1级别的考查重点。</p>
<h3>虚拟式（Subjonctif）</h3>
<table class="vocab-table">
<tr><td>Il faut que vous <strong>soyez</strong> à l'heure.</td><td>您必须准时。</td></tr>
<tr><td>Je voudrais que tu <strong>viennes</strong>.</td><td>我希望你能来。</td></tr>
<tr><td>Bien qu'il <strong>fasse</strong> froid…</td><td>尽管天气寒冷……</td></tr>
</table>
<h3>条件式（Conditionnel）</h3>
<table class="vocab-table">
<tr><td>Je <strong>voudrais</strong> un café.</td><td>我想要一杯咖啡。（礼貌表达）</td></tr>
<tr><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td><td>如果我有钱，我会去旅行。（假设）</td></tr>
<tr><td>J'<strong>aurais dû</strong> y aller.</td><td>我本应该去的。（遗憾）</td></tr>
</table>
<h3>复合关系代词</h3>
<table class="vocab-table">
<tr><td>dont</td><td>这是我和你提过的那本书。（C'est le livre dont je t'ai parlé.）</td></tr>
<tr><td>lequel / laquelle</td><td>他写字的桌子。（La table sur laquelle il a écrit.）</td></tr>
<tr><td>ce qui / ce que</td><td>我喜欢的是……（Ce qui me plaît, c'est…）</td></tr>
</table>
<h3>被动语态</h3>
<table class="vocab-table">
<tr><td>主动：</td><td>Le gouvernement a adopté cette loi.（政府通过了这项法律。）</td></tr>
<tr><td>被动：</td><td>Cette loi a été adoptée par le gouvernement.（这项法律被政府通过。）</td></tr>
<tr><td>构成：</td><td>être + 过去分词（与主语一致）</td></tr>
</table>
<div class="tip-box"><strong>💡 虚拟式触发词：</strong><br>• 意愿：vouloir que、désirer que<br>• 义务：falloir que、exiger que<br>• 情感：être content que、regretter que<br>• 连词：bien que、pour que、avant que、à moins que</div>
<div class="example-box">C1级别句子："Bien que le gouvernement ait adopté plusieurs mesures, il semble que la situation ne se soit pas encore améliorée, ce qui préoccupe de nombreux experts."</div>`,
  43:`<h2>🌍 语言风格——从口语到正式书面语</h2>
<p>TCF/TEF考察你在不同场合使用恰当语言风格的能力。掌握三种风格至关重要。</p>
<h3>三种语言风格</h3>
<table class="vocab-table">
<tr><td>口语/日常风格</td><td>朋友之间、自然口语</td></tr>
<tr><td>标准/中性风格</td><td>职业场合、日常书面表达</td></tr>
<tr><td>正式/书面风格</td><td>官方信件、演讲、学术写作</td></tr>
</table>
<h3>风格转换示例</h3>
<table class="vocab-table">
<tr><td>口语 → 正式</td><td></td></tr>
<tr><td>C'est bien → C'est satisfaisant</td><td>好 → 令人满意</td></tr>
<tr><td>Un boulot → Un emploi</td><td>工作</td></tr>
<tr><td>Y'a pas → Il n'y a pas</td><td>没有</td></tr>
<tr><td>Je sais pas → Je ne sais pas</td><td>我不知道</td></tr>
</table>
<h3>正式表达必知</h3>
<table class="vocab-table">
<tr><td>Je me permets de…</td><td>冒昧……（请允许我……）</td></tr>
<tr><td>Suite à notre entretien…</td><td>继上次会面之后……</td></tr>
<tr><td>Dans le cadre de…</td><td>在……框架内</td></tr>
<tr><td>Je vous prie de bien vouloir…</td><td>敬请……</td></tr>
</table>
<div class="tip-box"><strong>💡 在TCF/TEF中：</strong>书面表达任务2和口语表达任务3请使用正式/书面风格。任务1（给朋友的信）使用标准风格即可。</div>
<div class="example-box">口语："我没来因为工作太忙了。"（J'ai pas pu venir parce que j'avais trop de boulot.）<br>正式："由于职业义务，本人无法出席会议。"（Il m'a été impossible d'assister à la réunion en raison d'obligations professionnelles.）</div>`,
  44:`<h2>🎯 TCF/TEF模拟测试——练习！</h2>
<p>本测验模拟真实TCF/TEF加拿大题目的风格和难度。祝你好运！</p>
<h3>开始前的建议</h3>
<table class="vocab-table">
<tr><td>仔细阅读题目</td><td>找出题目中的关键词</td></tr>
<tr><td>排除干扰项</td><td>通常1-2个答案明显错误</td></tr>
<tr><td>警惕极端表述</td><td>"总是"、"从不"、"所有" → 通常为错</td></tr>
<tr><td>合理分配时间</td><td>不要在某道题上停留太久</td></tr>
</table>
<h3>CLB等级对照——温习</h3>
<table class="vocab-table">
<tr><td>CLB 4-5（B1）</td><td>最低水平——仅满足少数项目要求</td></tr>
<tr><td>CLB 7（B2）</td><td>良好水平——快速通道所需</td></tr>
<tr><td>CLB 9（C1）</td><td>优秀——获得更多CRS加分</td></tr>
<tr><td>CLB 10-12（C1/C2）</td><td>卓越——语言分数最高档</td></tr>
</table>
<h3>考试日最后建议</h3>
<table class="vocab-table">
<tr><td>提前到达</td><td>至少提前30分钟到考场</td></tr>
<tr><td>身份证件</td><td>必须携带护照（仅身份证不接受）</td></tr>
<tr><td>不允许带字典</td><td>考试期间不允许携带任何材料</td></tr>
<tr><td>充足睡眠</td><td>疲劳尤其影响听力理解</td></tr>
</table>
<div class="tip-box"><strong>💡 4周备考计划：</strong><br>• 第1周：主题词汇+B2语法<br>• 第2周：CO/CE——每天30分钟听力和阅读<br>• 第3周：书面表达——每周写2篇并修改<br>• 第4周：口语——录音并回听自己的表达</div>
<div class="example-box">记住：TCF/TEF加拿大有效期为2年。请在提交移民申请前至少2-3个月预约考试！</div>`,
  34:`<h2>🗼 法国文化（La culture française）</h2>
<p>了解法国文化将帮助你更好地融入并自然地交流。</p>
<h3>问候方式：亲吻礼（la bise）</h3>
<table class="vocab-table">
<tr><td>la bise</td><td>贴面礼（亲脸颊）</td></tr>
<tr><td>亲吻次数</td><td>根据地区不同，1到4次！巴黎通常2次</td></tr>
<tr><td>什么时候？</td><td>朋友和家人之间——通常不在职场使用</td></tr>
</table>
<h3>饮食文化</h3>
<table class="vocab-table">
<tr><td>Le déjeuner</td><td>正餐（12-14时），通常至少1小时</td></tr>
<tr><td>L'apéro</td><td>餐前开胃酒和小食（非常受欢迎！）</td></tr>
<tr><td>La gastronomie</td><td>2010年被列为联合国教科文组织非物质文化遗产</td></tr>
<tr><td>La baguette</td><td>国家象征，每天购买新鲜的</td></tr>
</table>
<h3>重要节假日</h3>
<table class="vocab-table">
<tr><td>7月14日</td><td>国庆日——巴士底日（阅兵+烟火）</td></tr>
<tr><td>5月1日</td><td>劳动节</td></tr>
<tr><td>圣诞节（12月25日）</td><td>Noël</td></tr>
</table>
<h3>教育与社会</h3>
<table class="vocab-table">
<tr><td>Le baccalauréat / bac</td><td>高中毕业会考（约18岁）</td></tr>
<tr><td>Les grandes écoles</td><td>精英高等教育机构</td></tr>
<tr><td>La laïcité</td><td>世俗主义——法兰西共和国原则</td></tr>
</table>
<div class="tip-box"><strong>💡 礼貌：</strong>进入商店或候诊室时一定要说"Bonjour"，离开时说"Merci, au revoir"。法国人对陌生人比较正式——默认使用"vous"！</div>
<div class="example-box">每年7月14日，香榭丽舍大街都会举行阅兵式，埃菲尔铁塔燃放烟火。（Chaque 14 juillet, il y a un défilé militaire sur les Champs-Élysées.）</div>`,
  45:`<h2>🌀 现在虚拟式（Le subjonctif présent）</h2>
<p>虚拟式用于表达意愿、怀疑、情感或义务。</p>
<h3>构成方法</h3>
<p>取第三人称复数（ils）词干 + 词尾：-e, -es, -e, -ions, -iez, -ent</p>
<table class="vocab-table">
<tr><td>parler → ils parlent</td><td>que je parle, que tu parles…</td></tr>
<tr><td>être（不规则）</td><td>que je sois, que tu sois, qu'il soit…</td></tr>
<tr><td>avoir（不规则）</td><td>que j'aie, que tu aies, qu'il ait…</td></tr>
<tr><td>aller（不规则）</td><td>que j'aille, que tu ailles, qu'il aille…</td></tr>
</table>
<h3>使用场合</h3>
<table class="vocab-table">
<tr><td>意愿</td><td>Je veux que tu <strong>viennes</strong>.</td></tr>
<tr><td>怀疑</td><td>Je doute qu'il <strong>soit</strong> là.</td></tr>
<tr><td>情感</td><td>Je suis content que tu <strong>aies</strong> réussi.</td></tr>
<tr><td>义务</td><td>Il faut que vous <strong>partiez</strong>.</td></tr>
<tr><td>连词</td><td>bien que, pour que, avant que…</td></tr>
</table>
<div class="tip-box"><strong>💡 注意：</strong>虚拟式要求从句主语与主句不同。若主语相同，用不定式：Je veux <strong>partir</strong>（而非"que je parte"）。</div>`,
  46:`<h2>🔮 条件式（Le conditionnel）</h2>
<p>条件式用于表达假设、愿望和礼貌。</p>
<h3>条件式现在时构成</h3>
<p>不定式 + 未完成时词尾：-ais, -ais, -ait, -ions, -iez, -aient</p>
<table class="vocab-table">
<tr><td>parler</td><td>je parlerais, tu parlerais, il parlerait…</td></tr>
<tr><td>être（不规则）</td><td>je serais, tu serais, il serait…</td></tr>
<tr><td>avoir（不规则）</td><td>j'aurais, tu aurais, il aurait…</td></tr>
<tr><td>aller（不规则）</td><td>j'irais, tu irais, il irait…</td></tr>
</table>
<h3>用法</h3>
<table class="vocab-table">
<tr><td>礼貌</td><td>Je <strong>voudrais</strong> un café, s'il vous plaît.</td></tr>
<tr><td>假设（si + 未完成时）</td><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td></tr>
<tr><td>愿望</td><td>J'<strong>aimerais</strong> vivre à Paris.</td></tr>
<tr><td>未经证实的信息</td><td>Il <strong>serait</strong> malade selon les rumeurs.</td></tr>
</table>
<div class="tip-box"><strong>💡 规则：</strong>si引导的从句不能用条件式——si后跟未完成时或愈过去时。</div>`,
  47:`<h2>💬 间接引语（Le discours indirect）</h2>
<p>间接引语用于转述他人话语，无需直接引用。</p>
<h3>主要转换</h3>
<table class="vocab-table">
<tr><td>直接引语</td><td>间接引语</td></tr>
<tr><td>"Je suis fatigué."</td><td>Il dit qu'il <strong>est</strong> fatigué.</td></tr>
<tr><td>"J'ai mangé."</td><td>Il dit qu'il <strong>avait mangé</strong>.</td></tr>
<tr><td>"Je mangerai."</td><td>Il dit qu'il <strong>mangerait</strong>.</td></tr>
<tr><td>"Mange !"</td><td>Il lui dit de <strong>manger</strong>.</td></tr>
</table>
<h3>时态一致（引导动词为过去时）</h3>
<table class="vocab-table">
<tr><td>现在时 → 未完成时</td><td>"Je travaille" → il disait qu'il <strong>travaillait</strong></td></tr>
<tr><td>复合过去时 → 愈过去时</td><td>"J'ai fini" → il disait qu'il <strong>avait fini</strong></td></tr>
<tr><td>将来时 → 条件式</td><td>"Je viendrai" → il disait qu'il <strong>viendrait</strong></td></tr>
</table>`,
  48:`<h2>🔗 关系代词（Les pronoms relatifs）</h2>
<p>关系代词连接两个从句，替代名词。</p>
<h3>简单关系代词</h3>
<table class="vocab-table">
<tr><td><strong>qui</strong></td><td>主语</td><td>L'homme <strong>qui</strong> parle est mon père.</td></tr>
<tr><td><strong>que/qu'</strong></td><td>直接宾语</td><td>Le livre <strong>que</strong> je lis est passionnant.</td></tr>
<tr><td><strong>dont</strong></td><td>以"de"引导的补语</td><td>Le sujet <strong>dont</strong> je parle est complexe.</td></tr>
<tr><td><strong>où</strong></td><td>地点/时间</td><td>La ville <strong>où</strong> je vis est belle.</td></tr>
</table>
<h3>复合关系代词</h3>
<p>用于介词后：lequel, laquelle, lesquels, lesquelles</p>
<table class="vocab-table">
<tr><td>La table <strong>sur laquelle</strong> je travaille</td><td>阴性单数</td></tr>
<tr><td>Les amis <strong>auxquels</strong> je pense</td><td>à + lesquels = auxquels</td></tr>
</table>`,
  49:`<h2>⏱️ 时态一致性（La concordance des temps）</h2>
<p>时态一致性决定从句时态的选择。</p>
<h3>"si"引导的条件句</h3>
<table class="vocab-table">
<tr><td>Si + 现在时</td><td>→ 将来时</td><td>S'il fait beau, <strong>nous sortirons</strong>.</td></tr>
<tr><td>Si + 未完成时</td><td>→ 条件式现在时</td><td>S'il faisait beau, <strong>nous sortirions</strong>.</td></tr>
<tr><td>Si + 愈过去时</td><td>→ 条件式过去时</td><td>S'il avait fait beau, <strong>nous serions sortis</strong>.</td></tr>
</table>
<h3>从句（主句为过去时）</h3>
<table class="vocab-table">
<tr><td>同步动作</td><td>→ 未完成时</td><td>Il a dit qu'il <strong>était</strong> fatigué.</td></tr>
<tr><td>先发动作</td><td>→ 愈过去时</td><td>Il a dit qu'il <strong>avait fini</strong>.</td></tr>
<tr><td>后续动作</td><td>→ 条件式</td><td>Il a dit qu'il <strong>viendrait</strong>.</td></tr>
</table>`,
  50:`<h2>🔄 被动语态（La voix passive）</h2>
<p>被动语态将重点放在动作的承受者上，而非动作的执行者。</p>
<h3>构成方式</h3>
<p><strong>主语 + être（变位）+ 过去分词 + par + 施事者</strong></p>
<table class="vocab-table">
<tr><th>主动语态</th><th>被动语态</th></tr>
<tr><td>Le chef prépare le repas.</td><td>Le repas <strong>est préparé</strong> par le chef.</td></tr>
<tr><td>La police a arrêté le suspect.</td><td>Le suspect <strong>a été arrêté</strong> par la police.</td></tr>
<tr><td>On construira un pont.</td><td>Un pont <strong>sera construit</strong>.</td></tr>
</table>
<h3>过去分词的性数配合</h3>
<p>过去分词须与被动句的<strong>主语</strong>配合性数。</p>
<div class="example-box">Les lettres <strong>ont été écrites</strong> par Marie. / La maison <strong>sera vendue</strong> demain.</div>
<h3>特殊情况</h3>
<table class="vocab-table">
<tr><td>省略施事者</td><td>La fenêtre a été cassée.（不知道是谁打破的）</td></tr>
<tr><td>介词 de</td><td>Il est <strong>respecté de</strong> tous ses collègues.</td></tr>
<tr><td>口语替代</td><td>用"on"：<em>On a volé la voiture</em> 代替被动式</td></tr>
</table>
<div class="tip-box"><strong>💡 小贴士：</strong>在口语法语中，常用"on"结构代替完整被动式，更自然流畅。</div>`,
  51:`<h2>🌿 现在分词与副动词</h2>
<h3>现在分词（Participe présent）</h3>
<p>构成：取<strong>nous</strong>的现在时形式，将词尾<em>-ons</em>替换为<em>-ant</em></p>
<table class="vocab-table">
<tr><td>parler → nous parlons</td><td>→ <strong>parlant</strong>（说话的）</td></tr>
<tr><td>finir → nous finissons</td><td>→ <strong>finissant</strong>（完成的）</td></tr>
<tr><td>être（不规则）</td><td>→ <strong>étant</strong>（是/作为）</td></tr>
<tr><td>avoir（不规则）</td><td>→ <strong>ayant</strong>（有）</td></tr>
<tr><td>savoir（不规则）</td><td>→ <strong>sachant</strong>（知道的）</td></tr>
</table>
<p>现在分词<strong>不变形</strong>——无需进行性数配合。</p>
<div class="example-box">Les étudiants <strong>parlant</strong> français ont un avantage. / <strong>Étant</strong> fatigué, il est parti tôt.</div>
<h3>副动词（Gérondif）</h3>
<p><strong>en + 现在分词</strong>——表示同时性或方式</p>
<table class="vocab-table">
<tr><td>同时性</td><td>Il écoute de la musique <strong>en travaillant</strong>.（一边工作一边听音乐）</td></tr>
<tr><td>方式</td><td>Elle a appris le français <strong>en regardant</strong> des films.（通过看电影）</td></tr>
<tr><td>条件</td><td><strong>En partant</strong> tôt, tu éviteras les bouchons.（提前出发的话…）</td></tr>
</table>
<div class="tip-box"><strong>💡 关键区别：</strong>现在分词修饰名词（<em>un enfant souriant</em>），副动词说明动作如何/何时发生（<em>en souriant</em>）。</div>`,
  52:`<h2>⏮️ 愈过去时（Plus-que-parfait）</h2>
<p>愈过去时表示在另一个<strong>过去动作之前</strong>已经发生的动作。</p>
<h3>构成方式</h3>
<p><strong>avoir 或 être 的未完成过去时 + 过去分词</strong></p>
<table class="vocab-table">
<tr><th>使用 avoir</th><th>使用 être</th></tr>
<tr><td>j'avais mangé（我已经吃了）</td><td>j'étais parti(e)（我已经离开了）</td></tr>
<tr><td>tu avais fini（你已经完成了）</td><td>tu étais arrivé(e)（你已经到了）</td></tr>
<tr><td>il avait parlé（他已经说了）</td><td>elle était sortie（她已经出去了）</td></tr>
<tr><td>nous avions vu（我们已经看了）</td><td>nous étions allé(e)s（我们已经去了）</td></tr>
</table>
<h3>用法</h3>
<table class="vocab-table">
<tr><td>过去的先行动作</td><td>Quand je suis arrivé, elle <strong>était déjà partie</strong>.（她已经走了）</td></tr>
<tr><td>过去事件的原因</td><td>Il était fatigué car il <strong>avait travaillé</strong> toute la nuit.</td></tr>
<tr><td>不可实现的过去条件</td><td>Si j'<strong>avais su</strong>, je serais venu.（如果我早知道的话）</td></tr>
<tr><td>间接引语</td><td>Il a dit qu'il <strong>avait vu</strong> le film.（他说他看过这部电影）</td></tr>
</table>
<div class="tip-box"><strong>💡 记忆诀窍：</strong>愈过去时 → 复合过去时 → 现在时（从最远到最近）。</div>`,
  53:`<h2>🎭 语言风格（Les registres de langue）</h2>
<p>法语根据交流情境分为三种主要语体。</p>
<table class="vocab-table">
<tr><th>语体</th><th>使用场合</th><th>示例</th></tr>
<tr><td><strong>正式（soutenu）</strong></td><td>正式书写、官方演讲</td><td><em>Je ne puis vous répondre dans l'immédiat.</em></td></tr>
<tr><td><strong>标准（courant）</strong></td><td>日常对话、新闻媒体</td><td><em>Je ne peux pas vous répondre maintenant.</em></td></tr>
<tr><td><strong>非正式（familier）</strong></td><td>朋友、家人、短信</td><td><em>Je peux pas te répondre là.</em></td></tr>
</table>
<h3>词汇对比</h3>
<table class="vocab-table">
<tr><th>正式</th><th>标准</th><th>非正式</th></tr>
<tr><td>De nombreuses personnes</td><td>Beaucoup de gens</td><td>Plein de monde</td></tr>
<tr><td>Automobile</td><td>Voiture</td><td>Bagnole / Caisse（破车）</td></tr>
<tr><td>De l'argent</td><td>De l'argent</td><td>Du fric / de la thune（钱）</td></tr>
<tr><td>Un enfant</td><td>Un gamin</td><td>Un gosse / un môme（小孩）</td></tr>
</table>
<h3>否定式的语体变化</h3>
<table class="vocab-table">
<tr><td>正式/标准</td><td>Je <strong>ne</strong> veux <strong>pas</strong> partir.</td></tr>
<tr><td>非正式</td><td>Je veux <strong>pas</strong> partir.（常省略<em>ne</em>）</td></tr>
</table>
<div class="tip-box"><strong>💡 建议：</strong>在TCF/TEF考试和职业场合，请使用标准或正式语体。非正式语体仅限于日常非正式交流。</div>`,
  54:`<h2>📖 简单过去时（Passé simple）</h2>
<p>简单过去时主要用于<strong>文学、历史和正式书面文本</strong>，在日常口语中不使用。</p>
<h3>构成——-ER 动词</h3>
<table class="vocab-table">
<tr><td>je parlai（我说了）</td><td>nous parlâmes</td></tr>
<tr><td>tu parlas</td><td>vous parlâtes</td></tr>
<tr><td>il/elle parla</td><td>ils/elles parlèrent</td></tr>
</table>
<h3>构成——-IR / -RE 动词</h3>
<table class="vocab-table">
<tr><td>je finis / je pris</td><td>nous finîmes / nous prîmes</td></tr>
<tr><td>tu finis / tu pris</td><td>vous finîtes / vous prîtes</td></tr>
<tr><td>il finit / il prit</td><td>ils finirent / ils prirent</td></tr>
</table>
<h3>常用不规则动词</h3>
<table class="vocab-table">
<tr><td>être（是）</td><td>je fus, tu fus, il fut, nous fûmes, ils furent</td></tr>
<tr><td>avoir（有）</td><td>j'eus, tu eus, il eut, nous eûmes, ils eurent</td></tr>
<tr><td>faire（做）</td><td>je fis, tu fis, il fit, nous fîmes, ils firent</td></tr>
<tr><td>venir（来）</td><td>je vins, tu vins, il vint, nous vînmes, ils vinrent</td></tr>
</table>
<div class="example-box">Il <strong>naquit</strong> en 1769 et <strong>mourut</strong> en 1821. / Elle <strong>prit</strong> la plume et <strong>écrivit</strong> ces mots célèbres.</div>
<div class="tip-box"><strong>💡 阅读提示：</strong>你会在小说、童话（<em>il était une fois… il arriva que…</em>）和历史文本中遇到简单过去时。口语中请始终使用复合过去时。</div>`,
  55:`<h2>🍁 移民词汇 — 快速通道</h2>
<p>以下是加拿大联邦移民申请中最常用的法语词汇。</p>
<h3>核心移民词汇</h3>
<table class="vocab-table">
<tr><td>Entrée express</td><td>快速通道（联邦移民选拔系统）</td></tr>
<tr><td>Score CRS</td><td>综合排名系统分数</td></tr>
<tr><td>La résidence permanente</td><td>永久居留权</td></tr>
<tr><td>Le Programme des Travailleurs qualifiés</td><td>联邦技术移民项目</td></tr>
<tr><td>La province</td><td>省份（魁省、安省等）</td></tr>
<tr><td>Invitation à présenter une demande</td><td>申请邀请函（ITA）</td></tr>
<tr><td>Le parrainage</td><td>家庭团聚担保</td></tr>
<tr><td>Le regroupement familial</td><td>家庭移民类别</td></tr>
</table>
<div class="tip-box"><strong>💡 考试提示：</strong>TCF/TEF加拿大考试中经常出现移民相关词汇，尤其是听力和阅读部分。</div>`,
  56:`<h2>🎵 语音与发音技巧</h2>
<p>掌握法语发音规则，提高TCF/TEF听力成绩。</p>
<h3>联诵规则（La liaison）</h3>
<table class="vocab-table">
<tr><td>必须联诵</td><td>les amis [lez‿ami], nous allons [nuz‿allɔ̃]</td></tr>
<tr><td>禁止联诵</td><td>et + 元音、专有名词前</td></tr>
<tr><td>连音（enchaînement）</td><td>une amie → [yn‿ami]</td></tr>
</table>
<h3>省音（L'élision）</h3>
<table class="vocab-table">
<tr><td>le / la → l'</td><td>l'école, l'ami</td></tr>
<tr><td>de → d'</td><td>d'accord, d'abord</td></tr>
<tr><td>que → qu'</td><td>qu'il, qu'elle</td></tr>
</table>
<div class="tip-box"><strong>💡 考试提示：</strong>联诵和省音在听力中十分重要，有助于正确理解口语速度较快的对话。</div>`,
  57:`<h2>🔗 逻辑连接词 — 结构化论证</h2>
<p>TCF/TEF写作任务二要求逻辑清晰、论证有力。以下连接词必须掌握。</p>
<h3>常用逻辑连接词</h3>
<table class="vocab-table">
<tr><td>递进</td><td>De plus, en outre, par ailleurs</td></tr>
<tr><td>转折</td><td>Cependant, néanmoins, toutefois, en revanche</td></tr>
<tr><td>因果</td><td>En effet, car, puisque, c'est pourquoi</td></tr>
<tr><td>结果</td><td>Donc, ainsi, par conséquent, de ce fait</td></tr>
<tr><td>让步</td><td>Certes, bien que + subjonctif, malgré</td></tr>
<tr><td>总结</td><td>En conclusion, en définitive, pour conclure</td></tr>
<tr><td>引言</td><td>Tout d'abord, premièrement, pour commencer</td></tr>
</table>
<div class="tip-box"><strong>💡 写作结构：</strong>引言 → 第一论点（递进）→ 第二论点（转折）→ 结论（总结）</div>`,
  58:`<h2>📚 主题词汇 — 健康、教育、科技</h2>
<p>TCF/TEF常考三大主题的核心词汇。</p>
<h3>健康与医疗</h3>
<table class="vocab-table">
<tr><td>le médecin / le médecin généraliste</td><td>全科医生</td></tr>
<tr><td>l'assurance maladie</td><td>医疗保险</td></tr>
<tr><td>une ordonnance</td><td>处方</td></tr>
<tr><td>se faire vacciner</td><td>接种疫苗</td></tr>
</table>
<h3>教育与学校</h3>
<table class="vocab-table">
<tr><td>le diplôme / le baccalauréat</td><td>文凭 / 高中毕业证</td></tr>
<tr><td>s'inscrire à l'université</td><td>大学报名注册</td></tr>
<tr><td>une bourse d'études</td><td>奖学金</td></tr>
</table>
<h3>科技与数字</h3>
<table class="vocab-table">
<tr><td>le numérique / la technologie</td><td>数字化 / 技术</td></tr>
<tr><td>les réseaux sociaux</td><td>社交媒体</td></tr>
<tr><td>l'intelligence artificielle</td><td>人工智能</td></tr>
</table>`,
  59:`<h2>🎯 TCF/TEF 模拟练习 2</h2>
<p>以下练习模拟TCF/TEF真实题型，涵盖词汇、语法和理解能力。</p>
<h3>阅读理解练习</h3>
<div class="example-box">— Au Canada, le système de santé est géré par les provinces. Chaque résident a droit à une carte d'assurance maladie gratuite. Pour les nouveaux arrivants, il peut y avoir un délai de carence de trois mois.</div>
<h3>常考词汇（考前必背）</h3>
<table class="vocab-table">
<tr><td>un délai de carence</td><td>等待期</td></tr>
<tr><td>avoir droit à</td><td>有权享有</td></tr>
<tr><td>les nouveaux arrivants</td><td>新移民</td></tr>
<tr><td>géré par</td><td>由……管理</td></tr>
</table>
<div class="tip-box"><strong>💡 考试策略：</strong>先读题目，再读文章。在文章中标记关键词，与选项逐一对照。</div>`,

  60:`<h2>🕐 时间与日期</h2>
<p>掌握报时和日期是日常交流的基础。</p>
<h3>询问时间</h3>
<table class="vocab-table">
<tr><td>Quelle heure est-il ?</td><td>现在几点？</td></tr>
<tr><td>Il est… heure(s).</td><td>现在……点。</td></tr>
</table>
<h3>时间表达</h3>
<table class="vocab-table">
<tr><td>Il est huit heures.</td><td>8点整</td></tr>
<tr><td>Il est midi.</td><td>中午12点</td></tr>
<tr><td>Il est minuit.</td><td>午夜12点</td></tr>
<tr><td>Il est huit heures et quart.</td><td>8点15分</td></tr>
<tr><td>Il est huit heures et demie.</td><td>8点30分</td></tr>
<tr><td>Il est neuf heures moins le quart.</td><td>8点45分</td></tr>
</table>
<h3>星期</h3>
<table class="vocab-table">
<tr><td>lundi / mardi / mercredi</td><td>周一 / 周二 / 周三</td></tr>
<tr><td>jeudi / vendredi</td><td>周四 / 周五</td></tr>
<tr><td>samedi / dimanche</td><td>周六 / 周日</td></tr>
</table>
<h3>月份</h3>
<table class="vocab-table">
<tr><td>janvier à mars</td><td>一月至三月</td></tr>
<tr><td>avril à juin</td><td>四月至六月</td></tr>
<tr><td>juillet à septembre</td><td>七月至九月</td></tr>
<tr><td>octobre à décembre</td><td>十月至十二月</td></tr>
</table>
<p>💡 法语中星期和月份不需要大写！</p>`,
  61:`<h2>🎨 形容词</h2>
<p>法语形容词要与名词在<strong>性</strong>（阴/阳）和<strong>数</strong>（单/复）上保持一致。</p>
<h3>阳性/阴性变化</h3>
<table class="vocab-table">
<tr><th>阳性</th><th>阴性</th><th>含义</th></tr>
<tr><td>petit</td><td>petite</td><td>小的</td></tr>
<tr><td>grand</td><td>grande</td><td>大的/高的</td></tr>
<tr><td>beau</td><td>belle</td><td>漂亮的</td></tr>
<tr><td>heureux</td><td>heureuse</td><td>幸福的</td></tr>
</table>
<h3>复数变化</h3>
<p>通常在词尾加<strong>-s</strong>：</p>
<table class="vocab-table">
<tr><td>un chat noir</td><td>des chats noirs（黑猫们）</td></tr>
<tr><td>une robe rouge</td><td>des robes rouges（红裙子们）</td></tr>
</table>
<h3>形容词的位置</h3>
<p>大多数形容词放在名词<strong>后面</strong>：</p>
<table class="vocab-table">
<tr><td>une voiture rouge</td><td>一辆红色汽车</td></tr>
</table>
<p>短小常用的形容词（美丽、年龄、好坏、大小）放在名词<strong>前面</strong>：</p>
<table class="vocab-table">
<tr><td>un beau jardin</td><td>一个美丽的花园</td></tr>
<tr><td>un petit garçon</td><td>一个小男孩</td></tr>
</table>`,
  62:`<h2>🔄 代词式动词</h2>
<p>代词式动词带有<strong>反身代词</strong>（me, te, se, nous, vous, se），表示主语对自身做某动作。</p>
<h3>"se lever"（起床）的变位</h3>
<table class="vocab-table">
<tr><td>je me lève</td><td>我起床</td></tr>
<tr><td>tu te lèves</td><td>你起床</td></tr>
<tr><td>il/elle se lève</td><td>他/她起床</td></tr>
<tr><td>nous nous levons</td><td>我们起床</td></tr>
<tr><td>vous vous levez</td><td>您/你们起床</td></tr>
<tr><td>ils/elles se lèvent</td><td>他们/她们起床</td></tr>
</table>
<h3>常用代词式动词</h3>
<table class="vocab-table">
<tr><td>s'appeler</td><td>叫做（名字）</td></tr>
<tr><td>se coucher</td><td>睡觉/上床</td></tr>
<tr><td>se laver</td><td>洗漱</td></tr>
<tr><td>s'habiller</td><td>穿衣</td></tr>
<tr><td>se reposer</td><td>休息</td></tr>
<tr><td>se souvenir</td><td>记得/记忆</td></tr>
</table>
<h3>复合过去时</h3>
<p>代词式动词用<strong>être</strong>构成复合过去时：</p>
<table class="vocab-table">
<tr><td>Je me suis levé(e).</td><td>我起床了。</td></tr>
<tr><td>Elle s'est couchée.</td><td>她睡觉了。</td></tr>
</table>`,
  63:`<h2>⚡ 副词</h2>
<p>副词修饰动词、形容词或其他副词，<strong>形式不变化</strong>（不随性数变化）。</p>
<h3>以-ment结尾的副词构成</h3>
<p>在形容词的阴性形式后加<strong>-ment</strong>：</p>
<table class="vocab-table">
<tr><th>阳性形容词</th><th>阴性形容词</th><th>副词</th><th>含义</th></tr>
<tr><td>lent</td><td>lente</td><td>lentement</td><td>缓慢地</td></tr>
<tr><td>rapide</td><td>rapide</td><td>rapidement</td><td>迅速地</td></tr>
<tr><td>heureux</td><td>heureuse</td><td>heureusement</td><td>幸运地</td></tr>
</table>
<h3>常用副词</h3>
<table class="vocab-table">
<tr><td>bien / mal</td><td>好地 / 不好地</td></tr>
<tr><td>très / beaucoup</td><td>非常 / 很多</td></tr>
<tr><td>souvent / toujours / jamais</td><td>经常 / 总是 / 从不</td></tr>
<tr><td>déjà / encore / vite</td><td>已经 / 还/又 / 快</td></tr>
</table>
<h3>副词的位置</h3>
<table class="vocab-table">
<tr><td>Elle parle bien français.</td><td>她法语说得很好。</td></tr>
<tr><td>J'ai bien dormi.</td><td>我睡得很好。（复合过去时中放辅助动词和分词之间）</td></tr>
</table>`,
  64:`<h2>💪 Pouvoir / Vouloir / Devoir</h2>
<p>这三个情态动词是法语中最重要的：表达<strong>能力</strong>、<strong>愿望</strong>和<strong>义务</strong>。</p>
<h3>POUVOIR（能/可以）</h3>
<table class="vocab-table">
<tr><td>je peux</td><td>tu peux</td></tr>
<tr><td>il/elle peut</td><td>nous pouvons</td></tr>
<tr><td>vous pouvez</td><td>ils/elles peuvent</td></tr>
</table>
<p>→ <em>Je peux venir demain.</em>（我明天可以来。）</p>
<h3>VOULOIR（想要）</h3>
<table class="vocab-table">
<tr><td>je veux</td><td>tu veux</td></tr>
<tr><td>il/elle veut</td><td>nous voulons</td></tr>
<tr><td>vous voulez</td><td>ils/elles veulent</td></tr>
</table>
<p>→ 礼貌用法（条件式）：<em>Je voudrais un café.</em>（我想要一杯咖啡。）</p>
<h3>DEVOIR（必须/应该）</h3>
<table class="vocab-table">
<tr><td>je dois</td><td>tu dois</td></tr>
<tr><td>il/elle doit</td><td>nous devons</td></tr>
<tr><td>vous devez</td><td>ils/elles doivent</td></tr>
</table>
<p>→ <em>Tu dois étudier.</em>（你必须学习。）</p>
<h3>实用句型</h3>
<table class="vocab-table">
<tr><td>Je peux vous aider ?</td><td>我可以帮您吗？</td></tr>
<tr><td>Je voudrais réserver.</td><td>我想预订。</td></tr>
<tr><td>Vous devez remplir ce formulaire.</td><td>您必须填写这份表格。</td></tr>
</table>`,
  65:`<h2>🔤 现在时 — 第一组动词（-ER）</h2>
<p>法语<strong>第一组动词</strong>（原形以<strong>-ER</strong>结尾）数量最多，全部遵循相同的变位规则。</p>
<h3>现在时词尾</h3>
<table class="vocab-table">
<tr><th>主语</th><th>词尾</th><th>例：parler（说）</th></tr>
<tr><td>je</td><td>-e</td><td>je parle</td></tr>
<tr><td>tu</td><td>-es</td><td>tu parles</td></tr>
<tr><td>il / elle / on</td><td>-e</td><td>il parle</td></tr>
<tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr>
<tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr>
<tr><td>ils / elles</td><td>-ent</td><td>ils parlent</td></tr>
</table>
<h3>常见第一组动词</h3>
<table class="vocab-table">
<tr><td>parler</td><td>说话</td></tr>
<tr><td>manger</td><td>吃</td></tr>
<tr><td>aimer</td><td>喜欢 / 爱</td></tr>
<tr><td>travailler</td><td>工作</td></tr>
<tr><td>habiter</td><td>居住</td></tr>
<tr><td>écouter</td><td>听</td></tr>
<tr><td>regarder</td><td>看 / 观看</td></tr>
<tr><td>chanter</td><td>唱歌</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>去掉原形词尾<strong>-ER</strong>得词干，再加词尾：-e, -es, -e, -ons, -ez, -ent。</div>
<div class="example-box">Parler → <strong>parl</strong> + e → je parle<br>Manger → nous mang<strong>e</strong>ons（-ons前保留-e-！）</div>`,
  66:`<h2>🔤 形容词的性数配合</h2>
<p>法语形容词需与所修饰的名词在<strong>性别</strong>（阴性/阳性）和<strong>数</strong>（单数/复数）上保持一致。</p>
<h3>基本规则</h3>
<table class="vocab-table">
<tr><th>形式</th><th>规则</th><th>例子</th></tr>
<tr><td>阳性单数</td><td>基本形式</td><td>un livre <strong>intéressant</strong></td></tr>
<tr><td>阴性单数</td><td>加 -e</td><td>une histoire <strong>intéressante</strong></td></tr>
<tr><td>阳性复数</td><td>加 -s</td><td>des livres <strong>intéressants</strong></td></tr>
<tr><td>阴性复数</td><td>加 -es</td><td>des histoires <strong>intéressantes</strong></td></tr>
</table>
<h3>不规则变化</h3>
<table class="vocab-table">
<tr><th>规律</th><th>阳性</th><th>阴性</th></tr>
<tr><td>-eux / -euse</td><td>heureux</td><td>heureuse</td></tr>
<tr><td>-if / -ive</td><td>actif</td><td>active</td></tr>
<tr><td>-eau / -elle</td><td>beau</td><td>belle</td></tr>
<tr><td>-al / -aux</td><td>national</td><td>nationale</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>若阳性形容词本已以-e结尾（如 <em>jeune</em>、<em>rouge</em>），阴性形式不变！</div>
<div class="example-box">Un homme <strong>grand</strong> → une femme <strong>grande</strong><br>Un film <strong>nouveau</strong> → des films <strong>nouveaux</strong></div>`,
  67:`<h2>🔤 介词 — 填空练习</h2>
<p>介词用于连接词语，表示<strong>地点</strong>、<strong>时间</strong>、<strong>方向</strong>或<strong>方式</strong>关系。</p>
<h3>地点介词</h3>
<table class="vocab-table">
<tr><td>à</td><td>在 / 去（城市）</td><td>Je suis à Paris。</td></tr>
<tr><td>de</td><td>来自 / 属于</td><td>Il vient de Lyon。</td></tr>
<tr><td>en</td><td>在（阴性国家）</td><td>Elle habite en France。</td></tr>
<tr><td>au / aux</td><td>在（阳性/复数国家）</td><td>Il va au Canada。</td></tr>
<tr><td>dans</td><td>在…里面</td><td>Le chat est dans la boîte。</td></tr>
<tr><td>sur</td><td>在…上面</td><td>Le livre est sur la table。</td></tr>
<tr><td>sous</td><td>在…下面</td><td>Le chien est sous le lit。</td></tr>
</table>
<h3>其他常用介词</h3>
<table class="vocab-table">
<tr><td>avec</td><td>与…一起</td></tr>
<tr><td>pour</td><td>为了</td></tr>
<tr><td>sans</td><td>没有 / 不带</td></tr>
<tr><td>en</td><td>乘坐（交通工具）</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>阴性国名用 <em>en</em>（en France）；阳性国名用 <em>au</em>（au Japon）；复数国名用 <em>aux</em>（aux États-Unis）。</div>`,
  68:`<h2>🔗 逻辑连词 — 递进与转折</h2>
<p>逻辑连词有助于组织论证，使表达更清晰、更有条理。</p>
<h3>递进连词</h3>
<table class="vocab-table">
<tr><th>连词</th><th>含义</th><th>例句</th></tr>
<tr><td>de plus</td><td>此外 / 而且</td><td>Il travaille dur. De plus, il est talentueux.</td></tr>
<tr><td>en outre</td><td>另外</td><td>En outre, il parle trois langues.</td></tr>
<tr><td>également</td><td>同样 / 也</td><td>Elle est également très créative.</td></tr>
<tr><td>non seulement… mais aussi</td><td>不仅…而且</td><td>Non seulement il chante, mais il danse aussi.</td></tr>
</table>
<h3>转折连词</h3>
<table class="vocab-table">
<tr><th>连词</th><th>含义</th><th>例句</th></tr>
<tr><td>cependant</td><td>然而</td><td>Il est riche. Cependant, il n'est pas heureux.</td></tr>
<tr><td>néanmoins</td><td>尽管如此</td><td>Il était fatigué. Néanmoins, il a continué.</td></tr>
<tr><td>en revanche</td><td>相反</td><td>Le nord est froid. En revanche, le sud est chaud.</td></tr>
<tr><td>malgré (+ 名词)</td><td>尽管</td><td>Malgré la pluie, il est sorti.</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong><em>De plus</em>、<em>en outre</em> 放句首。<em>Également</em> 通常放在动词前或句末。</div>`,
  69:`<h2>🔗 逻辑连词 — 因果关系</h2>
<p>这些连词表达事件的<strong>原因</strong>（为什么）和<strong>结果</strong>（因此）。</p>
<h3>原因连词</h3>
<table class="vocab-table">
<tr><th>连词</th><th>含义</th><th>例句</th></tr>
<tr><td>car</td><td>因为（书面）</td><td>Il est absent <strong>car</strong> il est malade.</td></tr>
<tr><td>parce que</td><td>因为</td><td>Je reste <strong>parce qu'</strong>il pleut.</td></tr>
<tr><td>puisque</td><td>既然 / 由于</td><td><strong>Puisque</strong> tu es là, aide-moi.</td></tr>
<tr><td>grâce à</td><td>多亏了（正面）</td><td><strong>Grâce à</strong> ton aide, j'ai réussi.</td></tr>
<tr><td>à cause de</td><td>由于（负面）</td><td><strong>À cause de</strong> la grève, les trains sont bloqués.</td></tr>
</table>
<h3>结果连词</h3>
<table class="vocab-table">
<tr><th>连词</th><th>含义</th><th>例句</th></tr>
<tr><td>donc</td><td>所以 / 因此</td><td>Je pense, <strong>donc</strong> je suis.</td></tr>
<tr><td>par conséquent</td><td>因此 / 结果</td><td>Il a travaillé dur. <strong>Par conséquent</strong>, il a réussi.</td></tr>
<tr><td>c'est pourquoi</td><td>这就是为什么</td><td>Il pleut. <strong>C'est pourquoi</strong> le match est annulé.</td></tr>
<tr><td>d'où</td><td>因此 / 所以</td><td>Il ne comprend pas. <strong>D'où</strong> sa confusion.</td></tr>
</table>
<div class="tip-box"><strong>💡 关键区别：</strong><em>grâce à</em> = 正面原因（好事），<em>à cause de</em> = 负面或中性原因。</div>`,
  70:`<h2>🔮 虚拟式过去时</h2>
<p>虚拟式过去时表达主句动作<strong>之前</strong>已发生的事件，在需要虚拟式的语境中使用。</p>
<h3>构成方式</h3>
<table class="vocab-table">
<tr><th>助动词（虚拟式现在时）</th><th>+ 过去分词</th></tr>
<tr><td>que j'aie / que je sois</td><td>parlé / parti(e)</td></tr>
<tr><td>que tu aies / que tu sois</td><td>fini / arrivé(e)</td></tr>
<tr><td>qu'il ait / qu'il soit</td><td>fait / venu</td></tr>
</table>
<h3>主要用法</h3>
<table class="vocab-table">
<tr><td>Bien qu'il <strong>soit parti</strong>, elle l'attend.</td><td>虽然他走了，她还在等。</td></tr>
<tr><td>Je suis content que tu <strong>aies réussi</strong>.</td><td>我很高兴你成功了。</td></tr>
<tr><td>C'est dommage qu'elle <strong>n'ait pas pu</strong> venir.</td><td>遗憾她没能来。</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>虚拟式过去时 = avoir/être 的虚拟式现在时 + 过去分词。</div>`,
  71:`<h2>💬 法语惯用表达</h2>
<p>惯用表达不能按字面直译，是地道法语的关键。</p>
<h3>日常表达</h3>
<table class="vocab-table">
<tr><th>表达</th><th>字面意思</th><th>真正含义</th></tr>
<tr><td>avoir le cafard</td><td>有蟑螂</td><td>情绪低落</td></tr>
<tr><td>casser les pieds</td><td>折断脚</td><td>令人厌烦</td></tr>
<tr><td>avoir du pain sur la planche</td><td>板上有很多面包</td><td>有大量工作要做</td></tr>
<tr><td>poser un lapin</td><td>放一只兔子</td><td>放鸽子（爽约）</td></tr>
<tr><td>avoir le coup de foudre</td><td>被闪电击中</td><td>一见钟情</td></tr>
<tr><td>il pleut des cordes</td><td>绳子在下雨</td><td>下倾盆大雨</td></tr>
<tr><td>c'est du gâteau</td><td>这是蛋糕</td><td>小菜一碟</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>惯用表达须作为整体记忆，不要逐词翻译。多在语境中积累！</div>`,
  72:`<h2>🚫 高级否定句</h2>
<p>除了基本的 ne…pas，法语还有多种复杂否定结构，用于更精准的表达。</p>
<h3>高级否定词</h3>
<table class="vocab-table">
<tr><th>否定词</th><th>含义</th><th>例句</th></tr>
<tr><td>ne…que</td><td>只有 / 仅仅</td><td>Il ne mange <strong>que</strong> des légumes.（他只吃蔬菜。）</td></tr>
<tr><td>ne…aucun(e)</td><td>没有任何</td><td>Je n'ai <strong>aucune</strong> idée.（我一点想法都没有。）</td></tr>
<tr><td>ne…nulle part</td><td>哪里都不</td><td>Il ne va <strong>nulle part</strong>.（他哪里都不去。）</td></tr>
<tr><td>ne…guère</td><td>几乎不（书面）</td><td>Elle ne dort <strong>guère</strong>.（她几乎不睡觉。）</td></tr>
<tr><td>ne…ni…ni</td><td>既不…也不</td><td>Il n'aime <strong>ni</strong> le café <strong>ni</strong> le thé.</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong><em>ne…que</em> 在意义上是限制（只有），而不是否定——过去分词配合不受其影响。</div>`,
  73:`<h2>❓ 假设与条件句</h2>
<p>法语条件句用于表达假设情境及其可能结果。</p>
<h3>三种条件句</h3>
<table class="vocab-table">
<tr><th>类型</th><th>si 从句</th><th>主句</th><th>含义</th></tr>
<tr><td>可实现（将来）</td><td>现在时</td><td>将来时</td><td>如果…，就…（可能）</td></tr>
<tr><td>不可实现（现在）</td><td>未完成过去时</td><td>条件式现在时</td><td>如果…，就…（不太可能）</td></tr>
<tr><td>反事实（过去）</td><td>虚拟过去时</td><td>条件式过去时</td><td>如果当时…，就…（已不可能）</td></tr>
</table>
<h3>例句</h3>
<table class="vocab-table">
<tr><td>S'il fait beau, nous sortirons.</td><td>如果天气好，我们就出去。（将来可能）</td></tr>
<tr><td>S'il faisait beau, nous sortirions.</td><td>如果天气好（现在不好），我们就出去。</td></tr>
<tr><td>S'il avait fait beau, nous serions sortis.</td><td>如果当时天气好，我们就出去了。（过去未发生）</td></tr>
</table>
<div class="tip-box"><strong>💡 重要：</strong>si 从句中<strong>永远不用</strong>条件式！si + 条件式 = 常见错误。</div>`,
  74:`<h2>✍️ 修辞手法</h2>
<p>修辞手法丰富文学表达，使语言更生动、更有感染力。</p>
<h3>主要修辞手法</h3>
<table class="vocab-table">
<tr><th>手法</th><th>定义</th><th>例子</th></tr>
<tr><td>比喻（métaphore）</td><td>隐性比较，不用"像"</td><td>La vie est un voyage.（人生是旅程。）</td></tr>
<tr><td>明喻（comparaison）</td><td>用 comme 或 tel 比较</td><td>Il est fort comme un bœuf.（强壮如牛。）</td></tr>
<tr><td>拟人（personnification）</td><td>给无生命物体赋予人的特征</td><td>Le vent gémit.（风在呻吟。）</td></tr>
<tr><td>夸张（hyperbole）</td><td>夸大以强调</td><td>J'ai mille choses à faire.（有千件事要做。）</td></tr>
<tr><td>反语（ironie）</td><td>说反话表达真实意思</td><td>C'est vraiment brillant !（说的是蠢事）</td></tr>
<tr><td>排比（anaphore）</td><td>重复词语以增强效果</td><td>Non, non et non !（不，不，绝对不！）</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>法语文学考试常考识别修辞手法。先背定义，再在真实文本中练习辨认。</div>`,
  76:`<h2>💬 法语惯用语</h2>
<p>真正的法语使用者每天都用这些表达。掌握它们，让你的法语更地道！</p>
<table class="vocab-table">
<tr><th>惯用语</th><th>字面意思</th><th>真实含义</th></tr>
<tr><td><strong>Il pleut des cordes</strong></td><td>下绳子</td><td>下倾盆大雨</td></tr>
<tr><td><strong>Avoir le cafard</strong></td><td>有蟑螂</td><td>感到沮丧、忧郁</td></tr>
<tr><td><strong>Poser un lapin</strong></td><td>放一只兔子</td><td>爽约、不赴约</td></tr>
<tr><td><strong>Tomber à pic</strong></td><td>垂直落下</td><td>来得正是时候</td></tr>
<tr><td><strong>Casser les pieds</strong></td><td>打断脚</td><td>烦人、令人恼火</td></tr>
<tr><td><strong>Avoir le vent en poupe</strong></td><td>顺风行驶</td><td>一帆风顺、成功</td></tr>
<tr><td><strong>Donner sa langue au chat</strong></td><td>把舌头给猫</td><td>放弃猜测</td></tr>
<tr><td><strong>Se lever du pied gauche</strong></td><td>用左脚起床</td><td>心情不好</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>惯用语不能逐字翻译——要在语境中学习！</div>`,
  77:`<h2>💼 商务法语</h2>
<p>无论是求职面试、商务邮件还是会议，这些词汇都必不可少。</p>
<h3>会议与演讲</h3>
<table class="vocab-table">
<tr><th>法语</th><th>中文</th></tr>
<tr><td><strong>Prendre la parole</strong></td><td>发言、开口说话</td></tr>
<tr><td><strong>Ordre du jour</strong></td><td>议程</td></tr>
<tr><td><strong>Faire le point</strong></td><td>总结、梳理现状</td></tr>
<tr><td><strong>Atteindre les objectifs</strong></td><td>达成目标</td></tr>
</table>
<h3>商务邮件常用句</h3>
<table class="vocab-table">
<tr><th>法语</th><th>用途</th></tr>
<tr><td>Suite à notre entretien...</td><td>参考上次交流</td></tr>
<tr><td>Dans l'attente de votre réponse</td><td>等候您的回复</td></tr>
<tr><td>Veuillez agréer mes salutations</td><td>正式结束语</td></tr>
</table>
<h3>人力资源</h3>
<table class="vocab-table">
<tr><th>术语</th><th>中文</th></tr>
<tr><td>Entretien d'embauche</td><td>求职面试</td></tr>
<tr><td>Lettre de motivation</td><td>求职信</td></tr>
<tr><td>Période d'essai</td><td>试用期</td></tr>
<tr><td>Appel d'offres</td><td>招标书</td></tr>
</table>
<div class="tip-box"><strong>💡 技巧：</strong>商务法语比日常法语更正式。掌握这些表达，在职场中脱颖而出！</div>`,
  78:`<h2>🗣️ 法语俚语与口语</h2>
<p>法国年轻人之间的日常用语与正式法语大相径庭，下面是最常见的表达！</p>
<h3>Verlan（倒音俚语）</h3>
<table class="vocab-table">
<tr><th>俚语</th><th>原词</th><th>含义</th></tr>
<tr><td><strong>ouf</strong></td><td>fou（疯狂）</td><td>疯狂的、不可思议的</td></tr>
<tr><td><strong>chelou</strong></td><td>louche（可疑）</td><td>奇怪的、可疑的</td></tr>
<tr><td><strong>meuf</strong></td><td>femme（女人）</td><td>女孩（口语）</td></tr>
<tr><td><strong>keum</strong></td><td>mec（男人）</td><td>男生（口语）</td></tr>
</table>
<h3>常用口语表达</h3>
<table class="vocab-table">
<tr><th>表达</th><th>含义</th></tr>
<tr><td>C'est relou</td><td>好烦/很麻烦</td></tr>
<tr><td>C'est chaud</td><td>很难/有风险</td></tr>
<tr><td>Kiffer</td><td>喜欢、热爱</td></tr>
<tr><td>Bosser / taffer</td><td>工作（口语）</td></tr>
<tr><td>Crevé / naze</td><td>筋疲力尽</td></tr>
</table>
<div class="tip-box"><strong>💡 文化：</strong>Verlan（倒音语）诞生于20世纪80年代法国郊区，现已被整整一代法国人所使用。</div>`,
  79:`<h2>🔗 高级关系代词</h2>
<p>除了"qui"和"que"，法语还有更复杂的关系代词，让句子更优美。</p>
<table class="vocab-table">
<tr><th>代词</th><th>用法</th><th>例句</th></tr>
<tr><td><strong>dont</strong></td><td>替代"de + 名词"</td><td>Le livre dont je parle.（我谈论的那本书）</td></tr>
<tr><td><strong>où</strong></td><td>地点或时间</td><td>Le café où nous nous sommes rencontrés.（我们相遇的咖啡馆）</td></tr>
<tr><td><strong>lequel/laquelle</strong></td><td>介词后（阳/阴性）</td><td>Le stylo avec lequel j'écris.（我用来写字的钢笔）</td></tr>
<tr><td><strong>auquel</strong></td><td>à + lequel</td><td>Le projet auquel je participe.（我参与的项目）</td></tr>
<tr><td><strong>duquel</strong></td><td>de + lequel</td><td>Le pont au-dessous duquel…（桥下面…）</td></tr>
</table>`,
  80:`<h2>🎭 现在虚拟式</h2>
<p>虚拟式表达愿望、恐惧、怀疑或要求——与表达确定事实的陈述式相对。</p>
<h3>构成方法</h3>
<p>以第三人称复数（ils）的词干 + 词尾：-e, -es, -e, -ions, -iez, -ent</p>
<h3>触发虚拟式的情境</h3>
<table class="vocab-table">
<tr><th>类型</th><th>例子</th></tr>
<tr><td>意愿</td><td>vouloir que, désirer que</td></tr>
<tr><td>必要性</td><td>il faut que, il est nécessaire que</td></tr>
<tr><td>情感</td><td>être content que, avoir peur que</td></tr>
<tr><td>怀疑</td><td>douter que, ne pas croire que</td></tr>
<tr><td>连词</td><td>bien que, pour que, avant que</td></tr>
</table>
<h3>不规则动词</h3>
<table class="vocab-table">
<tr><th>动词</th><th>虚拟式（que je…）</th></tr>
<tr><td>être</td><td>que je sois</td></tr>
<tr><td>avoir</td><td>que j'aie</td></tr>
<tr><td>aller</td><td>que j'aille</td></tr>
<tr><td>faire</td><td>que je fasse</td></tr>
</table>`,
  81:`<h2>✉️ 书面表达 —— 任务一：写短信息</h2>
<p>任务一是三个任务中最短、最容易拿分的。你要写一封给熟人的信息：邮件、便条或几句话。<strong>60 到 120 词</strong>，在总共 60 分钟的考试中大约占 <strong>15 分钟</strong>。</p>

<h3>1. 考官在看什么</h3>
<table class="vocab-table">
<tr><th>评分标准</th><th>具体含义</th></tr>
<tr><td>是否完成指令</td><td>题目要求的每一点都要回答，一点都不能漏</td></tr>
<tr><td>对象是否正确</td><td>写给对的人，用对的语体（正式／非正式）</td></tr>
<tr><td>连贯性</td><td>句子之间衔接自然，一遍就能读懂</td></tr>
<tr><td>语言准确度</td><td>语法、性数配合、动词变位、拼写</td></tr>
</table>
<div class="tip-box"><strong>💡 救命习惯：</strong>动笔前，把题目里的每一个要求划出来。如果题目要求你「邀请」「解释原因」「提出一个日期」，那就是三点。漏掉一点，扣的分比语法错误更多。</div>

<h3>2. 四段式结构</h3>
<table class="vocab-table">
<tr><th>部分</th><th>内容</th><th>长度</th></tr>
<tr><td>称呼</td><td>Bonjour + 名字，或 Cher / Chère</td><td>1 行</td></tr>
<tr><td>写信目的</td><td>说明为什么写这封信</td><td>1–2 句</td></tr>
<tr><td>正文</td><td>题目要求的各个要点</td><td>3–5 句</td></tr>
<tr><td>结尾</td><td>结束语 + 署名</td><td>1–2 行</td></tr>
</table>

<h3>3. 必须背下来的表达</h3>
<table class="vocab-table">
<tr><th>功能</th><th>法语表达</th></tr>
<tr><td>开头（非正式）</td><td>Salut Marc, j'espère que tu vas bien.</td></tr>
<tr><td>开头（正式）</td><td>Bonjour Madame Dubois, j'espère que vous allez bien.</td></tr>
<tr><td>说明目的</td><td>Je t'écris pour… / Je vous écris au sujet de…</td></tr>
<tr><td>邀请</td><td>Ça te dirait de… ? / Je serais ravi(e) de vous compter parmi nous.</td></tr>
<tr><td>提议</td><td>Que dirais-tu de… ? / Je te propose de…</td></tr>
<tr><td>道歉</td><td>Je suis vraiment désolé(e) de… / Je te prie de m'excuser pour…</td></tr>
<tr><td>请求回复</td><td>Dis-moi ce que tu en penses. / Merci de me tenir informé(e).</td></tr>
<tr><td>结尾（非正式）</td><td>À bientôt ! / Bises,</td></tr>
<tr><td>结尾（正式）</td><td>Cordialement, / Bien à vous,</td></tr>
</table>

<h3>4. 范文（98 词）</h3>
<p><em>题目：你无法参加朋友 Karim 的生日聚会。写信道歉、解释原因，并提议改天见面。</em></p>
<div class="tip-box">Salut Karim,<br><br>
Je suis vraiment désolé, mais je ne pourrai pas venir à ton anniversaire samedi. Mon frère arrive de Montréal ce week-end et je dois aller le chercher à l'aéroport en fin d'après-midi. Je m'en veux beaucoup, parce que j'attendais cette soirée depuis des semaines.<br><br>
Est-ce qu'on pourrait se voir le week-end suivant ? Je t'invite au restaurant, c'est moi qui offre. Dis-moi quel jour t'arrange.<br><br>
Encore désolé, et passe une excellente soirée !<br><br>
À très vite,<br>Thomas</div>
<p>注意：题目的三个要点都写到了，按顺序，各占一段。</p>

<h3>5. 代价最大的错误</h3>
<table class="vocab-table">
<tr><th>错误</th><th>后果</th></tr>
<tr><td>漏掉题目的某个要点</td><td>最严重：任务被视为未完成</td></tr>
<tr><td>少于 60 词</td><td>自动扣分</td></tr>
<tr><td>tu 和 vous 混用</td><td>视为不一致，扣分</td></tr>
<tr><td>把题目抄进正文</td><td>这些词不计入字数，还浪费时间</td></tr>
<tr><td>写到 200 词</td><td>扣分，而且错误必然变多</td></tr>
</table>
<div class="tip-box"><strong>💡 时间分配：</strong>2 分钟读题划重点，10 分钟写，3 分钟检查。检查时只找三样东西：主谓一致、阴性和复数配合、过去时态。</div>`,
  82:`<h2>📝 书面表达 —— 任务二：文章或经历叙述</h2>
<p>这次你面对的不再是朋友，而是读者群：博客、社团刊物或论坛的读者。你要讲一段经历，并给出自己的看法。<strong>120 到 150 词</strong>，约 <strong>20 分钟</strong>。</p>

<h3>1. 与任务一的区别</h3>
<table class="vocab-table">
<tr><th></th><th>任务一</th><th>任务二</th></tr>
<tr><td>对象</td><td>认识的人</td><td>广泛的读者</td></tr>
<tr><td>语体</td><td>通常非正式</td><td>中性，绝不用俚语</td></tr>
<tr><td>目的</td><td>告知、邀请、道歉</td><td>叙述并评论</td></tr>
<tr><td>长度</td><td>60–120 词</td><td>120–150 词</td></tr>
</table>
<div class="tip-box"><strong>💡 常见陷阱：</strong>在博客文章里写 « Salut les amis ! »。这里要求中性语体：« Bonjour à tous » 或直接进入主题。</div>

<h3>2. 三段式结构</h3>
<table class="vocab-table">
<tr><th>部分</th><th>作用</th><th>词数</th></tr>
<tr><td>标题 + 开头</td><td>点明主题，吸引读者读下去</td><td>15–25</td></tr>
<tr><td>叙述</td><td>发生了什么：何地、何时、和谁、做了什么</td><td>60–80</td></tr>
<tr><td>评论</td><td>你的感受和收获</td><td>40–50</td></tr>
</table>

<h3>3. 过去时态 —— 真正的考点</h3>
<p>这是最看重复合过去时与未完成过去时搭配的一个任务。</p>
<table class="vocab-table">
<tr><th>时态</th><th>用法</th><th>例子</th></tr>
<tr><td>复合过去时</td><td>推动情节的动作</td><td>Je suis arrivé, j'ai visité, nous avons décidé</td></tr>
<tr><td>未完成过去时</td><td>背景、习惯、状态</td><td>Il faisait beau, les gens souriaient, j'étais fatigué</td></tr>
<tr><td>愈过去时</td><td>比叙述更早发生的事</td><td>Je n'avais jamais vu une telle foule</td></tr>
</table>

<h3>4. 必备连接词</h3>
<table class="vocab-table">
<tr><th>功能</th><th>连接词</th></tr>
<tr><td>排序</td><td>D'abord, ensuite, puis, enfin</td></tr>
<tr><td>补充</td><td>De plus, par ailleurs, en outre</td></tr>
<tr><td>转折</td><td>Cependant, en revanche, pourtant</td></tr>
<tr><td>解释</td><td>En effet, car, c'est pourquoi</td></tr>
<tr><td>总结</td><td>En somme, pour conclure, au final</td></tr>
</table>

<h3>5. 范文（141 词）</h3>
<p><em>题目：在社团博客上讲述一次最近的外出活动，并给出你的看法。</em></p>
<div class="tip-box"><strong>Une journée au marché de Jean-Talon</strong><br><br>
Samedi dernier, notre association a organisé une visite du marché Jean-Talon, à Montréal. Nous étions une quinzaine et il faisait un temps magnifique.<br><br>
D'abord, un producteur nous a expliqué comment il cultivait ses légumes sans pesticides. Ensuite, nous avons goûté des fromages québécois que je ne connaissais pas du tout. Enfin, nous avons partagé un repas préparé avec ce que chacun avait acheté.<br><br>
Ce qui m'a le plus marqué, c'est la générosité des commerçants : ils prenaient le temps de répondre, même quand le marché était plein. En revanche, les prix restent élevés pour un budget étudiant.<br><br>
En somme, une excellente journée. Je recommande vivement cette sortie à ceux qui veulent découvrir la ville autrement.</div>

<h3>6. 有针对性的检查</h3>
<div class="tip-box"><strong>💡 用 4 分钟，按这个顺序检查：</strong>1) 用 <em>être</em> 的过去分词配合对了吗？2) 每个 « que » 后面用对语式了吗？3) 形容词和名词配合了吗？4) 至少用了四个不同的连接词吗？</div>`,
  83:`<h2>⚖️ 书面表达 —— 任务三：对比与论证</h2>
<p>这是拉开考生差距的一道题。题目会给你两篇短文，就某个社会话题持不同立场。你要先客观概括两方观点，再表达自己的看法。<strong>120 到 180 词</strong>，约 <strong>25 分钟</strong>。</p>

<h3>1. 两个部分，两个字数</h3>
<table class="vocab-table">
<tr><th>部分</th><th>内容</th><th>词数</th></tr>
<tr><td>第一部分 —— 概括</td><td>客观呈现两种观点</td><td>40 到 60</td></tr>
<tr><td>第二部分 —— 你的观点</td><td>你的立场，配论据和例子</td><td>80 到 120</td></tr>
</table>
<div class="tip-box"><strong>💡 头号错误：</strong>在第一部分就发表意见。概括的时候你是"隐形"的：不能出现 « je pense »，不能用带评价色彩的形容词。你的声音只在第二部分出现。</div>

<h3>2. 第一部分：让自己"隐形"的表达</h3>
<table class="vocab-table">
<tr><th>功能</th><th>法语表达</th></tr>
<tr><td>引入话题</td><td>Les deux documents abordent la question de…</td></tr>
<tr><td>介绍第一篇</td><td>Le premier document défend l'idée que… / soutient que…</td></tr>
<tr><td>介绍第二篇</td><td>Le second, au contraire, estime que… / met en avant…</td></tr>
<tr><td>标示对立</td><td>Alors que… / tandis que… / à l'inverse…</td></tr>
</table>

<h3>3. 第二部分：论证结构</h3>
<table class="vocab-table">
<tr><th>步骤</th><th>作用</th><th>起始句</th></tr>
<tr><td>立场</td><td>明确表明你站哪一边</td><td>Pour ma part, je partage l'avis du second document.</td></tr>
<tr><td>论据一</td><td>主要理由</td><td>Tout d'abord, il me semble que…</td></tr>
<tr><td>例子</td><td>具体事实，亲身或所见</td><td>Par exemple, dans ma ville…</td></tr>
<tr><td>论据二</td><td>补充理由</td><td>De plus, on ne peut ignorer que…</td></tr>
<tr><td>让步</td><td>承认对方部分合理，再转回</td><td>Certes… mais / Il est vrai que… néanmoins</td></tr>
<tr><td>结论</td><td>一句话，不重复</td><td>C'est pourquoi je reste convaincu que…</td></tr>
</table>
<div class="tip-box"><strong>💡 让步是提分的关键。</strong>B2 水平的考生会先承认对方观点有一定道理，再加以超越。« Certes, cela coûte cher, mais le coût de l'inaction serait bien supérieur. »</div>

<h3>4. 范文（166 词）</h3>
<p><em>题目：公共交通是否应该免费？</em></p>
<div class="tip-box"><strong>Partie 1</strong><br>
Les deux documents s'interrogent sur la gratuité des transports en commun. Le premier la défend au nom de l'écologie et de la justice sociale, estimant qu'elle réduirait la circulation automobile. Le second, à l'inverse, met en avant son coût pour les finances publiques et le risque d'une dégradation du service.<br><br>
<strong>Partie 2</strong><br>
Pour ma part, je partage plutôt la position du second document. Tout d'abord, un réseau gratuit mais saturé et mal entretenu ne convaincra personne d'abandonner sa voiture : c'est la qualité, non le prix, qui décide. Par exemple, dans ma ville, la fréquentation a augmenté quand les bus sont passés à toutes les dix minutes, pas quand les tarifs ont baissé. De plus, l'argent des billets finance directement l'entretien du matériel.<br><br>
Certes, la gratuité aiderait réellement les ménages les plus modestes. Mais un tarif social ciblé atteindrait le même objectif sans priver le réseau de ses ressources. C'est pourquoi je préfère un service payant, fiable et accessible.</div>

<h3>5. 25 分钟怎么分配</h3>
<table class="vocab-table">
<tr><th>时间</th><th>做什么</th></tr>
<tr><td>4 分钟</td><td>读两篇材料，各用 5 个词记下主旨</td></tr>
<tr><td>3 分钟</td><td>选定立场，列出两个论据 + 一个例子</td></tr>
<tr><td>14 分钟</td><td>写两个部分</td></tr>
<tr><td>4 分钟</td><td>检查：性数配合、« que » 后的语式、数字数</td></tr>
</table>`,
  84:`<h2>🎤 口语表达 —— 三个任务详解</h2>
<p>考试时长 <strong>12 分钟</strong>，与考官面对面。三个任务，考查三种完全不同的能力。很多考生失分，仅仅是因为不清楚每个环节要求什么。</p>

<h3>1. 总览</h3>
<table class="vocab-table">
<tr><th>任务</th><th>时长</th><th>准备时间</th><th>考查内容</th></tr>
<tr><td>一 —— 引导式面谈</td><td>2 分钟</td><td>无</td><td>与陌生人交流</td></tr>
<tr><td>二 —— 互动练习</td><td>5 分 30 秒</td><td>2 分钟</td><td>获取信息</td></tr>
<tr><td>三 —— 表达观点</td><td>4 分 30 秒</td><td>无</td><td>连贯、有说服力地表达</td></tr>
</table>

<h3>2. 任务一 —— 引导式面谈</h3>
<p>考官会问你一些关于自己的简单问题：工作、学业、居住的城市、爱好。没有准备时间，这是有意为之：考查的就是你的临场反应。</p>
<table class="vocab-table">
<tr><th>要做</th><th>要避免</th></tr>
<tr><td>每个回答展开成 2–3 句</td><td>只回答 « Oui » 或 « J'aime bien »</td></tr>
<tr><td>给出一个具体细节</td><td>背诵事先准备好的自我介绍</td></tr>
<tr><td>反问：« Et vous, vous connaissez ? »</td><td>被动等待下一个问题</td></tr>
</table>
<div class="tip-box"><strong>💡 三句话原则：</strong>被问到 « Que faites-vous dans la vie ? » 时，不要只答 « Je suis infirmier »。要说：« Je suis infirmier dans un hôpital public depuis quatre ans. Je travaille surtout de nuit, aux urgences. C'est fatigant, mais je ne me vois pas faire autre chose. »</div>

<h3>3. 任务二 —— 互动练习</h3>
<p>题目给你一个情景：报名课程、租房子、安排旅行。你有 2 分钟准备，然后必须<strong>向考官提问</strong>，获取你缺少的信息。</p>
<table class="vocab-table">
<tr><th>提问类型</th><th>法语表达</th></tr>
<tr><td>开放式</td><td>Pourriez-vous me dire comment… ?</td></tr>
<tr><td>关于价格</td><td>Quel est le tarif ? Y a-t-il des frais supplémentaires ?</td></tr>
<tr><td>关于条件</td><td>Quelles sont les démarches à suivre ?</td></tr>
<tr><td>确认理解</td><td>Si je comprends bien, il faut… ?</td></tr>
<tr><td>继续追问</td><td>D'accord. Et en ce qui concerne… ?</td></tr>
</table>
<div class="tip-box"><strong>💡 在 2 分钟准备时间里，写下五个问题。</strong>这是整场考试中唯一允许你记录的时刻。提出五个具体问题的考生，分数远高于只问两个然后沉默的考生。</div>

<h3>4. 任务三 —— 表达观点</h3>
<p>题目给你一个社会话题，你要独自讲约 4 分 30 秒，没有准备时间。这是最令人害怕的任务，但也是最容易通过训练提高的，因为结构永远相同。</p>
<table class="vocab-table">
<tr><th>步骤</th><th>时间</th><th>起始句</th></tr>
<tr><td>复述题目</td><td>20 秒</td><td>Le sujet nous invite à réfléchir à…</td></tr>
<tr><td>表明立场</td><td>15 秒</td><td>Selon moi, … et je vais expliquer pourquoi.</td></tr>
<tr><td>论据一 + 例子</td><td>1 分 15 秒</td><td>Premièrement, … Je pense notamment à…</td></tr>
<tr><td>论据二 + 例子</td><td>1 分 15 秒</td><td>Deuxièmement, … Prenons le cas de…</td></tr>
<tr><td>让步</td><td>45 秒</td><td>Bien sûr, on pourrait objecter que… Cependant…</td></tr>
<tr><td>结论</td><td>30 秒</td><td>En définitive, je dirais que…</td></tr>
</table>

<h3>5. 真正能加分的做法</h3>
<table class="vocab-table">
<tr><th>做法</th><th>效果</th></tr>
<tr><td>放慢语速，吐字清晰</td><td>比说得快但错误多印象更好</td></tr>
<tr><td>从容地自我纠正</td><td>« Pardon, je voulais dire… » 是加分项，不扣分</td></tr>
<tr><td>口头使用连接词</td><td>结构听得出来：d'une part, en revanche, en définitive</td></tr>
<tr><td>把时间用满</td><td>4 分 30 秒只说 2 分钟，分数会被压低</td></tr>
</table>
<div class="tip-box"><strong>💡 沉默是你唯一真正的敌人。</strong>想不起某个词时，绕过去，不要卡住：« je ne trouve pas le mot exact, mais c'est l'endroit où l'on va pour… »。这种换一种说法的能力本身就是考查项，不是示弱。</div>`,
};

const QUIZ_ZH = {
  75:['「ch」在法语中怎么发音？','「eau」这个组合发什么音？','「哑H」在法语中是什么意思？','「ou」在法语中怎么发音？','「an/en」对应哪个鼻化元音？','法语字母「u」怎么发音？','「c」在「e」或「i」前怎么发音？','什么是法语中的「联诵（liaison）」？'],
  0:['"Good morning"用法语怎么说？','哪个表达的意思是"很高兴认识你"？','正式地问"您好吗？"怎么说？','"Salut！"是一种……表达','"À demain"是什么意思？'],
  1:['法语中"8"怎么说？','"quinze"代表哪个数字？','17用字母怎么写？','"Vingt"对应哪个数字？','"11"用法语怎么说？'],
  2:['法语中"黄色"怎么说？','哪种颜色永远不与名词变化？','"blanc"的阴性形式是……','"紫色"用法语怎么说？','"Les voitures sont ___ "（黑色）——哪种形式正确？'],
  3:['法语中"姐妹"怎么说？','"Les parents"的意思是……','"侄子"用法语怎么说？','"妻子"用法语是……','"祖母"怎么说？'],
  4:['法语中"70"怎么说？','"Quatre-vingts"代表哪个数字？','"91"怎么说？','为什么说"deux cents"但说"deux cent un"？','"1000"用法语怎么说？'],
  5:['变位PARLER："我们说" → Nous…','-er动词现在时"ils/elles"的词尾是什么？','"Tu ___ (manger)"——哪种形式正确？','"j\'habite"的不定式是……','"Vous ___ (écouter)"——哪种形式正确？'],
  6:['"manger"（je）的复合过去时是……','"faire"的过去分词是什么？','"Elle ___ allée"——用哪个助动词？','为什么说"elle est allée"（加e）？','"voir"的过去分词是……'],
  7:['哪个表达在正面情感上最强烈？','"Je déteste"的意思是……','"J\'aime bien"……"J\'aime"','"Ça me plaît"可以翻译为……','"我更喜欢"用法语怎么说？'],
  8:['"parler"（je）的未完成过去时是……','未完成过去时"nous"的词尾是什么？','"être"（il）的未完成过去时是……','未完成过去时用于……','构成未完成过去时时，词干来自现在时的___形式。'],
  9:['近将来时用……构成','"她要去吃饭"用法语是……','"Nous ___ travailler"（近将来时）','"Vous allez partir"——不定式是什么？','"他们不打算来"怎么说？'],
  10:['简单将来时"je"的词尾是……','"être"（nous）的简单将来时是……','"Faire"在简单将来时的词干是……','将"aller"（ils）变位为简单将来时','"Tu (finir)"的简单将来时是……'],
  11:['在"chat"（阳性）前用哪个冠词？','"une femme"的意思是……','"___ ami"——用哪个冠词？','"the children"用哪个冠词？','"Des livres"使用的是……冠词'],
  12:['"Je mange"的否定形式是……','"Ne…jamais"的意思是……','"Il ne fume plus"的意思是……','在元音前，"ne"变为……','"Je ___ vois rien"——缺少哪个词？'],
  13:['法语口语中最常用哪种问句形式？','"在哪里"翻译为……','"为什么？"用法语怎么说？','"Combien"用于询问……','"Parles-tu français？"使用的是___形式'],
  14:['"苹果"用法语怎么说？','"Le fromage"的意思是……','在餐厅如何要求结账？','"Une pomme de terre"是……','法国最主要的一餐是……'],
  15:['"连衣裙"用法语怎么说？','"Un manteau"的意思是……','"我能试穿吗？"怎么说？','"Ça me va bien"的意思是……','哪个动词表示"穿着"（习惯性）？'],
  16:['"火车站"用法语怎么说？','"La boulangerie"是……','"一直走"怎么说？','"À pied"的意思是……','哪种交通工具通常是地下的？'],
  17:['"手"用法语怎么说？','"J\'ai mal à la tête"的意思是……','"l\'œil"的复数是……','"J\'ai mal ___ dos"——缺少哪个词？','"我需要看医生"怎么说？'],
  18:['"悲伤的"用法语怎么说？','"En colère"的意思是……','"Elle est ___ "（快乐的，阴性）','"Je suis aux anges"的意思是……','"我感到担忧"怎么说？'],
  19:['"下雨了"用法语怎么说？','"Il fait chaud"的意思是……','"冬天"用法语怎么说？','"Il y a du soleil"的意思是……','"在夏天"用法语怎么说？'],
  20:['"说话！"（tu，命令式）怎么说？',' "être"（vous）的命令式是……','以下哪个句子使用了否定命令式？','"Allons！"是哪个动词的命令式？','对于-er动词（tu），命令式……'],
  21:['"Je mange la pomme."（直接宾语代词）→','代词"les livres"的直接宾语代词是……','"Je parle à Marie."（间接宾语代词）→','法语中直接宾语代词放在哪里？','"Il nous voit."——"nous"是……代词'],
  22:['"他比我高"怎么说？','"plus grand que"的反义词是……','"和……一样快"怎么说？','"bon"（形容词）的比较级是……','"她跑得比他好"（动词的"更好"）'],
  23:['"卧室"用法语怎么说？','"l\'évier"是什么？','"sous-sol"在哪里？','"À côté de"的意思是……','一居室小公寓怎么称呼？'],
  24:['"律师"用法语怎么说？','以下哪个句子正确表达职业？','"Je suis au chômage"的意思是……','"消防员"用法语怎么说？','"le patron"的意思是……'],
  25:['"狗"用法语怎么说？','"le requin"是什么动物？','"狗叫"用法语怎么说？','以下哪个是农场动物？','"l\'ours"的意思是……'],
  26:['"我踢足球"正确的表达是……','"游泳"用法语怎么说？','"骑自行车"使用哪种结构？','"la lecture"的意思是……','说到电子游戏，应该说……'],
  27:['"我发烧了"用法语怎么说？','"ordonnance"是什么？','法国医疗急救电话是……','"Je suis allergique à…"的意思是……','"药片/片剂"用法语怎么说？'],
  28:['正餐第一道菜叫什么？','"le plat du jour"的意思是……','如何要账单？','"bien cuit"（牛排）的意思是……','点餐时"我想要"怎么说？'],
  29:['在药店买什么治咳嗽？','"C\'est sur ordonnance？"的意思是……','"pansement"有什么用？','"la posologie"的意思是……','在法国如何识别药店？'],
  30:['法语接电话怎么说？','"Ne quittez pas"的意思是……','正式邮件如何开头？','"C\'est de la part de qui？"的意思是……','法国最常用的邮件结尾是……'],
  31:['如何询问商品价格？','"Payer en espèces"的意思是……','法国打折季是什么时候？','"le remboursement"的意思是……','"我穿M号"用法语怎么说？'],
  32:['"Avoir le cafard"的意思是……','"il pleut des cordes"的意思是……','"C\'est du gâteau！"表达……','"Poser un lapin à quelqu\'un"的意思是……','"Avoir le coup de foudre"的意思是……'],
  33:[
    '"actuellement"在法语中的意思是……',
    '"la librairie"是……',
    '"sensible"在法语中的真正意思是……',
    '“葡萄”用法语怎么说？',
    '"Assister à un concert"的意思是……'
  ],
  34:['"la bise"是什么？','法国国庆日是哪天？','"le baccalauréat"是……','"la laïcité"代表……','谁写了《悲惨世界》？'],
  35:['TCF/TEF加拿大的有效期是多久？','CLB 9对应哪个CEFR等级？','快速通道推荐哪个等级？','TCF/TEF加拿大考察几项技能？','TEF加拿大由哪个机构组织？'],
  36:['TCF加拿大听力理解有多少道题？','听力考试前最佳策略是什么？','"pourtant"和"cependant"等连词表示……','TCF答错是否会扣分？','推荐哪个资源练习听力？'],
  37:['"扫读（scanning）"技巧是指什么？',"'Bien que'表达的是……",'推断题的正确答案……','哪个连词表示结果？','阅读理解中每题大约花多少时间？'],
  38:['TCF加拿大书面表达有几项任务？','正式信件的开头问候语是什么？','"D\'une part… d\'autre part…"用于……','任务2（长篇文章）需要写多少词？','书面表达中哪项标准不被评估？'],
  39:['TCF加拿大口语表达有几项任务？','口语表达中哪项标准不被评估？','任务2中你需要做什么？','不认识某个词时应该怎么办？','口语表达任务3要求……'],
  40:['加拿大有多少个省？','"CRS"在快速通道中代表什么？','哪项法律保护魁北克的法语？','"Un dépanneur"在魁北克是指……','CSQ是移民哪个省份所需的？'],
  41:['"全球变暖"用法语怎么说？','"Le télétravail"的意思是……','备考TCF/TEF推荐哪个魁北克媒体？','"L\'empreinte carbone"是指……','"Le pouvoir d\'achat"与什么有关？'],
  42:['"Bien qu\'il fasse froid"使用了哪种语气？','哪个句子用条件式过去时表达遗憾？','被动语态如何构成？','哪个关系代词翻译为"of which"或"whose"？','"Il a dit qu\'il viendrait le lendemain."使用了哪种时态？'],
  43:['给官方信件应使用哪种语言风格？','"un boulot"的正式表达是什么？','"Afin de"比……更正式','"Je me permets de vous contacter"是……格式','任务1（给朋友的信），哪种语言风格可以接受？'],
  44:['TCF/TEF加拿大有效期多长？','对于"文章目的"类题目，需要寻找什么？','考试时需要哪种身份证件？','CLB 7对应哪个CEFR等级？','备考计划第4周应练习什么？'],
  45:['"aller"的虚拟式正确形式是什么？','在哪个表达后使用虚拟式？','用虚拟式变位"être"：il est dommage qu\'il… absent','为什么说"Je veux partir"而不是"Je veux que je parte"？','哪个连词引出虚拟式？'],
  46:['"si"+条件式的规则是什么？','将"avoir"变位为条件式现在时（je）：','如何用"vouloir"表示礼貌？','补全："Si elle avait su, elle… venue."','条件式过去时由……构成'],
  47:['变换：He says "Je suis prêt." → 他说他……','过去时：She said "Je viendrai." → 她说她……','"Mange tes légumes！"用间接引语表示：','"aujourd\'hui"在间接引语中变为：','如何将问句转换为间接引语？'],
  48:['选择正确的代词："La femme ___ travaille ici est médecin."','"Le film ___ je t\'ai parlé est sorti."用哪个代词？','"La ville ___ j\'habite est magnifique."用哪个代词？','介词后使用：','"à + lesquels"缩合为：'],
  49:[
    '补全：“Si tu ___ (travailler) plus, tu réussirais.”',
    '与 “si + 未完成过去时” 搭配时，主句用什么时态？',
    '“Il a dit qu\'il ___ fatigué.” 应填哪个时态？',
    '简单过去时主要用于：',
    '“Si + 愈过去时” → 主句用：'
  ],
  50:['"Le professeur corrige les copies"的被动语态是？','变为复合过去时的被动语态："On a mangé le gâteau."','哪种配合是正确的？"Les documents ___ signés par la directrice."','为什么法语口语中有时更喜欢用"on"而不用被动语态？','被动语态中，哪个介词引出施动者？'],
  51:['"boire"的现在分词是什么？','补全："Il a réussi l\'examen ___ beaucoup."','现在分词需要与名词进行性数配合吗？','哪个句子正确使用了副动词（gérondif）？','"avoir"的副动词形式是什么？'],
  52:['愈过去时（plus-que-parfait）如何构成？','将"partir"变位为愈过去时（je）：','选择正确的句子：','补全："Si j\'___ étudié, j\'aurais réussi."——应该用哪种形式？','哪个时态表示最早发生的过去？'],
  53:['写求职信应使用哪种语体？','"Chais pas"属于哪种语体？','否定式中的"ne"在哪种语体中常被省略？','哪个俗语词表示"汽车"？','哪个句子属于高雅（soutenu）语体？'],
  54:['简单过去时主要用于哪种语境？','将"parler"变位为简单过去时（il）：','"être"的简单过去时（nous）是什么？','哪个句子使用了简单过去时？','口语中用哪个时态代替简单过去时？'],

  60:[
    {q:"如何用法语询问时间？", opts:["Quel jour est-il ?","Quelle heure est-il ?","Quelle est la date ?","Combien de temps ?"], ans:1},
    {q:'怎么说"8:30"？', opts:["Il est huit heures et quart","Il est neuf heures moins demie","Il est huit heures et demie","Il est midi et demi"], ans:2},
    {q:'mercredi（周三）后面是哪天？', opts:["mardi","lundi","vendredi","jeudi"], ans:3},
    {q:'"du matin"对应的是：', opts:["下午","午夜","上午","傍晚"], ans:2},
    {q:'以下哪句话是正确的？', opts:["月份要大写","midi = minuit","Il est midi = 现在是中午","dimanche是第一天"], ans:2},
  ],
  61:[
    {q:'"heureux"的阴性形式是？', opts:["heureuse","heureuxe","heureusse","heureux"], ans:0},
    {q:'"一辆红色汽车"法语怎么说？', opts:["une rouge voiture","une voiture rouge","une voiture rouges","un voiture rouge"], ans:1},
    {q:'哪个形容词放在名词前面？', opts:["intelligent","intéressant","petit","rouge"], ans:2},
    {q:'"des chats noirs"的单数形式是？', opts:["un chat noirs","une chatte noire","un chat noir","des chats noir"], ans:2},
    {q:'"un grand homme"的意思是？', opts:["一个高个子男人","一个大男人","一个伟大的男人","一个老男人"], ans:2},
  ],
  62:[
    {q:'"se laver"第一人称单数怎么变位？', opts:["je se lave","je me lave","je te lave","je lève"], ans:1},
    {q:'"She goes to bed"法语怎么说？', opts:["Elle couche","Elle se couche","Elle te couche","Elle nous couche"], ans:1},
    {q:'以下哪个否定句正确？', opts:["Je me ne lève pas","Je ne me lève pas","Je ne lève me pas","Je ne pas me lève"], ans:1},
    {q:'代词式动词的复合过去时用哪个助动词？', opts:["avoir","être","faire","aller"], ans:1},
    {q:'哪个复合过去时句子是正确的？', opts:["Elle a se couchée","Elle s'est couché","Elle s'est couchée","Elle est se couchée"], ans:2},
  ],
  63:[
    {q:'"heureux"对应的副词是？', opts:["heureuxement","heureusement","heurément","heureusment"], ans:1},
    {q:'"souvent"的意思是？', opts:["从不","有时","经常","总是"], ans:2},
    {q:'哪个句子是正确的？', opts:["Elle parle française bien","Elle bien parle français","Elle parle bien français","Elle parle français bien"], ans:2},
    {q:'副词的特点是：', opts:["随性变化","随数变化","不变化","与主语配合"], ans:2},
    {q:'在复合过去时中，短副词"bien"放在哪里？', opts:["助动词前","分词后","助动词与分词之间","句子末尾"], ans:2},
  ],
  64:[
    {q:'"pouvoir"第三人称复数怎么变位？', opts:["ils pouvent","ils peuvent","ils pouvoir","ils peuves"], ans:1},
    {q:'"Tu dois partir"是什么意思？', opts:["你想走","你能走","你必须走","你正在走"], ans:2},
    {q:'点咖啡哪句最礼貌？', opts:["Je veux un café.","Je dois un café.","Je voudrais un café.","Je peux un café."], ans:2},
    {q:'"She can speak French"法语怎么说？', opts:["Elle veut parler français","Elle doit parler français","Elle peut parler français","Elle parle pouvoir français"], ans:2},
    {q:'"vouloir"第一人称复数哪个正确？', opts:["nous voulons","nous voulez","nous veulent","nous voulont"], ans:0},
  ],
  65:['请变位"parler" — Je ___ français。','请变位"manger" — Nous ___ au restaurant。','请变位"aimer" — Ils ___ la musique。','请变位"travailler" — Tu ___ beaucoup。','请变位"habiter" — Vous ___ à Paris。','请变位"regarder" — Elle ___ la télévision。','请变位"écouter" — Nous ___ de la musique。','请变位"chanter" — Je ___ sous la pluie。'],
  66:['选择正确形式：Une maison ___ （grand）。','选择正确形式：Des enfants ___ （heureux）。','选择正确形式：Une femme ___ （beau）。','选择正确形式：Des fleurs ___ （rouge）。','选择正确形式：Un garçon ___ （sérieux）。','选择正确形式：Une fille ___ （actif）。','选择正确形式：Des livres ___ （nouveau）。','选择正确形式：Une histoire ___ （long）。'],
  67:['Je vais ___ Paris ce weekend。（选介词）','Le livre est ___ la table。（选介词）','Elle vient ___ Canada。（选介词）','Il travaille ___ une banque。（选介词）','Nous partons ___ avion。（选介词）','Le chat est ___ le canapé。（选介词）','Je parle ___ mon ami。（选介词）','Il rentre ___ travail à 18h。（选介词）'],
  68:['"Il travaille beaucoup. ___，il réussit toujours。"（递进）','"Il fait beau. ___，il reste chez lui。"（转折）','"Elle aime le café. ___，elle en boit cinq par jour。"（递进）','"Il voulait partir. ___，son patron l\'en a empêché。"（转折）','"Le nord est froid. ___，le sud est chaud。"（转折）','"Il est fort en maths. ___，il est bon en langues。"（递进）','"Elle était fatiguée. ___，elle a fini son travail。"（转折）','"Il parle français. ___，il parle espagnol。"（递进）'],
  69:['"Il est absent ___ il est malade。"（原因）','"Il a beaucoup étudié. ___，il a réussi。"（结果）','"___ tu es là，aide-moi！"（原因）','"Il pleut. ___，le match est annulé。"（结果）','"___ à ton aide，j\'ai réussi。"（正面原因）','"___ de la grève，les transports sont bloqués。"（负面原因）','"Il ne parle pas français. ___，il comprend tout。"（意外结果）','"Je pense. ___，je suis。"（结果）'],
  70:['虚拟式过去时如何构成？','选择正确形式：Je suis content qu\'elle ___ 。','填写：C\'est dommage qu\'il n\'___ pas fini à temps。','哪个句子使用了虚拟式过去时？','"partir"在虚拟式过去时用哪个助动词？','翻译：I\'m surprised she didn\'t call。'],
  71:[
    '“avoir le cafard” 是什么意思？',
    'Mon voisin me ___ avec sa musique trop forte.（填空）',
    '他约了人却没去，他……（Il avait rendez-vous mais il ne s’est pas présenté. Il a…）',
    '“avoir du pain sur la planche” 是什么意思？',
    '他们一见钟情。那是……（Ils se sont vus une fois et sont tombés amoureux. C’était…）',
    '他在饭桌上说了很不得体的话。他……（Il a dit quelque chose de très maladroit à table. Il a…）'
  ],
  72:[
    '“ne…que” 表示什么意思？',
    '填空：“Il ne mange ___ des pâtes.”（仅仅／只）',
    '“ne…aucun” 是什么意思？',
    '“Elle ne sort ___ .” 应填哪个词表示“哪里也不去”？',
    '哪句话正确使用了双重否定？',
    '在法语口语中，“ne…plus” 经常变成什么？'
  ],
  73:[
    '填空：“Si tu ___ (venir), on ira au cinéma.”',
    '“Si j’étais toi, je ___.” 主句要用什么时态？',
    '在 “si” 之后必须避免使用哪种时态？',
    {q:'“à moins que” 是什么意思？', opts:['只要','除非','条件是','万一']},
    '“pourvu que” 和 “à condition que” 后面接哪种语气？',
    '填空：“Si elle ___ (partir) plus tôt, elle n’___ pas raté son train.”'
  ],
  74:[
    '哪种修辞手法含有比较词（comme、tel）？',
    '“La vie est un long fleuve tranquille.” 属于……',
    '“Je meurs de faim !”（我饿死了！）是哪种修辞手法的例子？',
    '判断修辞手法：“Le vent gémit dans les arbres.”（风在树林间呻吟。）',
    '什么是矛盾修辞法（oxymore）？',
    '哪种修辞手法用反话或赞美表达相反的意思？'
  ],
  76:['"Il pleut des cordes"是什么意思？','"Poser un lapin"是指什么？','如果有人"a le cafard"，他/她：','"Casser les pieds"是什么意思？','"Tomber à pic"是什么意思？'],
  77:['"Faire le point"在会议中是指？','如何正式结束一封法语商务邮件？','"Candidature spontanée"是指？','"Prendre la parole"是什么意思？','"Appel d\'offres"涉及什么？'],
  78:['哪个Verlan词表示"不可思议"？','"Chelou"是哪个词的Verlan？','"Kiffer"是什么意思？','"Je suis crevé"意思是？','哪个俚语词表示汽车？'],
  79:['补全："C\'est le livre ___ je t\'ai parlé"','补全："La raison ___ j\'ai refusé"','补全："Le projet ___ je participe"','"Où"可用来替代哪类补语？','"à + lesquels"的缩合形式是什么？'],
  80:['虚拟式中être的变位（il）是什么？','哪个结构需要使用虚拟式？','补全："Bien qu\'il ___ froid..."','虚拟式中avoir的变位（il）是什么？','哪句话虚拟式使用不当？'],
  81:[{q:'TCF Canada 书面表达任务一应该写多少词？',opts:['30 到 60 词','60 到 120 词','120 到 150 词','150 到 200 词']},{q:'任务一中哪种错误代价最大？',opts:['一个拼写错误','漏掉题目的一个要点','一句话稍微长了点','用了一个口语词']},{q:'你在写信给一位好朋友，哪个结尾合适？',opts:['Veuillez agréer mes salutations distinguées','À bientôt !','Dans l\'attente de votre réponse','Je vous prie de croire en mon respect']},{q:'在 60 分钟里，任务一应该花多长时间？',opts:['大约 5 分钟','大约 15 分钟','大约 30 分钟','大约 40 分钟']},{q:'补全：« Je vous écris ___ sujet de votre annonce. »',opts:['au','du','en','pour']}],
  82:[{q:'任务二要求写多少词？',opts:['60 到 120 词','120 到 150 词','150 到 250 词','80 到 100 词']},{q:'在过去时叙述中，描写背景用哪个时态？',opts:['复合过去时','未完成过去时','简单将来时','条件式']},{q:'哪个连接词表示转折？',opts:['De plus','En effet','En revanche','D\'abord']},{q:'社团博客文章适合什么语体？',opts:['随意，像朋友之间','中性，不用俚语','非常文雅、文学化','公文式']},{q:'补全：« Je n\'___ jamais vu une telle foule. »',opts:['ai','avais','aurai','aurais']}],
  83:[{q:'任务三的第一部分要做什么？',opts:['表达你的观点','客观概括两种观点，不表态','批评较弱的那篇材料','抄写两篇材料']},{q:'第一部分要写多少词？',opts:['20 到 30 词','40 到 60 词','80 到 120 词','120 到 180 词']},{q:'哪个表达用于让步？',opts:['Par exemple','Certes… mais','Tout d\'abord','En effet']},{q:'任务三应该花多长时间？',opts:['约 10 分钟','约 15 分钟','约 25 分钟','约 40 分钟']},{q:'补全：« Pour ma part, je ___ l\'avis du second document. »',opts:['partage','partager','partagé','partagerais']}],
  84:[{q:'TCF Canada 口语考试总共多长时间？',opts:['6 分钟','12 分钟','20 分钟','30 分钟']},{q:'哪个任务有 2 分钟准备时间？',opts:['任务一','任务二','任务三','三个都有']},{q:'在任务二中，你的主要任务是……',opts:['回答考官的问题','提问以获取信息','讲述你的生活','朗读一段文字']},{q:'考试中想不起某个词该怎么办？',opts:['保持沉默直到想起来','用母语说出来','换一种说法绕过去','彻底换个话题']},{q:'补全：« En ___, je dirais que le télétravail présente plus d\'avantages. »',opts:['définitive','définitif','définition','définir']}],
  55:['《Entrée express》（快速通道）是什么意思？','CRS 分数的作用是：','什么是 ITA（申请邀请）？','《家庭团聚》允许：','CLB 指的是：'],
  56:['在《les amis》中，联诵怎么发音？','在什么之后禁止联诵？','《省音》（élision）是指：','《bonjour》中含有哪个鼻化元音？','法语中的哑音 e：'],
  57:['哪个连接词表示转折？','《C\'est pourquoi》表达：','段落结尾时使用：','《Bien que》后面接：','哪个连接词用于补充观点？'],
  58:['《ordonnance》（处方）是什么？','《数字鸿沟》指的是：','《bourse d\'études》（助学金）是什么？','《学历认证》的用途是：','《个人数据》涉及：'],
  59:['根据文章，加拿大医保覆盖什么？','《délai de carence》（等待期）是指：','议论文的引言部分应包含什么？','CLB 7 相当于哪个法语等级？','TCF Canada 有几项必考科目？'],
};

const CONTENT_EN = {
  85: `<h2>⏱️ Mock Test — Reading Comprehension</h2>
<p><b>30 questions · 45 minutes · 7 documents</b></p>
<p>This mock test follows the real rhythm of TCF Canada: the official exam has 39 questions
in 60 minutes, about 92 seconds per question. Here you get 30 questions in 45 minutes —
90 seconds each. Same pace, shorter test.</p>
<table><tr><th>Rule</th><th>Why</th></tr>
<tr><td>One global timer</td><td>Like the exam: you manage your own time across the whole paper</td></tr>
<tr><td>No corrections until the end</td><td>You won't know if you were right — that's exam day</td></tr>
<tr><td>Documents and questions are in French</td><td>Translating them would make this easier than the real test</td></tr>
<tr><td>Texts get harder as you go</td><td>That is how the real paper is built</td></tr></table>
<h3>Before you start</h3>
<table><tr><th>Tip</th><th>Detail</th></tr>
<tr><td>Read the question before the text</td><td>You'll know what to look for instead of reading everything</td></tr>
<tr><td>Never get stuck</td><td>A hard question is worth the same as an easy one. Answer and move on.</td></tr>
<tr><td>Beware of identical words</td><td>An option that repeats a word from the text is often a trap</td></tr>
<tr><td>Do it in one sitting</td><td>45 uninterrupted minutes, otherwise the practice is worthless</td></tr></table>
<p><b>At the end</b> you'll see your score and a full explanation for every question.
24/30 or above puts you in the expected range for NCLC 7 in reading.</p>`,
  0: `<h2>🤝 Greetings</h2><p>Greetings are the foundation of any French conversation. Here are the most essential expressions!</p><h3>Basic greetings</h3><table class="vocab-table"><tr><td>Bonjour</td><td>Hello / Good morning</td></tr><tr><td>Bonsoir</td><td>Good evening</td></tr><tr><td>Bonne nuit</td><td>Good night</td></tr><tr><td>Au revoir</td><td>Goodbye</td></tr><tr><td>Salut !</td><td>Hi! / Bye! (informal)</td></tr><tr><td>À bientôt</td><td>See you soon</td></tr><tr><td>À demain</td><td>See you tomorrow</td></tr></table><h3>Introducing yourself</h3><table class="vocab-table"><tr><td>Je m'appelle…</td><td>My name is…</td></tr><tr><td>Comment vous appelez-vous ?</td><td>What is your name? (formal)</td></tr><tr><td>Tu t'appelles comment ?</td><td>What's your name? (informal)</td></tr><tr><td>Enchanté(e) !</td><td>Nice to meet you!</td></tr></table><h3>Asking how someone is</h3><table class="vocab-table"><tr><td>Comment allez-vous ?</td><td>How are you? (formal)</td></tr><tr><td>Ça va ?</td><td>How are you? (informal)</td></tr><tr><td>Très bien, merci !</td><td>Very well, thank you!</td></tr><tr><td>Pas mal.</td><td>Not bad.</td></tr><tr><td>Comme ci, comme ça.</td><td>So-so.</td></tr></table><p>💡 Use <strong>Bonjour</strong> until around 6pm, then switch to <strong>Bonsoir</strong>.</p>`,
  1: `<h2>🔢 Numbers 1–20</h2><p>Numbers in French are essential for everyday situations — shopping, time, phone numbers and more.</p><h3>1 to 10</h3><table class="vocab-table"><tr><td>1 — un / une</td><td>2 — deux</td></tr><tr><td>3 — trois</td><td>4 — quatre</td></tr><tr><td>5 — cinq</td><td>6 — six</td></tr><tr><td>7 — sept</td><td>8 — huit</td></tr><tr><td>9 — neuf</td><td>10 — dix</td></tr></table><h3>11 to 20</h3><table class="vocab-table"><tr><td>11 — onze</td><td>12 — douze</td></tr><tr><td>13 — treize</td><td>14 — quatorze</td></tr><tr><td>15 — quinze</td><td>16 — seize</td></tr><tr><td>17 — dix-sept</td><td>18 — dix-huit</td></tr><tr><td>19 — dix-neuf</td><td>20 — vingt</td></tr></table><h3>In practice</h3><table class="vocab-table"><tr><td>J'ai trois frères.</td><td>I have three brothers.</td></tr><tr><td>Il a vingt ans.</td><td>He is twenty years old.</td></tr><tr><td>C'est le quinze.</td><td>It's the fifteenth.</td></tr></table><p>💡 <strong>Un</strong> changes to <strong>une</strong> before feminine nouns: <em>un chien</em> (a dog) / <em>une chatte</em> (a female cat).</p>`,
  2: `<h2>🎨 Colours</h2><p>Colours in French must agree in gender and number with the noun they describe.</p><h3>Basic colours</h3><table class="vocab-table"><tr><td>rouge</td><td>red</td></tr><tr><td>bleu(e)</td><td>blue</td></tr><tr><td>vert(e)</td><td>green</td></tr><tr><td>jaune</td><td>yellow</td></tr><tr><td>orange</td><td>orange</td></tr><tr><td>violet(te)</td><td>purple</td></tr><tr><td>rose</td><td>pink</td></tr><tr><td>noir(e)</td><td>black</td></tr><tr><td>blanc / blanche</td><td>white</td></tr><tr><td>gris(e)</td><td>grey</td></tr><tr><td>marron</td><td>brown</td></tr></table><h3>Agreement rules</h3><p>Colours placed after the noun change to match gender and number:</p><table class="vocab-table"><tr><td>un chat noir</td><td>a black cat (masc.)</td></tr><tr><td>une voiture noire</td><td>a black car (fem.)</td></tr><tr><td>des chats noirs</td><td>black cats (plural)</td></tr></table><p>💡 <strong>Marron</strong> and <strong>orange</strong> never change form: <em>des chaussures marron</em>.</p>`,
  3: `<h2>👨‍👩‍👧 Family</h2><p>Learn the French vocabulary for family members.</p><h3>Immediate family</h3><table class="vocab-table"><tr><td>la mère / le père</td><td>mother / father</td></tr><tr><td>les parents</td><td>parents</td></tr><tr><td>le frère / la sœur</td><td>brother / sister</td></tr><tr><td>le fils / la fille</td><td>son / daughter</td></tr><tr><td>le mari / la femme</td><td>husband / wife</td></tr></table><h3>Extended family</h3><table class="vocab-table"><tr><td>le grand-père / la grand-mère</td><td>grandfather / grandmother</td></tr><tr><td>l'oncle / la tante</td><td>uncle / aunt</td></tr><tr><td>le cousin / la cousine</td><td>male / female cousin</td></tr><tr><td>le neveu / la nièce</td><td>nephew / niece</td></tr></table><h3>Talking about your family</h3><table class="vocab-table"><tr><td>J'ai deux frères.</td><td>I have two brothers.</td></tr><tr><td>Elle est fille unique.</td><td>She is an only child.</td></tr><tr><td>Mes parents habitent à Paris.</td><td>My parents live in Paris.</td></tr></table>`,
  4: `<h2>🔢 Numbers 20–1000</h2><p>French numbers 70–99 have a special logic — you need to learn their patterns!</p><h3>Tens: 20–60</h3><table class="vocab-table"><tr><td>20 — vingt</td><td>30 — trente</td></tr><tr><td>40 — quarante</td><td>50 — cinquante</td></tr><tr><td>60 — soixante</td><td></td></tr></table><h3>The tricky ones: 70–99</h3><table class="vocab-table"><tr><td>70 — soixante-dix</td><td>(literally: sixty-ten)</td></tr><tr><td>71 — soixante et onze</td><td>(sixty and eleven)</td></tr><tr><td>80 — quatre-vingts</td><td>(four-twenties)</td></tr><tr><td>90 — quatre-vingt-dix</td><td>(four-twenty-ten)</td></tr><tr><td>99 — quatre-vingt-dix-neuf</td><td></td></tr></table><h3>Hundreds and thousands</h3><table class="vocab-table"><tr><td>100 — cent</td><td>200 — deux cents</td></tr><tr><td>1 000 — mille</td><td>1 000 000 — un million</td></tr><tr><td>101 — cent un</td><td>350 — trois cent cinquante</td></tr></table><p>💡 <strong>Vingt</strong> and <strong>cent</strong> add an -s only when not followed by another number: <em>quatre-vingts</em> but <em>quatre-vingt-deux</em>.</p>`,
  5: `<h2>📝 Present tense (-er verbs)</h2><p>Most French verbs end in <strong>-er</strong>. They all follow the same conjugation pattern — learn this and you can conjugate hundreds of verbs!</p><h3>Removing the infinitive ending</h3><p>Take the verb <strong>parler</strong> (to speak): remove -er → stem = <strong>parl-</strong></p><h3>Add the endings</h3><table class="vocab-table"><tr><th>Subject</th><th>Ending</th><th>Example</th></tr><tr><td>je</td><td>-e</td><td>je parle</td></tr><tr><td>tu</td><td>-es</td><td>tu parles</td></tr><tr><td>il/elle</td><td>-e</td><td>il parle</td></tr><tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr><tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr><tr><td>ils/elles</td><td>-ent</td><td>ils parlent</td></tr></table><h3>Common -er verbs</h3><table class="vocab-table"><tr><td>aimer</td><td>to like/love</td></tr><tr><td>manger</td><td>to eat</td></tr><tr><td>travailler</td><td>to work</td></tr><tr><td>habiter</td><td>to live (somewhere)</td></tr><tr><td>écouter</td><td>to listen</td></tr></table><p>💡 The endings -e, -es and -ent are all <strong>silent</strong> — <em>je parle</em>, <em>tu parles</em> and <em>ils parlent</em> all sound the same!</p>`,
  6: `<h2>⏪ Passé composé</h2><p>The <strong>passé composé</strong> is the most common past tense in spoken French. It describes completed actions.</p><h3>Formation: avoir/être + past participle</h3><p>Most verbs use <strong>avoir</strong> (to have):</p><table class="vocab-table"><tr><td>j'ai mangé</td><td>I ate / I have eaten</td></tr><tr><td>tu as parlé</td><td>you spoke</td></tr><tr><td>il a fini</td><td>he finished</td></tr><tr><td>nous avons vu</td><td>we saw</td></tr></table><h3>Forming the past participle</h3><table class="vocab-table"><tr><td>-er verbs → -é</td><td>parler → parlé</td></tr><tr><td>-ir verbs → -i</td><td>finir → fini</td></tr><tr><td>-re verbs → -u</td><td>vendre → vendu</td></tr></table><h3>Verbs using être</h3><p>Motion/state verbs + all reflexive verbs use <strong>être</strong>, and the participle agrees with the subject:</p><table class="vocab-table"><tr><td>aller → allé(e)</td><td>to go</td></tr><tr><td>venir → venu(e)</td><td>to come</td></tr><tr><td>partir → parti(e)</td><td>to leave</td></tr><tr><td>Elle est arrivée.</td><td>She arrived.</td></tr></table><p>💡 Remember the "DR MRS VANDERTRAMP" verbs — they all use <strong>être</strong>.</p>`,
  7: `<h2>❤️ Likes and dislikes</h2><p>Expressing your preferences is one of the most useful skills in French conversation.</p><h3>Key verbs</h3><table class="vocab-table"><tr><td>aimer</td><td>to like / to love</td></tr><tr><td>adorer</td><td>to love / to adore</td></tr><tr><td>préférer</td><td>to prefer</td></tr><tr><td>détester</td><td>to hate</td></tr><tr><td>ne pas aimer</td><td>to dislike</td></tr></table><h3>How to use them</h3><table class="vocab-table"><tr><td>J'aime le café.</td><td>I like coffee.</td></tr><tr><td>J'adore voyager.</td><td>I love travelling.</td></tr><tr><td>Je préfère le thé.</td><td>I prefer tea.</td></tr><tr><td>Je déteste le bruit.</td><td>I hate noise.</td></tr></table><h3>Useful expressions</h3><table class="vocab-table"><tr><td>C'est délicieux !</td><td>It's delicious!</td></tr><tr><td>C'est nul.</td><td>It's rubbish.</td></tr><tr><td>Ça m'est égal.</td><td>I don't mind.</td></tr><tr><td>Moi aussi !</td><td>Me too!</td></tr><tr><td>Moi non plus.</td><td>Me neither.</td></tr></table><p>💡 After <strong>aimer, adorer, détester</strong> + a noun, always use the definite article: <em>J'aime <strong>le</strong> sport</em>.</p>`,
  8: `<h2>⏳ Imparfait (Imperfect tense)</h2><p>The <strong>imparfait</strong> describes ongoing past situations, habits, and background descriptions.</p><h3>Formation</h3><p>Take the <strong>nous</strong> form of the present tense, remove -ons, then add these endings:</p><table class="vocab-table"><tr><th>Subject</th><th>Ending</th><th>parler → parlons → parl-</th></tr><tr><td>je</td><td>-ais</td><td>je parlais</td></tr><tr><td>tu</td><td>-ais</td><td>tu parlais</td></tr><tr><td>il/elle</td><td>-ait</td><td>il parlait</td></tr><tr><td>nous</td><td>-ions</td><td>nous parlions</td></tr><tr><td>vous</td><td>-iez</td><td>vous parliez</td></tr><tr><td>ils/elles</td><td>-aient</td><td>ils parlaient</td></tr></table><h3>When to use it</h3><table class="vocab-table"><tr><td>Quand j'étais jeune, je jouais au foot.</td><td>When I was young, I used to play football.</td></tr><tr><td>Il faisait beau.</td><td>The weather was nice.</td></tr><tr><td>Elle lisait quand il est arrivé.</td><td>She was reading when he arrived.</td></tr></table><p>💡 Only one verb is irregular: <strong>être → j'étais</strong> (I was).</p>`,
  9: `<h2>⏩ Futur proche (Near future)</h2><p>The near future is the easiest way to talk about what <strong>is going to happen</strong>.</p><h3>Formation: aller + infinitive</h3><table class="vocab-table"><tr><td>je vais + infinitive</td><td>I am going to…</td></tr><tr><td>tu vas + infinitive</td><td>you are going to…</td></tr><tr><td>il/elle va + infinitive</td><td>he/she is going to…</td></tr><tr><td>nous allons + infinitive</td><td>we are going to…</td></tr><tr><td>vous allez + infinitive</td><td>you are going to…</td></tr><tr><td>ils/elles vont + infinitive</td><td>they are going to…</td></tr></table><h3>Examples</h3><table class="vocab-table"><tr><td>Je vais manger.</td><td>I'm going to eat.</td></tr><tr><td>Nous allons voyager.</td><td>We're going to travel.</td></tr><tr><td>Il ne va pas venir.</td><td>He's not going to come.</td></tr></table><p>💡 In the negative, put <strong>ne…pas</strong> around <em>aller</em>: <em>Je <strong>ne vais pas</strong> partir.</em></p>`,
  10: `<h2>🔮 Futur simple (Simple future)</h2><p>The <strong>futur simple</strong> is used for predictions, promises and plans further in the future.</p><h3>Formation: infinitive + endings</h3><table class="vocab-table"><tr><th>Subject</th><th>Ending</th><th>parler →</th></tr><tr><td>je</td><td>-ai</td><td>je parlerai</td></tr><tr><td>tu</td><td>-as</td><td>tu parleras</td></tr><tr><td>il/elle</td><td>-a</td><td>il parlera</td></tr><tr><td>nous</td><td>-ons</td><td>nous parlerons</td></tr><tr><td>vous</td><td>-ez</td><td>vous parlerez</td></tr><tr><td>ils/elles</td><td>-ont</td><td>ils parleront</td></tr></table><h3>Irregular stems</h3><table class="vocab-table"><tr><td>être → ser-</td><td>je serai (I will be)</td></tr><tr><td>avoir → aur-</td><td>j'aurai (I will have)</td></tr><tr><td>aller → ir-</td><td>j'irai (I will go)</td></tr><tr><td>faire → fer-</td><td>je ferai (I will do/make)</td></tr><tr><td>venir → viendr-</td><td>je viendrai (I will come)</td></tr></table><p>💡 Use <em>futur simple</em> after <strong>quand</strong>: <em>Quand tu arriveras, appelle-moi.</em></p>`,
  11: `<h2>📖 Articles</h2><p>French has three types of articles: definite (the), indefinite (a/an) and partitive (some).</p><h3>Definite articles (the)</h3><table class="vocab-table"><tr><td>le (masc.)</td><td>le livre — the book</td></tr><tr><td>la (fem.)</td><td>la maison — the house</td></tr><tr><td>l' (before vowel/h)</td><td>l'ami — the friend</td></tr><tr><td>les (plural)</td><td>les enfants — the children</td></tr></table><h3>Indefinite articles (a / an / some)</h3><table class="vocab-table"><tr><td>un (masc.)</td><td>un chien — a dog</td></tr><tr><td>une (fem.)</td><td>une pomme — an apple</td></tr><tr><td>des (plural)</td><td>des amis — some friends</td></tr></table><h3>Partitive articles (some + uncountable)</h3><table class="vocab-table"><tr><td>du (masc.) = de + le</td><td>du pain — some bread</td></tr><tr><td>de la (fem.)</td><td>de la musique — some music</td></tr><tr><td>de l' (before vowel)</td><td>de l'eau — some water</td></tr></table><p>💡 After negation, all articles become <strong>de</strong>: <em>Je n'ai pas <strong>de</strong> voiture.</em></p>`,
  12: `<h2>🚫 Negation</h2><p>In French, negation uses two parts that surround the verb: <strong>ne…pas</strong>.</p><h3>Basic negation: ne…pas</h3><table class="vocab-table"><tr><td>Je parle français.</td><td>Je ne parle pas français.</td></tr><tr><td>Il mange.</td><td>Il ne mange pas.</td></tr><tr><td>Nous avons une voiture.</td><td>Nous n'avons pas de voiture.</td></tr></table><h3>Other negatives</h3><table class="vocab-table"><tr><td>ne…jamais</td><td>never</td></tr><tr><td>ne…plus</td><td>no longer / not anymore</td></tr><tr><td>ne…rien</td><td>nothing</td></tr><tr><td>ne…personne</td><td>nobody</td></tr><tr><td>ne…que</td><td>only</td></tr></table><h3>Examples</h3><table class="vocab-table"><tr><td>Je ne mange jamais de viande.</td><td>I never eat meat.</td></tr><tr><td>Il ne travaille plus ici.</td><td>He no longer works here.</td></tr><tr><td>Je ne vois rien.</td><td>I see nothing.</td></tr></table><p>💡 In spoken French, the <strong>ne</strong> is often dropped: <em>Je sais pas</em> instead of <em>Je ne sais pas</em>.</p>`,
  13: `<h2>❓ Questions</h2><p>There are three ways to ask questions in French, from informal to formal.</p><h3>Method 1: Intonation (spoken/informal)</h3><p>Simply raise your voice at the end:</p><table class="vocab-table"><tr><td>Tu parles français ?</td><td>You speak French?</td></tr><tr><td>Il vient ce soir ?</td><td>He's coming tonight?</td></tr></table><h3>Method 2: Est-ce que…</h3><table class="vocab-table"><tr><td>Est-ce que tu parles français ?</td><td>Do you speak French?</td></tr><tr><td>Est-ce qu'il vient ?</td><td>Is he coming?</td></tr></table><h3>Method 3: Inversion (formal)</h3><table class="vocab-table"><tr><td>Parles-tu français ?</td><td>Do you speak French?</td></tr><tr><td>Vient-il ce soir ?</td><td>Is he coming tonight?</td></tr></table><h3>Question words</h3><table class="vocab-table"><tr><td>Qui ?</td><td>Who?</td></tr><tr><td>Quoi / Que ?</td><td>What?</td></tr><tr><td>Où ?</td><td>Where?</td></tr><tr><td>Quand ?</td><td>When?</td></tr><tr><td>Comment ?</td><td>How?</td></tr><tr><td>Pourquoi ?</td><td>Why?</td></tr><tr><td>Combien ?</td><td>How much/many?</td></tr></table>`,
  14: `<h2>🍽️ Food and dining</h2><p>Essential vocabulary for ordering food and dining in French.</p><h3>At the restaurant</h3><table class="vocab-table"><tr><td>une table pour deux</td><td>a table for two</td></tr><tr><td>la carte / le menu</td><td>the menu</td></tr><tr><td>l'entrée</td><td>starter</td></tr><tr><td>le plat principal</td><td>main course</td></tr><tr><td>le dessert</td><td>dessert</td></tr><tr><td>l'addition</td><td>the bill</td></tr></table><h3>Ordering</h3><table class="vocab-table"><tr><td>Je voudrais…</td><td>I would like…</td></tr><tr><td>Je vais prendre…</td><td>I'll have…</td></tr><tr><td>C'est quoi, le plat du jour ?</td><td>What is the dish of the day?</td></tr><tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr></table><h3>Food vocabulary</h3><table class="vocab-table"><tr><td>le pain / le fromage</td><td>bread / cheese</td></tr><tr><td>la viande / le poisson</td><td>meat / fish</td></tr><tr><td>les légumes / les fruits</td><td>vegetables / fruit</td></tr><tr><td>l'eau / le vin / la bière</td><td>water / wine / beer</td></tr></table>`,
  15: `<h2>👗 Clothing</h2><p>Vocabulary for clothes and shopping in French.</p><h3>Clothing items</h3><table class="vocab-table"><tr><td>un t-shirt / une chemise</td><td>t-shirt / shirt</td></tr><tr><td>un pantalon / un jean</td><td>trousers / jeans</td></tr><tr><td>une robe / une jupe</td><td>dress / skirt</td></tr><tr><td>un manteau / une veste</td><td>coat / jacket</td></tr><tr><td>des chaussures / des bottes</td><td>shoes / boots</td></tr><tr><td>un chapeau / une écharpe</td><td>hat / scarf</td></tr></table><h3>Shopping phrases</h3><table class="vocab-table"><tr><td>Je cherche…</td><td>I'm looking for…</td></tr><tr><td>Quelle est votre taille ?</td><td>What is your size?</td></tr><tr><td>Je fais du 38.</td><td>I'm a size 38.</td></tr><tr><td>Est-ce que je peux l'essayer ?</td><td>Can I try it on?</td></tr><tr><td>C'est trop grand / petit.</td><td>It's too big / small.</td></tr><tr><td>Combien ça coûte ?</td><td>How much does it cost?</td></tr></table>`,
  16: `<h2>🚇 City and transport</h2><p>Getting around a French-speaking city.</p><h3>Places in the city</h3><table class="vocab-table"><tr><td>la gare / l'aéroport</td><td>train station / airport</td></tr><tr><td>la mairie / l'hôpital</td><td>town hall / hospital</td></tr><tr><td>la boulangerie / la pharmacie</td><td>bakery / pharmacy</td></tr><tr><td>la banque / la poste</td><td>bank / post office</td></tr></table><h3>Transport</h3><table class="vocab-table"><tr><td>le bus / le métro</td><td>bus / metro</td></tr><tr><td>le train / le taxi</td><td>train / taxi</td></tr><tr><td>à pied / à vélo</td><td>on foot / by bike</td></tr></table><h3>Asking for directions</h3><table class="vocab-table"><tr><td>Où est… ?</td><td>Where is…?</td></tr><tr><td>Tournez à gauche / à droite.</td><td>Turn left / right.</td></tr><tr><td>Allez tout droit.</td><td>Go straight ahead.</td></tr><tr><td>C'est à 5 minutes à pied.</td><td>It's 5 minutes on foot.</td></tr></table>`,
  17: `<h2>🧍 The body</h2><p>Essential vocabulary for body parts and health.</p><h3>Head</h3><table class="vocab-table"><tr><td>la tête / le visage</td><td>head / face</td></tr><tr><td>les yeux / le nez</td><td>eyes / nose</td></tr><tr><td>la bouche / les oreilles</td><td>mouth / ears</td></tr><tr><td>les cheveux / les dents</td><td>hair / teeth</td></tr></table><h3>Body</h3><table class="vocab-table"><tr><td>le cou / les épaules</td><td>neck / shoulders</td></tr><tr><td>le bras / la main</td><td>arm / hand</td></tr><tr><td>la jambe / le pied</td><td>leg / foot</td></tr><tr><td>le dos / le ventre</td><td>back / stomach</td></tr></table><h3>Symptoms</h3><table class="vocab-table"><tr><td>J'ai mal à la tête.</td><td>I have a headache.</td></tr><tr><td>J'ai mal au dos.</td><td>My back hurts.</td></tr><tr><td>Je me suis blessé(e).</td><td>I hurt myself.</td></tr></table>`,
  18: `<h2>😊 Emotions and feelings</h2><p>How to express feelings and emotions in French.</p><h3>Positive emotions</h3><table class="vocab-table"><tr><td>heureux/heureuse</td><td>happy</td></tr><tr><td>content(e)</td><td>pleased / glad</td></tr><tr><td>enthousiaste</td><td>enthusiastic</td></tr><tr><td>soulagé(e)</td><td>relieved</td></tr><tr><td>fier/fière</td><td>proud</td></tr></table><h3>Negative emotions</h3><table class="vocab-table"><tr><td>triste</td><td>sad</td></tr><tr><td>fatigué(e)</td><td>tired</td></tr><tr><td>stressé(e)</td><td>stressed</td></tr><tr><td>inquiet/inquiète</td><td>worried</td></tr><tr><td>déçu(e)</td><td>disappointed</td></tr></table><h3>Expressing how you feel</h3><table class="vocab-table"><tr><td>Je me sens bien.</td><td>I feel well.</td></tr><tr><td>Je suis de bonne humeur.</td><td>I'm in a good mood.</td></tr><tr><td>Ça m'énerve !</td><td>It annoys me!</td></tr><tr><td>J'en ai marre.</td><td>I'm fed up.</td></tr></table>`,
  19: `<h2>🌦️ Weather and seasons</h2><p>Talking about the weather is a classic conversation starter in France!</p><h3>Weather expressions</h3><table class="vocab-table"><tr><td>Il fait beau.</td><td>The weather is nice.</td></tr><tr><td>Il fait mauvais.</td><td>The weather is bad.</td></tr><tr><td>Il fait chaud / froid.</td><td>It's hot / cold.</td></tr><tr><td>Il pleut.</td><td>It's raining.</td></tr><tr><td>Il neige.</td><td>It's snowing.</td></tr><tr><td>Il y a du soleil.</td><td>It's sunny.</td></tr><tr><td>Il y a du vent.</td><td>It's windy.</td></tr><tr><td>Il y a des nuages.</td><td>It's cloudy.</td></tr></table><h3>Seasons</h3><table class="vocab-table"><tr><td>le printemps</td><td>spring</td></tr><tr><td>l'été</td><td>summer</td></tr><tr><td>l'automne</td><td>autumn</td></tr><tr><td>l'hiver</td><td>winter</td></tr></table><p>💡 Use <strong>en</strong> before seasons: <em>en été</em> — except spring: <em>au printemps</em>.</p>`,
  20: `<h2>📢 Imperative</h2><p>The <strong>imperative</strong> is used for commands, instructions and advice.</p><h3>Formation</h3><p>Use the tu / nous / vous present tense form without the subject pronoun. For -er verbs, drop the final -s from the tu form:</p><table class="vocab-table"><tr><th></th><th>parler</th><th>finir</th><th>prendre</th></tr><tr><td>tu</td><td>Parle !</td><td>Finis !</td><td>Prends !</td></tr><tr><td>nous</td><td>Parlons !</td><td>Finissons !</td><td>Prenons !</td></tr><tr><td>vous</td><td>Parlez !</td><td>Finissez !</td><td>Prenez !</td></tr></table><h3>Irregular imperatives</h3><table class="vocab-table"><tr><td>être → Sois / Soyons / Soyez</td><td>Be</td></tr><tr><td>avoir → Aie / Ayons / Ayez</td><td>Have</td></tr><tr><td>aller → Va / Allons / Allez</td><td>Go</td></tr></table><h3>Negative imperative</h3><table class="vocab-table"><tr><td>Ne parle pas !</td><td>Don't speak!</td></tr><tr><td>N'allez pas là !</td><td>Don't go there!</td></tr></table>`,
  21: `<h2>🔄 Object pronouns</h2><p>Object pronouns replace nouns to avoid repetition.</p><h3>Direct object pronouns</h3><table class="vocab-table"><tr><td>me / m'</td><td>me</td></tr><tr><td>te / t'</td><td>you</td></tr><tr><td>le / l'</td><td>him / it (masc.)</td></tr><tr><td>la / l'</td><td>her / it (fem.)</td></tr><tr><td>nous</td><td>us</td></tr><tr><td>vous</td><td>you (pl./formal)</td></tr><tr><td>les</td><td>them</td></tr></table><h3>Indirect object pronouns (replaces à + person)</h3><table class="vocab-table"><tr><td>me / m'</td><td>to me</td></tr><tr><td>te / t'</td><td>to you</td></tr><tr><td>lui</td><td>to him / to her</td></tr><tr><td>nous</td><td>to us</td></tr><tr><td>vous</td><td>to you</td></tr><tr><td>leur</td><td>to them</td></tr></table><h3>Position: before the verb</h3><table class="vocab-table"><tr><td>Je le vois.</td><td>I see him/it.</td></tr><tr><td>Elle lui parle.</td><td>She speaks to him/her.</td></tr><tr><td>Je ne le vois pas.</td><td>I don't see him/it.</td></tr></table>`,
  22: `<h2>⚖️ Comparatives and superlatives</h2><p>How to compare people and things in French.</p><h3>Comparatives</h3><table class="vocab-table"><tr><td>plus + adj + que</td><td>more … than</td></tr><tr><td>moins + adj + que</td><td>less … than</td></tr><tr><td>aussi + adj + que</td><td>as … as</td></tr></table><h3>Examples</h3><table class="vocab-table"><tr><td>Paris est plus grand que Lyon.</td><td>Paris is bigger than Lyon.</td></tr><tr><td>Ce film est moins long.</td><td>This film is less long.</td></tr><tr><td>Il est aussi intelligent qu'elle.</td><td>He is as intelligent as her.</td></tr></table><h3>Superlatives</h3><table class="vocab-table"><tr><td>le/la/les plus + adj</td><td>the most…</td></tr><tr><td>le/la/les moins + adj</td><td>the least…</td></tr></table><h3>Irregular forms</h3><table class="vocab-table"><tr><td>bon → meilleur</td><td>good → better / best</td></tr><tr><td>bien → mieux</td><td>well → better / best</td></tr><tr><td>mauvais → pire</td><td>bad → worse / worst</td></tr></table>`,
  23: `<h2>🏠 The house</h2><p>Vocabulary for rooms, furniture and household items.</p><h3>Rooms</h3><table class="vocab-table"><tr><td>la cuisine</td><td>kitchen</td></tr><tr><td>le salon</td><td>living room</td></tr><tr><td>la salle à manger</td><td>dining room</td></tr><tr><td>la chambre</td><td>bedroom</td></tr><tr><td>la salle de bains</td><td>bathroom</td></tr><tr><td>les toilettes / le WC</td><td>toilet</td></tr><tr><td>le bureau</td><td>office / study</td></tr><tr><td>le jardin</td><td>garden</td></tr></table><h3>Furniture</h3><table class="vocab-table"><tr><td>le canapé / le fauteuil</td><td>sofa / armchair</td></tr><tr><td>le lit / l'armoire</td><td>bed / wardrobe</td></tr><tr><td>la table / les chaises</td><td>table / chairs</td></tr><tr><td>le réfrigérateur / le four</td><td>fridge / oven</td></tr></table><h3>Useful phrases</h3><table class="vocab-table"><tr><td>J'habite dans un appartement.</td><td>I live in a flat.</td></tr><tr><td>La cuisine est au rez-de-chaussée.</td><td>The kitchen is on the ground floor.</td></tr></table>`,
  24: `<h2>💼 Jobs and professions</h2><p>Talking about work and careers in French.</p><h3>Common professions</h3><table class="vocab-table"><tr><td>médecin</td><td>doctor</td></tr><tr><td>infirmier/infirmière</td><td>nurse</td></tr><tr><td>professeur</td><td>teacher</td></tr><tr><td>ingénieur(e)</td><td>engineer</td></tr><tr><td>avocat(e)</td><td>lawyer</td></tr><tr><td>vendeur/vendeuse</td><td>salesperson</td></tr><tr><td>cuisinier/cuisinière</td><td>cook</td></tr><tr><td>comptable</td><td>accountant</td></tr></table><h3>Talking about work</h3><table class="vocab-table"><tr><td>Qu'est-ce que vous faites dans la vie ?</td><td>What do you do for a living?</td></tr><tr><td>Je suis médecin.</td><td>I am a doctor.</td></tr><tr><td>Je travaille dans une entreprise.</td><td>I work in a company.</td></tr><tr><td>Je suis au chômage.</td><td>I am unemployed.</td></tr></table><p>💡 No article before professions after <strong>être</strong>: <em>Je suis médecin</em>.</p>`,
  25: `<h2>🐾 Animals</h2><p>French vocabulary for pets, farm animals and wildlife.</p><h3>Pets</h3><table class="vocab-table"><tr><td>le chien / la chienne</td><td>dog</td></tr><tr><td>le chat / la chatte</td><td>cat</td></tr><tr><td>le lapin</td><td>rabbit</td></tr><tr><td>le poisson rouge</td><td>goldfish</td></tr><tr><td>l'oiseau</td><td>bird</td></tr></table><h3>Farm animals</h3><table class="vocab-table"><tr><td>la vache</td><td>cow</td></tr><tr><td>le cheval</td><td>horse</td></tr><tr><td>le mouton</td><td>sheep</td></tr><tr><td>le cochon</td><td>pig</td></tr><tr><td>la poule</td><td>hen</td></tr></table><h3>Wildlife</h3><table class="vocab-table"><tr><td>le lion / le tigre</td><td>lion / tiger</td></tr><tr><td>l'éléphant / la girafe</td><td>elephant / giraffe</td></tr><tr><td>le loup / le renard</td><td>wolf / fox</td></tr></table>`,
  26: `<h2>⚽ Sports and hobbies</h2><p>Talking about leisure activities in French.</p><h3>Sports</h3><table class="vocab-table"><tr><td>le football / le basket</td><td>football / basketball</td></tr><tr><td>le tennis / la natation</td><td>tennis / swimming</td></tr><tr><td>le cyclisme / la course</td><td>cycling / running</td></tr><tr><td>le ski / le yoga</td><td>skiing / yoga</td></tr></table><h3>Hobbies</h3><table class="vocab-table"><tr><td>lire / écrire</td><td>reading / writing</td></tr><tr><td>cuisiner / jardiner</td><td>cooking / gardening</td></tr><tr><td>la musique / la peinture</td><td>music / painting</td></tr><tr><td>voyager / la photographie</td><td>travelling / photography</td></tr></table><h3>Useful verbs</h3><table class="vocab-table"><tr><td>jouer à + sport</td><td>to play (a sport)</td></tr><tr><td>jouer de + instrument</td><td>to play (an instrument)</td></tr><tr><td>faire du/de la + activity</td><td>to do / practise</td></tr></table>`,
  27: `<h2>🏥 Health</h2><p>Vocabulary for symptoms, the doctor and medicines.</p><h3>Symptoms</h3><table class="vocab-table"><tr><td>J'ai de la fièvre.</td><td>I have a fever.</td></tr><tr><td>J'ai mal à la gorge.</td><td>I have a sore throat.</td></tr><tr><td>J'ai mal à l'estomac.</td><td>I have a stomach ache.</td></tr><tr><td>Je tousse / j'éternue.</td><td>I'm coughing / sneezing.</td></tr><tr><td>Je suis blessé(e).</td><td>I'm injured.</td></tr></table><h3>At the doctor's</h3><table class="vocab-table"><tr><td>prendre rendez-vous</td><td>to make an appointment</td></tr><tr><td>une ordonnance</td><td>a prescription</td></tr><tr><td>un médicament</td><td>a medicine</td></tr><tr><td>une allergie</td><td>an allergy</td></tr></table>`,
  28: `<h2>🍷 At the restaurant</h2><p>Everything you need for a complete restaurant experience in French.</p><h3>Booking and arriving</h3><table class="vocab-table"><tr><td>Je voudrais réserver une table.</td><td>I'd like to book a table.</td></tr><tr><td>Pour combien de personnes ?</td><td>For how many people?</td></tr><tr><td>Avez-vous une table pour deux ?</td><td>Do you have a table for two?</td></tr></table><h3>Ordering</h3><table class="vocab-table"><tr><td>Vous avez choisi ?</td><td>Are you ready to order?</td></tr><tr><td>Je vais prendre le steak.</td><td>I'll have the steak.</td></tr><tr><td>Quelle cuisson ? Saignant, à point, bien cuit.</td><td>Rare, medium, well done.</td></tr></table><h3>Paying</h3><table class="vocab-table"><tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr><tr><td>On peut payer séparément ?</td><td>Can we pay separately?</td></tr><tr><td>Le service est compris.</td><td>Service is included.</td></tr></table>`,
  29: `<h2>💊 At the pharmacy</h2><p>Useful vocabulary for the pharmacy.</p><h3>Common phrases</h3><table class="vocab-table"><tr><td>J'ai besoin d'un médicament contre…</td><td>I need medicine for…</td></tr><tr><td>J'ai une ordonnance.</td><td>I have a prescription.</td></tr><tr><td>Avez-vous quelque chose contre la toux ?</td><td>Do you have something for a cough?</td></tr></table><h3>Common products</h3><table class="vocab-table"><tr><td>un analgésique / un aspirine</td><td>painkiller / aspirin</td></tr><tr><td>un sirop contre la toux</td><td>cough syrup</td></tr><tr><td>un pansement / une crème</td><td>a plaster / a cream</td></tr><tr><td>des vitamines</td><td>vitamins</td></tr></table>`,
  30: `<h2>📧 Phone and email</h2><p>Professional communication in French.</p><h3>Phone calls</h3><table class="vocab-table"><tr><td>Allô, bonjour.</td><td>Hello (on the phone).</td></tr><tr><td>Je voudrais parler à…</td><td>I'd like to speak to…</td></tr><tr><td>C'est de la part de qui ?</td><td>Who's calling?</td></tr><tr><td>Pouvez-vous rappeler plus tard ?</td><td>Can you call back later?</td></tr></table><h3>Email</h3><table class="vocab-table"><tr><td>Madame, Monsieur,</td><td>Dear Sir/Madam,</td></tr><tr><td>Suite à votre message…</td><td>Further to your message…</td></tr><tr><td>Je vous envoie en pièce jointe…</td><td>I am attaching…</td></tr><tr><td>Cordialement,</td><td>Kind regards,</td></tr></table>`,
  31: `<h2>🛍️ Shopping</h2><p>Everything you need to shop in French.</p><h3>At the shop</h3><table class="vocab-table"><tr><td>Je regarde, merci.</td><td>I'm just looking, thanks.</td></tr><tr><td>Je cherche quelque chose pour…</td><td>I'm looking for something for…</td></tr><tr><td>C'est en solde ?</td><td>Is it on sale?</td></tr><tr><td>Vous acceptez la carte ?</td><td>Do you accept card payments?</td></tr></table><h3>Useful vocabulary</h3><table class="vocab-table"><tr><td>un magasin / une boutique</td><td>shop / boutique</td></tr><tr><td>la caisse</td><td>checkout / till</td></tr><tr><td>le reçu / le ticket de caisse</td><td>receipt</td></tr><tr><td>une réduction / les soldes</td><td>discount / sales</td></tr></table>`,
  32: `<h2>💬 Idiomatic expressions</h2><p>Common French expressions that can't be translated word for word.</p><h3>Everyday idioms</h3><table class="vocab-table"><tr><td>Casser les pieds</td><td>To be annoying (lit. to break feet)</td></tr><tr><td>Avoir le cafard</td><td>To feel down (lit. to have the cockroach)</td></tr><tr><td>Poser un lapin</td><td>To stand someone up (lit. to place a rabbit)</td></tr><tr><td>Il pleut des cordes.</td><td>It's raining cats and dogs.</td></tr><tr><td>Avoir le coup de foudre</td><td>Love at first sight</td></tr></table><h3>Agreement expressions</h3><table class="vocab-table"><tr><td>C'est d'accord.</td><td>That's fine / OK.</td></tr><tr><td>Pas question !</td><td>No way!</td></tr><tr><td>Ça marche !</td><td>Works for me!</td></tr><tr><td>N'importe quoi !</td><td>Nonsense!</td></tr></table>`,
  33: `<h2>⚠️ False friends</h2><p><strong>False friends</strong> are French words that look like English words but have different meanings.</p><h3>Classic false friends</h3><table class="vocab-table"><tr><th>French word</th><th>Looks like…</th><th>Actually means</th></tr><tr><td>actuellement</td><td>actually</td><td>currently / at the moment</td></tr><tr><td>sensible</td><td>sensible</td><td>sensitive</td></tr><tr><td>rester</td><td>to rest</td><td>to stay / remain</td></tr><tr><td>la chance</td><td>chance</td><td>luck</td></tr><tr><td>assister à</td><td>to assist</td><td>to attend</td></tr><tr><td>la location</td><td>location</td><td>rental</td></tr><tr><td>le car</td><td>car</td><td>coach / bus</td></tr><tr><td>blesser</td><td>to bless</td><td>to injure / hurt</td></tr></table><p>💡 The correct French for "actually" is <strong>en fait</strong>, and "sensible" is <strong>raisonnable</strong>.</p>`,
  34: `<h2>🥐 French culture</h2><p>Understanding French cultural norms helps you communicate naturally.</p><h3>Social etiquette</h3><table class="vocab-table"><tr><td>La bise</td><td>Greeting kiss on the cheek (varies by region)</td></tr><tr><td>Tutoiement vs vouvoiement</td><td>Informal (tu) vs formal (vous) address</td></tr><tr><td>Toujours dire "Bonjour"</td><td>Always greet shopkeepers on entering</td></tr></table><h3>Meals and food culture</h3><table class="vocab-table"><tr><td>Le petit-déjeuner</td><td>Breakfast (light: croissant, coffee)</td></tr><tr><td>Le déjeuner</td><td>Lunch (main meal, often 12–2pm)</td></tr><tr><td>Le dîner</td><td>Dinner (around 7–8pm)</td></tr><tr><td>Bon appétit !</td><td>Said before every meal</td></tr></table>`,
  35: `<h2>🍁 Understanding TCF/TEF Canada</h2><p>The TCF Canada and TEF Canada are official French proficiency tests required for immigration to Canada.</p><h3>Why take it?</h3><table class="vocab-table"><tr><td>Express Entry</td><td>Federal immigration program — French skills add points</td></tr><tr><td>Québec immigration</td><td>Often mandatory for skilled worker programs</td></tr><tr><td>Citizenship</td><td>Required to demonstrate French proficiency</td></tr></table><h3>CLB (Canadian Language Benchmarks)</h3><table class="vocab-table"><tr><td>CLB 1–4</td><td>Basic user</td></tr><tr><td>CLB 5–8</td><td>Intermediate user</td></tr><tr><td>CLB 9–12</td><td>Advanced user</td></tr></table><h3>Test components</h3><table class="vocab-table"><tr><td>Compréhension orale</td><td>Listening comprehension</td></tr><tr><td>Compréhension écrite</td><td>Reading comprehension</td></tr><tr><td>Expression écrite</td><td>Written expression</td></tr><tr><td>Expression orale</td><td>Oral expression</td></tr></table><p>💡 A score of CLB 7+ in all skills significantly boosts your CRS score.</p>
<h3>📎 Official sources</h3>
<table><tr><td>TEF Canada</td><td><a href="https://www.lefrancaisdesaffaires.fr/tests-diplomes/test-evaluation-francais-tef/tef-canada/" target="_blank" rel="noopener">Le français des affaires (CCI Paris Île-de-France)</a></td></tr><tr><td>TCF &amp; TEF Canada — official requirements</td><td><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html" target="_blank" rel="noopener">Immigration, Refugees and Citizenship Canada</a></td></tr></table>
<div class="tip-box"><strong>⚠️ Important notice.</strong> FrenchGo is an independent study app. It is not affiliated with, endorsed by or connected to any government entity, and does not represent Immigration, Refugees and Citizenship Canada, France Éducation international or Le français des affaires. It is not an official exam provider and does not give immigration advice. Always confirm exam formats, scores and immigration requirements with the official sources above.</div>`,
  36: `<h2>👂 Listening comprehension strategies</h2><p>Key strategies to succeed in the TCF/TEF listening section.</p><h3>Before listening</h3><table class="vocab-table"><tr><td>Read the questions first</td><td>Know what information to listen for</td></tr><tr><td>Identify key words</td><td>Names, numbers, places</td></tr></table><h3>While listening</h3><table class="vocab-table"><tr><td>Focus on the first sentence</td><td>It usually states the topic</td></tr><tr><td>Don't panic at unknown words</td><td>Use context to guess meaning</td></tr></table><h3>Connectors to listen for</h3><table class="vocab-table"><tr><td>mais</td><td>but</td></tr><tr><td>donc / alors</td><td>so / therefore</td></tr><tr><td>parce que / car</td><td>because</td></tr><tr><td>cependant / pourtant</td><td>however / yet</td></tr></table>`,
  37: `<h2>📖 Reading comprehension strategies</h2><p>How to read efficiently and answer accurately in TCF/TEF.</p><h3>Reading approach</h3><table class="vocab-table"><tr><td>Skim first</td><td>Read title, subtitles, first sentences</td></tr><tr><td>Read questions before the text</td><td>Helps you locate answers faster</td></tr><tr><td>Scan for keywords</td><td>Numbers, proper nouns, capitalised words</td></tr></table><h3>Inferring meaning</h3><table class="vocab-table"><tr><td>Use word families</td><td>gouverner → gouvernement → gouvernemental</td></tr><tr><td>Use cognates</td><td>French/English similar words: possible, important…</td></tr><tr><td>Use context</td><td>Surrounding sentences reveal meaning</td></tr></table>`,
  38: `<h2>✍️ Written expression</h2><p>Structure your writing clearly to score well in TCF/TEF.</p><h3>Task types</h3><table class="vocab-table"><tr><td>Letter / email</td><td>Formal or informal depending on context</td></tr><tr><td>Opinion article</td><td>State a position and defend it with arguments</td></tr><tr><td>Summary</td><td>Condense information from a source text</td></tr></table><h3>Useful connectors</h3><table class="vocab-table"><tr><td>Tout d'abord / Premièrement</td><td>First of all / Firstly</td></tr><tr><td>De plus / En outre</td><td>Furthermore / Moreover</td></tr><tr><td>En revanche / Cependant</td><td>On the other hand / However</td></tr><tr><td>En conclusion / Pour conclure</td><td>In conclusion / To conclude</td></tr></table>`,
  40: `<h2>🍁 Life in Canada</h2><p>Key vocabulary about Canadian institutions for immigration and TCF/TEF preparation.</p><h3>Key institutions</h3><table class="vocab-table"><tr><td>Immigration, Réfugiés et Citoyenneté Canada (IRCC)</td><td>Federal immigration authority</td></tr><tr><td>Express Entry</td><td>Points-based immigration system</td></tr><tr><td>Résidence permanente</td><td>Permanent residence</td></tr><tr><td>La citoyenneté</td><td>Citizenship</td></tr></table><h3>Social vocabulary</h3><table class="vocab-table"><tr><td>le REER</td><td>RRSP (retirement savings plan)</td></tr><tr><td>le CLSC</td><td>Community health centre (Québec)</td></tr><tr><td>les impôts</td><td>taxes</td></tr></table>`,
  41: `<h2>📚 TCF vocabulary: society and environment</h2><p>Common themes found in TCF/TEF texts.</p><h3>Society</h3><table class="vocab-table"><tr><td>l'égalité / la diversité</td><td>equality / diversity</td></tr><tr><td>l'immigration / l'intégration</td><td>immigration / integration</td></tr><tr><td>le chômage / l'emploi</td><td>unemployment / employment</td></tr><tr><td>les droits / les devoirs</td><td>rights / duties</td></tr></table><h3>Environment</h3><table class="vocab-table"><tr><td>le réchauffement climatique</td><td>global warming</td></tr><tr><td>les énergies renouvelables</td><td>renewable energies</td></tr><tr><td>la pollution / les déchets</td><td>pollution / waste</td></tr><tr><td>le développement durable</td><td>sustainable development</td></tr></table>`,
  42: `<h2>🎓 Advanced TCF/TEF grammar</h2><p>Grammar structures that will help you stand out in TCF/TEF.</p><h3>Expressing cause and consequence</h3><table class="vocab-table"><tr><td>puisque / étant donné que</td><td>since / given that</td></tr><tr><td>par conséquent / c'est pourquoi</td><td>consequently / that's why</td></tr><tr><td>grâce à / à cause de</td><td>thanks to / because of</td></tr></table><h3>Expressing concession</h3><table class="vocab-table"><tr><td>bien que + subjonctif</td><td>although</td></tr><tr><td>même si + indicatif</td><td>even if</td></tr><tr><td>malgré + nom</td><td>despite + noun</td></tr></table>`,
  43: `<h2>🗣️ Register: formal vs informal</h2><p>French varies significantly between spoken/informal and written/formal registers.</p><h3>Key differences</h3><table class="vocab-table"><tr><th>Informal (spoken)</th><th>Formal (written)</th></tr><tr><td>T'as vu ?</td><td>As-tu vu ? / Avez-vous vu ?</td></tr><tr><td>J'sais pas.</td><td>Je ne sais pas.</td></tr><tr><td>C'est pas vrai !</td><td>Ce n'est pas vrai !</td></tr><tr><td>Y'a un problème.</td><td>Il y a un problème.</td></tr></table><h3>Formal vocabulary</h3><table class="vocab-table"><tr><td>obtenir (instead of avoir)</td><td>to obtain / get</td></tr><tr><td>nécessiter (instead of avoir besoin de)</td><td>to require</td></tr><tr><td>afin de (instead of pour)</td><td>in order to</td></tr></table>`,
  44: `<h2>📝 TCF/TEF practice tips</h2><p>Test yourself with TCF/TEF-style questions across all skills.</p><h3>Test format reminders</h3><table class="vocab-table"><tr><td>Listening</td><td>Multiple choice, true/false, matching</td></tr><tr><td>Reading</td><td>Multiple choice, gap-fill, text analysis</td></tr><tr><td>Writing</td><td>TCF Canada: three tasks. TEF Canada: two tasks</td></tr><tr><td>Speaking</td><td>TCF Canada: three tasks with an examiner. TEF Canada: two role plays</td></tr></table><h3>Exam tips</h3><table class="vocab-table"><tr><td>Manage your time</td><td>Don't spend too long on one question</td></tr><tr><td>Answer all questions</td><td>No penalty for wrong answers</td></tr><tr><td>Check your writing</td><td>Spelling, accents, agreement — 5 min at the end</td></tr></table>`,
  55: `<h2>🍁 Immigration vocabulary — Express Entry</h2><p>Key French vocabulary for Canadian federal immigration applications.</p><h3>Express Entry system</h3><table class="vocab-table"><tr><td>Entrée express</td><td>Express Entry (points-based immigration)</td></tr><tr><td>le score CRS</td><td>Comprehensive Ranking System score</td></tr><tr><td>l'invitation à présenter une demande</td><td>Invitation to Apply (ITA)</td></tr><tr><td>la résidence permanente</td><td>Permanent Residence (PR)</td></tr></table><h3>Document vocabulary</h3><table class="vocab-table"><tr><td>le passeport / le visa</td><td>passport / visa</td></tr><tr><td>le casier judiciaire</td><td>criminal record check</td></tr><tr><td>la preuve de fonds</td><td>proof of funds</td></tr><tr><td>l'évaluation des diplômes</td><td>educational credential assessment (ECA)</td></tr></table>`,
  56: `<h2>🗣️ Phonetics and pronunciation</h2><p>Master French pronunciation rules to sound more natural.</p><h3>Liaison</h3><p>When a word ending in a normally silent consonant is followed by a vowel, the consonant is pronounced:</p><table class="vocab-table"><tr><td>les_enfants → [ley-zon-fon]</td><td>the children</td></tr><tr><td>vous_avez → [voo-za-vay]</td><td>you have</td></tr></table><h3>Elision</h3><table class="vocab-table"><tr><td>le + ami → l'ami</td><td>the friend</td></tr><tr><td>je + ai → j'ai</td><td>I have</td></tr></table><h3>Key pronunciation tips</h3><table class="vocab-table"><tr><td>Final consonants are usually silent</td><td>chat [sha], grand [gron]</td></tr><tr><td>The letter H is always silent</td><td>hôtel [oh-tel]</td></tr><tr><td>U ≠ OU</td><td>tu [tü] vs tout [too]</td></tr></table>`,
  57: `<h2>📋 Formal letters</h2><p>How to write official French correspondence.</p><h3>Structure</h3><table class="vocab-table"><tr><td>Your name and address (top left)</td><td>Nom, Prénom + adresse</td></tr><tr><td>Recipient (top right)</td><td>Nom + adresse du destinataire</td></tr><tr><td>Place and date</td><td>Paris, le 9 juin 2026</td></tr><tr><td>Subject line</td><td>Objet : demande de …</td></tr></table><h3>Opening and closing formulas</h3><table class="vocab-table"><tr><td>Madame, Monsieur,</td><td>Dear Sir/Madam,</td></tr><tr><td>Je me permets de vous contacter…</td><td>I am writing to contact you…</td></tr><tr><td>Dans l'attente de votre réponse,</td><td>Awaiting your reply,</td></tr><tr><td>Veuillez agréer…mes salutations distinguées.</td><td>Yours faithfully,</td></tr></table>`,
  58: `<h2>📊 Understanding spoken French</h2><p>How to understand spoken French even when it is fast or informal.</p><h3>Common reductions</h3><table class="vocab-table"><tr><td>tu es → t'es</td><td>you are</td></tr><tr><td>il y a → y'a</td><td>there is/are</td></tr><tr><td>je ne sais pas → j'sais pas</td><td>I don't know</td></tr><tr><td>parce que → pasque</td><td>because</td></tr></table><h3>Discourse markers</h3><table class="vocab-table"><tr><td>alors / du coup</td><td>so / as a result</td></tr><tr><td>en fait / en gros</td><td>actually / basically</td></tr><tr><td>bon / eh bien</td><td>well / so then</td></tr><tr><td>quoi / hein</td><td>you know / right (fillers)</td></tr></table>`,
  59: `<h2>🏆 TCF/TEF writing tasks</h2><p>Master the two written expression tasks in TCF/TEF.</p><h3>Task 1: Short message (60–80 words)</h3><table class="vocab-table"><tr><td>Request, invitation, apology, information</td><td>Use polite formulas and clear structure</td></tr></table><h3>Task 2: Opinion text (120–150 words)</h3><table class="vocab-table"><tr><td>Introduction</td><td>State the topic and your position</td></tr><tr><td>Arguments</td><td>2–3 points with examples</td></tr><tr><td>Conclusion</td><td>Restate your position</td></tr></table><h3>Key phrases for opinions</h3><table class="vocab-table"><tr><td>Il me semble que…</td><td>It seems to me that…</td></tr><tr><td>On pourrait dire que…</td><td>One could say that…</td></tr><tr><td>D'après moi / Selon moi</td><td>According to me / In my view</td></tr></table>`,
  60: `<h2>🕐 Time and days</h2><p>Telling the time and knowing days and months are essential for daily life.</p><h3>Asking for the time</h3><table class="vocab-table"><tr><td>Quelle heure est-il ?</td><td>What time is it?</td></tr><tr><td>Il est… heure(s).</td><td>It is… o'clock.</td></tr></table><h3>Hours and minutes</h3><table class="vocab-table"><tr><td>Il est huit heures.</td><td>It is 8:00.</td></tr><tr><td>Il est midi.</td><td>It is noon.</td></tr><tr><td>Il est minuit.</td><td>It is midnight.</td></tr><tr><td>Il est huit heures et quart.</td><td>It is 8:15.</td></tr><tr><td>Il est huit heures et demie.</td><td>It is 8:30.</td></tr><tr><td>Il est neuf heures moins le quart.</td><td>It is 8:45.</td></tr></table><h3>Days and months</h3><table class="vocab-table"><tr><td>lundi · mardi · mercredi</td><td>Monday · Tuesday · Wednesday</td></tr><tr><td>jeudi · vendredi · samedi · dimanche</td><td>Thursday · Friday · Saturday · Sunday</td></tr><tr><td>janvier → décembre</td><td>January → December</td></tr></table><p>💡 Days and months are NOT capitalised in French: <em>lundi</em>, <em>janvier</em>.</p>`,
  61: `<h2>🎨 Descriptive adjectives</h2><p>French adjectives must agree in gender and number with the noun they describe.</p><h3>Masculine and feminine forms</h3><table class="vocab-table"><tr><th>Masculine</th><th>Feminine</th><th>Meaning</th></tr><tr><td>petit</td><td>petite</td><td>small</td></tr><tr><td>grand</td><td>grande</td><td>tall / big</td></tr><tr><td>beau</td><td>belle</td><td>beautiful</td></tr><tr><td>nouveau</td><td>nouvelle</td><td>new</td></tr><tr><td>vieux</td><td>vieille</td><td>old</td></tr><tr><td>heureux</td><td>heureuse</td><td>happy</td></tr></table><h3>Plural: add -s</h3><table class="vocab-table"><tr><td>un chat noir → des chats noirs</td><td>black cat → black cats</td></tr></table><p>Short BAGS adjectives go <strong>before</strong> the noun: <em>un beau jardin</em>, <em>une petite maison</em>.</p>`,
  62: `<h2>🔄 Reflexive verbs</h2><p>Reflexive verbs are accompanied by a reflexive pronoun (me, te, se, nous, vous, se). They often describe actions done to oneself.</p><h3>Conjugating "se lever" (to get up) — present</h3><table class="vocab-table"><tr><td>je me lève</td><td>I get up</td></tr><tr><td>tu te lèves</td><td>you get up</td></tr><tr><td>il/elle se lève</td><td>he/she gets up</td></tr><tr><td>nous nous levons</td><td>we get up</td></tr><tr><td>vous vous levez</td><td>you get up</td></tr><tr><td>ils/elles se lèvent</td><td>they get up</td></tr></table><h3>Common reflexive verbs</h3><table class="vocab-table"><tr><td>s'appeler</td><td>to be called</td></tr><tr><td>se coucher</td><td>to go to bed</td></tr><tr><td>se laver</td><td>to wash (oneself)</td></tr><tr><td>s'habiller</td><td>to get dressed</td></tr></table><h3>In the passé composé</h3><table class="vocab-table"><tr><td>Je me suis levé(e).</td><td>I got up.</td></tr><tr><td>Elle s'est couchée.</td><td>She went to bed.</td></tr></table><p>💡 The past participle agrees with the subject!</p>`,
  63: `<h2>⚡ Adverbs</h2><p>Adverbs modify verbs, adjectives or other adverbs. They are <strong>invariable</strong> (no gender/number agreement).</p><h3>Forming adverbs with -ment</h3><table class="vocab-table"><tr><th>Masc. adj.</th><th>Adverb</th><th>Meaning</th></tr><tr><td>lent → lente</td><td>lentement</td><td>slowly</td></tr><tr><td>rapide → rapide</td><td>rapidement</td><td>quickly</td></tr><tr><td>heureux → heureuse</td><td>heureusement</td><td>fortunately</td></tr></table><h3>Key adverbs to memorise</h3><table class="vocab-table"><tr><td>bien / mal</td><td>well / badly</td></tr><tr><td>très / beaucoup</td><td>very / a lot</td></tr><tr><td>souvent / toujours / jamais</td><td>often / always / never</td></tr><tr><td>déjà / encore / vite</td><td>already / still-again / fast</td></tr></table><h3>Position</h3><table class="vocab-table"><tr><td>Elle parle bien français.</td><td>She speaks French well.</td></tr><tr><td>J'ai bien dormi.</td><td>I slept well.</td></tr></table>`,
  64: `<h2>💪 Pouvoir, Vouloir, Devoir</h2><p>These three essential modal verbs express ability, desire and obligation.</p><h3>POUVOIR — can / to be able to</h3><table class="vocab-table"><tr><td>je peux / tu peux</td><td>I can / you can</td></tr><tr><td>il peut / nous pouvons</td><td>he can / we can</td></tr><tr><td>vous pouvez / ils peuvent</td><td>you can / they can</td></tr></table><h3>VOULOIR — to want</h3><table class="vocab-table"><tr><td>je veux / tu veux</td><td>I want / you want</td></tr><tr><td>il veut / nous voulons</td><td>he wants / we want</td></tr><tr><td>vous voulez / ils veulent</td><td>you want / they want</td></tr></table><p>💡 For politeness use the conditional: <em>Je <strong>voudrais</strong> un café.</em></p><h3>DEVOIR — must / to have to</h3><table class="vocab-table"><tr><td>je dois / tu dois</td><td>I must / you must</td></tr><tr><td>il doit / nous devons</td><td>he must / we must</td></tr><tr><td>vous devez / ils doivent</td><td>you must / they must</td></tr></table>`,

  50:`<h2>🔄 The Passive Voice</h2>
<p>The passive voice emphasizes the object of the action rather than its author.</p>
<h3>Formation: Subject + être (conjugated) + past participle + par + agent</h3>
<table class="vocab-table">
<tr><th>Active</th><th>Passive</th></tr>
<tr><td>Le chef prépare le repas.</td><td>Le repas <strong>est préparé</strong> par le chef. (The meal is prepared by the chef.)</td></tr>
<tr><td>La police a arrêté le suspect.</td><td>Le suspect <strong>a été arrêté</strong> par la police. (The suspect was arrested.)</td></tr>
<tr><td>On construira un pont.</td><td>Un pont <strong>sera construit</strong>. (A bridge will be built.)</td></tr>
</table>
<h3>Past participle agreement</h3>
<p>The past participle agrees with the <strong>subject</strong> of the passive sentence.</p>
<div class="example-box">Les lettres <strong>ont été écrites</strong> par Marie. / La maison <strong>sera vendue</strong> demain.</div>
<div class="tip-box"><strong>💡 Tip:</strong> In spoken French, "on" constructions are often preferred: <em>On a volé la voiture</em> instead of <em>La voiture a été volée</em>.</div>`,
  51:`<h2>🌿 Present Participle & Gerund</h2>
<h3>Present Participle</h3>
<p>Take the <strong>nous</strong> present form, replace <em>-ons</em> with <em>-ant</em></p>
<table class="vocab-table">
<tr><td>parler → parlons</td><td>→ <strong>parlant</strong> (speaking)</td></tr>
<tr><td>finir → finissons</td><td>→ <strong>finissant</strong> (finishing)</td></tr>
<tr><td>être (irreg.)</td><td>→ <strong>étant</strong> (being)</td></tr>
<tr><td>avoir (irreg.)</td><td>→ <strong>ayant</strong> (having)</td></tr>
<tr><td>savoir (irreg.)</td><td>→ <strong>sachant</strong> (knowing)</td></tr>
</table>
<p>The present participle is <strong>invariable</strong> — it never agrees with the noun.</p>
<h3>The Gerund: en + present participle</h3>
<table class="vocab-table">
<tr><td>Simultaneous action</td><td>Il écoute de la musique <strong>en travaillant</strong>. (while working)</td></tr>
<tr><td>Manner</td><td>Elle a appris le français <strong>en regardant</strong> des films. (by watching)</td></tr>
<tr><td>Condition</td><td><strong>En partant</strong> tôt, tu éviteras les bouchons. (By leaving early…)</td></tr>
</table>
<div class="tip-box"><strong>💡 Key difference:</strong> Present participle qualifies a noun (<em>un enfant souriant</em> = a smiling child), the gerund tells how/when an action happens (<em>en souriant</em> = while smiling).</div>`,
  52:`<h2>⏮️ The Pluperfect (Past Perfect)</h2>
<p>The pluperfect expresses an action that happened <strong>before another past action</strong>.</p>
<h3>Formation: avoir/être at imperfect + past participle</h3>
<table class="vocab-table">
<tr><th>With avoir</th><th>With être</th></tr>
<tr><td>j'avais mangé (I had eaten)</td><td>j'étais parti(e) (I had left)</td></tr>
<tr><td>tu avais fini (you had finished)</td><td>tu étais arrivé(e) (you had arrived)</td></tr>
<tr><td>il avait parlé (he had spoken)</td><td>elle était sortie (she had gone out)</td></tr>
<tr><td>nous avions vu (we had seen)</td><td>nous étions allé(e)s (we had gone)</td></tr>
</table>
<h3>Uses</h3>
<table class="vocab-table">
<tr><td>Prior past action</td><td>Quand je suis arrivé, elle <strong>était déjà partie</strong>. (She had already left.)</td></tr>
<tr><td>Cause of a past event</td><td>Il était fatigué car il <strong>avait travaillé</strong> toute la nuit.</td></tr>
<tr><td>Impossible past condition</td><td>Si j'<strong>avais su</strong>, je serais venu. (If I had known, I would have come.)</td></tr>
<tr><td>Reported speech</td><td>Il a dit qu'il <strong>avait vu</strong> le film. (He said he had seen the film.)</td></tr>
</table>
<div class="tip-box"><strong>💡 Memory tip:</strong> Pluperfect = furthest back → passé composé → present (moving forward in time).</div>`,
  53:`<h2>🎭 Language Registers</h2>
<p>French has three main registers depending on the communication context.</p>
<table class="vocab-table">
<tr><th>Register</th><th>Context</th><th>Example</th></tr>
<tr><td><strong>Formal (soutenu)</strong></td><td>Official writing, speeches</td><td><em>Je ne puis vous répondre dans l'immédiat.</em></td></tr>
<tr><td><strong>Standard (courant)</strong></td><td>Normal conversation, press</td><td><em>Je ne peux pas vous répondre maintenant.</em></td></tr>
<tr><td><strong>Informal (familier)</strong></td><td>Friends, family, texting</td><td><em>Je peux pas te répondre là.</em></td></tr>
</table>
<h3>Vocabulary comparison</h3>
<table class="vocab-table">
<tr><th>Formal</th><th>Standard</th><th>Informal</th></tr>
<tr><td>De nombreuses personnes</td><td>Beaucoup de gens</td><td>Plein de monde</td></tr>
<tr><td>Automobile</td><td>Voiture</td><td>Bagnole / Caisse (old car)</td></tr>
<tr><td>De l'argent</td><td>De l'argent</td><td>Du fric / de la thune (dough)</td></tr>
<tr><td>Un enfant</td><td>Un gamin</td><td>Un gosse / un môme (kid)</td></tr>
</table>
<h3>Negation across registers</h3>
<table class="vocab-table">
<tr><td>Formal/Standard</td><td>Je <strong>ne</strong> veux <strong>pas</strong> partir.</td></tr>
<tr><td>Informal</td><td>Je veux <strong>pas</strong> partir. (<em>ne</em> often dropped)</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> For TCF/TEF and professional settings, use standard or formal register. Informal register is for casual exchanges only.</div>`,
  54:`<h2>📖 The Passé Simple (Literary Past)</h2>
<p>The passé simple is used in <strong>literary, historical and formal written texts</strong>. It is never used in everyday speech.</p>
<h3>-ER verbs</h3>
<table class="vocab-table">
<tr><td>je parlai (I spoke)</td><td>nous parlâmes</td></tr>
<tr><td>tu parlas</td><td>vous parlâtes</td></tr>
<tr><td>il/elle parla</td><td>ils/elles parlèrent</td></tr>
</table>
<h3>-IR / -RE verbs</h3>
<table class="vocab-table">
<tr><td>je finis / je pris</td><td>nous finîmes / nous prîmes</td></tr>
<tr><td>tu finis / tu pris</td><td>vous finîtes / vous prîtes</td></tr>
<tr><td>il finit / il prit</td><td>ils finirent / ils prirent</td></tr>
</table>
<h3>Common irregular verbs</h3>
<table class="vocab-table">
<tr><td>être</td><td>je fus, tu fus, il fut, nous fûmes, ils furent (was/were)</td></tr>
<tr><td>avoir</td><td>j'eus, tu eus, il eut, nous eûmes, ils eurent (had)</td></tr>
<tr><td>faire</td><td>je fis, tu fis, il fit, nous fîmes, ils firent (did/made)</td></tr>
<tr><td>venir</td><td>je vins, tu vins, il vint, nous vînmes, ils vinrent (came)</td></tr>
</table>
<div class="tip-box"><strong>💡 Remember:</strong> You'll see the passé simple in novels and history books. In everyday spoken French, always use the passé composé instead.</div>`,
  45: `<h2>🌀 The Present Subjunctive</h2>
<p>The subjunctive is a verb mood used after expressions of will, doubt, emotion or obligation.</p>
<h3>Formation</h3>
<p>Take the ils/elles form, drop -ent, add: -e, -es, -e, -ions, -iez, -ent</p>
<table class="vocab-table">
<tr><td>parler → ils parlent</td><td>que je parle, que tu parles…</td></tr>
<tr><td>finir → ils finissent</td><td>que je finisse, que tu finisses…</td></tr>
<tr><td>être (irreg.)</td><td>que je sois, que tu sois, qu'il soit…</td></tr>
<tr><td>avoir (irreg.)</td><td>que j'aie, que tu aies, qu'il ait…</td></tr>
<tr><td>aller (irreg.)</td><td>que j'aille, que tu ailles, qu'il aille…</td></tr>
</table>
<h3>When to use it?</h3>
<table class="vocab-table">
<tr><td>Will / desire</td><td>Je veux que tu <strong>viennes</strong>. (I want you to come.)</td></tr>
<tr><td>Doubt</td><td>Je doute qu'il <strong>soit</strong> là. (I doubt he is there.)</td></tr>
<tr><td>Emotion</td><td>Je suis content que tu <strong>aies</strong> réussi. (I'm glad you succeeded.)</td></tr>
<tr><td>Obligation</td><td>Il faut que vous <strong>partiez</strong>. (You must leave.)</td></tr>
<tr><td>Conjunctions</td><td>bien que (although), pour que (so that), avant que (before)…</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Subjunctive requires a different subject in the subordinate clause. Same subject → infinitive: <em>Je veux <strong>partir</strong></em>.</div>`,

  46: `<h2>🔮 The Conditional</h2>
<p>The conditional expresses hypothetical actions, wishes and is used for politeness.</p>
<h3>Formation — Present conditional</h3>
<p>Infinitive + imperfect endings: -ais, -ais, -ait, -ions, -iez, -aient</p>
<table class="vocab-table">
<tr><td>parler</td><td>je parlerais, tu parlerais, il parlerait…</td></tr>
<tr><td>avoir (irreg.)</td><td>j'aurais, tu aurais, il aurait…</td></tr>
<tr><td>être (irreg.)</td><td>je serais, tu serais, il serait…</td></tr>
<tr><td>aller (irreg.)</td><td>j'irais, tu irais, il irait…</td></tr>
</table>
<h3>Uses</h3>
<table class="vocab-table">
<tr><td>Politeness</td><td>Je <strong>voudrais</strong> un café. (I would like a coffee.)</td></tr>
<tr><td>Hypothesis (si + imperfect)</td><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td></tr>
<tr><td>Wish</td><td>J'<strong>aimerais</strong> vivre à Paris.</td></tr>
<tr><td>Unconfirmed info</td><td>Il <strong>serait</strong> malade. (He is reportedly ill.)</td></tr>
</table>
<div class="tip-box"><strong>💡 Rule:</strong> Never "si + conditional" — the "si" clause always takes imperfect or pluperfect.</div>`,

  47: `<h2>💬 Reported Speech</h2>
<p>Reported speech allows you to report someone's words without quoting them directly.</p>
<h3>Main transformations</h3>
<table class="vocab-table">
<tr><td>Direct speech</td><td>Reported speech</td></tr>
<tr><td>"I am tired."</td><td>He says he <strong>is</strong> tired.</td></tr>
<tr><td>"I ate."</td><td>He says he <strong>had eaten</strong>.</td></tr>
<tr><td>"I will eat."</td><td>He says he <strong>would eat</strong>.</td></tr>
<tr><td>"Eat!"</td><td>He tells him <strong>to eat</strong>.</td></tr>
</table>
<h3>Tense backshift (introductory verb in past)</h3>
<table class="vocab-table">
<tr><td>Present → Imperfect</td><td>"Je travaille" → il disait qu'il <strong>travaillait</strong></td></tr>
<tr><td>Perfect → Pluperfect</td><td>"J'ai fini" → il disait qu'il <strong>avait fini</strong></td></tr>
<tr><td>Future → Conditional</td><td>"Je viendrai" → il disait qu'il <strong>viendrait</strong></td></tr>
</table>`,

  48: `<h2>🔗 Relative Pronouns</h2>
<p>Relative pronouns link two clauses by replacing a noun.</p>
<h3>Simple pronouns</h3>
<table class="vocab-table">
<tr><td><strong>qui</strong></td><td>subject</td><td>The man <strong>who</strong> is speaking is my father.</td></tr>
<tr><td><strong>que/qu'</strong></td><td>direct object</td><td>The book <strong>that</strong> I'm reading is fascinating.</td></tr>
<tr><td><strong>dont</strong></td><td>complement with "de"</td><td>The subject <strong>of which</strong> I speak is complex.</td></tr>
<tr><td><strong>où</strong></td><td>place / time</td><td>The city <strong>where</strong> I live is beautiful.</td></tr>
</table>
<h3>Compound pronouns</h3>
<p>Used after a preposition: lequel, laquelle, lesquels, lesquelles</p>
<table class="vocab-table">
<tr><td>La table <strong>sur laquelle</strong> je travaille</td><td>the table on which I work</td></tr>
<tr><td>Les amis <strong>auxquels</strong> je pense</td><td>à + lesquels = auxquels</td></tr>
</table>`,

  49: `<h2>⏱️ Sequence of Tenses</h2>
<p>The sequence of tenses governs tense choice in subordinate clauses based on the main clause tense.</p>
<h3>"Si" clauses (hypotheses)</h3>
<table class="vocab-table">
<tr><td>Si + present</td><td>→ future or imperative</td><td>If it's nice, <strong>we will go out</strong>.</td></tr>
<tr><td>Si + imperfect</td><td>→ present conditional</td><td>If it were nice, <strong>we would go out</strong>.</td></tr>
<tr><td>Si + pluperfect</td><td>→ past conditional</td><td>If it had been nice, <strong>we would have gone out</strong>.</td></tr>
</table>
<h3>In subordinate clauses (main verb in the past)</h3>
<table class="vocab-table">
<tr><td>Simultaneous action</td><td>→ imperfect</td><td>He said he <strong>was</strong> tired.</td></tr>
<tr><td>Prior action</td><td>→ pluperfect</td><td>He said he <strong>had finished</strong>.</td></tr>
<tr><td>Subsequent action</td><td>→ conditional</td><td>He said he <strong>would come</strong>.</td></tr>
</table>
<h3>Literary tenses</h3>
<table class="vocab-table">
<tr><td>Passé simple</td><td>Literary past narrative: He <strong>arrived</strong> at midnight.</td></tr>
<tr><td>Imperfect subjunctive</td><td>Classical literature: Although it <strong>were</strong> late…</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> In everyday speech, use passé composé, imperfect and conditional. The passé simple is reserved for literary writing.</div>`,

  81: `<h2>✉️ Written expression — Task 1: the message</h2>
<p>Task 1 is the shortest and most approachable of the three. You write a message to someone you know: an email, a note, a few lines. <strong>60 to 120 words</strong>, roughly <strong>15 minutes</strong> out of the 60 you get for the whole paper.</p>

<h3>1. What the examiner is looking for</h3>
<table class="vocab-table">
<tr><th>Criterion</th><th>What it actually means</th></tr>
<tr><td>Following the instructions</td><td>You answer EVERY point asked, without missing one</td></tr>
<tr><td>Addressing the right person</td><td>Right reader, right level of formality</td></tr>
<tr><td>Coherence</td><td>Sentences flow; it is clear on first reading</td></tr>
<tr><td>Language accuracy</td><td>Grammar, agreement, verb forms, spelling</td></tr>
</table>
<div class="tip-box"><strong>💡 The habit that saves you:</strong> before writing, underline every element of the prompt. If you are asked to invite, to explain and to suggest a date, that is three points. Missing one costs more than a grammar mistake.</div>

<h3>2. The four-block structure</h3>
<table class="vocab-table">
<tr><th>Block</th><th>Content</th><th>Length</th></tr>
<tr><td>Greeting</td><td>Bonjour + first name, or Cher / Chère</td><td>1 line</td></tr>
<tr><td>Reason for writing</td><td>Why you are writing</td><td>1–2 sentences</td></tr>
<tr><td>Body</td><td>The points the prompt asked for</td><td>3–5 sentences</td></tr>
<tr><td>Closing</td><td>Sign-off + first name</td><td>1–2 lines</td></tr>
</table>

<h3>3. Phrases worth memorising</h3>
<table class="vocab-table">
<tr><th>Function</th><th>French</th></tr>
<tr><td>Open (informal)</td><td>Salut Marc, j'espère que tu vas bien.</td></tr>
<tr><td>Open (formal)</td><td>Bonjour Madame Dubois, j'espère que vous allez bien.</td></tr>
<tr><td>State your reason</td><td>Je t'écris pour… / Je vous écris au sujet de…</td></tr>
<tr><td>Invite</td><td>Ça te dirait de… ? / Je serais ravi(e) de vous compter parmi nous.</td></tr>
<tr><td>Suggest</td><td>Que dirais-tu de… ? / Je te propose de…</td></tr>
<tr><td>Apologise</td><td>Je suis vraiment désolé(e) de… / Je te prie de m'excuser pour…</td></tr>
<tr><td>Ask for a reply</td><td>Dis-moi ce que tu en penses. / Merci de me tenir informé(e).</td></tr>
<tr><td>Close (informal)</td><td>À bientôt ! / Bises,</td></tr>
<tr><td>Close (formal)</td><td>Cordialement, / Bien à vous,</td></tr>
</table>

<h3>4. Worked example (98 words)</h3>
<p><em>Prompt: you cannot attend your friend Karim's birthday. Write to apologise, explain why, and suggest meeting another day.</em></p>
<div class="tip-box">Salut Karim,<br><br>
Je suis vraiment désolé, mais je ne pourrai pas venir à ton anniversaire samedi. Mon frère arrive de Montréal ce week-end et je dois aller le chercher à l'aéroport en fin d'après-midi. Je m'en veux beaucoup, parce que j'attendais cette soirée depuis des semaines.<br><br>
Est-ce qu'on pourrait se voir le week-end suivant ? Je t'invite au restaurant, c'est moi qui offre. Dis-moi quel jour t'arrange.<br><br>
Encore désolé, et passe une excellente soirée !<br><br>
À très vite,<br>Thomas</div>
<p>Notice: all three points are dealt with, in order, each in its own paragraph.</p>

<h3>5. The mistakes that cost the most</h3>
<table class="vocab-table">
<tr><th>Mistake</th><th>Consequence</th></tr>
<tr><td>Missing a point of the prompt</td><td>The worst one: the task counts as incomplete</td></tr>
<tr><td>Writing fewer than 60 words</td><td>Automatic penalty</td></tr>
<tr><td>Mixing tu and vous</td><td>Penalised as an inconsistency</td></tr>
<tr><td>Copying the prompt into your text</td><td>Those words do not count and waste your time</td></tr>
<tr><td>Writing 200 words</td><td>Penalty, and mechanically more mistakes</td></tr>
</table>
<div class="tip-box"><strong>💡 Timing:</strong> 2 minutes to read and underline, 10 to write, 3 to check. When checking, look for three things only: subject-verb agreement, feminine and plural agreement, and past tenses.</div>`,
  82: `<h2>📝 Written expression — Task 2: the article or account</h2>
<p>Here you are no longer writing to a friend but to an audience: readers of a blog, a community newsletter, a forum. You tell a story and give your opinion. <strong>120 to 150 words</strong>, about <strong>20 minutes</strong>.</p>

<h3>1. How it differs from task 1</h3>
<table class="vocab-table">
<tr><th></th><th>Task 1</th><th>Task 2</th></tr>
<tr><td>Reader</td><td>Someone you know</td><td>A wide audience</td></tr>
<tr><td>Register</td><td>Often informal</td><td>Neutral, never slangy</td></tr>
<tr><td>Purpose</td><td>Inform, invite, apologise</td><td>Narrate and comment</td></tr>
<tr><td>Length</td><td>60–120 words</td><td>120–150 words</td></tr>
</table>
<div class="tip-box"><strong>💡 Classic trap:</strong> writing « Salut les amis ! » in a blog article. The expected tone is neutral: « Bonjour à tous » or a direct entry into the subject.</div>

<h3>2. The three-part structure</h3>
<table class="vocab-table">
<tr><th>Part</th><th>Role</th><th>Words</th></tr>
<tr><td>Title + hook</td><td>Set the topic, make the reader want to continue</td><td>15–25</td></tr>
<tr><td>The account</td><td>What happened: where, when, with whom, what</td><td>60–80</td></tr>
<tr><td>The comment</td><td>What you thought, what you take away</td><td>40–50</td></tr>
</table>

<h3>3. Past tenses — the real test</h3>
<p>This is the task where the passé composé / imparfait balance is watched most closely.</p>
<table class="vocab-table">
<tr><th>Tense</th><th>Use</th><th>Example</th></tr>
<tr><td>Passé composé</td><td>Actions that move the story forward</td><td>Je suis arrivé, j'ai visité, nous avons décidé</td></tr>
<tr><td>Imparfait</td><td>Background, habits, states</td><td>Il faisait beau, les gens souriaient, j'étais fatigué</td></tr>
<tr><td>Plus-que-parfait</td><td>Something earlier than the story</td><td>Je n'avais jamais vu une telle foule</td></tr>
</table>

<h3>4. Essential connectors</h3>
<table class="vocab-table">
<tr><th>Function</th><th>Connectors</th></tr>
<tr><td>Sequence</td><td>D'abord, ensuite, puis, enfin</td></tr>
<tr><td>Add</td><td>De plus, par ailleurs, en outre</td></tr>
<tr><td>Contrast</td><td>Cependant, en revanche, pourtant</td></tr>
<tr><td>Explain</td><td>En effet, car, c'est pourquoi</td></tr>
<tr><td>Conclude</td><td>En somme, pour conclure, au final</td></tr>
</table>

<h3>5. Worked example (141 words)</h3>
<p><em>Prompt: on your association's blog, describe a recent outing and give your opinion.</em></p>
<div class="tip-box"><strong>Une journée au marché de Jean-Talon</strong><br><br>
Samedi dernier, notre association a organisé une visite du marché Jean-Talon, à Montréal. Nous étions une quinzaine et il faisait un temps magnifique.<br><br>
D'abord, un producteur nous a expliqué comment il cultivait ses légumes sans pesticides. Ensuite, nous avons goûté des fromages québécois que je ne connaissais pas du tout. Enfin, nous avons partagé un repas préparé avec ce que chacun avait acheté.<br><br>
Ce qui m'a le plus marqué, c'est la générosité des commerçants : ils prenaient le temps de répondre, même quand le marché était plein. En revanche, les prix restent élevés pour un budget étudiant.<br><br>
En somme, une excellente journée. Je recommande vivement cette sortie à ceux qui veulent découvrir la ville autrement.</div>

<h3>6. Targeted proofreading</h3>
<div class="tip-box"><strong>💡 In 4 minutes, check in this order:</strong> 1) do past participles with <em>être</em> agree? 2) is every « que » followed by the right mood? 3) do adjectives agree with their nouns? 4) have you used at least four different connectors?</div>`,
  83: `<h2>⚖️ Written expression — Task 3: compare and argue</h2>
<p>This is the task that separates candidates. You are given two short documents defending different positions on a social issue. You must first summarise them without taking sides, then give your own view. <strong>120 to 180 words</strong>, about <strong>25 minutes</strong>.</p>

<h3>1. Two parts, two lengths</h3>
<table class="vocab-table">
<tr><th>Part</th><th>Content</th><th>Words</th></tr>
<tr><td>Part 1 — the summary</td><td>Both viewpoints, presented objectively</td><td>40 to 60</td></tr>
<tr><td>Part 2 — your opinion</td><td>Your position, backed by arguments and examples</td><td>80 to 120</td></tr>
</table>
<div class="tip-box"><strong>💡 Mistake number one:</strong> giving your opinion in part 1. While you are summarising, you are invisible: no « je pense », no judgement adjectives. Your voice appears only in part 2.</div>

<h3>2. Part 1: phrasing that removes your voice</h3>
<table class="vocab-table">
<tr><th>Function</th><th>French phrasing</th></tr>
<tr><td>Introduce the topic</td><td>Les deux documents abordent la question de…</td></tr>
<tr><td>Present the first</td><td>Le premier document défend l'idée que… / soutient que…</td></tr>
<tr><td>Present the second</td><td>Le second, au contraire, estime que… / met en avant…</td></tr>
<tr><td>Mark the contrast</td><td>Alors que… / tandis que… / à l'inverse…</td></tr>
</table>

<h3>3. Part 2: the argument structure</h3>
<table class="vocab-table">
<tr><th>Step</th><th>Role</th><th>Opening phrase</th></tr>
<tr><td>Position</td><td>State your side clearly</td><td>Pour ma part, je partage l'avis du second document.</td></tr>
<tr><td>Argument 1</td><td>Your main reason</td><td>Tout d'abord, il me semble que…</td></tr>
<tr><td>Example</td><td>A concrete fact, lived or observed</td><td>Par exemple, dans ma ville…</td></tr>
<tr><td>Argument 2</td><td>A further reason</td><td>De plus, on ne peut ignorer que…</td></tr>
<tr><td>Concession</td><td>Acknowledge the other side, then return</td><td>Certes… mais / Il est vrai que… néanmoins</td></tr>
<tr><td>Conclusion</td><td>One sentence, no repetition</td><td>C'est pourquoi je reste convaincu que…</td></tr>
</table>
<div class="tip-box"><strong>💡 The concession is what raises your score.</strong> A B2 candidate acknowledges that the opposing view is partly valid before moving beyond it. « Certes, cela coûte cher, mais le coût de l'inaction serait bien supérieur. »</div>

<h3>4. Worked example (166 words)</h3>
<p><em>Topic: should public transport be free?</em></p>
<div class="tip-box"><strong>Partie 1</strong><br>
Les deux documents s'interrogent sur la gratuité des transports en commun. Le premier la défend au nom de l'écologie et de la justice sociale, estimant qu'elle réduirait la circulation automobile. Le second, à l'inverse, met en avant son coût pour les finances publiques et le risque d'une dégradation du service.<br><br>
<strong>Partie 2</strong><br>
Pour ma part, je partage plutôt la position du second document. Tout d'abord, un réseau gratuit mais saturé et mal entretenu ne convaincra personne d'abandonner sa voiture : c'est la qualité, non le prix, qui décide. Par exemple, dans ma ville, la fréquentation a augmenté quand les bus sont passés à toutes les dix minutes, pas quand les tarifs ont baissé. De plus, l'argent des billets finance directement l'entretien du matériel.<br><br>
Certes, la gratuité aiderait réellement les ménages les plus modestes. Mais un tarif social ciblé atteindrait le même objectif sans priver le réseau de ses ressources. C'est pourquoi je préfère un service payant, fiable et accessible.</div>

<h3>5. Managing the 25 minutes</h3>
<table class="vocab-table">
<tr><th>Time</th><th>What you do</th></tr>
<tr><td>4 min</td><td>Read both documents, note each main idea in 5 words</td></tr>
<tr><td>3 min</td><td>Pick your side, list two arguments + one example</td></tr>
<tr><td>14 min</td><td>Write both parts</td></tr>
<tr><td>4 min</td><td>Proofread: agreement, mood after « que », count the words</td></tr>
</table>`,
  84: `<h2>🎤 Speaking — the three tasks in detail</h2>
<p>The test lasts <strong>12 minutes</strong> face to face with an examiner. Three tasks, three very different skills. Many candidates lose marks simply because they do not know what is expected at each stage.</p>

<h3>1. Overview</h3>
<table class="vocab-table">
<tr><th>Task</th><th>Duration</th><th>Preparation</th><th>What is assessed</th></tr>
<tr><td>1 — Guided interview</td><td>2 min</td><td>None</td><td>Interacting with a stranger</td></tr>
<tr><td>2 — Interactive exercise</td><td>5 min 30</td><td>2 min</td><td>Obtaining information</td></tr>
<tr><td>3 — Point of view</td><td>4 min 30</td><td>None</td><td>Speaking continuously and convincingly</td></tr>
</table>

<h3>2. Task 1 — the guided interview</h3>
<p>The examiner asks simple questions about you: your job, your studies, your city, your hobbies. There is no preparation, and that is deliberate: spontaneity is being tested.</p>
<table class="vocab-table">
<tr><th>Do</th><th>Avoid</th></tr>
<tr><td>Develop each answer over 2–3 sentences</td><td>Answering « Oui » or « J'aime bien »</td></tr>
<tr><td>Give one concrete detail</td><td>Reciting a memorised introduction</td></tr>
<tr><td>Bounce back: « Et vous, vous connaissez ? »</td><td>Passively waiting for the next question</td></tr>
</table>
<div class="tip-box"><strong>💡 The three-sentence rule:</strong> to « Que faites-vous dans la vie ? », do not answer « Je suis infirmier ». Say: « Je suis infirmier dans un hôpital public depuis quatre ans. Je travaille surtout de nuit, aux urgences. C'est fatigant, mais je ne me vois pas faire autre chose. »</div>

<h3>3. Task 2 — the interactive exercise</h3>
<p>You are given a situation: enrolling on a course, renting a flat, organising a trip. You get 2 minutes to prepare, then you must <strong>ask the examiner questions</strong> to obtain the information you are missing.</p>
<table class="vocab-table">
<tr><th>Question type</th><th>French phrasing</th></tr>
<tr><td>Open</td><td>Pourriez-vous me dire comment… ?</td></tr>
<tr><td>About price</td><td>Quel est le tarif ? Y a-t-il des frais supplémentaires ?</td></tr>
<tr><td>About conditions</td><td>Quelles sont les démarches à suivre ?</td></tr>
<tr><td>Check understanding</td><td>Si je comprends bien, il faut… ?</td></tr>
<tr><td>Move on</td><td>D'accord. Et en ce qui concerne… ?</td></tr>
</table>
<div class="tip-box"><strong>💡 During the 2 preparation minutes, write five questions.</strong> It is the only moment in the test when you may write anything. A candidate who asks five precise questions scores far better than one who asks two and falls silent.</div>

<h3>4. Task 3 — expressing a point of view</h3>
<p>You are given a social topic and speak alone, without preparation, for about 4 minutes 30. It is the most feared task, and also the most trainable, because the plan never changes.</p>
<table class="vocab-table">
<tr><th>Step</th><th>Time</th><th>Opening phrase</th></tr>
<tr><td>Reframe the topic</td><td>20 s</td><td>Le sujet nous invite à réfléchir à…</td></tr>
<tr><td>State your position</td><td>15 s</td><td>Selon moi, … et je vais expliquer pourquoi.</td></tr>
<tr><td>Argument 1 + example</td><td>1 min 15</td><td>Premièrement, … Je pense notamment à…</td></tr>
<tr><td>Argument 2 + example</td><td>1 min 15</td><td>Deuxièmement, … Prenons le cas de…</td></tr>
<tr><td>Concession</td><td>45 s</td><td>Bien sûr, on pourrait objecter que… Cependant…</td></tr>
<tr><td>Conclusion</td><td>30 s</td><td>En définitive, je dirais que…</td></tr>
</table>

<h3>5. What actually gains marks</h3>
<table class="vocab-table">
<tr><th>Behaviour</th><th>Effect</th></tr>
<tr><td>Speaking slowly and clearly</td><td>Better impression than speaking fast with errors</td></tr>
<tr><td>Correcting yourself calmly</td><td>« Pardon, je voulais dire… » is valued, not penalised</td></tr>
<tr><td>Using connectors out loud</td><td>Audible structure: d'une part, en revanche, en définitive</td></tr>
<tr><td>Using all the time given</td><td>Stopping at 2 minutes out of 4:30 caps your score</td></tr>
</table>
<div class="tip-box"><strong>💡 Silence is your only real enemy.</strong> If a word escapes you, work around it instead of freezing: « je ne trouve pas le mot exact, mais c'est l'endroit où l'on va pour… ». That ability to rephrase is an assessed skill, not an admission of weakness.</div>`,
};

const PASSAGES = {
  'ce1': `<h4>Texte 1 — Annonce</h4>
<p><b>Studio meublé — Villeurbanne (69)</b><br>
26 m², 3<sup>e</sup> étage sans ascenseur, très lumineux. Cuisine équipée, salle d'eau refaite en 2024.
Charges comprises : eau, chauffage collectif, entretien des parties communes.<br>
<b>Loyer : 545 € charges comprises.</b> Dépôt de garantie : un mois de loyer hors charges.<br>
Disponible à partir du 1<sup>er</sup> octobre. Dossier avec garant exigé.
Visites uniquement le samedi matin, sur rendez-vous. Pas d'animaux.</p>`,
  'ce2': `<h4>Texte 2 — Note affichée dans un immeuble</h4>
<p><b>AVIS AUX RÉSIDENTS</b></p>
<p>Des travaux de réfection de la toiture débuteront le lundi 6 octobre et dureront environ trois semaines.
Pendant toute la durée du chantier, l'accès à la cour intérieure sera interdit et les places de
stationnement n° 1 à 8 seront neutralisées. Les véhicules devront être déplacés avant le dimanche 5 octobre au soir ;
passé ce délai, ils seront enlevés aux frais de leur propriétaire.</p>
<p>Les nuisances sonores auront lieu du lundi au vendredi, de 8 h à 17 h. Aucun travail ne sera effectué le week-end.
Nous vous remercions de votre compréhension.</p>
<p><i>Le syndic</i></p>`,
  'ce3': `<h4>Texte 3 — Courriel</h4>
<p>Objet : Suite à votre candidature — poste de chargé de clientèle</p>
<p>Madame,</p>
<p>Nous avons bien reçu votre candidature et nous vous remercions de l'intérêt que vous portez à notre entreprise.
Votre profil a retenu notre attention, en particulier votre expérience dans le secteur bancaire.</p>
<p>Toutefois, le poste que vous visiez a été pourvu en interne la semaine dernière. Nous nous permettons
néanmoins de vous proposer un entretien pour un poste similaire qui s'ouvrira en novembre, dans notre
agence de Rennes. Il s'agit d'un contrat à durée indéterminée, à temps plein.</p>
<p>Si cette proposition vous intéresse, merci de nous le faire savoir avant le 20 septembre, en nous
indiquant vos disponibilités. Dans le cas contraire, nous conserverons votre dossier pendant un an.</p>
<p>Veuillez agréer, Madame, l'expression de nos salutations distinguées.</p>
<p>C. Berthier — Service des ressources humaines</p>`,
  'ce4': `<h4>Texte 4 — Article</h4>
<p><b>La voiture recule, mais pas partout</b></p>
<p>Dans les grandes villes françaises, la part des déplacements effectués en voiture diminue régulièrement
depuis une quinzaine d'années. À Paris, à Lyon ou à Strasbourg, l'ouverture de nouvelles lignes de tramway
et la multiplication des pistes cyclables ont profondément modifié les habitudes.</p>
<p>Le tableau est cependant très différent dès que l'on s'éloigne des centres. Dans les communes rurales,
où l'offre de transport collectif reste faible, plus de huit déplacements sur dix se font encore en voiture.
Pour beaucoup d'habitants, il ne s'agit pas d'un choix mais d'une nécessité : sans automobile, ni l'emploi
ni les services de santé ne sont accessibles.</p>
<p>Les spécialistes s'accordent sur un point : les mesures qui fonctionnent en ville — stationnement payant,
zones à faibles émissions — sont inefficaces, voire contre-productives, ailleurs. Ce qui manque dans les
territoires peu denses n'est pas la contrainte, c'est l'alternative.</p>`,
  'ce5': `<h4>Texte 5 — Article</h4>
<p><b>Le télétravail, cinq ans après</b></p>
<p>Après une adoption massive et brutale, le travail à distance s'est stabilisé autour d'un format hybride :
deux à trois jours par semaine à domicile, le reste au bureau. Les enquêtes montrent que ce compromis
satisfait la majorité des salariés concernés, mais elles révèlent aussi des effets qu'on avait d'abord
sous-estimés.</p>
<p>Le premier tient à l'inégalité d'accès. Le télétravail reste très largement réservé aux cadres et aux
professions intellectuelles ; il est pratiquement inexistant dans l'industrie, le commerce et les métiers du soin.
Là où l'on parlait d'une transformation générale du travail, il faut plutôt lire une transformation d'une
partie du salariat.</p>
<p>Le second effet concerne les débuts de carrière. Plusieurs études signalent que les salariés recrutés à
distance mettent plus de temps à se sentir intégrés et quittent leur poste plus tôt. L'apprentissage informel —
celui qui se fait en écoutant un collègue au téléphone, en posant une question par-dessus un bureau — n'a pas
trouvé d'équivalent en visioconférence.</p>
<p>Reste que le retour en arrière paraît improbable. Les entreprises qui ont tenté d'imposer cinq jours de
présence ont, pour la plupart, reculé devant les départs.</p>`,
  'ce6': `<h4>Texte 6 — Point de vue</h4>
<p><b>Réparer plutôt que remplacer</b></p>
<p>Un appareil électroménager sur deux tombe en panne avant sa huitième année, et près de la moitié de ces
appareils ne sont jamais réparés. Le coût de la réparation, souvent proche de celui d'un produit neuf,
explique en grande partie ce renoncement. Mais il serait injuste de faire porter la responsabilité au seul
consommateur.</p>
<p>Pendant des décennies, la conception des objets a suivi une logique inverse de la durabilité : pièces
collées plutôt que vissées, composants indissociables, documentation technique réservée aux réseaux agréés.
Un appareil que l'on ne peut pas ouvrir est un appareil que l'on ne réparera pas, quel que soit le prix
de la main-d'œuvre.</p>
<p>Les mesures récentes — indice de réparabilité, obligation de fournir des pièces détachées pendant une
durée minimale, aide financière au recours à un réparateur — vont dans la bonne direction. Elles restent
insuffisantes tant que le neuf demeure aussi bon marché. Tant qu'un lave-linge neuf coûtera moins de trois
cents euros, aucune campagne de sensibilisation ne convaincra un ménage de dépenser cent quatre-vingts euros
pour en sauver un ancien.</p>`,
  'ce7': `<h4>Texte 7 — Deux opinions</h4>
<p><b>A — Camille, professeure de lettres</b><br>
Interdire ces outils à l'école est une bataille perdue d'avance : les élèves les utilisent déjà, chez eux,
sans que personne ne leur ait montré comment. Mon travail n'est pas de faire semblant qu'ils n'existent pas,
mais d'apprendre à mes classes à vérifier ce qu'on leur affiche. Nous consacrons désormais une heure par
quinzaine à confronter un texte produit par une machine à une source réelle. Les élèves y découvrent des
erreurs, et cette découverte leur apprend davantage sur la fiabilité d'une information que n'importe quel
cours magistral.</p>
<p><b>B — Julien, professeur d'histoire</b><br>
Je ne conteste pas l'intérêt de ces séances, et je les pratique moi-même en terminale. Ce qui m'inquiète se
situe en amont. Pour vérifier un texte, encore faut-il savoir écrire le sien, et être capable de tenir un
raisonnement sur plusieurs paragraphes. Or c'est précisément cette compétence-là que l'outil dispense
d'exercer. En seconde, je vois des copies impeccables sur la forme dont l'auteur est incapable de défendre
une seule phrase à l'oral. Je ne demande pas l'interdiction ; je demande qu'on n'introduise pas l'outil avant
que la compétence qu'il remplace ne soit solidement acquise.</p>`,
};

const LESSONS = [
  /* ─── 75 ─── */
  {
    id:75, level:'beginner',
    title:'Les bases de la prononciation', title_en:'Pronunciation Basics',
    desc:'Alphabet, voyelles, combinaisons de lettres et liaisons.', desc_en:'Alphabet, vowels, letter combinations and liaisons.',
    tip:'Le français s\'écrit souvent différemment de ce qu\'on prononce. Apprenez les règles et tout s\'éclaire !',
    tip_en:'French spelling and pronunciation often differ. Learn the rules and everything becomes clear!',
    example:'eau → [o]  •  ville → [vil]  •  chat → [ʃa]',
    example_en:'eau → [o]  •  ville → [vil]  •  chat → [ʃa]',
    content:`<h2>🔤 Les bases de la prononciation</h2>
<p>Avant d\'apprendre à parler, il faut comprendre comment le français se prononce. Cette leçon vous donne toutes les règles fondamentales.</p>

<h3>1. L\'alphabet français (26 lettres)</h3>
<table class="vocab-table">
<tr><th>Lettre</th><th>Nom</th><th>Exemple</th></tr>
<tr><td>A a</td><td>[a]</td><td><strong>a</strong>mi, v<strong>a</strong>che</td></tr>
<tr><td>B b</td><td>[be]</td><td><strong>b</strong>onjour, ta<strong>b</strong>le</td></tr>
<tr><td>C c</td><td>[se]</td><td><strong>c</strong>hat [ʃa] devant a/o/u, <strong>c</strong>iel [sjɛl] devant e/i</td></tr>
<tr><td>D d</td><td>[de]</td><td><strong>d</strong>eux, bon<strong>d</strong>ir</td></tr>
<tr><td>E e</td><td>[ø]</td><td>souvent muet en fin de mot : tabl<u>e</u></td></tr>
<tr><td>F f</td><td>[ɛf]</td><td><strong>f</strong>emme, che<strong>f</strong></td></tr>
<tr><td>G g</td><td>[ʒe]</td><td><strong>g</strong>are [gaʁ] dur, <strong>g</strong>irafe [ʒiʁaf] doux</td></tr>
<tr><td>H h</td><td>[aʃ]</td><td>toujours muet : <strong>h</strong>ôtel (muet), <strong>h</strong>aricot (aspiré)</td></tr>
<tr><td>I i</td><td>[i]</td><td><strong>i</strong>ci, mid<strong>i</strong></td></tr>
<tr><td>J j</td><td>[ʒi]</td><td><strong>j</strong>our [ʒuʁ], <strong>j</strong>amais</td></tr>
<tr><td>K k</td><td>[ka]</td><td><strong>k</strong>ilo, tic<strong>k</strong>et</td></tr>
<tr><td>L l</td><td>[ɛl]</td><td><strong>l</strong>une, vi<strong>ll</strong>e</td></tr>
<tr><td>M m</td><td>[ɛm]</td><td><strong>m</strong>ain, fe<strong>mm</strong>e</td></tr>
<tr><td>N n</td><td>[ɛn]</td><td><strong>n</strong>ous, bo<strong>nn</strong>e</td></tr>
<tr><td>O o</td><td>[o]</td><td>m<strong>o</strong>t, ph<strong>o</strong>to</td></tr>
<tr><td>P p</td><td>[pe]</td><td><strong>p</strong>ain, a<strong>pp</strong>el</td></tr>
<tr><td>Q q</td><td>[ky]</td><td><strong>qu</strong>i [ki], <strong>qu</strong>and [kɑ̃]</td></tr>
<tr><td>R r</td><td>[ɛʁ]</td><td><strong>r</strong>ue — R guttural, au fond de la gorge</td></tr>
<tr><td>S s</td><td>[ɛs]</td><td><strong>s</strong>oir ; entre deux voyelles → [z] : mai<strong>s</strong>on</td></tr>
<tr><td>T t</td><td>[te]</td><td><strong>t</strong>emps, pe<strong>t</strong>it</td></tr>
<tr><td>U u</td><td>[y]</td><td>l<strong>u</strong>ne [lyn] — lèvres arrondies, son absent de l anglais</td></tr>
<tr><td>V v</td><td>[ve]</td><td><strong>v</strong>ous, a<strong>v</strong>ril</td></tr>
<tr><td>W w</td><td>[dublœve]</td><td><strong>w</strong>eek-end, <strong>w</strong>agon [vagɔ̃]</td></tr>
<tr><td>X x</td><td>[iks]</td><td>si<strong>x</strong> [sis], di<strong>x</strong> [dis]</td></tr>
<tr><td>Y y</td><td>[igʁɛk]</td><td><strong>y</strong>eux [jø], st<strong>y</strong>lo</td></tr>
<tr><td>Z z</td><td>[zɛd]</td><td><strong>z</strong>éro, dou<strong>z</strong>e</td></tr>
</table>

<h3>2. Les accents français</h3>
<table class="vocab-table">
<tr><th>Accent</th><th>Lettres</th><th>Prononciation</th><th>Exemple</th></tr>
<tr><td>Accent aigu</td><td>é</td><td>[e] fermé</td><td>ét<strong>é</strong>, caf<strong>é</strong></td></tr>
<tr><td>Accent grave</td><td>è, à, ù</td><td>[ɛ] ouvert</td><td>m<strong>è</strong>re, <strong>à</strong>, o<strong>ù</strong></td></tr>
<tr><td>Accent circonflexe</td><td>â, ê, î, ô, û</td><td>légèrement allongé</td><td>f<strong>ê</strong>te, h<strong>ô</strong>tel</td></tr>
<tr><td>Cédille</td><td>ç</td><td>[s] devant a, o, u</td><td>fran<strong>ç</strong>ais, gar<strong>ç</strong>on</td></tr>
<tr><td>Tréma</td><td>ë, ï, ü</td><td>prononcée séparément</td><td>Noël, naïf</td></tr>
</table>

<h3>3. Les voyelles nasales</h3>
<table class="vocab-table">
<tr><th>Combinaison</th><th>Son</th><th>Exemple</th></tr>
<tr><td>an / am / en / em</td><td>[ɑ̃]</td><td><strong>an</strong>cien, t<strong>em</strong>ps, <strong>en</strong>fant</td></tr>
<tr><td>on / om</td><td>[ɔ̃]</td><td>mais<strong>on</strong>, b<strong>om</strong>be</td></tr>
<tr><td>in / im / ein / ain / yn / ym</td><td>[ɛ̃]</td><td>v<strong>in</strong>, ma<strong>in</strong>, s<strong>ain</strong>t</td></tr>
<tr><td>un / um</td><td>[œ̃]</td><td><strong>un</strong>, parf<strong>um</strong></td></tr>
</table>
<div class="tip-box"><strong>⚠️ Attention :</strong> Si la voyelle nasale est suivie d\'une autre voyelle ou d\'un n/m double, elle n\'est PAS nasale. Ex : <em>an<strong>ne</strong>au</em> [ano], <em>imm<strong>ense</strong></em> [imɑ̃s].</div>

<h3>4. Les combinaisons de lettres essentielles</h3>
<table class="vocab-table">
<tr><th>Combinaison</th><th>Son</th><th>Exemple</th></tr>
<tr><td>ch</td><td>[ʃ] comme "sh" anglais</td><td><strong>ch</strong>at, <strong>ch</strong>eval</td></tr>
<tr><td>ou</td><td>[u] comme "oo" anglais</td><td>r<strong>ou</strong>ge, t<strong>ou</strong>t</td></tr>
<tr><td>eau / au</td><td>[o] fermé</td><td>b<strong>eau</strong>, ch<strong>au</strong>d</td></tr>
<tr><td>ai / ei</td><td>[ɛ] ouvert</td><td>m<strong>ai</strong>son, n<strong>ei</strong>ge</td></tr>
<tr><td>oi</td><td>[wa]</td><td>m<strong>oi</strong>, v<strong>oi</strong>ture</td></tr>
<tr><td>eu / œu</td><td>[ø] ou [œ]</td><td>f<strong>eu</strong>, c<strong>œu</strong>r</td></tr>
<tr><td>gn</td><td>[ɲ] comme "gn" espagnol</td><td>vi<strong>gn</strong>e, mon<strong>ta</strong>gne</td></tr>
<tr><td>ph</td><td>[f]</td><td><strong>ph</strong>oto, télé<strong>ph</strong>one</td></tr>
<tr><td>qu</td><td>[k]</td><td><strong>qu</strong>i, <strong>qu</strong>and</td></tr>
<tr><td>ill</td><td>[j] ou [il]</td><td>fam<strong>ill</strong>e [famij], v<strong>ill</strong>e [vil]</td></tr>
<tr><td>th</td><td>[t]</td><td><strong>th</strong>éâtre, <strong>th</strong>é</td></tr>
<tr><td>ge / gi</td><td>[ʒ]</td><td>man<strong>ge</strong>r, <strong>gi</strong>rafe</td></tr>
</table>

<h3>5. La liaison et l\'élision</h3>
<table class="vocab-table">
<tr><th>Règle</th><th>Exemple</th><th>Prononciation</th></tr>
<tr><td>Liaison obligatoire</td><td>les<strong>_</strong>enfants</td><td>[lezɑ̃fɑ̃]</td></tr>
<tr><td>Liaison obligatoire</td><td>nous<strong>_</strong>avons</td><td>[nuzavɔ̃]</td></tr>
<tr><td>Élision (le/la → l\')</td><td>l\'ami, l\'école</td><td>[lami], [lekɔl]</td></tr>
<tr><td>H muet → liaison</td><td>les<strong>_</strong>hôtels</td><td>[lezotɛl]</td></tr>
<tr><td>H aspiré → pas de liaison</td><td>les / haricots</td><td>[le aʁiko]</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> En français, les consonnes finales sont souvent muettes. Ex : <em>par<u>t</u></em>, <em>gran<u>d</u></em>, <em>tro<u>p</u></em>. Exceptions : « CaReFuL » = C, R, F, L sont souvent prononcées en fin de mot.</div>`,
    content_en:`<h2>🔤 Pronunciation Basics</h2>
<p>Before learning to speak, you need to understand how French sounds work. This lesson gives you all the fundamental rules.</p>

<h3>1. The French Alphabet (26 letters)</h3>
<table class="vocab-table">
<tr><th>Letter</th><th>Name</th><th>Example</th></tr>
<tr><td>A a</td><td>[a]</td><td><strong>a</strong>mi, v<strong>a</strong>che</td></tr>
<tr><td>B b</td><td>[be]</td><td><strong>b</strong>onjour, ta<strong>b</strong>le</td></tr>
<tr><td>C c</td><td>[se]</td><td><strong>c</strong>hat [ʃa] before a/o/u, <strong>c</strong>iel [sjɛl] before e/i</td></tr>
<tr><td>D d</td><td>[de]</td><td><strong>d</strong>eux, bon<strong>d</strong>ir</td></tr>
<tr><td>E e</td><td>[ø]</td><td>often silent at the end of a word: tabl<u>e</u></td></tr>
<tr><td>F f</td><td>[ɛf]</td><td><strong>f</strong>emme, che<strong>f</strong></td></tr>
<tr><td>G g</td><td>[ʒe]</td><td><strong>g</strong>are [gaʁ] hard, <strong>g</strong>irafe [ʒiʁaf] soft</td></tr>
<tr><td>H h</td><td>[aʃ]</td><td>always silent — mute (allows liaison) or aspirate (blocks it)</td></tr>
<tr><td>I i</td><td>[i]</td><td><strong>i</strong>ci, mid<strong>i</strong></td></tr>
<tr><td>J j</td><td>[ʒi]</td><td><strong>j</strong>our [ʒuʁ], <strong>j</strong>amais</td></tr>
<tr><td>K k</td><td>[ka]</td><td><strong>k</strong>ilo, tic<strong>k</strong>et</td></tr>
<tr><td>L l</td><td>[ɛl]</td><td><strong>l</strong>une, vi<strong>ll</strong>e</td></tr>
<tr><td>M m</td><td>[ɛm]</td><td><strong>m</strong>ain, fe<strong>mm</strong>e</td></tr>
<tr><td>N n</td><td>[ɛn]</td><td><strong>n</strong>ous, bo<strong>nn</strong>e</td></tr>
<tr><td>O o</td><td>[o]</td><td>m<strong>o</strong>t, ph<strong>o</strong>to</td></tr>
<tr><td>P p</td><td>[pe]</td><td><strong>p</strong>ain, a<strong>pp</strong>el</td></tr>
<tr><td>Q q</td><td>[ky]</td><td><strong>qu</strong>i [ki], <strong>qu</strong>and [kɑ̃]</td></tr>
<tr><td>R r</td><td>[ɛʁ]</td><td><strong>r</strong>ue — guttural R, from the back of the throat</td></tr>
<tr><td>S s</td><td>[ɛs]</td><td><strong>s</strong>oir; between two vowels it becomes [z]: mai<strong>s</strong>on</td></tr>
<tr><td>T t</td><td>[te]</td><td><strong>t</strong>emps, pe<strong>t</strong>it</td></tr>
<tr><td>U u</td><td>[y]</td><td>l<strong>u</strong>ne [lyn] — round your lips, then say "ee"</td></tr>
<tr><td>V v</td><td>[ve]</td><td><strong>v</strong>ous, a<strong>v</strong>ril</td></tr>
<tr><td>W w</td><td>[dublœve]</td><td><strong>w</strong>eek-end, <strong>w</strong>agon [vagɔ̃]</td></tr>
<tr><td>X x</td><td>[iks]</td><td>si<strong>x</strong> [sis], di<strong>x</strong> [dis]</td></tr>
<tr><td>Y y</td><td>[igʁɛk]</td><td><strong>y</strong>eux [jø], st<strong>y</strong>lo</td></tr>
<tr><td>Z z</td><td>[zɛd]</td><td><strong>z</strong>éro, dou<strong>z</strong>e</td></tr>
</table>

<h3>2. Accents</h3>
<table class="vocab-table">
<tr><th>Accent</th><th>Letters</th><th>Sound</th><th>Example</th></tr>
<tr><td>Acute (aigu)</td><td>é</td><td>[e] closed sound</td><td>caf<strong>é</strong>, ét<strong>é</strong></td></tr>
<tr><td>Grave</td><td>è, à, ù</td><td>[ɛ] open sound</td><td>m<strong>è</strong>re, <strong>à</strong></td></tr>
<tr><td>Circumflex</td><td>â ê î ô û</td><td>slightly lengthened</td><td>f<strong>ê</strong>te, h<strong>ô</strong>tel</td></tr>
<tr><td>Cedilla</td><td>ç</td><td>[s] before a, o, u</td><td>fran<strong>ç</strong>ais</td></tr>
</table>

<h3>3. Nasal Vowels</h3>
<table class="vocab-table">
<tr><th>Spelling</th><th>Sound</th><th>Example</th></tr>
<tr><td>an / am / en / em</td><td>[ɑ̃]</td><td><strong>en</strong>fant, t<strong>em</strong>ps</td></tr>
<tr><td>on / om</td><td>[ɔ̃]</td><td>mais<strong>on</strong></td></tr>
<tr><td>in / im / ain / ein</td><td>[ɛ̃]</td><td>v<strong>in</strong>, ma<strong>in</strong></td></tr>
<tr><td>un / um</td><td>[œ̃]</td><td><strong>un</strong>, parf<strong>um</strong></td></tr>
</table>

<h3>4. Key Letter Combinations</h3>
<table class="vocab-table">
<tr><th>Combo</th><th>Sound</th><th>Example</th></tr>
<tr><td>ch</td><td>[ʃ] like "sh"</td><td><strong>ch</strong>at (cat)</td></tr>
<tr><td>ou</td><td>[u] like "oo"</td><td>r<strong>ou</strong>ge (red)</td></tr>
<tr><td>eau / au</td><td>[o] like "oh"</td><td>b<strong>eau</strong> (beautiful)</td></tr>
<tr><td>oi</td><td>[wa]</td><td>m<strong>oi</strong> (me)</td></tr>
<tr><td>ai / ei</td><td>[ɛ] like "eh"</td><td>m<strong>ai</strong>son (house)</td></tr>
<tr><td>gn</td><td>[ɲ] like "ny" in canyon</td><td>mon<strong>ta</strong>gne</td></tr>
<tr><td>ph</td><td>[f]</td><td><strong>ph</strong>oto</td></tr>
<tr><td>qu</td><td>[k]</td><td><strong>qu</strong>i (who)</td></tr>
</table>

<h3>5. Liaison & Elision</h3>
<table class="vocab-table">
<tr><th>Rule</th><th>Example</th><th>Pronunciation</th></tr>
<tr><td>Mandatory liaison</td><td>les_enfants</td><td>[lezɑ̃fɑ̃]</td></tr>
<tr><td>Elision (le/la → l\')</td><td>l\'ami, l\'école</td><td>[lami]</td></tr>
<tr><td>Mute H → liaison applies</td><td>les_hôtels</td><td>[lezotɛl]</td></tr>
<tr><td>Aspirate H → no liaison</td><td>les / haricots</td><td>[le aʁiko]</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Most final consonants in French are silent: par<u>t</u>, gran<u>d</u>, tro<u>p</u>. Remember "CaReFuL" — C, R, F, L are often pronounced at the end of a word.</div>`,
    quiz:[
      {q:'Comment se prononce « ch » en français ?', q_en:'How is "ch" pronounced in French?', opts:['[k] comme dans "school"','[tʃ] comme en anglais','[ʃ] comme "sh" anglais','[x] guttural'], opts_zh:['[k] 像英语school','[tʃ] 像英语church','[ʃ] 像英语sh','[x] 喉音'], ans:2, exp:'«ch» se prononce [ʃ] : chat, cheval, chocolat. Attention : pas comme en anglais «church» !', exp_en:'«ch» is pronounced [ʃ]: chat, cheval, chocolat. Careful — not like English «church»!', exp_zh:'«ch» 发 [ʃ]：chat, cheval, chocolat。注意：不像英语 «church» 那样发音！'},
      {q:'Quel son produit la combinaison « eau » ?', q_en:'What sound does "eau" make?', opts:['[ɛ] comme dans «mère»','[o] fermé comme «mot»','[wa] comme dans «moi»','[u] comme dans «tout»'], opts_zh:['[ɛ] 像mère中的音','[o] 闭口音如mot','[wa] 像moi中的音','[u] 像tout中的音'], ans:1, exp:'«eau» et «au» se prononcent [o] : beau, eau, chaud, restaurant.', exp_en:'«eau» and «au» are pronounced [o]: beau, eau, chaud, restaurant.', exp_zh:'«eau» 和 «au» 都发 [o]：beau, eau, chaud, restaurant。'},
      {q:'Que signifie le « h muet » en français ?', q_en:'What does "mute H" mean in French?', opts:['Le H est prononcé fortement','On fait la liaison comme s\'il n\'y avait pas de H','On ne fait jamais la liaison','Le H se prononce [k]'], opts_zh:['H发强音','像没有H一样做联诵','永远不做联诵','H发[k]音'], ans:1, exp:'Le H muet permet la liaison et l\'élision : l\'hôtel, les_hôtels [lezotɛl]. Contraire : H aspiré (les / haricots, pas de liaison).', exp_en:'The silent H allows liaison and elision: l\'hôtel, les_hôtels [lezotɛl]. Its opposite is the aspirate H (les / haricots, no liaison).', exp_zh:'哑音 H 允许联诵和省音：l\'hôtel, les_hôtels [lezotɛl]。相反的是嘘音 H（les / haricots，不联诵）。'},
      {q:'Comment prononce-t-on « ou » en français ?', q_en:'How is "ou" pronounced in French?', opts:['[ɔ] comme dans «or»','[ø] comme dans «feu»','[u] comme «oo» anglais','[y] lèvres arrondies'], opts_zh:['[ɔ] 像or中的音','[ø] 像feu中的音','[u] 像英语oo','[y] 嘴唇圆滑'], ans:2, exp:'«ou» = [u] : rouge, tout, bonjour. Ne pas confondre avec «u» = [y] (lune) qui n\'existe pas en anglais !', exp_en:'«ou» = [u]: rouge, tout, bonjour. Do not confuse it with «u» = [y] (lune), a sound that does not exist in English!', exp_zh:'«ou» = [u]：rouge, tout, bonjour。不要与 «u» = [y]（lune）混淆，后者在英语中不存在！'},
      {q:'Quelle voyelle nasale correspond à « an / en » ?', q_en:'Which nasal vowel corresponds to "an / en"?', opts:['[ɛ̃] comme dans «vin»','[ɔ̃] comme dans «bon»','[œ̃] comme dans «un»','[ɑ̃] comme dans «enfant»'], opts_zh:['[ɛ̃] 像vin中的音','[ɔ̃] 像bon中的音','[œ̃] 像un中的音','[ɑ̃] 像enfant中的音'], ans:3, exp:'an/am/en/em → [ɑ̃] : enfant, temps, vent, chambre. C\'est la voyelle nasale la plus fréquente en français.', exp_en:'an/am/en/em → [ɑ̃]: enfant, temps, vent, chambre. It is the most frequent nasal vowel in French.', exp_zh:'an/am/en/em → [ɑ̃]：enfant, temps, vent, chambre。这是法语中最常见的鼻化元音。'},
      {q:'Comment se prononce la lettre « u » en français ?', q_en:'How is the French "u" pronounced?', opts:['[u] comme en anglais','[ɔ] comme dans «or»','[y] lèvres arrondies vers «i»','[ə] muet'], opts_zh:['[u] 像英语u','[ɔ] 像or中的音','[y] 嘴唇圆，像发i音','[ə] 轻声'], ans:2, exp:'Le «u» français = [y] : lune, tu, vu. Pour le prononcer : arrondissez les lèvres comme pour [u] et dites [i]. Ce son n\'existe pas en anglais !', exp_en:'French «u» = [y]: lune, tu, vu. To produce it, round your lips as for [u] and say [i]. This sound does not exist in English!', exp_zh:'法语 «u» = [y]：lune, tu, vu。发音方法：像发 [u] 那样撮圆嘴唇，然后发 [i]。这个音在英语中不存在！'},
      {q:'Quelle est la règle du « c » devant « e » ou « i » ?', q_en:'What is the rule for "c" before "e" or "i"?', opts:['Il se prononce [k]','Il se prononce [ʃ]','Il se prononce [s]','Il est muet'], opts_zh:['发[k]音','发[ʃ]音','发[s]音','不发音'], ans:2, exp:'C + e/i → [s] : ciel, cerise, cinéma. C + a/o/u → [k] : carte, code, culture. Pour forcer [s] devant a/o/u, on écrit ç : garçon, français.', exp_en:'C + e/i → [s]: ciel, cerise, cinéma. C + a/o/u → [k]: carte, code, culture. To force [s] before a/o/u, write ç: garçon, français.', exp_zh:'C + e/i → [s]：ciel, cerise, cinéma。C + a/o/u → [k]：carte, code, culture。要在 a/o/u 前发 [s]，就写成 ç：garçon, français。'},
      {q:'Qu\'est-ce que la « liaison » en français ?', q_en:'What is "liaison" in French?', opts:['Prononcer la dernière consonne muette devant une voyelle','Supprimer une voyelle devant une autre','Répéter deux fois la même consonne','Accentuer la dernière syllabe'], opts_zh:['在元音前发出原本静音的最后一个辅音','在元音前删去一个元音','重复同一辅音两次','强调最后一个音节'], ans:0, exp:'La liaison : la consonne finale normalement muette se prononce devant un mot commençant par une voyelle. Ex : les[z]enfants, nous[z]avons, un[n]ami.', exp_en:'Liaison: a normally silent final consonant is pronounced before a word starting with a vowel. E.g. les[z]enfants, nous[z]avons, un[n]ami.', exp_zh:'联诵：本来不发音的词尾辅音，在以元音开头的词前要发音。例：les[z]enfants, nous[z]avons, un[n]ami。'},
    ]
  },
/* ─── 0 ─── */
  {
    id:0, level:'beginner',
    title:'Les salutations', title_en:'Greetings',
    desc:'Bonjour, au revoir, merci…', desc_en:'Hello, goodbye, thank you…',
    content:`<h2>🤝 Les salutations</h2>
<p>Les salutations sont la base de toute conversation en français.</p>
<h3>Les formules de base</h3>
<table class="vocab-table">
<tr><td>Bonjour</td><td>Hello / Good morning</td></tr>
<tr><td>Bonsoir</td><td>Good evening</td></tr>
<tr><td>Bonne nuit</td><td>Good night</td></tr>
<tr><td>Au revoir</td><td>Goodbye</td></tr>
<tr><td>Salut !</td><td>Hi! / Bye! (informal)</td></tr>
<tr><td>À bientôt</td><td>See you soon</td></tr>
<tr><td>À demain</td><td>See you tomorrow</td></tr>
</table>
<h3>Se présenter</h3>
<table class="vocab-table">
<tr><td>Je m'appelle…</td><td>My name is…</td></tr>
<tr><td>Comment vous appelez-vous ?</td><td>What is your name? (formal)</td></tr>
<tr><td>Tu t'appelles comment ?</td><td>What's your name? (informal)</td></tr>
<tr><td>Enchanté(e) !</td><td>Nice to meet you!</td></tr>
</table>
<h3>Demander comment ça va</h3>
<table class="vocab-table">
<tr><td>Comment allez-vous ?</td><td>How are you? (formal)</td></tr>
<tr><td>Ça va ?</td><td>How are you? (informal)</td></tr>
<tr><td>Très bien, merci !</td><td>Very well, thank you!</td></tr>
<tr><td>Pas mal.</td><td>Not bad.</td></tr>
<tr><td>Comme ci, comme ça.</td><td>So-so.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> En France, on dit toujours « Bonjour » avant de commencer une conversation. C'est très important pour la politesse !</div>
<div class="example-box">— Bonjour ! Je m'appelle Marie. Et vous ?<br>— Bonjour Marie ! Je m'appelle Paul. Enchanté !</div>`,
    content_en:`<h2>🤝 Greetings</h2>
<p>Greetings are the foundation of any French conversation. Here are the most important phrases!</p>
<h3>Basic expressions</h3>
<table class="vocab-table">
<tr><td>Bonjour</td><td>Hello / Good morning</td></tr>
<tr><td>Bonsoir</td><td>Good evening</td></tr>
<tr><td>Bonne nuit</td><td>Good night</td></tr>
<tr><td>Au revoir</td><td>Goodbye</td></tr>
<tr><td>Salut !</td><td>Hi! / Bye! (informal)</td></tr>
<tr><td>À bientôt</td><td>See you soon</td></tr>
<tr><td>À demain</td><td>See you tomorrow</td></tr>
</table>
<h3>Introducing yourself</h3>
<table class="vocab-table">
<tr><td>Je m'appelle…</td><td>My name is…</td></tr>
<tr><td>Comment vous appelez-vous ?</td><td>What is your name? (formal)</td></tr>
<tr><td>Tu t'appelles comment ?</td><td>What's your name? (informal)</td></tr>
<tr><td>Enchanté(e) !</td><td>Nice to meet you!</td></tr>
</table>
<h3>Asking how someone is</h3>
<table class="vocab-table">
<tr><td>Comment allez-vous ?</td><td>How are you? (formal)</td></tr>
<tr><td>Ça va ?</td><td>How are you? (informal)</td></tr>
<tr><td>Très bien, merci !</td><td>Very well, thank you!</td></tr>
<tr><td>Pas mal.</td><td>Not bad.</td></tr>
<tr><td>Comme ci, comme ça.</td><td>So-so.</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> In France, always say "Bonjour" before starting a conversation or entering a shop. It's essential for politeness!</div>
<div class="example-box">— Bonjour ! Je m'appelle Marie. Et vous ? (Hello! My name is Marie. And you?)<br>— Bonjour Marie ! Je m'appelle Paul. Enchanté ! (Hello Marie! My name is Paul. Nice to meet you!)</div>`,
    quiz:[
      {q:'Comment dit-on "Good morning" en français ?', q_en:'How do you say "Good morning" in French?', opts:['Bonsoir','Bonjour','Au revoir','Bonne nuit'], ans:1, exp:'Bonjour s\'utilise de la matinée jusqu\'au soir. Bonsoir prend le relais après 18h.', exp_en:'Bonjour is used from morning until evening. Bonsoir takes over after 6 pm.', exp_zh:'Bonjour用于早上到傍晚。18点后改用Bonsoir（晚上好）。'},
      {q:'Quelle expression signifie "Nice to meet you" ?', q_en:'Which expression means "Nice to meet you"?', opts:['Ça va ?','À bientôt','Enchanté !','Salut !'], ans:2, exp:'Enchanté(e) est la formule standard pour exprimer qu\'on est ravi de faire la connaissance de quelqu\'un.', exp_en:'Enchanté(e) is the standard phrase to express pleasure at meeting someone.', exp_zh:'Enchanté(e)是见到某人时表示高兴的标准用语。'},
      {q:'Comment demande-t-on poliment "How are you?" ?', q_en:'How do you formally ask "How are you?"', opts:['Comment vas-tu ?','Ça va ?','Comment allez-vous ?','Bonjour !'], ans:2, exp:'Comment allez-vous ? utilise le vouvoiement (vous), plus formel. Comment vas-tu ? est la forme informelle.', exp_en:'Comment allez-vous? uses "vous" (formal). Comment vas-tu? is the informal version.', exp_zh:'Comment allez-vous？使用正式的vous。Comment vas-tu？是非正式说法。'},
      {q:'"Salut !" est une expression…', q_en:'"Salut!" is a __ expression', opts:['Formelle / Formal','Informelle / Informal','Négative','Incorrecte'], ans:1, exp:'Salut est familier, réservé aux amis. On ne l\'utilise pas avec des inconnus ou dans un contexte professionnel.', exp_en:'Salut is informal, used with friends. Avoid it with strangers or in professional settings.', exp_zh:'Salut是随意打招呼，只用于朋友间，不适合正式场合或陌生人。'},
      {q:'Que signifie "À demain" ?', q_en:'What does "À demain" mean?', opts:['See you soon','Goodbye','See you tomorrow','Good night'], opts_zh:['很快再见','再见','明天见','晚安'], ans:2, exp:'À + moment = rendez-vous à ce moment. À demain = à + demain. À bientôt = see you soon, À ce soir = see you tonight.', exp_en:'À + time = see you at that time. À demain = see you tomorrow. À bientôt = see you soon.', exp_zh:'À + 时间 = 届时见。À demain = 明天见。À bientôt = 再见（不久后）。'},
    ]
  },

  /* ─── 1 ─── */
  {
    id:1, level:'beginner',
    title:'Les nombres 1–20', title_en:'Numbers 1–20',
    desc:'Compter en français facilement', desc_en:'Counting in French easily',
    content:`<h2>🔢 Les nombres de 1 à 20</h2>
<p>Apprendre les nombres est essentiel pour parler de l'heure, des prix, de l'âge.</p>
<h3>De 1 à 10</h3>
<table class="vocab-table">
<tr><td>1 — un / une</td><td>2 — deux</td></tr>
<tr><td>3 — trois</td><td>4 — quatre</td></tr>
<tr><td>5 — cinq</td><td>6 — six</td></tr>
<tr><td>7 — sept</td><td>8 — huit</td></tr>
<tr><td>9 — neuf</td><td>10 — dix</td></tr>
</table>
<h3>De 11 à 20</h3>
<table class="vocab-table">
<tr><td>11 — onze</td><td>12 — douze</td></tr>
<tr><td>13 — treize</td><td>14 — quatorze</td></tr>
<tr><td>15 — quinze</td><td>16 — seize</td></tr>
<tr><td>17 — dix-sept</td><td>18 — dix-huit</td></tr>
<tr><td>19 — dix-neuf</td><td>20 — vingt</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> De 17 à 19, les nombres sont composés : dix-sept = 10 + 7. C'est logique !</div>
<div class="example-box">J'ai <strong>dix-huit</strong> ans. (I am 18 years old.)<br>Il y a <strong>quinze</strong> élèves. (There are 15 students.)</div>`,
    content_en:`<h2>🔢 Numbers 1 to 20</h2>
<p>Learning numbers is essential for telling time, prices, and age in French.</p>
<h3>From 1 to 10</h3>
<table class="vocab-table">
<tr><td>1 — un / une</td><td>2 — deux</td></tr>
<tr><td>3 — trois</td><td>4 — quatre</td></tr>
<tr><td>5 — cinq</td><td>6 — six</td></tr>
<tr><td>7 — sept</td><td>8 — huit</td></tr>
<tr><td>9 — neuf</td><td>10 — dix</td></tr>
</table>
<h3>From 11 to 20</h3>
<table class="vocab-table">
<tr><td>11 — onze</td><td>12 — douze</td></tr>
<tr><td>13 — treize</td><td>14 — quatorze</td></tr>
<tr><td>15 — quinze</td><td>16 — seize</td></tr>
<tr><td>17 — dix-sept</td><td>18 — dix-huit</td></tr>
<tr><td>19 — dix-neuf</td><td>20 — vingt</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> From 17 to 19, numbers are compound: dix-sept = 10 + 7. Very logical!</div>
<div class="example-box">J'ai <strong>dix-huit</strong> ans. (I am 18 years old.)<br>Il y a <strong>quinze</strong> élèves. (There are 15 students.)</div>`,
    quiz:[
      {q:'Comment dit-on "8" en français ?', q_en:'How do you say "8" in French?', opts:['sept','neuf','huit','six'], ans:2, exp:'De 1 à 10 : un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix. Huit se prononce [ɥit].', exp_en:'Numbers 1–10: un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix. Huit is pronounced [ɥit].', exp_zh:'1到10：un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix。huit发音为[ɥit]。'},
      {q:'Quel nombre représente "quinze" ?', q_en:'Which number is "quinze"?', opts:['14','15','16','13'], ans:1, exp:'Quatorze (14), quinze (15), seize (16) sont des formes irrégulières à mémoriser telles quelles.', exp_en:'Quatorze (14), quinze (15), seize (16) are irregular forms — memorize them as they are.', exp_zh:'Quatorze(14), quinze(15), seize(16)是不规则形式，需要直接记忆。'},
      {q:'Comment écrit-on 17 en lettres ?', q_en:'How do you write 17 in French words?', opts:['dix-neuf','dix-six','dix-sept','vingt'], ans:2, exp:'17, 18, 19 se forment avec dix + le chiffre : dix-sept (10+7), dix-huit (10+8), dix-neuf (10+9).', exp_en:'17, 18, 19 are formed with dix + the digit: dix-sept (10+7), dix-huit (10+8), dix-neuf (10+9).', exp_zh:'17、18、19 = dix + 数字：dix-sept(10+7), dix-huit(10+8), dix-neuf(10+9)。'},
      {q:'"Vingt" correspond à quel nombre ?', q_en:'Which number is "vingt"?', opts:['12','20','22','15'], ans:1, exp:'Vingt (20) est la base des nombres 21-29 : vingt et un, vingt-deux... Attention : quatre-vingts = 80.', exp_en:'Vingt (20) is the base for 21–29: vingt et un, vingt-deux... Note: quatre-vingts = 80.', exp_zh:'Vingt(20)是21-29的基础：vingt et un, vingt-deux...注意：quatre-vingts = 80。'},
      {q:'Comment dit-on "11" en français ?', q_en:'How do you say "11" in French?', opts:['dix','onze','douze','treize'], ans:1, exp:'11 à 16 ont des formes spéciales : onze, douze, treize, quatorze, quinze, seize. À partir de 17, on compose avec dix.', exp_en:'11–16 have special forms: onze, douze, treize, quatorze, quinze, seize. From 17, compose with dix.', exp_zh:'11到16有特殊形式：onze, douze, treize, quatorze, quinze, seize。17起用dix+数字。'},
    ]
  },

  /* ─── 2 ─── */
  {
    id:2, level:'beginner',
    title:'Les couleurs', title_en:'Colours',
    desc:'Rouge, bleu, vert… et leurs accords', desc_en:'Red, blue, green… and their agreements',
    content:`<h2>🎨 Les couleurs</h2>
<p>Les couleurs s'accordent avec le nom qu'elles décrivent.</p>
<h3>Les couleurs principales</h3>
<table class="vocab-table">
<tr><td>rouge</td><td>red</td></tr>
<tr><td>bleu / bleue</td><td>blue</td></tr>
<tr><td>vert / verte</td><td>green</td></tr>
<tr><td>jaune</td><td>yellow</td></tr>
<tr><td>orange</td><td>orange (invariable)</td></tr>
<tr><td>blanc / blanche</td><td>white</td></tr>
<tr><td>noir / noire</td><td>black</td></tr>
<tr><td>gris / grise</td><td>grey</td></tr>
<tr><td>rose</td><td>pink</td></tr>
<tr><td>violet / violette</td><td>purple</td></tr>
<tr><td>marron</td><td>brown (invariable)</td></tr>
</table>
<div class="tip-box"><strong>💡 Accord :</strong> Les adjectifs s'accordent avec le nom : <em>un chat noir → une robe noire</em>. Exception : <em>orange</em> et <em>marron</em> sont invariables.</div>
<div class="example-box">Le ciel est <strong>bleu</strong>. La fleur est <strong>rouge</strong>. Les pommes sont <strong>vertes</strong>.</div>`,
    content_en:`<h2>🎨 Colours</h2>
<p>In French, colour adjectives usually agree in gender and number with the noun they describe.</p>
<h3>Main colours</h3>
<table class="vocab-table">
<tr><td>rouge</td><td>red</td></tr>
<tr><td>bleu / bleue</td><td>blue</td></tr>
<tr><td>vert / verte</td><td>green</td></tr>
<tr><td>jaune</td><td>yellow</td></tr>
<tr><td>orange</td><td>orange (never changes)</td></tr>
<tr><td>blanc / blanche</td><td>white</td></tr>
<tr><td>noir / noire</td><td>black</td></tr>
<tr><td>gris / grise</td><td>grey</td></tr>
<tr><td>rose</td><td>pink</td></tr>
<tr><td>violet / violette</td><td>purple</td></tr>
<tr><td>marron</td><td>brown (never changes)</td></tr>
</table>
<div class="tip-box"><strong>💡 Agreement rule:</strong> Colour adjectives agree with the noun: <em>un chat noir</em> (a black cat) → <em>une robe noire</em> (a black dress). Exception: <em>orange</em> and <em>marron</em> never change.</div>
<div class="example-box">Le ciel est <strong>bleu</strong>. (The sky is blue.)<br>La fleur est <strong>rouge</strong>. (The flower is red.)<br>Les pommes sont <strong>vertes</strong>. (The apples are green.)</div>`,
    quiz:[
      {q:'Comment dit-on "yellow" en français ?', q_en:'How do you say "yellow" in French?', opts:['rouge','vert','jaune','bleu'], ans:2, exp:'Les couleurs de base : rouge (red), bleu (blue), vert (green), jaune (yellow), orange, violet (purple).', exp_en:'Basic colors: rouge (red), bleu (blue), vert (green), jaune (yellow), orange, violet (purple).', exp_zh:'基本颜色：rouge(红), bleu(蓝), vert(绿), jaune(黄), orange(橙), violet(紫)。'},
      {q:'Quelle couleur ne s\'accorde JAMAIS avec le nom ?', q_en:'Which colour NEVER agrees with the noun?', opts:['bleu','vert','orange','noir'], ans:2, exp:'Marron et orange sont invariables car ce sont des noms utilisés comme adjectifs : des chaussures orange (jamais oranges).', exp_en:'Marron and orange are invariable (nouns used as adjectives): des chaussures orange — never oranges.', exp_zh:'Marron和orange是不变形容词（名词用作形容词）：des chaussures orange，不加-s。'},
      {q:'Le féminin de "blanc" est…', q_en:'The feminine of "blanc" is…', opts:['blanche','blanque','blancée','blanc'], ans:0, exp:'Blanc → blanche au féminin. Les adjectifs en -c font leur féminin en -che : blanc/blanche, sec/sèche.', exp_en:'Blanc → blanche (feminine). Adjectives ending in -c form feminine in -che: blanc/blanche, sec/sèche.', exp_zh:'Blanc→blanche（阴性）。以-c结尾的形容词阴性变为-che：blanc/blanche, sec/sèche。'},
      {q:'Comment dit-on "purple" en français ?', q_en:'How do you say "purple" in French?', opts:['rose','violet','gris','marron'], ans:1, exp:'Violet (purple) fait son féminin en violette : une robe violette. Rose est invariable en genre.', exp_en:'Violet (purple) becomes violette (feminine): une robe violette. Rose (pink) does not change in gender.', exp_zh:'Violet（紫）的阴性是violette：une robe violette。Rose（粉色）是性别不变形容词。'},
      {q:'"Les voitures sont ___" (black) — quelle forme est correcte ?', q_en:'"Les voitures sont ___" (black) — which form is correct?', opts:['noir','noirs','noires','noiry'], ans:2, exp:'Voitures est féminin pluriel → noir devient noires. Règle : adjectif + e (fém.) + s (pluriel) = noires.', exp_en:'Voitures is feminine plural → noir becomes noires. Rule: adjective + e (fem.) + s (plural) = noires.', exp_zh:'Voitures是阴性复数→noir变为noires。规则：形容词+e（阴性）+s（复数）= noires。'},
    ]
  },

  /* ─── 3 ─── */
  {
    id:3, level:'beginner',
    title:'La famille', title_en:'The Family',
    desc:'Mère, père, frère, sœur…', desc_en:'Mother, father, brother, sister…',
    content:`<h2>👨‍👩‍👧‍👦 La famille</h2>
<h3>La famille proche</h3>
<table class="vocab-table">
<tr><td>le père / la mère</td><td>father / mother</td></tr>
<tr><td>les parents</td><td>parents</td></tr>
<tr><td>le frère / la sœur</td><td>brother / sister</td></tr>
<tr><td>le fils / la fille</td><td>son / daughter</td></tr>
<tr><td>le mari / la femme</td><td>husband / wife</td></tr>
</table>
<h3>La famille élargie</h3>
<table class="vocab-table">
<tr><td>le grand-père / la grand-mère</td><td>grandfather / grandmother</td></tr>
<tr><td>l'oncle / la tante</td><td>uncle / aunt</td></tr>
<tr><td>le cousin / la cousine</td><td>cousin (m/f)</td></tr>
<tr><td>le neveu / la nièce</td><td>nephew / niece</td></tr>
</table>
<div class="tip-box"><strong>💡 Note :</strong> <em>Les parents</em> = père + mère (pas "relatives").</div>
<div class="example-box">J'ai un frère et deux sœurs. Ma grand-mère s'appelle Hélène.</div>`,
    content_en:`<h2>👨‍👩‍👧‍👦 The Family</h2>
<h3>Immediate family</h3>
<table class="vocab-table">
<tr><td>le père / la mère</td><td>father / mother</td></tr>
<tr><td>les parents</td><td>parents</td></tr>
<tr><td>le frère / la sœur</td><td>brother / sister</td></tr>
<tr><td>le fils / la fille</td><td>son / daughter</td></tr>
<tr><td>le mari / la femme</td><td>husband / wife</td></tr>
</table>
<h3>Extended family</h3>
<table class="vocab-table">
<tr><td>le grand-père / la grand-mère</td><td>grandfather / grandmother</td></tr>
<tr><td>l'oncle / la tante</td><td>uncle / aunt</td></tr>
<tr><td>le cousin / la cousine</td><td>cousin (m/f)</td></tr>
<tr><td>le neveu / la nièce</td><td>nephew / niece</td></tr>
</table>
<div class="tip-box"><strong>💡 Watch out:</strong> <em>Les parents</em> means "mother and father", NOT "relatives" like in English!</div>
<div class="example-box">J'ai un frère et deux sœurs. (I have one brother and two sisters.)<br>Ma grand-mère s'appelle Hélène. (My grandmother's name is Hélène.)</div>`,
    quiz:[
      {q:'Comment dit-on "sister" en français ?', q_en:'How do you say "sister" in French?', opts:['la mère','la fille','la sœur','la cousine'], ans:2, exp:'La sœur (sister) / le frère (brother). La fille peut aussi vouloir dire daughter selon le contexte.', exp_en:'La sœur (sister) / le frère (brother). La fille can also mean daughter depending on context.', exp_zh:'La sœur（姐妹）/ le frère（兄弟）。La fille根据上下文可以表示女儿或女孩。'},
      {q:'"Les parents" signifie…', q_en:'"Les parents" means…', opts:['all relatives','father and mother','grandparents','uncles and aunts'], ans:1, exp:'Les parents désigne le père et la mère. Pour dire all relatives, on dit la famille ou les proches.', exp_en:'Les parents means father and mother. For all relatives, say la famille or les proches.', exp_zh:'Les parents指父亲和母亲。表示所有亲戚用la famille或les proches。'},
      {q:'Comment dit-on "nephew" en français ?', q_en:'How do you say "nephew" in French?', opts:['le neveu','la nièce','l\'oncle','le cousin'], ans:0, exp:'Le neveu (nephew) / la nièce (niece). Paire importante : le fils de votre frère ou sœur.', exp_en:'Le neveu (nephew) / la nièce (niece). Your brother\'s or sister\'s child.', exp_zh:'Le neveu（侄子/外甥）/ la nièce（侄女/外甥女）。兄弟姐妹的孩子。'},
      {q:'Le mot pour "wife" en français est…', q_en:'The word for "wife" in French is…', opts:['la fille','la mère','la femme','la sœur'], ans:2, exp:'La femme peut signifier woman ou wife selon le contexte. Le mari = husband. Époux/épouse = spouse.', exp_en:'La femme can mean woman or wife depending on context. Le mari = husband. Époux/épouse = spouse.', exp_zh:'La femme根据上下文可表示女人或妻子。Le mari=丈夫。Époux/épouse=配偶。'},
      {q:'"Grandmother" se dit…', q_en:'"Grandmother" is said…', opts:['la grand-mère','la tante','la mère','la nièce'], ans:0, exp:'Grand-mère (grandmother) / grand-père (grandfather). Au pluriel : les grands-parents.', exp_en:'Grand-mère (grandmother) / grand-père (grandfather). Plural: les grands-parents.', exp_zh:'Grand-mère（祖母）/ grand-père（祖父）。复数：les grands-parents（祖父母）。'},
    ]
  },

  /* ─── 4 ─── */
  {
    id:4, level:'beginner',
    title:'Les nombres 20–1000', title_en:'Numbers 20–1000',
    desc:'Dizaines, centaines et milliers', desc_en:'Tens, hundreds and thousands',
    content:`<h2>🔢 Les nombres de 20 à 1000</h2>
<h3>Les dizaines (tens)</h3>
<table class="vocab-table">
<tr><td>20 — vingt</td><td>30 — trente</td></tr>
<tr><td>40 — quarante</td><td>50 — cinquante</td></tr>
<tr><td>60 — soixante</td><td>70 — soixante-dix</td></tr>
<tr><td>80 — quatre-vingts</td><td>90 — quatre-vingt-dix</td></tr>
</table>
<h3>Les nombres entre les dizaines</h3>
<table class="vocab-table">
<tr><td>21 — vingt et un</td><td>22 — vingt-deux</td></tr>
<tr><td>71 — soixante et onze</td><td>72 — soixante-douze</td></tr>
<tr><td>81 — quatre-vingt-un</td><td>91 — quatre-vingt-onze</td></tr>
</table>
<h3>Centaines et milliers</h3>
<table class="vocab-table">
<tr><td>100 — cent</td><td>200 — deux cents</td></tr>
<tr><td>201 — deux cent un</td><td>500 — cinq cents</td></tr>
<tr><td>1 000 — mille</td><td>2 000 — deux mille</td></tr>
</table>
<div class="tip-box"><strong>💡 Cas particuliers :</strong><br>
• 70 = 60 + 10 (soixante-dix), pas "septante"<br>
• 80 = 4 × 20 (quatre-vingts) — prend un <strong>s</strong> seul<br>
• 90 = 4×20 + 10 (quatre-vingt-dix)<br>
• <strong>cents</strong> prend un <em>s</em> si seul : <em>deux cents</em> → mais <em>deux cent un</em> (pas de s)
</div>
<div class="example-box">J'ai <strong>quatre-vingt-cinq</strong> euros. (I have 85 euros.)<br>Il y a <strong>trois cents</strong> élèves dans l'école. (There are 300 students.)<br>Ma ville a <strong>mille</strong> habitants. (My town has 1,000 inhabitants.)</div>`,
    content_en:`<h2>🔢 Numbers 20 to 1000</h2>
<h3>Tens</h3>
<table class="vocab-table">
<tr><td>20 — vingt</td><td>30 — trente</td></tr>
<tr><td>40 — quarante</td><td>50 — cinquante</td></tr>
<tr><td>60 — soixante</td><td>70 — soixante-dix</td></tr>
<tr><td>80 — quatre-vingts</td><td>90 — quatre-vingt-dix</td></tr>
</table>
<h3>Numbers between tens</h3>
<table class="vocab-table">
<tr><td>21 — vingt et un</td><td>22 — vingt-deux</td></tr>
<tr><td>71 — soixante et onze</td><td>72 — soixante-douze</td></tr>
<tr><td>81 — quatre-vingt-un</td><td>91 — quatre-vingt-onze</td></tr>
</table>
<h3>Hundreds and thousands</h3>
<table class="vocab-table">
<tr><td>100 — cent</td><td>200 — deux cents</td></tr>
<tr><td>201 — deux cent un</td><td>500 — cinq cents</td></tr>
<tr><td>1,000 — mille</td><td>2,000 — deux mille</td></tr>
</table>
<div class="tip-box"><strong>💡 Key quirks:</strong><br>
• 70 = 60 + 10 (soixante-dix) — French doesn't use "septante"<br>
• 80 = 4 × 20 (quatre-vingts) — gets an <strong>s</strong> when alone<br>
• 90 = 4×20 + 10 (quatre-vingt-dix)<br>
• <strong>cents</strong> gets an <em>s</em> only when alone: <em>deux cents</em> BUT <em>deux cent un</em> (no s before another number)
</div>
<div class="example-box">J'ai <strong>quatre-vingt-cinq</strong> euros. (I have 85 euros.)<br>Il y a <strong>trois cents</strong> élèves. (There are 300 students.)<br>Ma ville a <strong>mille</strong> habitants. (My town has 1,000 inhabitants.)</div>`,
    quiz:[
      {q:'Comment dit-on "70" en français ?', q_en:'How do you say "70" in French?', opts:['soixante-dix','soixante-sept','septante','soixante-vingt'], ans:0, exp:'En France, 70 = soixante-dix (60+10). En Belgique et Suisse, on dit septante - beaucoup plus logique !', exp_en:'In France, 70 = soixante-dix (60+10). In Belgium and Switzerland they say septante — much more logical!', exp_zh:'在法国，70 = soixante-dix（60+10）。在比利时和瑞士说septante，更加合乎逻辑！'},
      {q:'"Quatre-vingts" représente quel nombre ?', q_en:'What number is "quatre-vingts"?', opts:['40','84','80','88'], ans:2, exp:'80 = quatre-vingts (4×20). Avec un s quand il est seul, mais sans s suivi d\'un chiffre : quatre-vingt-un.', exp_en:'80 = quatre-vingts (4×20). Has an s when alone, but no s before another digit: quatre-vingt-un.', exp_zh:'80 = quatre-vingts（4×20）。单独时加s，后跟数字时去掉s：quatre-vingt-un。'},
      {q:'Comment dit-on "91" ?', q_en:'How do you say "91"?', opts:['quatre-vingt-un','quatre-vingt-onze','soixante-onze','quatre-vingts-onze'], ans:1, exp:'91 = quatre-vingt (80) + onze (11). Les nombres 81-99 suivent tous ce modèle avec quatre-vingt-.', exp_en:'91 = quatre-vingt (80) + onze (11). All numbers 81–99 follow this model with quatre-vingt-.', exp_zh:'91 = quatre-vingt（80）+ onze（11）。81-99的数字都遵循quatre-vingt-的模式。'},
      {q:'On dit "deux cents" mais "deux cent un". Pourquoi ?', q_en:'We say "deux cents" but "deux cent un". Why?', opts:['Le s disparaît quand un autre chiffre suit','C\'est une erreur','Toujours cents','Jamais de s'], ans:0, exp:'Cent et vingt prennent un s seulement quand multipliés ET non suivis d\'un chiffre : deux cents mais deux cent un.', exp_en:'Cent and vingt take an s only when multiplied AND not followed by another digit: deux cents, but deux cent un.', exp_zh:'Cent和vingt只在被乘且后面没有其他数字时加s：deux cents，但deux cent un。'},
      {q:'Comment dit-on "1 000" en français ?', q_en:'How do you say "1,000" in French?', opts:['cent','mille','million','millier'], ans:1, exp:'Mille est invariable en français : deux mille (pas deux milles). Million et milliard prennent le pluriel normalement.', exp_en:'Mille is invariable: deux mille (not deux milles). Million and milliard take the plural normally.', exp_zh:'Mille是不变的：deux mille（不是deux milles）。Million和milliard正常变复数。'},
    ]
  },

  /* ─── 5 ─── */
  {
    id:5, level:'intermediate',
    title:'Le présent de l\'indicatif', title_en:'The Present Tense',
    desc:'Conjuguer les verbes en -er', desc_en:'Conjugating -er verbs',
    content:`<h2>✏️ Le présent de l'indicatif</h2>
<p>Les verbes du 1er groupe (en <strong>-er</strong>) sont les plus nombreux. Retirez <em>-er</em> et ajoutez les terminaisons.</p>
<h3>Modèle : PARLER (to speak)</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>e</strong></td><td>I speak</td></tr>
<tr><td>Tu parl<strong>es</strong></td><td>You speak</td></tr>
<tr><td>Il/Elle parl<strong>e</strong></td><td>He/She speaks</td></tr>
<tr><td>Nous parl<strong>ons</strong></td><td>We speak</td></tr>
<tr><td>Vous parl<strong>ez</strong></td><td>You speak (plural/formal)</td></tr>
<tr><td>Ils/Elles parl<strong>ent</strong></td><td>They speak</td></tr>
</table>
<h3>Autres verbes courants</h3>
<table class="vocab-table">
<tr><td>aimer</td><td>to love / to like</td></tr>
<tr><td>manger</td><td>to eat</td></tr>
<tr><td>travailler</td><td>to work</td></tr>
<tr><td>habiter</td><td>to live (somewhere)</td></tr>
<tr><td>regarder</td><td>to watch</td></tr>
<tr><td>écouter</td><td>to listen</td></tr>
</table>
<div class="tip-box"><strong>💡 Règle :</strong> infinitif − er + <em>-e, -es, -e, -ons, -ez, -ent</em></div>
<div class="example-box">J'<strong>aime</strong> le chocolat. Nous <strong>habitons</strong> à Paris. Ils <strong>mangent</strong> une pizza.</div>`,
    content_en:`<h2>✏️ The Present Tense (-er verbs)</h2>
<p>French <strong>-er verbs</strong> (1st group) are the most common. Remove <em>-er</em> from the infinitive, then add the endings.</p>
<h3>Model: PARLER (to speak)</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>e</strong></td><td>I speak</td></tr>
<tr><td>Tu parl<strong>es</strong></td><td>You speak (singular/informal)</td></tr>
<tr><td>Il/Elle parl<strong>e</strong></td><td>He/She speaks</td></tr>
<tr><td>Nous parl<strong>ons</strong></td><td>We speak</td></tr>
<tr><td>Vous parl<strong>ez</strong></td><td>You speak (plural/formal)</td></tr>
<tr><td>Ils/Elles parl<strong>ent</strong></td><td>They speak</td></tr>
</table>
<h3>Common -er verbs</h3>
<table class="vocab-table">
<tr><td>aimer</td><td>to love / to like</td></tr>
<tr><td>manger</td><td>to eat</td></tr>
<tr><td>travailler</td><td>to work</td></tr>
<tr><td>habiter</td><td>to live (somewhere)</td></tr>
<tr><td>regarder</td><td>to watch</td></tr>
<tr><td>écouter</td><td>to listen</td></tr>
</table>
<div class="tip-box"><strong>💡 Rule:</strong> infinitive − er + endings: <em>-e, -es, -e, -ons, -ez, -ent</em></div>
<div class="example-box">J'<strong>aime</strong> le chocolat. (I like chocolate.)<br>Nous <strong>habitons</strong> à Paris. (We live in Paris.)<br>Ils <strong>mangent</strong> une pizza. (They are eating a pizza.)</div>`,
    quiz:[
      {q:'Conjuguez PARLER : "We speak" → Nous…', q_en:'Conjugate PARLER: "We speak" → Nous…', opts:['parlons','parlez','parlent','parle'], ans:0, exp:'La terminaison -ons pour nous est la même pour tous les verbes réguliers au présent. Ex: nous mangeons, nous habitons.', exp_en:'The ending -ons for nous is the same for all regular verbs. Ex: nous mangeons, nous habitons.', exp_zh:'-ons结尾用于nous，所有规则动词都适用：nous mangeons, nous habitons。'},
      {q:'Quelle est la terminaison pour "ils/elles" au présent (-er) ?', q_en:'What is the ending for "ils/elles" in the present tense (-er)?', opts:['-e','-ez','-ons','-ent'], ans:3, exp:'La terminaison -ent pour ils/elles est SILENCIEUSE. Ils parlent se prononce exactement comme il parle.', exp_en:'The ending -ent for ils/elles is SILENT. Ils parlent sounds exactly like il parle.', exp_zh:'ils/elles的词尾-ent是不发音的。Ils parlent和il parle发音完全一样。'},
      {q:'"Tu ___ (manger)" — quelle forme est correcte ?', q_en:'"Tu ___ (manger)" — which form is correct?', opts:['mange','manges','mangez','mangeons'], ans:1, exp:'Pour tu avec les verbes en -er : on ajoute -es. Je mange → tu manges. La terminaison -es est muette.', exp_en:'For tu with -er verbs: add -es. Je mange → tu manges. The ending -es is silent.', exp_zh:'tu + er动词：加-es。Je mange → tu manges。词尾-es不发音。'},
      {q:'L\'infinitif de "j\'habite" est…', q_en:'The infinitive of "j\'habite" is…', opts:['habiter','avoir','être','aller'], ans:0, exp:'J\'habite vient de habiter. L\'infinitif se retrouve en ajoutant -er au radical : habit- + er = habiter.', exp_en:'J\'habite comes from habiter. Find the infinitive by adding -er to the stem: habit- + er = habiter.', exp_zh:'j\'habite来自habiter。词干habit-加-er得到不定式：habiter。'},
      {q:'"Vous ___ (écouter)" — quelle forme est correcte ?', q_en:'"Vous ___ (écouter)" — which form is correct?', opts:['écoutent','écoutes','écoutons','écoutez'], ans:3, exp:'La terminaison -ez pour vous est caractéristique. C\'est aussi la base de l\'impératif : Écoutez ! Parlez !', exp_en:'The ending -ez for vous is characteristic. It is also the imperative base: Écoutez! Parlez!', exp_zh:'-ez是vous的特征词尾，也是命令式的基础：Écoutez！Parlez！'},
    ]
  },

  /* ─── 6 ─── */
  {
    id:6, level:'intermediate',
    title:'Le passé composé', title_en:'The Passé Composé',
    desc:'Parler d\'actions passées', desc_en:'Talking about past actions',
    content:`<h2>⏮️ Le passé composé</h2>
<p>Le temps du passé le plus utilisé à l'oral. Formule : <strong>avoir</strong> ou <strong>être</strong> (présent) + <strong>participe passé</strong>.</p>
<h3>Avec AVOIR (majorité des verbes)</h3>
<table class="vocab-table">
<tr><td>J'ai mangé</td><td>I ate</td></tr>
<tr><td>Tu as parlé</td><td>You spoke</td></tr>
<tr><td>Il a fini</td><td>He finished</td></tr>
<tr><td>Nous avons regardé</td><td>We watched</td></tr>
</table>
<h3>Participes passés courants</h3>
<table class="vocab-table">
<tr><td>parler → parlé</td><td>finir → fini</td></tr>
<tr><td>manger → mangé</td><td>faire → fait</td></tr>
<tr><td>avoir → eu</td><td>voir → vu</td></tr>
<tr><td>prendre → pris</td><td>être → été</td></tr>
</table>
<h3>Avec ÊTRE (verbes de mouvement + pronominaux)</h3>
<table class="vocab-table">
<tr><td>Je suis allé(e)</td><td>I went</td></tr>
<tr><td>Elle est venue</td><td>She came</td></tr>
<tr><td>Ils sont partis</td><td>They left</td></tr>
</table>
<div class="tip-box"><strong>💡 Accord avec ÊTRE :</strong> le participe s'accorde avec le sujet : <em>Elle est allée</em> (pas allé).</div>
<div class="example-box">Hier, j'<strong>ai mangé</strong> une pizza et j'<strong>ai regardé</strong> un film.<br>Elle <strong>est arrivée</strong> à 8h ce matin.</div>`,
    content_en:`<h2>⏮️ The Passé Composé</h2>
<p>The most common past tense in spoken French. Formula: <strong>avoir</strong> or <strong>être</strong> (present) + <strong>past participle</strong>.</p>
<h3>With AVOIR (most verbs)</h3>
<table class="vocab-table">
<tr><td>J'ai mangé</td><td>I ate / I have eaten</td></tr>
<tr><td>Tu as parlé</td><td>You spoke</td></tr>
<tr><td>Il a fini</td><td>He finished</td></tr>
<tr><td>Nous avons regardé</td><td>We watched</td></tr>
</table>
<h3>Common past participles</h3>
<table class="vocab-table">
<tr><td>parler → parlé</td><td>finir → fini</td></tr>
<tr><td>manger → mangé</td><td>faire → fait (done)</td></tr>
<tr><td>avoir → eu (had)</td><td>voir → vu (seen)</td></tr>
<tr><td>prendre → pris (taken)</td><td>être → été (been)</td></tr>
</table>
<h3>With ÊTRE (motion verbs + reflexive)</h3>
<table class="vocab-table">
<tr><td>Je suis allé(e)</td><td>I went</td></tr>
<tr><td>Elle est venue</td><td>She came</td></tr>
<tr><td>Ils sont partis</td><td>They left</td></tr>
</table>
<div class="tip-box"><strong>💡 Agreement with ÊTRE:</strong> The past participle agrees with the subject: <em>Elle est allée</em> (female subject → add e).</div>
<div class="example-box">Hier, j'<strong>ai mangé</strong> une pizza. (Yesterday, I ate a pizza.)<br>Elle <strong>est arrivée</strong> à 8h. (She arrived at 8am.)</div>`,
    quiz:[
      {q:'Le passé composé de "manger" (je) est…', q_en:'The passé composé of "manger" (je) is…', opts:['j\'ai mangé','j\'ai manger','je suis mangé','j\'avais mangé'], ans:0, exp:'Passé composé = avoir/être + participe passé. Pour -er : participe en -é. J\'ai + mangé (pas manger).', exp_en:'Passé composé = avoir/être + past participle. For -er verbs: participle ends in -é. J\'ai + mangé (not manger).', exp_zh:'复合过去时 = avoir/être + 过去分词。-er动词过去分词以-é结尾：j\'ai + mangé。'},
      {q:'Quel est le participe passé de "faire" ?', q_en:'What is the past participle of "faire"?', opts:['faisé','feru','fait','fais'], ans:2, exp:'Faire → fait (irrégulier). Autres irréguliers courants : être→été, avoir→eu, aller→allé, voir→vu, prendre→pris.', exp_en:'Faire → fait (irregular). Other common irregulars: être→été, avoir→eu, aller→allé, voir→vu, prendre→pris.', exp_zh:'Faire的过去分词是fait（不规则）。其他常见不规则：être→été, avoir→eu, voir→vu, prendre→pris。'},
      {q:'"Elle ___ allée" — quel auxiliaire ?', q_en:'"Elle ___ allée" — which auxiliary verb?', opts:['a','est','aura','avait'], ans:1, exp:'Aller utilise être comme auxiliaire (verbe de mouvement). Mnémotechnique DR MRS VANDERTRAMP : Devenir, Revenir, Monter...', exp_en:'Aller uses être as auxiliary (motion verb). Mnemonic DR MRS VANDERTRAMP: Devenir, Revenir, Monter...', exp_zh:'Aller用être作助动词（位移动词）。记忆法：DR MRS VANDERTRAMP：Devenir, Revenir, Monter...'},
      {q:'Pourquoi dit-on "elle est allée" (avec e) ?', q_en:'Why do we say "elle est allée" (with e)?', opts:['C\'est incorrect','Le participe s\'accorde avec le sujet féminin','Avec être, pas d\'accord','Allé est invariable'], ans:1, exp:'Avec être, le participe s\'accorde avec le sujet : elle est allée (+e), elles sont allées (+es).', exp_en:'With être, the past participle agrees with the subject: elle est allée (+e), elles sont allées (+es).', exp_zh:'用être时，过去分词与主语一致：elle est allée（+e），elles sont allées（+es）。'},
      {q:'Le participe passé de "voir" est…', q_en:'The past participle of "voir" is…', opts:['voyé','vu','voir','vit'], ans:1, exp:'Voir → vu (irrégulier). Autres participes en -u : lire→lu, boire→bu, savoir→su, vouloir→voulu.', exp_en:'Voir → vu (irregular). Other -u participles: lire→lu, boire→bu, savoir→su, vouloir→voulu.', exp_zh:'Voir→vu（不规则）。其他-u过去分词：lire→lu, boire→bu, savoir→su, vouloir→voulu。'},
    ]
  },

  /* ─── 7 ─── */
  {
    id:7, level:'intermediate',
    title:'Exprimer ses goûts', title_en:'Expressing Likes & Dislikes',
    desc:'J\'aime, je déteste, je préfère…', desc_en:'I like, I hate, I prefer…',
    content:`<h2>❤️ Exprimer ses goûts</h2>
<h3>Les expressions (du + au –)</h3>
<table class="vocab-table">
<tr><td>J'adore…</td><td>I love… (very strong)</td></tr>
<tr><td>J'aime beaucoup…</td><td>I really like…</td></tr>
<tr><td>J'aime bien…</td><td>I quite like…</td></tr>
<tr><td>J'aime…</td><td>I like…</td></tr>
<tr><td>Je n'aime pas trop…</td><td>I don't really like…</td></tr>
<tr><td>Je n'aime pas…</td><td>I don't like…</td></tr>
<tr><td>Je déteste…</td><td>I hate…</td></tr>
</table>
<h3>Autres expressions</h3>
<table class="vocab-table">
<tr><td>Je préfère…</td><td>I prefer…</td></tr>
<tr><td>Ça me plaît.</td><td>I like it.</td></tr>
<tr><td>Ça m'ennuie.</td><td>It bores me.</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
</table>
<div class="tip-box"><strong>💡 Attention :</strong> "J'aime bien" est MOINS fort que "J'aime" — c'est le contraire de l'anglais !</div>
<div class="example-box">— Tu aimes le football ?<br>— J'<strong>adore</strong> ! Mais je <strong>déteste</strong> le tennis. Et toi, tu <strong>préfères</strong> quel sport ?</div>`,
    content_en:`<h2>❤️ Expressing Likes & Dislikes</h2>
<h3>Expressions (strongest to weakest)</h3>
<table class="vocab-table">
<tr><td>J'adore…</td><td>I love… (very strong)</td></tr>
<tr><td>J'aime beaucoup…</td><td>I really like…</td></tr>
<tr><td>J'aime bien…</td><td>I quite like…</td></tr>
<tr><td>J'aime…</td><td>I like…</td></tr>
<tr><td>Je n'aime pas trop…</td><td>I don't really like…</td></tr>
<tr><td>Je n'aime pas…</td><td>I don't like…</td></tr>
<tr><td>Je déteste…</td><td>I hate…</td></tr>
</table>
<h3>Other useful expressions</h3>
<table class="vocab-table">
<tr><td>Je préfère…</td><td>I prefer…</td></tr>
<tr><td>Ça me plaît.</td><td>I like it. (it pleases me)</td></tr>
<tr><td>Ça m'ennuie.</td><td>It bores me.</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
</table>
<div class="tip-box"><strong>💡 Watch out:</strong> "J'aime bien" is WEAKER than "J'aime" — the opposite of how "I like you very much" works in English!</div>
<div class="example-box">— Tu aimes le football? (Do you like football?)<br>— J'<strong>adore</strong> ! Mais je <strong>déteste</strong> le tennis. (I love it! But I hate tennis.)</div>`,
    quiz:[
      {q:'Quelle expression est la plus forte positivement ?', q_en:'Which expression is the most positive?', opts:['J\'aime','J\'aime bien','J\'adore','J\'aime beaucoup'], ans:2, exp:'Échelle du positif : j\'aime bien, puis j\'aime, puis j\'adore. Dans l\'autre sens : je n\'aime pas, puis je déteste.', exp_en:'The positive scale: j\'aime bien, then j\'aime, then j\'adore. The other way: je n\'aime pas, then je déteste.', exp_zh:'喜欢的程度递增：j\'aime bien → j\'aime → j\'adore。相反方向：je n\'aime pas → je déteste。'},
      {q:'"Je déteste" signifie…', q_en:'"Je déteste" means…', opts:['I like','I prefer','I hate','I don\'t mind'], ans:2, exp:'Détester est le contraire d\'adorer. Plus mesuré : « je n\'aime pas » ou « ce n\'est pas mon truc ».', exp_en:'Détester is the opposite of adorer. Milder: « je n\'aime pas » or « ce n\'est pas mon truc ».', exp_zh:'Détester 是 adorer 的反义词。语气较缓的说法：« je n\'aime pas » 或 « ce n\'est pas mon truc »。'},
      {q:'"J\'aime bien" est… "J\'aime"', q_en:'"J\'aime bien" is __ "J\'aime"', opts:['plus fort que / stronger than','moins fort que / weaker than','identique à / the same as','le contraire de / the opposite of'], ans:1, exp:'Ici « bien » atténue au lieu de renforcer : j\'aime bien est plus tiède que j\'aime. C\'est un piège pour les anglophones.', exp_en:'Here « bien » softens instead of strengthening: j\'aime bien is weaker than j\'aime. A trap for English speakers.', exp_zh:'这里的 « bien » 起弱化而非强化作用：j\'aime bien 比 j\'aime 更淡。这是英语母语者的陷阱。'},
      {q:'"Ça me plaît" peut se traduire par…', q_en:'"Ça me plaît" can be translated as…', opts:['It bores me','I prefer it','I like it','It\'s delicious'], ans:2, exp:'« Ça me plaît » inverse la construction : c\'est la chose qui plaît à la personne, comme l\'espagnol « me gusta ».', exp_en:'« Ça me plaît » inverts the structure: the thing pleases the person, like Spanish « me gusta ».', exp_zh:'« Ça me plaît » 的结构是倒过来的：是「物」让「人」喜欢，类似西班牙语的 me gusta。'},
      {q:'Comment dit-on "I prefer" en français ?', q_en:'How do you say "I prefer" in French?', opts:['J\'aime','Je veux','Je préfère','Je déteste'], ans:2, exp:'Préférer change d\'accent selon la personne : je préfère, mais nous préférons.', exp_en:'Préférer changes its accent depending on the person: je préfère, but nous préférons.', exp_zh:'Préférer 的重音符号随人称变化：je préfère，但 nous préférons。'},
    ]
  },

  /* ─── 8 ─── */
  {
    id:8, level:'intermediate',
    title:'L\'imparfait', title_en:'The Imperfect Tense',
    desc:'Décrire le passé et les habitudes', desc_en:'Describing the past and habits',
    content:`<h2>⏳ L'imparfait</h2>
<p>L'imparfait s'utilise pour les <strong>habitudes passées</strong>, les <strong>descriptions</strong> dans le passé, et les actions en cours interrompues.</p>
<h3>Formation</h3>
<div class="tip-box"><strong>Radical :</strong> prendre la forme <em>nous</em> au présent, retirer <em>-ons</em>, puis ajouter les terminaisons.</div>
<h3>Terminaisons de l'imparfait</h3>
<table class="vocab-table">
<tr><td>je / j'</td><td><strong>-ais</strong></td></tr>
<tr><td>tu</td><td><strong>-ais</strong></td></tr>
<tr><td>il / elle</td><td><strong>-ait</strong></td></tr>
<tr><td>nous</td><td><strong>-ions</strong></td></tr>
<tr><td>vous</td><td><strong>-iez</strong></td></tr>
<tr><td>ils / elles</td><td><strong>-aient</strong></td></tr>
</table>
<h3>Exemple : PARLER</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>ais</strong></td><td>I was speaking / I used to speak</td></tr>
<tr><td>Tu parl<strong>ais</strong></td><td>You were speaking</td></tr>
<tr><td>Il parl<strong>ait</strong></td><td>He was speaking</td></tr>
<tr><td>Nous parl<strong>ions</strong></td><td>We were speaking</td></tr>
<tr><td>Vous parl<strong>iez</strong></td><td>You were speaking</td></tr>
<tr><td>Ils parl<strong>aient</strong></td><td>They were speaking</td></tr>
</table>
<h3>Exception : ÊTRE</h3>
<table class="vocab-table">
<tr><td>j'étais</td><td>tu étais</td></tr>
<tr><td>il était</td><td>nous étions</td></tr>
<tr><td>vous étiez</td><td>ils étaient</td></tr>
</table>
<div class="tip-box"><strong>💡 Quand utiliser l'imparfait ?</strong><br>
• Habitude passée : <em>Quand j'étais enfant, je mangeais des bonbons.</em><br>
• Description : <em>Il faisait beau. La mer était bleue.</em><br>
• Action interrompue : <em>Je regardais la télé quand il est arrivé.</em></div>`,
    content_en:`<h2>⏳ The Imperfect Tense (L'imparfait)</h2>
<p>Use the imperfect for <strong>past habits</strong>, <strong>descriptions in the past</strong>, and ongoing actions that were interrupted.</p>
<h3>How to form it</h3>
<div class="tip-box"><strong>Stem:</strong> Take the <em>nous</em> form in the present tense, remove <em>-ons</em>, then add the imperfect endings.</div>
<h3>Imperfect endings</h3>
<table class="vocab-table">
<tr><td>je / j'</td><td><strong>-ais</strong></td></tr>
<tr><td>tu</td><td><strong>-ais</strong></td></tr>
<tr><td>il / elle</td><td><strong>-ait</strong></td></tr>
<tr><td>nous</td><td><strong>-ions</strong></td></tr>
<tr><td>vous</td><td><strong>-iez</strong></td></tr>
<tr><td>ils / elles</td><td><strong>-aient</strong></td></tr>
</table>
<h3>Example: PARLER (to speak)</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>ais</strong></td><td>I was speaking / I used to speak</td></tr>
<tr><td>Tu parl<strong>ais</strong></td><td>You were speaking</td></tr>
<tr><td>Il parl<strong>ait</strong></td><td>He was speaking</td></tr>
<tr><td>Nous parl<strong>ions</strong></td><td>We were speaking</td></tr>
<tr><td>Vous parl<strong>iez</strong></td><td>You were speaking</td></tr>
<tr><td>Ils parl<strong>aient</strong></td><td>They were speaking</td></tr>
</table>
<h3>Exception: ÊTRE (to be)</h3>
<table class="vocab-table">
<tr><td>j'étais (I was)</td><td>tu étais (you were)</td></tr>
<tr><td>il était (he was)</td><td>nous étions (we were)</td></tr>
<tr><td>vous étiez (you were)</td><td>ils étaient (they were)</td></tr>
</table>
<div class="tip-box"><strong>💡 When to use the imperfect?</strong><br>
• Past habit: <em>Quand j'étais enfant, je mangeais des bonbons.</em> (When I was a child, I used to eat candy.)<br>
• Description: <em>Il faisait beau.</em> (The weather was nice.)<br>
• Interrupted action: <em>Je regardais la télé quand il est arrivé.</em> (I was watching TV when he arrived.)</div>`,
    quiz:[
      {q:'L\'imparfait de "parler" (je) est…', q_en:'The imperfect of "parler" (je) is…', opts:['je parlais','j\'ai parlé','je parlerai','je parle'], ans:0, exp:'Terminaisons de l\'imparfait, identiques pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient.', exp_en:'Imperfect endings, identical for every verb: -ais, -ais, -ait, -ions, -iez, -aient.', exp_zh:'未完成过去时的词尾对所有动词都一样：-ais, -ais, -ait, -ions, -iez, -aient。'},
      {q:'Quelle est la terminaison pour "nous" à l\'imparfait ?', q_en:'What is the "nous" ending in the imperfect?', opts:['-ons','-ions','-aient','-iez'], ans:1, exp:'Nous prend toujours -ions à l\'imparfait : nous parlions, nous finissions, nous avions.', exp_en:'Nous always takes -ions in the imperfect: nous parlions, nous finissions, nous avions.', exp_zh:'未完成过去时中 nous 永远用 -ions：nous parlions, nous finissions, nous avions。'},
      {q:'L\'imparfait de "être" (il) est…', q_en:'The imperfect of "être" (il) is…', opts:['il était','il est','il a été','il sera'], ans:0, exp:'Être est le seul verbe irrégulier à l\'imparfait : j\'étais, tu étais, il était, nous étions.', exp_en:'Être is the only irregular verb in the imperfect: j\'étais, tu étais, il était, nous étions.', exp_zh:'Être 是未完成过去时中唯一的不规则动词：j\'étais, tu étais, il était, nous étions。'},
      {q:'L\'imparfait s\'utilise pour…', q_en:'The imperfect is used for…', opts:['une action future','une habitude passée','une action terminée ponctuelle','un ordre'], ans:1, exp:'L\'imparfait décrit l\'habitude, le décor et l\'état. L\'action ponctuelle, elle, va au passé composé.', exp_en:'The imperfect describes habits, background and states. A one-off action goes in the passé composé.', exp_zh:'未完成过去时描写习惯、背景和状态。一次性的动作则用复合过去时。'},
      {q:'Pour former l\'imparfait, on part de la forme…', q_en:'To form the imperfect, we start from the __ form of the present tense.', opts:['"je" au présent','"vous" au présent','"nous" au présent','"ils" au présent'], ans:2, exp:'On part de la forme « nous » du présent, on retire -ons et on ajoute les terminaisons : nous finissons donne je finissais.', exp_en:'Take the « nous » form of the present, drop -ons and add the endings: nous finissons gives je finissais.', exp_zh:'取现在时的 nous 形式，去掉 -ons，加上词尾：nous finissons → je finissais。'},
    ]
  },

  /* ─── 9 ─── */
  {
    id:9, level:'intermediate',
    title:'Le futur proche', title_en:'The Near Future',
    desc:'Aller + infinitif pour parler de l\'avenir', desc_en:'Aller + infinitive to talk about the future',
    content:`<h2>🔜 Le futur proche</h2>
<p>Le futur proche exprime une action <strong>future planifiée</strong> ou imminente. C'est le temps le plus simple pour parler du futur !</p>
<h3>Formation</h3>
<div class="tip-box"><strong>Formule :</strong> <em>aller</em> (conjugué au présent) + infinitif du verbe</div>
<h3>Conjugaison de ALLER (présent)</h3>
<table class="vocab-table">
<tr><td>Je <strong>vais</strong></td><td>Nous <strong>allons</strong></td></tr>
<tr><td>Tu <strong>vas</strong></td><td>Vous <strong>allez</strong></td></tr>
<tr><td>Il/Elle <strong>va</strong></td><td>Ils/Elles <strong>vont</strong></td></tr>
</table>
<h3>Exemples</h3>
<table class="vocab-table">
<tr><td>Je vais manger.</td><td>I'm going to eat.</td></tr>
<tr><td>Tu vas partir.</td><td>You are going to leave.</td></tr>
<tr><td>Elle va travailler.</td><td>She is going to work.</td></tr>
<tr><td>Nous allons voyager.</td><td>We are going to travel.</td></tr>
<tr><td>Vous allez apprendre.</td><td>You are going to learn.</td></tr>
<tr><td>Ils vont jouer.</td><td>They are going to play.</td></tr>
</table>
<h3>À la forme négative</h3>
<table class="vocab-table">
<tr><td>Je ne vais pas manger.</td><td>I'm not going to eat.</td></tr>
<tr><td>Il ne va pas venir.</td><td>He is not going to come.</td></tr>
</table>
<div class="tip-box"><strong>💡 Comparaison :</strong><br>
• Futur proche → action planifiée, certaine : <em>Ce soir, je vais regarder un film.</em><br>
• Souvent accompagné de : <em>ce soir, demain, bientôt, dans cinq minutes…</em></div>`,
    content_en:`<h2>🔜 The Near Future (Le futur proche)</h2>
<p>Use the near future for a <strong>planned or imminent</strong> future action. It's the easiest way to talk about the future in French!</p>
<h3>Formula</h3>
<div class="tip-box"><strong>Formula:</strong> <em>aller</em> (conjugated in the present) + infinitive of any verb</div>
<h3>Conjugation of ALLER (present tense)</h3>
<table class="vocab-table">
<tr><td>Je <strong>vais</strong> (I am going)</td><td>Nous <strong>allons</strong> (We are going)</td></tr>
<tr><td>Tu <strong>vas</strong> (You are going)</td><td>Vous <strong>allez</strong> (You are going)</td></tr>
<tr><td>Il/Elle <strong>va</strong> (He/She is going)</td><td>Ils/Elles <strong>vont</strong> (They are going)</td></tr>
</table>
<h3>Examples</h3>
<table class="vocab-table">
<tr><td>Je vais manger.</td><td>I'm going to eat.</td></tr>
<tr><td>Tu vas partir.</td><td>You are going to leave.</td></tr>
<tr><td>Elle va travailler.</td><td>She is going to work.</td></tr>
<tr><td>Nous allons voyager.</td><td>We are going to travel.</td></tr>
<tr><td>Vous allez apprendre.</td><td>You are going to learn.</td></tr>
<tr><td>Ils vont jouer.</td><td>They are going to play.</td></tr>
</table>
<h3>Negative form</h3>
<table class="vocab-table">
<tr><td>Je ne vais pas manger.</td><td>I'm not going to eat.</td></tr>
<tr><td>Il ne va pas venir.</td><td>He is not going to come.</td></tr>
</table>
<div class="tip-box"><strong>💡 Usage tip:</strong> Often used with time expressions like: <em>ce soir</em> (tonight), <em>demain</em> (tomorrow), <em>bientôt</em> (soon), <em>dans cinq minutes</em> (in five minutes).</div>`,
    quiz:[
      {q:'Le futur proche se forme avec…', q_en:'The near future is formed with…', opts:['avoir + infinitif','être + participe passé','aller + infinitif','vouloir + infinitif'], ans:2, exp:'Futur proche = aller conjugué au présent + infinitif. Il exprime un futur immédiat ou certain.', exp_en:'Futur proche = aller in the present + infinitive. It expresses an immediate or certain future.', exp_zh:'近将来时 = aller 的现在时 + 不定式。表示即将发生或确定发生的未来。'},
      {q:'"She is going to eat" en français est…', q_en:'"She is going to eat" in French is…', opts:['Elle va manger','Elle ira manger','Elle mangera','Elle mange'], ans:0, exp:'Elle va manger : aller à la troisième personne, suivi de l\'infinitif, jamais d\'un participe.', exp_en:'Elle va manger: aller in the third person, followed by the infinitive, never a participle.', exp_zh:'Elle va manger：aller 的第三人称 + 不定式，绝不用过去分词。'},
      {q:'"Nous ___ travailler" (futur proche)', q_en:'"Nous ___ travailler" (near future)', opts:['allons','irons','travaillerons','avons'], ans:0, exp:'Aller au présent : je vais, tu vas, il va, nous allons, vous allez, ils vont.', exp_en:'Aller in the present: je vais, tu vas, il va, nous allons, vous allez, ils vont.', exp_zh:'Aller 的现在时：je vais, tu vas, il va, nous allons, vous allez, ils vont。'},
      {q:'"Vous allez partir" — quel est l\'infinitif ?', q_en:'"Vous allez partir" — what is the infinitive?', opts:['partis','parti','partir','partez'], ans:2, exp:'Le second verbe reste toujours à l\'infinitif : vous allez partir, ils vont finir, nous allons voir.', exp_en:'The second verb always stays in the infinitive: vous allez partir, ils vont finir, nous allons voir.', exp_zh:'第二个动词永远保持不定式：vous allez partir, ils vont finir, nous allons voir。'},
      {q:'Comment dit-on "They are not going to come" ?', q_en:'How do you say "They are not going to come"?', opts:['Ils ne vont pas venir','Ils vont ne pas venir','Ils allaient venir','Ils ne sont pas venus'], ans:0, exp:'La négation encadre le verbe conjugué, pas l\'infinitif : ils NE vont PAS venir.', exp_en:'The negation wraps around the conjugated verb, not the infinitive: ils NE vont PAS venir.', exp_zh:'否定要框住变位动词，而不是不定式：ils NE vont PAS venir。'},
    ]
  },

  /* ─── 10 ─── */
  {
    id:10, level:'intermediate',
    title:'Le futur simple', title_en:'The Simple Future',
    desc:'Parler de l\'avenir avec certitude', desc_en:'Talking about the future with certainty',
    content:`<h2>🔮 Le futur simple</h2>
<p>Le futur simple s'utilise pour des événements futurs, des prédictions, ou des promesses.</p>
<h3>Formation régulière</h3>
<div class="tip-box"><strong>Formule :</strong> infinitif + terminaisons <em>-ai, -as, -a, -ons, -ez, -ont</em><br>(Pour les verbes en <em>-re</em>, on supprime le <em>e</em> final avant d'ajouter les terminaisons.)</div>
<h3>Exemple : PARLER</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>erai</strong></td><td>I will speak</td></tr>
<tr><td>Tu parl<strong>eras</strong></td><td>You will speak</td></tr>
<tr><td>Il/Elle parl<strong>era</strong></td><td>He/She will speak</td></tr>
<tr><td>Nous parl<strong>erons</strong></td><td>We will speak</td></tr>
<tr><td>Vous parl<strong>erez</strong></td><td>You will speak</td></tr>
<tr><td>Ils/Elles parl<strong>eront</strong></td><td>They will speak</td></tr>
</table>
<h3>Radicaux irréguliers (à mémoriser !)</h3>
<table class="vocab-table">
<tr><td>être → <strong>ser-</strong></td><td>je serai (I will be)</td></tr>
<tr><td>avoir → <strong>aur-</strong></td><td>j'aurai (I will have)</td></tr>
<tr><td>aller → <strong>ir-</strong></td><td>j'irai (I will go)</td></tr>
<tr><td>faire → <strong>fer-</strong></td><td>je ferai (I will do)</td></tr>
<tr><td>venir → <strong>viendr-</strong></td><td>je viendrai (I will come)</td></tr>
<tr><td>voir → <strong>verr-</strong></td><td>je verrai (I will see)</td></tr>
<tr><td>pouvoir → <strong>pourr-</strong></td><td>je pourrai (I will be able)</td></tr>
<tr><td>vouloir → <strong>voudr-</strong></td><td>je voudrai (I will want)</td></tr>
</table>
<div class="tip-box"><strong>💡 Futur proche vs futur simple :</strong><br>
• Futur proche → action certaine et proche : <em>Je vais partir maintenant.</em><br>
• Futur simple → prédiction ou promesse : <em>Un jour, je parlerai parfaitement français !</em></div>`,
    content_en:`<h2>🔮 The Simple Future (Le futur simple)</h2>
<p>Use the simple future for future events, predictions, and promises.</p>
<h3>Regular formation</h3>
<div class="tip-box"><strong>Formula:</strong> infinitive + endings <em>-ai, -as, -a, -ons, -ez, -ont</em><br>(For <em>-re</em> verbs, drop the final <em>e</em> before adding endings.)</div>
<h3>Example: PARLER (to speak)</h3>
<table class="vocab-table">
<tr><td>Je parl<strong>erai</strong></td><td>I will speak</td></tr>
<tr><td>Tu parl<strong>eras</strong></td><td>You will speak</td></tr>
<tr><td>Il/Elle parl<strong>era</strong></td><td>He/She will speak</td></tr>
<tr><td>Nous parl<strong>erons</strong></td><td>We will speak</td></tr>
<tr><td>Vous parl<strong>erez</strong></td><td>You will speak</td></tr>
<tr><td>Ils/Elles parl<strong>eront</strong></td><td>They will speak</td></tr>
</table>
<h3>Irregular stems (must memorise!)</h3>
<table class="vocab-table">
<tr><td>être → <strong>ser-</strong></td><td>je serai (I will be)</td></tr>
<tr><td>avoir → <strong>aur-</strong></td><td>j'aurai (I will have)</td></tr>
<tr><td>aller → <strong>ir-</strong></td><td>j'irai (I will go)</td></tr>
<tr><td>faire → <strong>fer-</strong></td><td>je ferai (I will do/make)</td></tr>
<tr><td>venir → <strong>viendr-</strong></td><td>je viendrai (I will come)</td></tr>
<tr><td>voir → <strong>verr-</strong></td><td>je verrai (I will see)</td></tr>
<tr><td>pouvoir → <strong>pourr-</strong></td><td>je pourrai (I will be able to)</td></tr>
<tr><td>vouloir → <strong>voudr-</strong></td><td>je voudrai (I will want)</td></tr>
</table>
<div class="tip-box"><strong>💡 Near future vs simple future:</strong><br>
• Near future → certain, imminent action: <em>Je vais partir maintenant.</em> (I'm going to leave now.)<br>
• Simple future → prediction or promise: <em>Un jour, je parlerai parfaitement français !</em> (One day, I will speak French perfectly!)</div>`,
    quiz:[
      {q:'La terminaison pour "je" au futur simple est…', q_en:'The ending for "je" in the simple future is…', opts:['-ai','-as','-a','-ons'], ans:0, exp:'Terminaisons du futur simple : -ai, -as, -a, -ons, -ez, -ont. Ce sont celles du verbe avoir au présent.', exp_en:'Simple future endings: -ai, -as, -a, -ons, -ez, -ont. They are the present tense forms of avoir.', exp_zh:'简单将来时词尾：-ai, -as, -a, -ons, -ez, -ont。正是 avoir 的现在时形式。'},
      {q:'Le futur simple de "être" (nous) est…', q_en:'The simple future of "être" (nous) is…', opts:['nous serons','nous sommes','nous étions','nous avons été'], ans:0, exp:'Être a le radical ser- : je serai, tu seras, il sera, nous serons, vous serez, ils seront.', exp_en:'Être has the stem ser-: je serai, tu seras, il sera, nous serons, vous serez, ils seront.', exp_zh:'Être 的词干是 ser-：je serai, tu seras, il sera, nous serons, vous serez, ils seront。'},
      {q:'"Faire" au futur simple a le radical…', q_en:'"Faire" in the simple future has the stem…', opts:['fer-','fair-','fait-','faiss-'], ans:0, exp:'Radicaux irréguliers à retenir : faire donne fer-, aller donne ir-, avoir donne aur-, être donne ser-, venir donne viendr-.', exp_en:'Irregular stems to memorise: faire gives fer-, aller gives ir-, avoir gives aur-, être gives ser-, venir gives viendr-.', exp_zh:'需要记住的不规则词干：faire → fer-，aller → ir-，avoir → aur-，être → ser-，venir → viendr-。'},
      {q:'Conjuguez "aller" (ils) au futur simple', q_en:'Conjugate "aller" (ils) in the simple future', opts:['ils iront','ils vont aller','ils allaient','ils sont allés'], ans:0, exp:'Aller au futur : j\'irai, tu iras, il ira, nous irons, vous irez, ils iront. Le radical est ir-.', exp_en:'Aller in the future: j\'irai, tu iras, il ira, nous irons, vous irez, ils iront. The stem is ir-.', exp_zh:'Aller 的将来时：j\'irai, tu iras, il ira, nous irons, vous irez, ils iront。词干是 ir-。'},
      {q:'"Tu (finir) ___" au futur simple', q_en:'"Tu (finir) ___" in the simple future', opts:['tu finiras','tu finis','tu finissais','tu as fini'], ans:0, exp:'Pour les verbes réguliers, le radical est l\'infinitif entier : finir donne finirai, parler donne parlerai.', exp_en:'For regular verbs the stem is the whole infinitive: finir gives finirai, parler gives parlerai.', exp_zh:'规则动词的词干就是整个不定式：finir → finirai，parler → parlerai。'},
    ]
  },

  /* ─── 11 ─── */
  {
    id:11, level:'beginner',
    title:'Les articles', title_en:'French Articles',
    desc:'Le, la, les, un, une, des…', desc_en:'Le, la, les, un, une, des…',
    content:`<h2>📌 Les articles</h2>
<p>En français, chaque nom est accompagné d'un article qui indique son genre (masculin/féminin) et son nombre (singulier/pluriel).</p>
<h3>Articles définis (the)</h3>
<table class="vocab-table">
<tr><td>le</td><td>masculin singulier → le chat, le livre</td></tr>
<tr><td>la</td><td>féminin singulier → la maison, la fleur</td></tr>
<tr><td>l'</td><td>devant voyelle/h → l'ami, l'hôtel</td></tr>
<tr><td>les</td><td>pluriel (m. et f.) → les enfants, les filles</td></tr>
</table>
<h3>Articles indéfinis (a / an / some)</h3>
<table class="vocab-table">
<tr><td>un</td><td>masculin singulier → un chien, un homme</td></tr>
<tr><td>une</td><td>féminin singulier → une femme, une idée</td></tr>
<tr><td>des</td><td>pluriel → des livres, des amis</td></tr>
</table>
<div class="tip-box"><strong>💡 Élision :</strong> <em>le</em> et <em>la</em> deviennent <em>l'</em> devant une voyelle ou un h muet : <em>l'école, l'homme</em>.</div>
<div class="example-box">Le chien joue avec une balle. (The dog plays with a ball.)<br>Des enfants mangent des pommes. (Some children eat apples.)</div>`,
    content_en:`<h2>📌 French Articles</h2>
<p>Every French noun needs an article that shows its gender (masculine/feminine) and number (singular/plural).</p>
<h3>Definite articles (= "the")</h3>
<table class="vocab-table">
<tr><td>le</td><td>masculine singular → le chat (the cat), le livre (the book)</td></tr>
<tr><td>la</td><td>feminine singular → la maison (the house), la fleur (the flower)</td></tr>
<tr><td>l'</td><td>before a vowel or silent h → l'ami (the friend), l'hôtel</td></tr>
<tr><td>les</td><td>all plurals → les enfants (the children)</td></tr>
</table>
<h3>Indefinite articles (= "a / an / some")</h3>
<table class="vocab-table">
<tr><td>un</td><td>masculine singular → un chien (a dog)</td></tr>
<tr><td>une</td><td>feminine singular → une femme (a woman)</td></tr>
<tr><td>des</td><td>plural → des livres (some books)</td></tr>
</table>
<div class="tip-box"><strong>💡 Elision:</strong> <em>le</em> and <em>la</em> shorten to <em>l'</em> before a vowel or silent h: <em>l'école</em> (the school), <em>l'homme</em> (the man).</div>
<div class="example-box">Le chien joue avec une balle. (The dog plays with a ball.)<br>Des enfants mangent des pommes. (Some children eat some apples.)</div>`,
    quiz:[
      {q:'Quel article utilise-t-on devant "chat" (masculin) ?', q_en:'Which article goes before "chat" (masculine)?', opts:['la','le','les','une'], ans:1, exp:'Chat est masculin → article défini le. La règle : le (masc. sing.), la (fém. sing.), l\' (devant voyelle), les (pluriel).', exp_en:'Chat is masculine → definite article le. Rule: le (masc.), la (fem.), l\' (before vowel), les (plural).', exp_zh:'Chat是阳性→定冠词le。规则：le（阳性单数），la（阴性单数），l\'（元音前），les（复数）。'},
      {q:'Comment dit-on "a woman" en français ?', q_en:'How do you say "a woman" in French?', opts:['le femme','un femme','une femme','des femmes'], ans:2, exp:'Femme est féminin → article indéfini une. Règle : un (masc. sing.), une (fém. sing.), des (pluriel).', exp_en:'Femme is feminine → indefinite article une. Rule: un (masc.), une (fem.), des (plural).', exp_zh:'Femme是阴性→不定冠词une。规则：un（阳性），une（阴性），des（复数）。'},
      {q:'"___ ami" — quel article utilise-t-on ?', q_en:'"___ ami" — which article is used?', opts:['le','la','l\'','un'], ans:2, exp:'Devant une voyelle ou h muet, le et la deviennent l\' : l\'ami, l\'amie, l\'hôtel, l\'orange.', exp_en:'Before a vowel or silent h, le and la become l\': l\'ami, l\'amie, l\'hôtel, l\'orange.', exp_zh:'在元音或不发音的h前，le和la变为l\'：l\'ami, l\'amie, l\'hôtel。'},
      {q:'Quel article utilise-t-on pour le pluriel (the children) ?', q_en:'Which article is used for "the children"?', opts:['un','une','le','les'], ans:3, exp:'Les est l\'article défini pluriel pour les deux genres : les enfants (masc.), les filles (fém.).', exp_en:'Les is the definite plural article for both genders: les enfants (masc.), les filles (fem.).', exp_zh:'Les是两种性别的复数定冠词：les enfants（阳性），les filles（阴性）。'},
      {q:'"Des livres" utilise l\'article…', q_en:'"Des livres" uses the __ article', opts:['défini singulier','indéfini singulier','défini pluriel','indéfini pluriel'], ans:3, exp:'Des est l\'article indéfini pluriel : un livre → des livres. Ne pas confondre avec les (défini : les livres = the books).', exp_en:'Des is the indefinite plural article: un livre → des livres. Don\'t confuse with les (definite: les livres = the books).', exp_zh:'Des是不定复数冠词：un livre → des livres。不要与les混淆（定冠词：les livres = 那些书）。'},
    ]
  },

  /* ─── 12 ─── */
  {
    id:12, level:'beginner',
    title:'La négation', title_en:'Negation',
    desc:'Ne…pas, ne…jamais, ne…plus…', desc_en:'Ne…pas, ne…jamais, ne…plus…',
    content:`<h2>🚫 La négation</h2>
<p>En français, la négation encadre le verbe conjugué avec deux mots.</p>
<h3>La négation de base : ne…pas</h3>
<table class="vocab-table">
<tr><td>Je mange.</td><td>Je <strong>ne</strong> mange <strong>pas</strong>.</td></tr>
<tr><td>Il parle.</td><td>Il <strong>ne</strong> parle <strong>pas</strong>.</td></tr>
<tr><td>Vous avez faim.</td><td>Vous <strong>n'</strong>avez <strong>pas</strong> faim.</td></tr>
</table>
<h3>Autres négations</h3>
<table class="vocab-table">
<tr><td>ne…jamais</td><td>never → Je ne mange jamais de viande.</td></tr>
<tr><td>ne…plus</td><td>not anymore → Il ne fume plus.</td></tr>
<tr><td>ne…rien</td><td>nothing → Je ne vois rien.</td></tr>
<tr><td>ne…personne</td><td>nobody → Elle ne connaît personne.</td></tr>
<tr><td>ne…que</td><td>only → Je n'ai que dix euros.</td></tr>
</table>
<div class="tip-box"><strong>💡 Position :</strong> <em>ne</em> se place avant le verbe, <em>pas / jamais / plus / rien</em> se place après le verbe conjugué.<br>Devant voyelle : <em>ne → n'</em> (n'aime pas, n'est pas).</div>
<div class="example-box">Je <strong>ne parle pas</strong> espagnol. (I don't speak Spanish.)<br>Il <strong>ne vient plus</strong> ici. (He doesn't come here anymore.)<br>Nous <strong>n'avons rien</strong> mangé. (We ate nothing.)</div>`,
    content_en:`<h2>🚫 Negation in French</h2>
<p>In French, negation wraps around the conjugated verb with two words.</p>
<h3>Basic negation: ne…pas (not)</h3>
<table class="vocab-table">
<tr><td>Je mange. (I eat.)</td><td>Je <strong>ne</strong> mange <strong>pas</strong>. (I don't eat.)</td></tr>
<tr><td>Il parle. (He speaks.)</td><td>Il <strong>ne</strong> parle <strong>pas</strong>. (He doesn't speak.)</td></tr>
<tr><td>Vous avez faim.</td><td>Vous <strong>n'</strong>avez <strong>pas</strong> faim. (You're not hungry.)</td></tr>
</table>
<h3>Other negations</h3>
<table class="vocab-table">
<tr><td>ne…jamais</td><td>never → Je ne mange jamais de viande. (I never eat meat.)</td></tr>
<tr><td>ne…plus</td><td>not anymore → Il ne fume plus. (He doesn't smoke anymore.)</td></tr>
<tr><td>ne…rien</td><td>nothing → Je ne vois rien. (I see nothing.)</td></tr>
<tr><td>ne…personne</td><td>nobody → Elle ne connaît personne. (She knows nobody.)</td></tr>
<tr><td>ne…que</td><td>only → Je n'ai que dix euros. (I only have ten euros.)</td></tr>
</table>
<div class="tip-box"><strong>💡 Word order:</strong> <em>ne</em> goes BEFORE the verb, <em>pas / jamais / plus / rien</em> goes AFTER the conjugated verb.<br>Before a vowel: <em>ne → n'</em> (n'aime pas, n'est pas).</div>
<div class="example-box">Je <strong>ne parle pas</strong> espagnol. (I don't speak Spanish.)<br>Il <strong>ne vient plus</strong> ici. (He doesn't come here anymore.)<br>Nous <strong>n'avons rien</strong> mangé. (We ate nothing.)</div>`,
    quiz:[
      {q:'La négation de "Je mange" est…', q_en:'The negative of "Je mange" is…', opts:['Je mange pas','Je ne mange pas','Je pas mange','Non je mange'], ans:1, exp:'La négation encadre le verbe : ne...pas. Ne se place avant le verbe, pas après. En parlé, le ne est souvent omis.', exp_en:'Negation frames the verb: ne...pas. Ne goes before the verb, pas after. In spoken French, ne is often dropped.', exp_zh:'否定句把动词夹在中间：ne...pas。ne在动词前，pas在动词后。口语中ne常省略。'},
      {q:'"Ne…jamais" signifie…', q_en:'"Ne…jamais" means…', opts:['not anymore','never','nobody','nothing'], opts_zh:['不再','从不','没有人','什么也没有'], ans:1, exp:'Les négations : ne...jamais (never), ne...plus (not anymore), ne...rien (nothing), ne...personne (nobody).', exp_en:'Negations: ne...jamais (never), ne...plus (not anymore), ne...rien (nothing), ne...personne (nobody).', exp_zh:'否定结构：ne...jamais（从不），ne...plus（不再），ne...rien（什么都不），ne...personne（没有人）。'},
      {q:'"Il ne fume plus" signifie…', q_en:'"Il ne fume plus" means…', opts:['He never smokes','He doesn\'t smoke anymore','He only smokes','He smokes a lot'], opts_zh:['他从不抽烟','他不再抽烟','他只抽烟','他抽很多烟'], ans:1, exp:'Ne...plus indique l\'arrêt d\'une action : il fumait avant, mais ne fume plus maintenant.', exp_en:'Ne...plus indicates the stopping of an action: he used to smoke, but no longer does now.', exp_zh:'Ne...plus表示某个动作已经停止：他以前抽烟，但现在不再抽了。'},
      {q:'Devant une voyelle, "ne" devient…', q_en:'Before a vowel, "ne" becomes…', opts:['no','ni','n\'','nen'], ans:2, exp:'Élision : quand ne est suivi d\'une voyelle, le e disparaît → n\'. Ex: je n\'aime pas, il n\'est pas là.', exp_en:'Elision: when ne is followed by a vowel, the e disappears → n\'. Ex: je n\'aime pas, il n\'est pas là.', exp_zh:'省音：ne后接元音时，e消失→n\'。例如：je n\'aime pas，il n\'est pas là。'},
      {q:'"Je ___ vois rien" — quel mot manque ?', q_en:'"Je ___ vois rien" — which word is missing?', opts:['pas','ne','jamais','plus'], ans:1, exp:'La structure complète est je ne vois rien. Ne est souvent omis à l\'oral : je vois rien. Mais à l\'écrit, toujours mettre ne.', exp_en:'The full structure is je ne vois rien. In spoken French, ne is often omitted: je vois rien. Always write ne in text.', exp_zh:'完整结构是je ne vois rien。口语中常省略ne：je vois rien。书写时必须加ne。'},
    ]
  },

  /* ─── 13 ─── */
  {
    id:13, level:'beginner',
    title:'Poser des questions', title_en:'Asking Questions',
    desc:'Est-ce que, qui, quand, où, pourquoi…', desc_en:'Est-ce que, who, when, where, why…',
    content:`<h2>❓ Poser des questions</h2>
<h3>3 façons de poser une question</h3>
<table class="vocab-table">
<tr><td>Intonation montante</td><td>Tu parles français ? ↗</td></tr>
<tr><td>Est-ce que…</td><td>Est-ce que tu parles français ?</td></tr>
<tr><td>Inversion</td><td>Parles-tu français ? (formel)</td></tr>
</table>
<h3>Les mots interrogatifs</h3>
<table class="vocab-table">
<tr><td>Qui ?</td><td>Who? → Qui est-ce ?</td></tr>
<tr><td>Que / Quoi ?</td><td>What? → Que fais-tu ? / Quoi ?</td></tr>
<tr><td>Où ?</td><td>Where? → Où habitez-vous ?</td></tr>
<tr><td>Quand ?</td><td>When? → Quand arrives-tu ?</td></tr>
<tr><td>Comment ?</td><td>How? → Comment allez-vous ?</td></tr>
<tr><td>Pourquoi ?</td><td>Why? → Pourquoi pleures-tu ?</td></tr>
<tr><td>Combien ?</td><td>How many/much? → Combien ça coûte ?</td></tr>
<tr><td>Quel(le) ?</td><td>Which/What? → Quelle heure est-il ?</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Dans la conversation courante, on utilise surtout l'intonation montante ou <em>est-ce que</em>. L'inversion est réservée à l'écrit et aux situations formelles.</div>
<div class="example-box">Où habites-tu ? / Tu habites où ? / Est-ce que tu habites à Paris ?<br>Pourquoi est-ce que vous apprenez le français ?</div>`,
    content_en:`<h2>❓ Asking Questions</h2>
<h3>3 ways to ask a question in French</h3>
<table class="vocab-table">
<tr><td>Rising intonation</td><td>Tu parles français ? ↗ (You speak French?)</td></tr>
<tr><td>Est-ce que…</td><td>Est-ce que tu parles français? (Do you speak French?)</td></tr>
<tr><td>Inversion</td><td>Parles-tu français? (formal/written)</td></tr>
</table>
<h3>Question words</h3>
<table class="vocab-table">
<tr><td>Qui ?</td><td>Who? → Qui est-ce ? (Who is it?)</td></tr>
<tr><td>Que / Quoi ?</td><td>What? → Que fais-tu? / C'est quoi?</td></tr>
<tr><td>Où ?</td><td>Where? → Où habitez-vous?</td></tr>
<tr><td>Quand ?</td><td>When? → Quand arrives-tu?</td></tr>
<tr><td>Comment ?</td><td>How? → Comment allez-vous?</td></tr>
<tr><td>Pourquoi ?</td><td>Why? → Pourquoi pleures-tu?</td></tr>
<tr><td>Combien ?</td><td>How many/much? → Combien ça coûte?</td></tr>
<tr><td>Quel(le) ?</td><td>Which/What? → Quelle heure est-il?</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> In everyday conversation, French speakers mostly use rising intonation or <em>est-ce que</em>. Inversion is mainly used in formal writing or speech.</div>
<div class="example-box">Où habites-tu? / Tu habites où? / Est-ce que tu habites à Paris? (all mean "Where do you live?")<br>Pourquoi est-ce que vous apprenez le français? (Why are you learning French?)</div>`,
    quiz:[
      {q:'Quelle formule est la plus utilisée à l\'oral pour poser une question ?', q_en:'Which formula is most common in spoken French for questions?', opts:['Inversion','Est-ce que…','Intonation montante','Quel…'], ans:1, exp:'« Est-ce que » est la forme neutre : elle marche à l\'oral comme à l\'écrit, sans inversion. L\'inversion (Parles-tu ?) est plus formelle, l\'intonation montante plus familière.', exp_en:'« Est-ce que » is the neutral form: it works in speech and in writing, with no inversion. Inversion (Parles-tu ?) is more formal, rising intonation more casual.', exp_zh:'« Est-ce que » 是中性用法：口语书面都能用，无需倒装。倒装（Parles-tu ?）更正式，升调则更口语化。'},
      {q:'"Where" se traduit par…', q_en:'"Where" is translated as…', opts:['Quand','Comment','Où','Qui'], ans:2, exp:'Où = where. Ne le confondez pas avec « ou » sans accent, qui veut dire « or » : Tu viens ou tu restes ?', exp_en:'Où = where. Do not confuse it with « ou » without the accent, which means « or »: Tu viens ou tu restes ?', exp_zh:'Où = 哪里。别与不带音符的 « ou » 混淆，后者意思是「或者」：Tu viens ou tu restes ?'},
      {q:'Comment dit-on "Why?" en français ?', q_en:'How do you say "Why?" in French?', opts:['Quand','Comment','Combien','Pourquoi'], ans:3, exp:'Pourquoi = why. La réponse commence en général par « parce que » : Pourquoi tu pars ? — Parce que je suis fatigué.', exp_en:'Pourquoi = why. The answer usually starts with « parce que »: Pourquoi tu pars ? — Parce que je suis fatigué.', exp_zh:'Pourquoi = 为什么。回答通常以 « parce que » 开头：Pourquoi tu pars ? — Parce que je suis fatigué。'},
      {q:'"Combien" sert à demander…', q_en:'"Combien" is used to ask…', opts:['une raison','une quantité ou un prix','un lieu','une manière'], ans:1, exp:'Combien = how much / how many. Devant un nom, on ajoute « de » : Combien de frères as-tu ? Combien ça coûte ?', exp_en:'Combien = how much / how many. Before a noun, add « de »: Combien de frères as-tu ? Combien ça coûte ?', exp_zh:'Combien = 多少。后接名词时要加 « de »：Combien de frères as-tu ? Combien ça coûte ?'},
      {q:'"Parles-tu français ?" utilise la forme…', q_en:'"Parles-tu français?" uses the __ form', opts:['intonation','est-ce que','inversion','quel'], ans:2, exp:'L\'inversion place le verbe avant le sujet, reliés par un trait d\'union. C\'est la forme la plus soutenue, courante à l\'écrit et à l\'oral formel.', exp_en:'Inversion puts the verb before the subject, joined by a hyphen. It is the most formal form, common in writing and in formal speech.', exp_zh:'倒装把动词放在主语之前，中间用连字符连接。这是最正式的形式，常见于书面语和正式口语。'},
    ]
  },

  /* ─── 14 ─── */
  {
    id:14, level:'beginner',
    title:'Les aliments', title_en:'Food & Meals',
    desc:'Fruits, légumes, repas et boissons', desc_en:'Fruits, vegetables, meals and drinks',
    content:`<h2>🍎 Les aliments</h2>
<h3>Les fruits</h3>
<table class="vocab-table">
<tr><td>une pomme</td><td>an apple</td></tr>
<tr><td>une banane</td><td>a banana</td></tr>
<tr><td>une orange</td><td>an orange</td></tr>
<tr><td>une fraise</td><td>a strawberry</td></tr>
<tr><td>un citron</td><td>a lemon</td></tr>
</table>
<h3>Les légumes</h3>
<table class="vocab-table">
<tr><td>une carotte</td><td>a carrot</td></tr>
<tr><td>une tomate</td><td>a tomato</td></tr>
<tr><td>des haricots verts</td><td>green beans</td></tr>
<tr><td>une pomme de terre</td><td>a potato</td></tr>
<tr><td>de la salade</td><td>lettuce / salad</td></tr>
</table>
<h3>Les repas et boissons</h3>
<table class="vocab-table">
<tr><td>le pain</td><td>bread</td></tr>
<tr><td>le fromage</td><td>cheese</td></tr>
<tr><td>la viande</td><td>meat</td></tr>
<tr><td>le poisson</td><td>fish</td></tr>
<tr><td>l'eau</td><td>water</td></tr>
<tr><td>le café</td><td>coffee</td></tr>
<tr><td>le vin</td><td>wine</td></tr>
<tr><td>le jus d'orange</td><td>orange juice</td></tr>
</table>
<h3>Au restaurant</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>I would like…</td></tr>
<tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
</table>
<div class="tip-box"><strong>💡 Les repas en France :</strong> le petit-déjeuner (breakfast), le déjeuner (lunch — le repas principal !), le dîner (dinner).</div>`,
    content_en:`<h2>🍎 Food & Meals</h2>
<h3>Fruits</h3>
<table class="vocab-table">
<tr><td>une pomme</td><td>an apple</td></tr>
<tr><td>une banane</td><td>a banana</td></tr>
<tr><td>une orange</td><td>an orange</td></tr>
<tr><td>une fraise</td><td>a strawberry</td></tr>
<tr><td>un citron</td><td>a lemon</td></tr>
</table>
<h3>Vegetables</h3>
<table class="vocab-table">
<tr><td>une carotte</td><td>a carrot</td></tr>
<tr><td>une tomate</td><td>a tomato</td></tr>
<tr><td>des haricots verts</td><td>green beans</td></tr>
<tr><td>une pomme de terre</td><td>a potato</td></tr>
<tr><td>de la salade</td><td>lettuce / salad</td></tr>
</table>
<h3>Meals & drinks</h3>
<table class="vocab-table">
<tr><td>le pain</td><td>bread</td></tr>
<tr><td>le fromage</td><td>cheese</td></tr>
<tr><td>la viande</td><td>meat</td></tr>
<tr><td>le poisson</td><td>fish</td></tr>
<tr><td>l'eau</td><td>water</td></tr>
<tr><td>le café</td><td>coffee</td></tr>
<tr><td>le vin</td><td>wine</td></tr>
<tr><td>le jus d'orange</td><td>orange juice</td></tr>
</table>
<h3>At the restaurant</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>I would like…</td></tr>
<tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
</table>
<div class="tip-box"><strong>💡 French meals:</strong> le petit-déjeuner (breakfast), le déjeuner (lunch — the main meal!), le dîner (dinner).</div>`,
    quiz:[
      {q:'Comment dit-on "apple" en français ?', q_en:'How do you say "apple" in French?', opts:['une orange','une poire','une pomme','une fraise'], ans:2, exp:'Une pomme = an apple. Attention au piège : « une pomme de terre », littéralement une pomme de la terre, est une patate, pas un fruit.', exp_en:'Une pomme = an apple. Careful with the trap: « une pomme de terre », literally an earth-apple, is a potato, not a fruit.', exp_zh:'Une pomme = 苹果。注意陷阱：« une pomme de terre » 字面是「土里的苹果」，其实是土豆，不是水果。'},
      {q:'"Le fromage" signifie…', q_en:'"Le fromage" means…', opts:['bread','fish','cheese','meat'], ans:2, exp:'Le fromage = cheese. En France, il se mange après le plat principal et avant le dessert, jamais en apéritif.', exp_en:'Le fromage = cheese. In France it is eaten after the main course and before dessert, never as a starter.', exp_zh:'Le fromage = 奶酪。在法国，奶酪在主菜之后、甜点之前吃，绝不作为开胃菜。'},
      {q:'Comment demande-t-on l\'addition au restaurant ?', q_en:'How do you ask for the bill at a restaurant?', opts:['Je voudrais manger.','C\'est délicieux !','L\'addition, s\'il vous plaît.','Où sont les toilettes ?'], ans:2, exp:'« L\'addition, s\'il vous plaît » est la formule standard. En France, le serveur n\'apporte jamais l\'addition avant qu\'on la demande.', exp_en:'« L\'addition, s\'il vous plaît » is the standard phrase. In France a waiter never brings the bill before you ask for it.', exp_zh:'« L\'addition, s\'il vous plaît » 是标准说法。在法国，不主动要求，服务员是不会送账单来的。'},
      {q:'"Une pomme de terre" est…', q_en:'"Une pomme de terre" is…', opts:['an apple tree','a potato','a tomato','a pear'], ans:1, exp:'Pomme de terre = potato. Au quotidien on dit souvent « patate », plus familier. C\'est « pommes frites » qui a donné l\'anglais « French fries ».', exp_en:'Pomme de terre = potato. In everyday speech people often say « patate », which is more casual. It is « pommes frites » that gave English « French fries ».', exp_zh:'Pomme de terre = 土豆。日常口语常说更随意的 « patate »。英语的 « French fries » 正是来自 « pommes frites »。'},
      {q:'Le repas principal en France est…', q_en:'The main meal in France is…', opts:['le petit-déjeuner','le goûter','le dîner','le déjeuner'], ans:3, exp:'Le déjeuner, à midi, reste le repas principal, souvent en deux plats. Le petit-déjeuner est léger et le goûter concerne surtout les enfants.', exp_en:'Le déjeuner, at midday, is still the main meal, often two courses. Breakfast is light and le goûter is mostly for children.', exp_zh:'Le déjeuner（午餐）仍是主餐，通常两道菜。早餐很简单，而 le goûter（下午点心）主要是给孩子的。'},
    ]
  },

  /* ─── 15 ─── */
  {
    id:15, level:'beginner',
    title:'Les vêtements', title_en:'Clothing',
    desc:'S\'habiller et faire du shopping', desc_en:'Getting dressed and shopping',
    content:`<h2>👗 Les vêtements</h2>
<h3>Les vêtements courants</h3>
<table class="vocab-table">
<tr><td>un t-shirt</td><td>a t-shirt</td></tr>
<tr><td>une chemise</td><td>a shirt</td></tr>
<tr><td>un pantalon</td><td>trousers / pants</td></tr>
<tr><td>une robe</td><td>a dress</td></tr>
<tr><td>une jupe</td><td>a skirt</td></tr>
<tr><td>un pull</td><td>a jumper / sweater</td></tr>
<tr><td>un manteau</td><td>a coat</td></tr>
<tr><td>des chaussures (f.pl.)</td><td>shoes</td></tr>
<tr><td>des chaussettes (f.pl.)</td><td>socks</td></tr>
<tr><td>un chapeau</td><td>a hat</td></tr>
<tr><td>une veste</td><td>a jacket</td></tr>
<tr><td>un jean</td><td>jeans</td></tr>
</table>
<h3>Faire du shopping</h3>
<table class="vocab-table">
<tr><td>Quelle est votre taille ?</td><td>What is your size?</td></tr>
<tr><td>Je fais du 38.</td><td>I am a size 38.</td></tr>
<tr><td>Est-ce que je peux essayer ?</td><td>Can I try it on?</td></tr>
<tr><td>C'est trop grand / petit.</td><td>It's too big / small.</td></tr>
<tr><td>Ça me va bien.</td><td>It suits me / It fits well.</td></tr>
</table>
<div class="tip-box"><strong>💡 Porter vs mettre :</strong> <em>Porter</em> = to wear (habituellement), <em>Mettre</em> = to put on → Je <em>porte</em> souvent un jean. Je <em>mets</em> mon manteau.</div>`,
    content_en:`<h2>👗 Clothing</h2>
<h3>Common clothing items</h3>
<table class="vocab-table">
<tr><td>un t-shirt</td><td>a t-shirt</td></tr>
<tr><td>une chemise</td><td>a shirt</td></tr>
<tr><td>un pantalon</td><td>trousers / pants</td></tr>
<tr><td>une robe</td><td>a dress</td></tr>
<tr><td>une jupe</td><td>a skirt</td></tr>
<tr><td>un pull</td><td>a jumper / sweater</td></tr>
<tr><td>un manteau</td><td>a coat</td></tr>
<tr><td>des chaussures (f.pl.)</td><td>shoes</td></tr>
<tr><td>des chaussettes (f.pl.)</td><td>socks</td></tr>
<tr><td>un chapeau</td><td>a hat</td></tr>
<tr><td>une veste</td><td>a jacket</td></tr>
<tr><td>un jean</td><td>jeans</td></tr>
</table>
<h3>Shopping phrases</h3>
<table class="vocab-table">
<tr><td>Quelle est votre taille ?</td><td>What is your size?</td></tr>
<tr><td>Je fais du 38.</td><td>I am a size 38.</td></tr>
<tr><td>Est-ce que je peux essayer ?</td><td>Can I try it on?</td></tr>
<tr><td>C'est trop grand / petit.</td><td>It's too big / small.</td></tr>
<tr><td>Ça me va bien.</td><td>It suits me / It fits well.</td></tr>
</table>
<div class="tip-box"><strong>💡 Porter vs Mettre:</strong> <em>Porter</em> = to wear (habitually), <em>Mettre</em> = to put on → Je <em>porte</em> souvent un jean. (I often wear jeans.) Je <em>mets</em> mon manteau. (I'm putting on my coat.)</div>`,
    quiz:[
      {q:'Comment dit-on "dress" en français ?', q_en:'How do you say "dress" in French?', opts:['une jupe','une robe','une chemise','une veste'], ans:1, exp:'Une robe = a dress. Ne la confondez pas avec « une jupe » (a skirt), qui ne couvre que le bas du corps.', exp_en:'Une robe = a dress. Do not confuse it with « une jupe » (a skirt), which covers only the lower body.', exp_zh:'Une robe = 连衣裙。别与 « une jupe »（半身裙）混淆，后者只遮下半身。'},
      {q:'"Un manteau" signifie…', q_en:'"Un manteau" means…', opts:['a hat','a sweater','a coat','a shirt'], ans:2, exp:'Un manteau = a coat, le vêtement d\'extérieur long. Plus court : une veste. Plus léger et sportif : un blouson.', exp_en:'Un manteau = a coat, the long outer garment. Shorter: une veste. Lighter and more casual: un blouson.', exp_zh:'Un manteau = 大衣，长款外套。短一些的是 une veste，更轻便运动的是 un blouson。'},
      {q:'Comment dit-on "Can I try it on?"', q_en:'How do you say "Can I try it on?"', opts:['Quelle est ma taille ?','Ça me va bien.','Est-ce que je peux essayer ?','C\'est trop grand.'], ans:2, exp:'« Est-ce que je peux essayer ? » est la phrase à retenir en magasin. Le vendeur répondra souvent « Bien sûr, la cabine est au fond ».', exp_en:'« Est-ce que je peux essayer ? » is the phrase to remember in a shop. The assistant will often reply « Bien sûr, la cabine est au fond ».', exp_zh:'« Est-ce que je peux essayer ? » 是在店里要记住的一句话。店员通常回答 « Bien sûr, la cabine est au fond »。'},
      {q:'"Ça me va bien" signifie…', q_en:'"Ça me va bien" means…', opts:['It\'s too small','It suits me / It fits','I like it','It\'s expensive'], ans:1, exp:'« Ça me va » couvre à la fois la taille et le style. Pour parler uniquement de la taille, on dit « C\'est à ma taille ».', exp_en:'« Ça me va » covers both fit and style. To talk about size only, say « C\'est à ma taille ».', exp_zh:'« Ça me va » 同时指尺码合适和款式好看。只说尺码时用 « C\'est à ma taille »。'},
      {q:'Quel verbe utilise-t-on pour "to wear" (habituellement) ?', q_en:'Which verb means "to wear" (habitually)?', opts:['mettre','porter','avoir','prendre'], ans:1, exp:'Porter = to wear, l\'état. Mettre = to put on, l\'action : je mets mon manteau, puis je le porte toute la journée.', exp_en:'Porter = to wear, the state. Mettre = to put on, the action: je mets mon manteau, puis je le porte toute la journée.', exp_zh:'Porter = 穿着（状态）。Mettre = 穿上（动作）：je mets mon manteau, puis je le porte toute la journée。'},
    ]
  },

  /* ─── 16 ─── */
  {
    id:16, level:'beginner',
    title:'La ville et les transports', title_en:'The City & Transport',
    desc:'Se repérer et se déplacer en français', desc_en:'Getting around a French city',
    content:`<h2>🏙️ La ville et les transports</h2>
<h3>Les lieux en ville</h3>
<table class="vocab-table">
<tr><td>la gare</td><td>train station</td></tr>
<tr><td>l'aéroport (m.)</td><td>airport</td></tr>
<tr><td>la pharmacie</td><td>pharmacy</td></tr>
<tr><td>la boulangerie</td><td>bakery</td></tr>
<tr><td>la mairie</td><td>town hall</td></tr>
<tr><td>l'hôpital (m.)</td><td>hospital</td></tr>
<tr><td>la banque</td><td>bank</td></tr>
<tr><td>le supermarché</td><td>supermarket</td></tr>
<tr><td>l'école (f.)</td><td>school</td></tr>
<tr><td>le musée</td><td>museum</td></tr>
</table>
<h3>Les transports</h3>
<table class="vocab-table">
<tr><td>le métro</td><td>underground / subway</td></tr>
<tr><td>le bus</td><td>bus</td></tr>
<tr><td>le train</td><td>train</td></tr>
<tr><td>le taxi</td><td>taxi</td></tr>
<tr><td>la voiture</td><td>car</td></tr>
<tr><td>le vélo</td><td>bicycle</td></tr>
<tr><td>à pied</td><td>on foot</td></tr>
</table>
<h3>Demander son chemin</h3>
<table class="vocab-table">
<tr><td>Où est… ?</td><td>Where is…?</td></tr>
<tr><td>Tournez à gauche / à droite.</td><td>Turn left / right.</td></tr>
<tr><td>Allez tout droit.</td><td>Go straight ahead.</td></tr>
<tr><td>C'est loin / près ?</td><td>Is it far / near?</td></tr>
</table>`,
    content_en:`<h2>🏙️ The City & Transport</h2>
<h3>Places in the city</h3>
<table class="vocab-table">
<tr><td>la gare</td><td>train station</td></tr>
<tr><td>l'aéroport (m.)</td><td>airport</td></tr>
<tr><td>la pharmacie</td><td>pharmacy</td></tr>
<tr><td>la boulangerie</td><td>bakery</td></tr>
<tr><td>la mairie</td><td>town hall</td></tr>
<tr><td>l'hôpital (m.)</td><td>hospital</td></tr>
<tr><td>la banque</td><td>bank</td></tr>
<tr><td>le supermarché</td><td>supermarket</td></tr>
<tr><td>l'école (f.)</td><td>school</td></tr>
<tr><td>le musée</td><td>museum</td></tr>
</table>
<h3>Transport</h3>
<table class="vocab-table">
<tr><td>le métro</td><td>underground / subway</td></tr>
<tr><td>le bus</td><td>bus</td></tr>
<tr><td>le train</td><td>train</td></tr>
<tr><td>le taxi</td><td>taxi</td></tr>
<tr><td>la voiture</td><td>car</td></tr>
<tr><td>le vélo</td><td>bicycle</td></tr>
<tr><td>à pied</td><td>on foot</td></tr>
</table>
<h3>Asking for directions</h3>
<table class="vocab-table">
<tr><td>Où est… ?</td><td>Where is…?</td></tr>
<tr><td>Tournez à gauche / à droite.</td><td>Turn left / right.</td></tr>
<tr><td>Allez tout droit.</td><td>Go straight ahead.</td></tr>
<tr><td>C'est loin / près ?</td><td>Is it far / near?</td></tr>
</table>`,
    quiz:[
      {q:'Comment dit-on "train station" en français ?', q_en:'How do you say "train station" in French?', opts:['l\'aéroport','la gare','la mairie','le musée'], ans:1, exp:'La gare = train station. Pour l\'avion c\'est l\'aéroport, pour les bus longue distance la gare routière.', exp_en:'La gare = train station. For planes it is l\'aéroport, for long-distance buses la gare routière.', exp_zh:'La gare = 火车站。飞机是 l\'aéroport（机场），长途汽车是 la gare routière。'},
      {q:'"La boulangerie" est…', q_en:'"La boulangerie" is…', opts:['a pharmacy','a supermarket','a bakery','a bank'], ans:2, exp:'La boulangerie vend le pain, la pâtisserie vend les gâteaux. Beaucoup de commerces font les deux et s\'appellent boulangerie-pâtisserie.', exp_en:'La boulangerie sells bread, la pâtisserie sells cakes. Many shops do both and are called boulangerie-pâtisserie.', exp_zh:'La boulangerie 卖面包，la pâtisserie 卖蛋糕。很多店两样都做，就叫 boulangerie-pâtisserie。'},
      {q:'Comment dit-on "Go straight ahead" ?', q_en:'How do you say "Go straight ahead"?', opts:['Tournez à droite.','Tournez à gauche.','C\'est loin.','Allez tout droit.'], ans:3, exp:'« Tout droit » = straight ahead. Ne le confondez pas avec « à droite » = to the right : une seule lettre change tout.', exp_en:'« Tout droit » = straight ahead. Do not confuse it with « à droite » = to the right — one letter changes everything.', exp_zh:'« Tout droit » = 一直往前。别与 « à droite »（向右）混淆——一个字母之差，意思完全不同。'},
      {q:'"À pied" signifie…', q_en:'"À pied" means…', opts:['by car','by bike','on foot','by train'], ans:2, exp:'À pied = on foot. Le français emploie « à » pour ce qu\'on enfourche (à pied, à vélo) et « en » pour ce dans quoi on entre (en voiture, en train).', exp_en:'À pied = on foot. French uses « à » for what you straddle (à pied, à vélo) and « en » for what you get inside (en voiture, en train).', exp_zh:'À pied = 步行。法语用 « à » 表示跨坐的方式（à pied, à vélo），用 « en » 表示坐进去的（en voiture, en train）。'},
      {q:'Quel transport est typiquement souterrain ?', q_en:'Which transport is typically underground?', opts:['le bus','le vélo','le métro','le taxi'], ans:2, exp:'Le métro circule sous terre, contrairement au bus, au vélo et au taxi. On dit « prendre le métro » et « en métro » : je vais au travail en métro.', exp_en:'Le métro runs underground, unlike the bus, the bike and the taxi. You say « prendre le métro » and « en métro »: je vais au travail en métro.', exp_zh:'Le métro 在地下运行，与公交、自行车、出租车不同。说法是 « prendre le métro » 和 « en métro »：je vais au travail en métro。'},
    ]
  },

  /* ─── 17 ─── */
  {
    id:17, level:'beginner',
    title:'Le corps humain', title_en:'The Human Body',
    desc:'Les parties du corps et la santé', desc_en:'Body parts and talking about health',
    content:`<h2>🧍 Le corps humain</h2>
<h3>La tête</h3>
<table class="vocab-table">
<tr><td>la tête</td><td>head</td></tr>
<tr><td>les cheveux (m.pl.)</td><td>hair</td></tr>
<tr><td>les yeux (m.pl.) / l'œil</td><td>eyes / eye</td></tr>
<tr><td>le nez</td><td>nose</td></tr>
<tr><td>la bouche</td><td>mouth</td></tr>
<tr><td>les oreilles (f.pl.)</td><td>ears</td></tr>
</table>
<h3>Le corps</h3>
<table class="vocab-table">
<tr><td>le cou</td><td>neck</td></tr>
<tr><td>l'épaule (f.)</td><td>shoulder</td></tr>
<tr><td>le bras</td><td>arm</td></tr>
<tr><td>la main</td><td>hand</td></tr>
<tr><td>le dos</td><td>back</td></tr>
<tr><td>le ventre</td><td>stomach / belly</td></tr>
<tr><td>la jambe</td><td>leg</td></tr>
<tr><td>le pied</td><td>foot</td></tr>
</table>
<h3>Parler de sa santé</h3>
<table class="vocab-table">
<tr><td>J'ai mal à la tête.</td><td>I have a headache.</td></tr>
<tr><td>J'ai mal au dos.</td><td>My back hurts.</td></tr>
<tr><td>J'ai de la fièvre.</td><td>I have a fever.</td></tr>
<tr><td>Je suis fatigué(e).</td><td>I am tired.</td></tr>
<tr><td>J'ai besoin d'un médecin.</td><td>I need a doctor.</td></tr>
</table>
<div class="tip-box"><strong>💡 J'ai mal à… :</strong> "à + le" → <em>au</em> (j'ai mal <em>au</em> dos), "à + la" reste (j'ai mal <em>à la</em> tête), "à + les" → <em>aux</em>.</div>`,
    content_en:`<h2>🧍 The Human Body</h2>
<h3>The head</h3>
<table class="vocab-table">
<tr><td>la tête</td><td>head</td></tr>
<tr><td>les cheveux (m.pl.)</td><td>hair</td></tr>
<tr><td>les yeux (m.pl.) / l'œil</td><td>eyes / eye</td></tr>
<tr><td>le nez</td><td>nose</td></tr>
<tr><td>la bouche</td><td>mouth</td></tr>
<tr><td>les oreilles (f.pl.)</td><td>ears</td></tr>
</table>
<h3>The body</h3>
<table class="vocab-table">
<tr><td>le cou</td><td>neck</td></tr>
<tr><td>l'épaule (f.)</td><td>shoulder</td></tr>
<tr><td>le bras</td><td>arm</td></tr>
<tr><td>la main</td><td>hand</td></tr>
<tr><td>le dos</td><td>back</td></tr>
<tr><td>le ventre</td><td>stomach / belly</td></tr>
<tr><td>la jambe</td><td>leg</td></tr>
<tr><td>le pied</td><td>foot</td></tr>
</table>
<h3>Talking about your health</h3>
<table class="vocab-table">
<tr><td>J'ai mal à la tête.</td><td>I have a headache.</td></tr>
<tr><td>J'ai mal au dos.</td><td>My back hurts.</td></tr>
<tr><td>J'ai de la fièvre.</td><td>I have a fever.</td></tr>
<tr><td>Je suis fatigué(e).</td><td>I am tired.</td></tr>
<tr><td>J'ai besoin d'un médecin.</td><td>I need a doctor.</td></tr>
</table>
<div class="tip-box"><strong>💡 J'ai mal à…:</strong> "à + le" contracts to <em>au</em> (j'ai mal <em>au</em> dos), "à + la" stays (j'ai mal <em>à la</em> tête), "à + les" contracts to <em>aux</em>.</div>`,
    quiz:[
      {q:'Comment dit-on "hand" en français ?', q_en:'How do you say "hand" in French?', opts:['le bras','le pied','la main','le dos'], ans:2, exp:'La main = hand. C\'est un mot féminin malgré sa terminaison : la main droite, une belle main.', exp_en:'La main = hand. It is a feminine word despite its ending: la main droite, une belle main.', exp_zh:'La main = 手。尽管词尾看起来不像，它是阴性名词：la main droite, une belle main。'},
      {q:'"J\'ai mal à la tête" signifie…', q_en:'"J\'ai mal à la tête" means…', opts:['I have a fever','I have a headache','My back hurts','I am tired'], opts_zh:['我发烧了','我头疼','我背痛','我累了'], ans:1, exp:'« Avoir mal à » + partie du corps est la structure de base de la douleur : j\'ai mal au dos, j\'ai mal aux dents, j\'ai mal à la gorge.', exp_en:'« Avoir mal à » + body part is the basic structure for pain: j\'ai mal au dos, j\'ai mal aux dents, j\'ai mal à la gorge.', exp_zh:'« Avoir mal à » + 身体部位 是表达疼痛的基本结构：j\'ai mal au dos, j\'ai mal aux dents, j\'ai mal à la gorge。'},
      {q:'Le pluriel de "l\'œil" est…', q_en:'The plural of "l\'œil" is…', opts:['les œils','les yeux','les œilx','les œilles'], ans:1, exp:'Œil → yeux est un pluriel totalement irrégulier, à apprendre par cœur : un œil, deux yeux.', exp_en:'Œil → yeux is a completely irregular plural — learn it by heart: un œil, deux yeux.', exp_zh:'Œil → yeux 是完全不规则的复数，需要死记：un œil, deux yeux。'},
      {q:'"J\'ai mal ___ dos" — quel mot manque ?', q_en:'"J\'ai mal ___ dos" — which word is missing?', opts:['à la','au','aux','de'], ans:1, exp:'À + le = au. D\'où « au dos », mais « à la tête » et « aux dents » : la préposition se contracte avec l\'article masculin et avec le pluriel.', exp_en:'À + le = au. Hence « au dos », but « à la tête » and « aux dents »: the preposition contracts with the masculine article and with the plural.', exp_zh:'À + le = au。所以是 « au dos »，而 « à la tête »、« aux dents »：介词与阳性冠词和复数冠词缩合。'},
      {q:'Comment dit-on "I need a doctor" ?', q_en:'How do you say "I need a doctor"?', opts:['J\'ai de la fièvre.','Je suis fatigué.','J\'ai besoin d\'un médecin.','J\'ai mal au ventre.'], ans:2, exp:'« Avoir besoin de » = to need, toujours suivi de « de » : j\'ai besoin d\'aide, j\'ai besoin de repos, j\'ai besoin d\'un médecin.', exp_en:'« Avoir besoin de » = to need, always followed by « de »: j\'ai besoin d\'aide, j\'ai besoin de repos, j\'ai besoin d\'un médecin.', exp_zh:'« Avoir besoin de » = 需要，后面永远接 « de »：j\'ai besoin d\'aide, j\'ai besoin de repos, j\'ai besoin d\'un médecin。'},
    ]
  },

  /* ─── 18 ─── */
  {
    id:18, level:'beginner',
    title:'Les émotions', title_en:'Emotions & Feelings',
    desc:'Exprimer ses sentiments en français', desc_en:'Expressing feelings in French',
    content:`<h2>😊 Les émotions</h2>
<h3>Les émotions positives</h3>
<table class="vocab-table">
<tr><td>heureux / heureuse</td><td>happy</td></tr>
<tr><td>content(e)</td><td>pleased / glad</td></tr>
<tr><td>enthousiaste</td><td>enthusiastic</td></tr>
<tr><td>surpris(e)</td><td>surprised</td></tr>
<tr><td>fier / fière</td><td>proud</td></tr>
<tr><td>amoureux / amoureuse</td><td>in love</td></tr>
</table>
<h3>Les émotions négatives</h3>
<table class="vocab-table">
<tr><td>triste</td><td>sad</td></tr>
<tr><td>en colère</td><td>angry</td></tr>
<tr><td>fatigué(e)</td><td>tired</td></tr>
<tr><td>stressé(e)</td><td>stressed</td></tr>
<tr><td>déçu(e)</td><td>disappointed</td></tr>
<tr><td>inquiet / inquiète</td><td>worried</td></tr>
<tr><td>jaloux / jalouse</td><td>jealous</td></tr>
</table>
<h3>Exprimer ses émotions</h3>
<table class="vocab-table">
<tr><td>Je suis heureux/heureuse.</td><td>I am happy.</td></tr>
<tr><td>Je me sens triste.</td><td>I feel sad.</td></tr>
<tr><td>Il est en colère.</td><td>He is angry.</td></tr>
<tr><td>Ça m'énerve !</td><td>It annoys me!</td></tr>
<tr><td>Je suis aux anges !</td><td>I'm over the moon!</td></tr>
</table>
<div class="tip-box"><strong>💡 Accord :</strong> Les adjectifs d'émotion s'accordent avec le sujet : <em>Il est heureux</em> / <em>Elle est heureuse</em>.</div>`,
    content_en:`<h2>😊 Emotions & Feelings</h2>
<h3>Positive emotions</h3>
<table class="vocab-table">
<tr><td>heureux / heureuse</td><td>happy</td></tr>
<tr><td>content(e)</td><td>pleased / glad</td></tr>
<tr><td>enthousiaste</td><td>enthusiastic</td></tr>
<tr><td>surpris(e)</td><td>surprised</td></tr>
<tr><td>fier / fière</td><td>proud</td></tr>
<tr><td>amoureux / amoureuse</td><td>in love</td></tr>
</table>
<h3>Negative emotions</h3>
<table class="vocab-table">
<tr><td>triste</td><td>sad</td></tr>
<tr><td>en colère</td><td>angry</td></tr>
<tr><td>fatigué(e)</td><td>tired</td></tr>
<tr><td>stressé(e)</td><td>stressed</td></tr>
<tr><td>déçu(e)</td><td>disappointed</td></tr>
<tr><td>inquiet / inquiète</td><td>worried</td></tr>
<tr><td>jaloux / jalouse</td><td>jealous</td></tr>
</table>
<h3>Expressing emotions</h3>
<table class="vocab-table">
<tr><td>Je suis heureux/heureuse.</td><td>I am happy.</td></tr>
<tr><td>Je me sens triste.</td><td>I feel sad.</td></tr>
<tr><td>Il est en colère.</td><td>He is angry.</td></tr>
<tr><td>Ça m'énerve !</td><td>It annoys me!</td></tr>
<tr><td>Je suis aux anges !</td><td>I'm over the moon!</td></tr>
</table>
<div class="tip-box"><strong>💡 Agreement:</strong> Emotion adjectives agree with the subject: <em>Il est heureux</em> (he) / <em>Elle est heureuse</em> (she).</div>`,
    quiz:[
      {q:'Comment dit-on "sad" en français ?', q_en:'How do you say "sad" in French?', opts:['heureux','triste','en colère','fatigué'], ans:1, exp:'Triste = sad. L\'adjectif ne change pas au féminin : il est triste, elle est triste.', exp_en:'Triste = sad. The adjective does not change in the feminine: il est triste, elle est triste.', exp_zh:'Triste = 伤心。这个形容词阴性不变形：il est triste, elle est triste。'},
      {q:'"En colère" signifie…', q_en:'"En colère" means…', opts:['tired','worried','angry','disappointed'], ans:2, exp:'Être en colère = to be angry. Plus fort : être furieux. Plus léger : être agacé, être énervé.', exp_en:'Être en colère = to be angry. Stronger: être furieux. Milder: être agacé, être énervé.', exp_zh:'Être en colère = 生气。更强烈：être furieux。较轻微：être agacé、être énervé。'},
      {q:'"Elle est ___ " (happy, féminin)', q_en:'"Elle est ___ " (happy, feminine form)', opts:['heureux','heureuse','content','fier'], ans:1, exp:'Heureux → heureuse. Les adjectifs en -eux font leur féminin en -euse : sérieux/sérieuse, nerveux/nerveuse, curieux/curieuse.', exp_en:'Heureux → heureuse. Adjectives ending in -eux form their feminine in -euse: sérieux/sérieuse, nerveux/nerveuse, curieux/curieuse.', exp_zh:'Heureux → heureuse。以 -eux 结尾的形容词阴性变 -euse：sérieux/sérieuse, nerveux/nerveuse, curieux/curieuse。'},
      {q:'"Je suis aux anges" signifie…', q_en:'"Je suis aux anges" means…', opts:['I am angry','I am worried','I am over the moon','I am tired'], opts_zh:['我很生气','我很担心','我欣喜若狂','我很累'], ans:2, exp:'Être aux anges = être extrêmement heureux, littéralement se trouver parmi les anges. Expression courante et très positive.', exp_en:'Être aux anges = to be extremely happy, literally to be among the angels. A common and very positive expression.', exp_zh:'Être aux anges = 非常开心，字面意思是身处天使之间。这是常用的褒义表达。'},
      {q:'Comment dit-on "I feel worried" ?', q_en:'How do you say "I feel worried"?', opts:['Je suis content.','Je me sens inquiet.','Ça m\'énerve.','Je suis déçu.'], ans:1, exp:'« Se sentir » + adjectif décrit un ressenti : je me sens fatigué, elle se sent mieux. C\'est un verbe pronominal.', exp_en:'« Se sentir » + adjective describes how you feel: je me sens fatigué, elle se sent mieux. It is a reflexive verb.', exp_zh:'« Se sentir » + 形容词 表示感受：je me sens fatigué, elle se sent mieux。这是代词式动词。'},
    ]
  },

  /* ─── 19 ─── */
  {
    id:19, level:'beginner',
    title:'La météo et les saisons', title_en:'Weather & Seasons',
    desc:'Parler du temps qu\'il fait', desc_en:'Talking about the weather',
    content:`<h2>⛅ La météo et les saisons</h2>
<h3>Les 4 saisons</h3>
<table class="vocab-table">
<tr><td>le printemps</td><td>spring</td></tr>
<tr><td>l'été (m.)</td><td>summer</td></tr>
<tr><td>l'automne (m.)</td><td>autumn / fall</td></tr>
<tr><td>l'hiver (m.)</td><td>winter</td></tr>
</table>
<h3>La météo — expressions avec "il fait"</h3>
<table class="vocab-table">
<tr><td>Il fait beau.</td><td>The weather is nice.</td></tr>
<tr><td>Il fait chaud.</td><td>It's hot.</td></tr>
<tr><td>Il fait froid.</td><td>It's cold.</td></tr>
<tr><td>Il fait du vent.</td><td>It's windy.</td></tr>
<tr><td>Il fait gris.</td><td>It's overcast / grey.</td></tr>
</table>
<h3>Autres expressions météo</h3>
<table class="vocab-table">
<tr><td>Il pleut.</td><td>It's raining.</td></tr>
<tr><td>Il neige.</td><td>It's snowing.</td></tr>
<tr><td>Il y a du soleil.</td><td>It's sunny.</td></tr>
<tr><td>Il y a des nuages.</td><td>It's cloudy.</td></tr>
<tr><td>Il y a de l'orage.</td><td>There's a storm.</td></tr>
</table>
<h3>La température</h3>
<table class="vocab-table">
<tr><td>Il fait 20 degrés.</td><td>It's 20 degrees.</td></tr>
<tr><td>Quelle température fait-il ?</td><td>What's the temperature?</td></tr>
</table>
<div class="tip-box"><strong>💡 En quelle saison ? :</strong> <em>au printemps</em>, <em>en été</em>, <em>en automne</em>, <em>en hiver</em>.</div>`,
    content_en:`<h2>⛅ Weather & Seasons</h2>
<h3>The 4 seasons</h3>
<table class="vocab-table">
<tr><td>le printemps</td><td>spring</td></tr>
<tr><td>l'été (m.)</td><td>summer</td></tr>
<tr><td>l'automne (m.)</td><td>autumn / fall</td></tr>
<tr><td>l'hiver (m.)</td><td>winter</td></tr>
</table>
<h3>Weather — expressions with "il fait"</h3>
<table class="vocab-table">
<tr><td>Il fait beau.</td><td>The weather is nice.</td></tr>
<tr><td>Il fait chaud.</td><td>It's hot.</td></tr>
<tr><td>Il fait froid.</td><td>It's cold.</td></tr>
<tr><td>Il fait du vent.</td><td>It's windy.</td></tr>
<tr><td>Il fait gris.</td><td>It's overcast / grey.</td></tr>
</table>
<h3>Other weather expressions</h3>
<table class="vocab-table">
<tr><td>Il pleut.</td><td>It's raining.</td></tr>
<tr><td>Il neige.</td><td>It's snowing.</td></tr>
<tr><td>Il y a du soleil.</td><td>It's sunny.</td></tr>
<tr><td>Il y a des nuages.</td><td>It's cloudy.</td></tr>
<tr><td>Il y a de l'orage.</td><td>There's a storm.</td></tr>
</table>
<h3>Temperature</h3>
<table class="vocab-table">
<tr><td>Il fait 20 degrés.</td><td>It's 20 degrees.</td></tr>
<tr><td>Quelle température fait-il ?</td><td>What's the temperature?</td></tr>
</table>
<div class="tip-box"><strong>💡 Saying "in a season":</strong> <em>au printemps</em> (in spring), <em>en été</em> (in summer), <em>en automne</em> (in autumn), <em>en hiver</em> (in winter).</div>`,
    quiz:[
      {q:'Comment dit-on "It\'s raining" en français ?', q_en:'How do you say "It\'s raining" in French?', opts:['Il fait froid.','Il neige.','Il pleut.','Il fait du vent.'], ans:2, exp:'Il pleut vient de « pleuvoir », un verbe impersonnel : il n\'existe qu\'à la 3e personne du singulier, avec un « il » qui ne désigne personne.', exp_en:'Il pleut comes from « pleuvoir », an impersonal verb: it exists only in the third person singular, with an « il » that refers to nobody.', exp_zh:'Il pleut 来自 « pleuvoir »，这是无人称动词：只有第三人称单数形式，其中的 « il » 不指任何人。'},
      {q:'"Il fait chaud" signifie…', q_en:'"Il fait chaud" means…', opts:['It\'s cold','It\'s windy','It\'s hot','It\'s nice'], ans:2, exp:'Pour la météo, le français utilise « il fait » + adjectif : il fait chaud, il fait froid, il fait beau. On ne dit jamais « il est chaud ».', exp_en:'For the weather, French uses « il fait » + adjective: il fait chaud, il fait froid, il fait beau. You never say « il est chaud ».', exp_zh:'谈天气时法语用 « il fait » + 形容词：il fait chaud, il fait froid, il fait beau。绝不说 « il est chaud »。'},
      {q:'Comment dit-on "winter" en français ?', q_en:'How do you say "winter" in French?', opts:['le printemps','l\'été','l\'automne','l\'hiver'], ans:3, exp:'Les quatre saisons sont le printemps, l\'été, l\'automne et l\'hiver. Toutes sont masculines.', exp_en:'The four seasons are le printemps, l\'été, l\'automne and l\'hiver. All of them are masculine.', exp_zh:'四季是 le printemps（春）、l\'été（夏）、l\'automne（秋）、l\'hiver（冬）。全部是阳性。'},
      {q:'"Il y a du soleil" signifie…', q_en:'"Il y a du soleil" means…', opts:['It\'s cloudy','It\'s snowing','It\'s sunny','There\'s a storm'], ans:2, exp:'« Il y a du » + nom sert aussi pour la météo : il y a du soleil, du vent, du brouillard — à côté de « il fait » + adjectif.', exp_en:'« Il y a du » + noun also works for the weather: il y a du soleil, du vent, du brouillard — alongside « il fait » + adjective.', exp_zh:'« Il y a du » + 名词 也用于天气：il y a du soleil, du vent, du brouillard——与 « il fait » + 形容词 并用。'},
      {q:'Comment dit-on "in summer" en français ?', q_en:'How do you say "in summer" in French?', opts:['au printemps','en été','en automne','en hiver'], ans:1, exp:'En été, en automne, en hiver — mais AU printemps. Le printemps est la seule exception, parce qu\'il commence par une consonne.', exp_en:'En été, en automne, en hiver — but AU printemps. Spring is the only exception, because it begins with a consonant.', exp_zh:'En été、en automne、en hiver——但春天是 AU printemps。这是唯一的例外，因为它以辅音开头。'},
    ]
  },

  /* ─── TCF/TEF CANADA ─── */

  /* ─── 35 ─── */
  {
    id:35, level:'tcf',
    title:'Comprendre le TCF/TEF Canada', title_en:'Understanding TCF/TEF Canada',
    desc:'Structure, scores CLB et immigration fédérale', desc_en:'Structure, CLB scores and federal immigration',
    content:`<h2>🍁 TCF & TEF Canada — L'essentiel</h2>
<p>Le <strong>TCF Canada</strong> et le <strong>TEF Canada</strong> sont les deux tests officiels de français reconnus pour l'immigration fédérale canadienne.</p>
<h3>TCF Canada vs TEF Canada</h3>
<table class="vocab-table">
<tr><td><strong>TCF Canada</strong></td><td>Centre de Langue Française (CIEP/France Éducation International)</td></tr>
<tr><td><strong>TEF Canada</strong></td><td>CCI Paris Île-de-France</td></tr>
<tr><td>Validité</td><td>2 ans pour les deux</td></tr>
<tr><td>Utilisé pour</td><td>Express Entry, PNP, Regroupement familial</td></tr>
</table>
<h3>Les 4 compétences évaluées</h3>
<table class="vocab-table">
<tr><td>🎧 Compréhension orale (CO)</td><td>Écouter des dialogues et répondre à des QCM</td></tr>
<tr><td>📖 Compréhension écrite (CE)</td><td>Lire des textes et répondre à des QCM</td></tr>
<tr><td>✍️ Expression écrite (EE)</td><td>Rédiger un texte (lettre, opinion, description)</td></tr>
<tr><td>🗣️ Expression orale (EO)</td><td>S'exprimer à l'oral face à un examinateur</td></tr>
</table>
<h3>Les niveaux CECRL</h3>
<table class="vocab-table">
<tr><td>A1 / A2</td><td>Débutant — non reconnu pour l'immigration</td></tr>
<tr><td>B1</td><td>Seuil — CLB 4-5 (minimum pour certains programmes)</td></tr>
<tr><td>B2</td><td>Avancé — CLB 7-8 (recommandé Express Entry)</td></tr>
<tr><td>C1</td><td>Autonome — CLB 9-10 (excellent pour le CRS)</td></tr>
<tr><td>C2</td><td>Maîtrise — CLB 11-12 (score maximum)</td></tr>
</table>
<h3>Score CLB et points Express Entry (CRS)</h3>
<table class="vocab-table">
<tr><td>CLB 7 (B2)</td><td>~16 points par compétence (64 total)</td></tr>
<tr><td>CLB 9 (C1)</td><td>~32 points par compétence (128 total)</td></tr>
<tr><td>CLB 10+ (C1/C2)</td><td>~34 points par compétence (136 total)</td></tr>
</table>
<div class="tip-box"><strong>💡 Quelle différence entre TCF et TEF ?</strong> Les deux sont acceptés pour Express Entry. Le TCF est sous forme de QCM pour CO et CE. Le TEF est similaire mais avec un format légèrement différent. Choisissez celui proposé dans un centre proche de chez vous !</div>
<div class="example-box">Objectif B2 = CLB 7-8 → environ 64-128 points CRS pour la langue<br>Objectif C1 = CLB 9-10 → avantage significatif dans le classement CRS</div>
<h3>📎 Sources officielles</h3>
<table><tr><td>TEF Canada</td><td><a href="https://www.lefrancaisdesaffaires.fr/tests-diplomes/test-evaluation-francais-tef/tef-canada/" target="_blank" rel="noopener">Le français des affaires (CCI Paris Île-de-France)</a></td></tr><tr><td>TCF &amp; TEF Canada — exigences officielles</td><td><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html" target="_blank" rel="noopener">Immigration, Réfugiés et Citoyenneté Canada</a></td></tr></table>
<div class="tip-box"><strong>⚠️ Mention importante.</strong> FrenchGo est une application d'entraînement indépendante. Elle n'est ni affiliée à, ni approuvée par, ni liée à une quelconque entité gouvernementale, et ne représente ni Immigration, Réfugiés et Citoyenneté Canada, ni France Éducation international, ni Le français des affaires. Elle n'organise aucun examen officiel et ne donne aucun conseil en immigration. Vérifiez toujours les formats d'épreuve, les scores et les exigences d'immigration auprès des sources officielles ci-dessus.</div>`,
    content_en:`<h2>🍁 TCF & TEF Canada — The Essentials</h2>
<p>The <strong>TCF Canada</strong> and <strong>TEF Canada</strong> are the two official French tests recognised for Canadian federal immigration.</p>
<h3>TCF Canada vs TEF Canada</h3>
<table class="vocab-table">
<tr><td><strong>TCF Canada</strong></td><td>Centre de Langue Française (CIEP / France Éducation International)</td></tr>
<tr><td><strong>TEF Canada</strong></td><td>CCI Paris Île-de-France</td></tr>
<tr><td>Validity</td><td>2 years for both</td></tr>
<tr><td>Used for</td><td>Express Entry, PNP, Family Sponsorship</td></tr>
</table>
<h3>The 4 skills assessed</h3>
<table class="vocab-table">
<tr><td>🎧 Listening (CO)</td><td>Listen to dialogues and answer multiple choice questions</td></tr>
<tr><td>📖 Reading (CE)</td><td>Read texts and answer multiple choice questions</td></tr>
<tr><td>✍️ Writing (EE)</td><td>Write a text (letter, opinion, description)</td></tr>
<tr><td>🗣️ Speaking (EO)</td><td>Speak with an examiner</td></tr>
</table>
<h3>CEFR levels</h3>
<table class="vocab-table">
<tr><td>A1 / A2</td><td>Beginner — not recognised for immigration</td></tr>
<tr><td>B1</td><td>Threshold — CLB 4-5 (minimum for some programmes)</td></tr>
<tr><td>B2</td><td>Upper intermediate — CLB 7-8 (recommended for Express Entry)</td></tr>
<tr><td>C1</td><td>Advanced — CLB 9-10 (excellent for CRS score)</td></tr>
<tr><td>C2</td><td>Mastery — CLB 11-12 (maximum score)</td></tr>
</table>
<h3>CLB score and Express Entry CRS points</h3>
<table class="vocab-table">
<tr><td>CLB 7 (B2)</td><td>~16 points per skill (64 total)</td></tr>
<tr><td>CLB 9 (C1)</td><td>~32 points per skill (128 total)</td></tr>
<tr><td>CLB 10+ (C1/C2)</td><td>~34 points per skill (136 total)</td></tr>
</table>
<div class="tip-box"><strong>💡 TCF vs TEF?</strong> Both are accepted for Express Entry. CO and CE are multiple choice for both. Choose whichever is offered at a test centre near you!</div>
<div class="example-box">Target B2 = CLB 7-8 → ~64-128 CRS points for language<br>Target C1 = CLB 9-10 → significant advantage in the CRS ranking</div>`,
    quiz:[
      {q:'Quelle est la durée de validité du TCF/TEF Canada ?', q_en:'How long is the TCF/TEF Canada valid for?', opts:['1 an','2 ans','3 ans','5 ans'], ans:1, exp:'TCF et TEF Canada sont valides 2 ans. Planifiez votre test pour qu\'il reste valide à la date de votre demande d\'immigration.', exp_en:'TCF and TEF Canada are valid for 2 years. Plan your test so it remains valid on your application date.', exp_zh:'TCF和TEF Canada有效期2年。确保考试日期与申请截止日期匹配。'},
      {q:'Quel niveau CECRL correspond au CLB 9 ?', q_en:'Which CEFR level corresponds to CLB 9?', opts:['A2','B1','B2','C1'], ans:3, exp:'CLB 9-10 ≈ C1, CLB 11-12 ≈ C2. Pour Express Entry, CLB 7 (≈B2) est le niveau clé pour obtenir des points bonus.', exp_en:'CLB 9–10 ≈ C1, CLB 11–12 ≈ C2. For Express Entry, CLB 7 (≈B2) is the key level for bonus points.', exp_zh:'CLB 9-10≈C1，CLB 11-12≈C2。对于快速通道，CLB 7（≈B2）是获得额外分数的关键级别。'},
      {q:'Pour Express Entry, quel niveau est recommandé ?', q_en:'For Express Entry, which level is recommended?', opts:['A2','B1','B2 (CLB 7-8)','A1'], ans:2, exp:'CLB 7 dans toutes les compétences donne 16 points CRS supplémentaires. CLB 9+ double ce bonus à 32 points.', exp_en:'CLB 7 in all skills gives 16 extra CRS points. CLB 9+ doubles this bonus to 32 points.', exp_zh:'所有技能达到CLB 7可获得16个额外CRS分数。CLB 9+可将奖励翻倍至32分。'},
      {q:'Combien de compétences sont évaluées au TCF/TEF Canada ?', q_en:'How many skills are assessed in the TCF/TEF Canada?', opts:['2','3','4','5'], ans:2, exp:'Les 4 compétences : compréhension orale, compréhension écrite, expression écrite, expression orale. Chacune est notée séparément.', exp_en:'The 4 skills tested: listening comprehension, reading comprehension, written expression, oral expression.', exp_zh:'考察的4项技能：听力理解、阅读理解、书面表达、口头表达。'},
      {q:'Qui organise le TEF Canada ?', q_en:'Who organises the TEF Canada?', opts:['CIEP','France Éducation International','CCI Paris Île-de-France','Université de Paris'], ans:2, exp:'TEF = CCI Paris Île-de-France. TCF = France Éducation International (anciennement CIEP). Deux examens différents, même objectif.', exp_en:'TEF is run by CCI Paris Île-de-France. TCF is run by France Éducation International (formerly CIEP).', exp_zh:'TEF由巴黎法兰西岛工商会（CCI Paris）主办。TCF由法国教育国际主办。'},
    ]
  },

  /* ─── 36 ─── */
  {
    id:36, level:'tcf',
    title:'Compréhension orale — Stratégies', title_en:'Listening Comprehension — Strategies',
    desc:'Techniques pour réussir la partie écoute', desc_en:'Techniques to succeed in the listening section',
    content:`<h2>👂 Compréhension orale — Stratégies gagnantes</h2>
<p>La compréhension orale représente une partie majeure du TCF/TEF. Voici les stratégies clés.</p>
<h3>Format de l'épreuve</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>39 questions — environ 35 minutes</td></tr>
<tr><td>TEF Canada</td><td>60 questions — 40 minutes</td></tr>
<tr><td>Format</td><td>QCM (3 ou 4 choix) — pas de retour en arrière</td></tr>
<tr><td>Documents</td><td>Annonces, dialogues, interviews, émissions radio</td></tr>
</table>
<h3>Avant l'écoute</h3>
<table class="vocab-table">
<tr><td>Lisez les questions d'abord</td><td>Anticipez le sujet et les mots-clés à repérer</td></tr>
<tr><td>Identifiez les choix</td><td>Éliminez mentalement les réponses improbables</td></tr>
<tr><td>Repérez les pièges courants</td><td>Synonymes, reformulations, négations</td></tr>
</table>
<h3>Pendant l'écoute</h3>
<table class="vocab-table">
<tr><td>Notez les mots-clés</td><td>Chiffres, noms propres, verbes d'action</td></tr>
<tr><td>Attention aux connecteurs</td><td>mais, pourtant, cependant, bien que → changement de sens</td></tr>
<tr><td>Méfiez-vous des pièges</td><td>Un mot entendu ≠ forcément la bonne réponse</td></tr>
<tr><td>Faites confiance à votre instinct</td><td>Ne changez pas si vous hésitez trop longtemps</td></tr>
</table>
<h3>Types de questions fréquentes</h3>
<table class="vocab-table">
<tr><td>Sujet général</td><td>"De quoi parle principalement ce document ?"</td></tr>
<tr><td>Détail précis</td><td>"Quel est le prix / l'heure / l'adresse… ?"</td></tr>
<tr><td>Intention du locuteur</td><td>"Que cherche-t-il à faire ?"</td></tr>
<tr><td>Attitude/sentiment</td><td>"Comment se sent-il ? Quel est son avis ?"</td></tr>
</table>
<h3>Vocabulaire clé pour l'oral</h3>
<table class="vocab-table">
<tr><td>D'après moi / Selon moi</td><td>In my opinion</td></tr>
<tr><td>Il s'agit de…</td><td>It's about… / It concerns…</td></tr>
<tr><td>En revanche / Par contre</td><td>On the other hand</td></tr>
<tr><td>Pourtant / Néanmoins</td><td>However / Nevertheless</td></tr>
<tr><td>En ce qui concerne…</td><td>As far as… is concerned</td></tr>
</table>
<div class="tip-box"><strong>💡 Entraînement :</strong> Écoutez chaque jour RFI (Radio France Internationale), TV5Monde, ou des podcasts en français. Commencez par "Le journal en français facile" de RFI — parfait pour progresser !</div>
<div class="example-box">Astuce : dans le TCF, si vous n'êtes pas sûr(e), choisissez une réponse et passez. Il n'y a pas de pénalité pour les mauvaises réponses !</div>`,
    content_en:`<h2>👂 Listening Comprehension — Winning Strategies</h2>
<p>Listening is a major component of the TCF/TEF. Here are the key strategies.</p>
<h3>Test format</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>39 questions — approximately 35 minutes</td></tr>
<tr><td>TEF Canada</td><td>60 questions — 40 minutes</td></tr>
<tr><td>Format</td><td>Multiple choice (3 or 4 options) — no going back</td></tr>
<tr><td>Documents</td><td>Announcements, dialogues, interviews, radio broadcasts</td></tr>
</table>
<h3>Before listening</h3>
<table class="vocab-table">
<tr><td>Read the questions first</td><td>Anticipate the topic and keywords to listen for</td></tr>
<tr><td>Scan the answer choices</td><td>Mentally eliminate unlikely answers</td></tr>
<tr><td>Watch for common traps</td><td>Synonyms, rephrasing, negations</td></tr>
</table>
<h3>While listening</h3>
<table class="vocab-table">
<tr><td>Note key words</td><td>Numbers, proper nouns, action verbs</td></tr>
<tr><td>Watch connectors</td><td>mais, pourtant, cependant → meaning shifts</td></tr>
<tr><td>Beware of traps</td><td>A word you heard ≠ necessarily the right answer</td></tr>
<tr><td>Trust your instinct</td><td>Don't change your answer if you hesitate too long</td></tr>
</table>
<h3>Common question types</h3>
<table class="vocab-table">
<tr><td>General topic</td><td>"What is this document mainly about?"</td></tr>
<tr><td>Specific detail</td><td>"What is the price / time / address…?"</td></tr>
<tr><td>Speaker's intention</td><td>"What is the speaker trying to do?"</td></tr>
<tr><td>Attitude/feeling</td><td>"How does he/she feel? What is their opinion?"</td></tr>
</table>
<div class="tip-box"><strong>💡 Practice:</strong> Listen to RFI (Radio France Internationale), TV5Monde, or French podcasts every day. Start with "Le journal en français facile" by RFI — perfect for improving!</div>
<div class="example-box">Tip: In the TCF, if you're unsure, choose an answer and move on. There is no penalty for wrong answers!</div>`,
    quiz:[
      {q:'Combien de questions y a-t-il à la compréhension orale du TCF Canada ?', q_en:'How many questions are in the TCF Canada listening section?', opts:['15','29','39','60'], ans:2, exp:'La compréhension orale du TCF Canada compte 39 questions à choix multiples, en 35 minutes environ. Attention : le TCF général en compte 29, d\'où la confusion fréquente.', exp_en:'TCF Canada listening has 39 multiple-choice questions in about 35 minutes. Careful: the general TCF has 29, which is where the confusion comes from.', exp_zh:'TCF加拿大听力共39道选择题，约35分钟。注意：普通TCF是29题，这是常见的混淆点。'},
      {q:'Quelle est la meilleure stratégie avant l\'écoute ?', q_en:'What is the best strategy before listening?', opts:['Fermer les yeux','Lire les questions d\'abord','Écrire tout ce qu\'on entend','Deviner les réponses'], ans:1, exp:'Lire les questions avant l\'enregistrement vous dit quoi écouter. Sans cela, vous écoutez tout et ne retenez rien : l\'audio n\'est joué qu\'une seule fois.', exp_en:'Reading the questions before the recording tells you what to listen for. Without that you listen to everything and retain nothing — the audio plays only once.', exp_zh:'在录音播放前先读题，你才知道该听什么。否则你会什么都听、什么都记不住——音频只播放一次。'},
      {q:'Les connecteurs comme "pourtant" ou "cependant" indiquent…', q_en:'Connectors like "pourtant" or "cependant" indicate…', opts:['a list','a time expression','a contrast / shift in meaning','a conclusion'], ans:2, exp:'Pourtant, cependant, néanmoins et toutefois annoncent un renversement. Ce qui suit contredit ce qui précède — c\'est souvent là que se trouve la réponse.', exp_en:'Pourtant, cependant, néanmoins and toutefois announce a reversal. What follows contradicts what came before — that is often where the answer is.', exp_zh:'Pourtant、cependant、néanmoins、toutefois 都表示转折。后面的内容与前面相反——答案往往就在这里。'},
      {q:'Y a-t-il une pénalité pour les mauvaises réponses au TCF ?', q_en:'Is there a penalty for wrong answers in the TCF?', opts:['Oui, -1 point','Oui, -0.5 point','Non, aucune pénalité','Oui, question annulée'], ans:2, exp:'Aucun point n\'est retiré pour une mauvaise réponse. Ne laissez donc jamais une question vide : répondez toujours, même au hasard.', exp_en:'No marks are deducted for a wrong answer. Never leave a question blank — always answer, even by guessing.', exp_zh:'答错不扣分。所以千万不要留空——哪怕是猜，也一定要作答。'},
      {q:'Quelle ressource est recommandée pour s\'entraîner à l\'écoute ?', q_en:'Which resource is recommended for listening practice?', opts:['Films Hollywood en VO','Journal en français facile (RFI)','Podcasts en anglais','Livres audio en espagnol'], ans:1, exp:'Le Journal en français facile de RFI dure 10 minutes, utilise un débit ralenti et fournit la transcription. C\'est le format le plus proche des documents du TCF.', exp_en:'RFI\'s Journal en français facile lasts 10 minutes, uses a slowed-down delivery and comes with a transcript. It is the closest format to TCF audio documents.', exp_zh:'RFI 的《Journal en français facile》时长10分钟，语速放慢并附文字稿，是最接近TCF听力材料的形式。'},
    ]
  },

  /* ─── 37 ─── */
  {
    id:37, level:'tcf',
    title:'Compréhension écrite — Stratégies', title_en:'Reading Comprehension — Strategies',
    desc:'Lire efficacement et répondre avec précision', desc_en:'Reading efficiently and answering accurately',
    content:`<h2>📖 Compréhension écrite — Stratégies gagnantes</h2>
<p>La compréhension écrite teste votre capacité à lire et comprendre différents types de textes en français.</p>
<h3>Format de l'épreuve</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>39 questions — 60 minutes</td></tr>
<tr><td>TEF Canada</td><td>50 questions — 60 minutes</td></tr>
<tr><td>Types de textes</td><td>Articles, publicités, lettres, modes d'emploi, forums</td></tr>
<tr><td>Niveaux de difficulté</td><td>Questions progressives du plus simple au plus complexe</td></tr>
</table>
<h3>Techniques de lecture rapide</h3>
<table class="vocab-table">
<tr><td>Le survol (skimming)</td><td>Lire rapidement pour saisir le sujet général du texte</td></tr>
<tr><td>Le repérage (scanning)</td><td>Chercher un mot/chiffre/information précis dans le texte</td></tr>
<tr><td>Les mots-clés</td><td>Souligner mentalement les éléments importants</td></tr>
<tr><td>Le contexte</td><td>Deviner le sens d'un mot inconnu grâce au contexte</td></tr>
</table>
<h3>Types de questions fréquentes</h3>
<table class="vocab-table">
<tr><td>Idée principale</td><td>"Quel est le sujet principal de ce texte ?"</td></tr>
<tr><td>Information précise</td><td>"Selon le texte, quand/où/combien… ?"</td></tr>
<tr><td>Inférence</td><td>"On peut déduire que…" / "L'auteur sous-entend que…"</td></tr>
<tr><td>Vocabulaire en contexte</td><td>"Le mot 'X' dans le texte signifie…"</td></tr>
<tr><td>But du texte</td><td>"Ce texte a pour but de… (informer, convaincre, décrire)"</td></tr>
</table>
<h3>Connecteurs logiques à maîtriser</h3>
<table class="vocab-table">
<tr><td>Car / Parce que / Puisque</td><td>Cause (because / since)</td></tr>
<tr><td>Donc / C'est pourquoi / Ainsi</td><td>Consequence (so / therefore)</td></tr>
<tr><td>Bien que / Même si / Quoique</td><td>Concession (although / even if)</td></tr>
<tr><td>En effet / En fait</td><td>Clarification (indeed / in fact)</td></tr>
<tr><td>Par ailleurs / De plus / En outre</td><td>Addition (furthermore / moreover)</td></tr>
</table>
<div class="tip-box"><strong>💡 Stratégie clé :</strong> Ne lisez pas tout le texte en détail dès le départ. Lisez d'abord les questions, puis cherchez les réponses dans le texte. Gérez votre temps : environ 2 minutes par question.</div>
<div class="example-box">Pour les questions d'inférence : la bonne réponse n'est JAMAIS mot pour mot dans le texte — elle est reformulée. Méfiez-vous des réponses qui copient exactement le texte !</div>`,
    content_en:`<h2>📖 Reading Comprehension — Winning Strategies</h2>
<p>Reading comprehension tests your ability to read and understand different types of French texts.</p>
<h3>Test format</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>39 questions — 60 minutes</td></tr>
<tr><td>TEF Canada</td><td>50 questions — 60 minutes</td></tr>
<tr><td>Text types</td><td>Articles, adverts, letters, instructions, forums</td></tr>
<tr><td>Difficulty levels</td><td>Questions progress from simplest to most complex</td></tr>
</table>
<h3>Speed reading techniques</h3>
<table class="vocab-table">
<tr><td>Skimming</td><td>Read quickly to grasp the general topic of the text</td></tr>
<tr><td>Scanning</td><td>Search for a specific word / number / piece of information</td></tr>
<tr><td>Key words</td><td>Mentally highlight the important elements</td></tr>
<tr><td>Context</td><td>Guess the meaning of an unknown word from context</td></tr>
</table>
<h3>Common question types</h3>
<table class="vocab-table">
<tr><td>Main idea</td><td>"What is the main topic of this text?"</td></tr>
<tr><td>Specific information</td><td>"According to the text, when/where/how many…?"</td></tr>
<tr><td>Inference</td><td>"We can deduce that…" / "The author implies that…"</td></tr>
<tr><td>Vocabulary in context</td><td>"The word 'X' in the text means…"</td></tr>
<tr><td>Purpose of text</td><td>"This text aims to… (inform, persuade, describe)"</td></tr>
</table>
<h3>Logical connectors to master</h3>
<table class="vocab-table">
<tr><td>Car / Parce que / Puisque</td><td>Cause (because / since)</td></tr>
<tr><td>Donc / C'est pourquoi / Ainsi</td><td>Consequence (so / therefore)</td></tr>
<tr><td>Bien que / Même si / Quoique</td><td>Concession (although / even if)</td></tr>
<tr><td>Par ailleurs / De plus / En outre</td><td>Addition (furthermore / moreover)</td></tr>
</table>
<div class="tip-box"><strong>💡 Key strategy:</strong> Don't read the whole text in detail first. Read the questions first, then find the answers in the text. Manage your time: about 2 minutes per question.</div>
<div class="example-box">For inference questions: the correct answer is NEVER word-for-word in the text — it's always paraphrased. Watch out for answers that copy the text exactly!</div>`,
    quiz:[
      {q:'Qu\'est-ce que la technique du "scanning" ?', q_en:'What is the "scanning" technique?', opts:['Lire tout le texte lentement','Chercher une information précise dans le texte','Résumer le texte','Lire le titre seulement'], ans:1, exp:'Le scanning consiste à balayer le texte pour trouver une information ciblée (une date, un chiffre, un nom) sans tout lire. À ne pas confondre avec le skimming, qui sert à saisir l\'idée générale.', exp_en:'Scanning means sweeping the text for one targeted piece of information (a date, a figure, a name) without reading everything. Not to be confused with skimming, which is for grasping the general idea.', exp_zh:'Scanning 是快速扫读，找出某个具体信息（日期、数字、人名），不必通读全文。别与 skimming 混淆，后者是把握大意。'},
      {q:'Le connecteur "Bien que" exprime…', q_en:'The connector "Bien que" expresses…', opts:['a consequence','a cause','a concession','a time relation'], ans:2, exp:'« Bien que » introduit une concession et se construit avec le subjonctif : bien qu\'il soit tard, bien qu\'elle ait raison.', exp_en:'« Bien que » introduces a concession and takes the subjunctive: bien qu\'il soit tard, bien qu\'elle ait raison.', exp_zh:'« Bien que » 引出让步，后面接虚拟式：bien qu\'il soit tard, bien qu\'elle ait raison。'},
      {q:'Pour les questions d\'inférence, la bonne réponse est…', q_en:'For inference questions, the correct answer is…', opts:['Toujours mot pour mot dans le texte','Une reformulation du sens du texte','Jamais dans le texte','Toujours la plus longue réponse'], ans:1, exp:'Une question d\'inférence teste ce que le texte implique, pas ce qu\'il dit mot à mot. Méfiez-vous des options qui reprennent les mots exacts du texte : c\'est souvent le piège.', exp_en:'An inference question tests what the text implies, not what it says word for word. Be wary of options that reuse the text\'s exact words — that is usually the trap.', exp_zh:'推断题考的是文章隐含的意思，而不是字面表述。要警惕原文照搬的选项——那通常是陷阱。'},
      {q:'Quel connecteur exprime une conséquence ?', q_en:'Which connector expresses a consequence?', opts:['Bien que','Car','Donc','Puisque'], ans:2, exp:'Donc, par conséquent et c\'est pourquoi introduisent la conséquence. Car et puisque introduisent la cause ; bien que, la concession.', exp_en:'Donc, par conséquent and c\'est pourquoi introduce a consequence. Car and puisque introduce a cause; bien que introduces a concession.', exp_zh:'Donc、par conséquent、c\'est pourquoi 引出结果。Car 和 puisque 引出原因；bien que 引出让步。'},
      {q:'Combien de temps avez-vous en moyenne par question en compréhension écrite ?', q_en:'On average, how much time do you have per question in reading comprehension?', opts:['30 secondes','Environ 1 minute 30','3 minutes','5 minutes'], ans:1, exp:'60 minutes pour 39 questions, soit environ 1 minute 30 par question. Les premiers textes sont courts : allez vite au début pour garder du temps sur les textes longs de la fin.', exp_en:'60 minutes for 39 questions, about 1 minute 30 per question. The first texts are short: move fast early on to keep time for the longer texts at the end.', exp_zh:'60分钟39题，平均每题约1分30秒。前面的文本较短：开头加快速度，为后面的长文本留出时间。'},
    ]
  },

  /* ─── 38 ─── */
  {
    id:38, level:'tcf',
    title:'Expression écrite — Rédiger avec méthode', title_en:'Writing — Structuring your answer',
    desc:'Lettres, opinions et productions écrites notées', desc_en:'Letters, opinions and graded written productions',
    content:`<h2>✍️ Expression écrite — Méthode et structure</h2>
<p>L'expression écrite est la compétence la plus exigeante — elle est notée par un examinateur humain.</p>
<h3>Format de l'épreuve</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>3 tâches — 60 minutes au total</td></tr>
<tr><td>Tâche 1</td><td>Message court (lettre, email) — 60-120 mots</td></tr>
<tr><td>Tâche 2</td><td>Article ou témoignage — 120-150 mots</td></tr><tr><td>Tâche 3</td><td>Comparer deux documents puis donner son avis — 120-180 mots</td></tr>
<tr><td>Critères de notation</td><td>Respect de la tâche, cohérence, vocabulaire, grammaire</td></tr>
</table>
<h3>Structure d'une lettre formelle</h3>
<table class="vocab-table">
<tr><td>Objet :</td><td>Sujet de la lettre (ex: Demande de renseignements)</td></tr>
<tr><td>Madame, Monsieur,</td><td>Formule d'ouverture</td></tr>
<tr><td>Corps</td><td>Paragraphe(s) avec votre message</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>Formule de transition</td></tr>
<tr><td>Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées,</td><td>Formule de clôture formelle</td></tr>
</table>
<h3>Structure d'un texte d'opinion</h3>
<table class="vocab-table">
<tr><td>Introduction</td><td>Présenter le sujet + votre position</td></tr>
<tr><td>Argument 1</td><td>+ exemple concret ou fait</td></tr>
<tr><td>Argument 2</td><td>+ exemple concret ou fait</td></tr>
<tr><td>Concession (optionnel)</td><td>Reconnaître le point de vue opposé</td></tr>
<tr><td>Conclusion</td><td>Réaffirmer votre position</td></tr>
</table>
<h3>Phrases utiles pour argumenter</h3>
<table class="vocab-table">
<tr><td>À mon avis / Selon moi</td><td>In my opinion</td></tr>
<tr><td>Il me semble que…</td><td>It seems to me that…</td></tr>
<tr><td>D'une part… d'autre part…</td><td>On one hand… on the other hand…</td></tr>
<tr><td>En conclusion / Pour conclure</td><td>In conclusion</td></tr>
<tr><td>C'est pourquoi je pense que…</td><td>That is why I think that…</td></tr>
<tr><td>Par exemple / Notamment</td><td>For example / Particularly</td></tr>
</table>
<div class="tip-box"><strong>💡 Conseils pratiques :</strong><br>• Respectez le nombre de mots demandé (ni trop, ni trop peu)<br>• Vérifiez les accords (genre/nombre) en fin de rédaction<br>• Utilisez un vocabulaire varié — évitez les répétitions<br>• Structurez avec des connecteurs logiques</div>
<div class="example-box">Sujet type : "Vous avez lu un article qui dit que les voitures électriques sont l'avenir du transport. Vous écrivez une lettre au journal pour donner votre avis."</div>`,
    content_en:`<h2>✍️ Writing — Method and Structure</h2>
<p>Writing is the most demanding skill — it is marked by a human examiner.</p>
<h3>Test format</h3>
<table class="vocab-table">
<tr><td>TCF Canada</td><td>3 tasks — 60 minutes total</td></tr>
<tr><td>Task 1</td><td>Short message (letter, email) — 60-120 words</td></tr>
<tr><td>Task 2</td><td>Article or personal account — 120-150 words</td></tr><tr><td>Task 3</td><td>Compare two documents, then give your opinion — 120-180 words</td></tr>
<tr><td>Marking criteria</td><td>Task completion, coherence, vocabulary, grammar</td></tr>
</table>
<h3>Structure of a formal letter</h3>
<table class="vocab-table">
<tr><td>Objet :</td><td>Subject of the letter (e.g. Demande de renseignements)</td></tr>
<tr><td>Madame, Monsieur,</td><td>Opening formula</td></tr>
<tr><td>Body</td><td>Paragraph(s) with your message</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>Transition formula</td></tr>
<tr><td>Veuillez agréer… salutations distinguées,</td><td>Formal closing formula</td></tr>
</table>
<h3>Structure of an opinion text</h3>
<table class="vocab-table">
<tr><td>Introduction</td><td>Present the topic + your position</td></tr>
<tr><td>Argument 1</td><td>+ concrete example or fact</td></tr>
<tr><td>Argument 2</td><td>+ concrete example or fact</td></tr>
<tr><td>Concession (optional)</td><td>Acknowledge the opposing view</td></tr>
<tr><td>Conclusion</td><td>Restate your position</td></tr>
</table>
<h3>Useful phrases for arguing</h3>
<table class="vocab-table">
<tr><td>À mon avis / Selon moi</td><td>In my opinion</td></tr>
<tr><td>D'une part… d'autre part…</td><td>On one hand… on the other hand…</td></tr>
<tr><td>En conclusion / Pour conclure</td><td>In conclusion</td></tr>
<tr><td>C'est pourquoi je pense que…</td><td>That is why I think that…</td></tr>
<tr><td>Par exemple / Notamment</td><td>For example / Particularly</td></tr>
</table>
<div class="tip-box"><strong>💡 Practical tips:</strong><br>• Respect the word count (not too few, not too many)<br>• Check agreements (gender/number) at the end<br>• Use varied vocabulary — avoid repetition<br>• Structure with logical connectors</div>
<div class="example-box">Typical topic: "You read an article saying electric cars are the future of transport. Write a letter to the newspaper giving your opinion."</div>`,
    quiz:[
      {q:'Combien de tâches y a-t-il à l\'expression écrite du TCF Canada ?', q_en:'How many tasks are in the TCF Canada writing section?', opts:['1','2','3','4'], ans:2, exp:'L\'expression écrite du TCF Canada comporte 3 tâches en 60 minutes : un message (60-120 mots), un article ou témoignage (120-150 mots), puis une comparaison de deux documents suivie de votre opinion (120-180 mots).', exp_en:'TCF Canada writing has 3 tasks in 60 minutes: a message (60–120 words), an article or account (120–150 words), then a comparison of two documents followed by your opinion (120–180 words).', exp_zh:'TCF加拿大书面表达共3项任务，60分钟：短信息（60–120词）、文章或经历叙述（120–150词），以及对比两篇材料并表达观点（120–180词）。'},
      {q:'Quelle est la formule d\'ouverture d\'une lettre formelle ?', q_en:'What is the opening formula for a formal letter?', opts:['Salut !','Bonjour !','Madame, Monsieur,','Chers amis,'], ans:2, exp:'« Madame, Monsieur, » s\'emploie quand on ne connaît pas le destinataire. Si vous connaissez son nom, écrivez « Madame Dupont, ». Jamais « Cher Monsieur Dupont » dans un courrier administratif.', exp_en:'« Madame, Monsieur, » is used when you do not know the recipient. If you know the name, write « Madame Dupont, ». Never « Cher Monsieur Dupont » in administrative writing.', exp_zh:'不知道收信人是谁时用 « Madame, Monsieur, »。知道姓名则写 « Madame Dupont, »。公函中绝不用 « Cher Monsieur Dupont »。'},
      {q:'La phrase "D\'une part… d\'autre part…" sert à…', q_en:'"D\'une part… d\'autre part…" is used to…', opts:['give a conclusion','present contrasting arguments','give an example','express cause'], ans:1, exp:'« D\'une part… d\'autre part… » structure deux idées mises en balance. C\'est le squelette de la tâche 3, où vous devez présenter deux points de vue avant de trancher.', exp_en:'« D\'une part… d\'autre part… » frames two ideas set against each other. It is the backbone of task 3, where you present two viewpoints before taking a side.', exp_zh:'« D\'une part… d\'autre part… » 用于并列对比两个观点。这正是任务三的骨架：先呈现两方观点，再表明立场。'},
      {q:'Pour la tâche 2 (texte long), combien de mots faut-il écrire ?', q_en:'For task 2 (longer text), how many words should you write?', opts:['50-60 mots','80-100 mots','120-150 mots','200+ mots'], ans:2, exp:'La tâche 2 demande 120 à 150 mots. En dessous de 120, la pénalité est automatique ; au-delà de 150, vous multipliez les occasions de faire des fautes.', exp_en:'Task 2 asks for 120 to 150 words. Below 120 the penalty is automatic; above 150 you simply multiply your chances of making mistakes.', exp_zh:'任务二要求120到150词。低于120自动扣分；超过150则只会增加出错的机会。'},
      {q:'Quel critère N\'est PAS évalué à l\'expression écrite ?', q_en:'Which criterion is NOT assessed in writing?', opts:['Vocabulaire','Grammaire','Prononciation','Cohérence'], ans:2, exp:'La prononciation ne concerne que l\'expression orale. À l\'écrit, on évalue le respect de la consigne, la cohérence, le vocabulaire et la grammaire.', exp_en:'Pronunciation only applies to the speaking test. In writing you are assessed on task completion, coherence, vocabulary and grammar.', exp_zh:'发音只在口语考试中评估。书面表达评估的是：是否完成任务、连贯性、词汇和语法。'},
    ]
  },

  /* ─── 39 ─── */
  {
    id:39, level:'tcf',
    title:'Expression orale — Les trois tâches', title_en:'Speaking — The Three Tasks',
    desc:'S\'exprimer avec aisance à l\'oral', desc_en:'Speaking fluently in the oral section',
    content:`<h2>🗣️ Expression orale — Réussir l'épreuve</h2>
<p>Vous êtes seul face à un examinateur pendant 12 minutes. L'épreuve comprend trois tâches, toujours dans le même ordre.</p>
<h3>Format de l'épreuve</h3>
<table class="vocab-table">
<tr><td>TCF Canada EO</td><td>3 tâches — environ 12 minutes</td></tr>
<tr><td>Tâche 1 (2 min)</td><td>Entretien dirigé, sans préparation : vous parlez de vous et répondez aux questions de l'examinateur</td></tr>
<tr><td>Tâche 2 (5 min 30, dont 2 min de préparation)</td><td>Exercice en interaction : vous posez des questions à l'examinateur pour obtenir des informations dans une situation du quotidien</td></tr>
<tr><td>Tâche 3 (4 min 30)</td><td>Point de vue, sans préparation : vous répondez à une question et défendez votre position</td></tr>
</table>
<h3>Critères de notation</h3>
<table class="vocab-table">
<tr><td>Réalisation de la tâche</td><td>Avez-vous répondu à ce qui était demandé ?</td></tr>
<tr><td>Aisance / Fluidité</td><td>Parlez-vous de façon naturelle, sans trop d'hésitations ?</td></tr>
<tr><td>Vocabulaire</td><td>Utilisez-vous des mots variés et appropriés ?</td></tr>
<tr><td>Grammaire</td><td>Vos phrases sont-elles correctes ?</td></tr>
<tr><td>Phonologie</td><td>Votre prononciation est-elle compréhensible ?</td></tr>
</table>
<h3>Phrases pour gagner du temps à l'oral</h3>
<table class="vocab-table">
<tr><td>C'est une bonne question…</td><td>That's a good question…</td></tr>
<tr><td>Permettez-moi de réfléchir…</td><td>Let me think…</td></tr>
<tr><td>En d'autres termes…</td><td>In other words…</td></tr>
<tr><td>Pour ma part, je pense que…</td><td>For my part, I think that…</td></tr>
<tr><td>Si je comprends bien la question…</td><td>If I understand the question correctly…</td></tr>
</table>
<h3>Pour poser des questions (tâche 2)</h3>
<table class="vocab-table">
<tr><td>Bonjour, je vous appelle au sujet de…</td><td>Hello, I'm calling about…</td></tr>
<tr><td>Pourriez-vous me dire… ?</td><td>Could you tell me…?</td></tr>
<tr><td>J'aimerais savoir si…</td><td>I would like to know if…</td></tr>
<tr><td>Et en ce qui concerne le prix ?</td><td>And what about the price?</td></tr>
</table>
<div class="tip-box"><strong>💡 Conseil clé :</strong> Si vous ne connaissez pas un mot, reformulez ! C'est une compétence que les examinateurs apprécient. Ex : "Le véhicule à deux roues" si vous ne savez pas dire "bicyclette".</div>
<div class="example-box">Structure pour défendre un point de vue :<br>1. Présenter votre position : "À mon avis…"<br>2. Donner un argument : "En effet, …"<br>3. Donner un exemple : "Par exemple, …"<br>4. Conclure : "C'est pourquoi je suis convaincu(e) que…"</div>`,
    content_en:`<h2>🗣️ Speaking — Passing the oral section</h2>
<p>You are alone with an examiner for 12 minutes. The test has three tasks, always in the same order.</p>
<h3>Test format</h3>
<table class="vocab-table">
<tr><td>TCF Canada Speaking</td><td>3 tasks — approximately 12 minutes</td></tr>
<tr><td>Task 1 (2 min)</td><td>Guided interview, no preparation: you talk about yourself and answer the examiner's questions</td></tr>
<tr><td>Task 2 (5 min 30, including 2 min of preparation)</td><td>Interaction: you ask the examiner questions to get information in an everyday situation</td></tr>
<tr><td>Task 3 (4 min 30)</td><td>Point of view, no preparation: you answer a question and defend your position</td></tr>
</table>
<h3>Marking criteria</h3>
<table class="vocab-table">
<tr><td>Task completion</td><td>Did you answer what was asked?</td></tr>
<tr><td>Fluency</td><td>Do you speak naturally, without too much hesitation?</td></tr>
<tr><td>Vocabulary</td><td>Do you use varied and appropriate words?</td></tr>
<tr><td>Grammar</td><td>Are your sentences correct?</td></tr>
<tr><td>Phonology</td><td>Is your pronunciation understandable?</td></tr>
</table>
<h3>Phrases to buy time while speaking</h3>
<table class="vocab-table">
<tr><td>C'est une bonne question…</td><td>That's a good question…</td></tr>
<tr><td>Permettez-moi de réfléchir…</td><td>Let me think…</td></tr>
<tr><td>En d'autres termes…</td><td>In other words…</td></tr>
<tr><td>Pour ma part, je pense que…</td><td>For my part, I think that…</td></tr>
</table>
<h3>Asking questions (task 2)</h3>
<table class="vocab-table">
<tr><td>Bonjour, je vous appelle au sujet de…</td><td>Hello, I'm calling about…</td></tr>
<tr><td>Pourriez-vous me dire… ?</td><td>Could you tell me…?</td></tr>
<tr><td>J'aimerais savoir si…</td><td>I would like to know if…</td></tr>
<tr><td>Et en ce qui concerne le prix ?</td><td>And what about the price?</td></tr>
</table>
<div class="tip-box"><strong>💡 Key tip:</strong> If you don't know a word, paraphrase! Examiners appreciate this skill. E.g. "Le véhicule à deux roues" if you don't know "bicyclette".</div>
<div class="example-box">Structure for defending a point of view:<br>1. State your position: "À mon avis…"<br>2. Give an argument: "En effet, …"<br>3. Give an example: "Par exemple, …"<br>4. Conclude: "C'est pourquoi je suis convaincu(e) que…"</div>`,
    quiz:[
      {q:'Combien de tâches y a-t-il à l\'expression orale du TCF Canada ?', q_en:'How many tasks are in the TCF Canada speaking section?', opts:['1','2','3','4'], ans:2, exp:'Trois tâches en 12 minutes : l\'entretien dirigé (2 min), l\'exercice en interaction (5 min 30, avec 2 minutes de préparation) et l\'expression d\'un point de vue (4 min 30).', exp_en:'Three tasks in 12 minutes: the guided interview (2 min), the interactive exercise (5 min 30, with 2 minutes of preparation) and expressing a point of view (4 min 30).', exp_zh:'12分钟内三项任务：引导式面谈（2分钟）、互动练习（5分30秒，含2分钟准备）、表达观点（4分30秒）。'},
      {q:'Quel critère N\'est PAS évalué à l\'expression orale ?', q_en:'Which criterion is NOT assessed in speaking?', opts:['Fluidité','Vocabulaire','Vitesse de frappe','Grammaire'], ans:2, exp:'La vitesse de frappe ne concerne aucune épreuve du TCF. À l\'oral, on évalue la fluidité, le vocabulaire, la grammaire et la prononciation.', exp_en:'Typing speed is not assessed anywhere in the TCF. In speaking you are assessed on fluency, vocabulary, grammar and pronunciation.', exp_zh:'打字速度不属于TCF任何一项考查内容。口语评估的是流利度、词汇、语法和发音。'},
      {q:'Que faites-vous pendant la tâche 2 ?', q_en:'What do you do in task 2?', opts:['Décrire une image','Poser des questions pour obtenir des informations','Lire un texte à voix haute','Écrire un message'], ans:1, exp:'À la tâche 2, c\'est vous qui posez les questions : prix, horaires, conditions… Vous avez 2 minutes pour les préparer. Commencez par « J\'aimerais savoir si… » ou « Pourriez-vous me dire… ? ».', exp_en:'In task 2, you are the one asking the questions: price, times, conditions… You have 2 minutes to prepare them. Start with « J\'aimerais savoir si… » or « Pourriez-vous me dire… ? ».', exp_zh:'在任务2中，由你来提问：价格、时间、条件等。你有2分钟准备时间。可以用 « J\'aimerais savoir si… » 或 « Pourriez-vous me dire… ? » 开头。'},
      {q:'Si vous ne connaissez pas un mot, vous devriez…', q_en:'If you don\'t know a word, you should…', opts:['Rester silencieux','Parler en anglais','Reformuler avec d\'autres mots','Inventer un mot'], ans:2, exp:'Reformuler est une compétence évaluée, pas un aveu de faiblesse : « je ne trouve pas le mot exact, mais c\'est l\'endroit où l\'on va pour… ». Le silence, lui, est toujours pénalisant.', exp_en:'Rephrasing is an assessed skill, not an admission of weakness: « je ne trouve pas le mot exact, mais c\'est l\'endroit où l\'on va pour… ». Silence, by contrast, always costs you.', exp_zh:'换一种说法是考查项，而不是示弱：« je ne trouve pas le mot exact, mais c\'est l\'endroit où l\'on va pour… »。沉默才总是失分。'},
      {q:'La tâche 3 de l\'expression orale consiste à…', q_en:'Task 3 of the speaking section consists of…', opts:['Décrire une image','Répondre à un dialogue','Défendre un point de vue','Lire un texte à voix haute'], ans:2, exp:'La tâche 3 dure 4 min 30 sans préparation. Le plan ne change jamais : reformuler le sujet, annoncer sa position, deux arguments avec exemples, une concession, une conclusion.', exp_en:'Task 3 lasts 4 min 30 with no preparation. The plan never changes: reframe the topic, state your position, two arguments with examples, one concession, a conclusion.', exp_zh:'任务三时长4分30秒，无准备时间。结构永远相同：复述题目、表明立场、两个论据配例子、一个让步、一个结论。'},
    ]
  },

  /* ─── 40 ─── */
  {
    id:40, level:'tcf',
    title:'Vie au Canada — Institutions et société', title_en:'Life in Canada — Institutions and Society',
    desc:'Comprendre le Canada pour l\'immigration et le test', desc_en:'Understanding Canada for immigration and the test',
    content:`<h2>🏛️ Vie au Canada — Ce qu'il faut savoir</h2>
<p>Les thèmes liés à la vie au Canada apparaissent souvent dans les documents du TCF/TEF. Les connaître vous aide aussi à vous intégrer.</p>
<h3>Structure politique</h3>
<table class="vocab-table">
<tr><td>Le gouvernement fédéral</td><td>Dirige tout le Canada (Ottawa)</td></tr>
<tr><td>Les provinces</td><td>10 provinces (dont le Québec et l'Ontario)</td></tr>
<tr><td>Les territoires</td><td>3 territoires (Yukon, TNO, Nunavut)</td></tr>
<tr><td>Le Premier ministre</td><td>Chef du gouvernement fédéral</td></tr>
<tr><td>Le Parlement</td><td>Chambre des communes + Sénat</td></tr>
</table>
<h3>Immigration — Vocabulaire essentiel</h3>
<table class="vocab-table">
<tr><td>la résidence permanente (RP)</td><td>permanent residency</td></tr>
<tr><td>la citoyenneté</td><td>citizenship</td></tr>
<tr><td>le permis de travail</td><td>work permit</td></tr>
<tr><td>le parrainage</td><td>sponsorship</td></tr>
<tr><td>le regroupement familial</td><td>family reunification</td></tr>
<tr><td>l'IRCC</td><td>Immigration, Réfugiés et Citoyenneté Canada</td></tr>
<tr><td>Express Entry</td><td>Système de sélection des résidents permanents</td></tr>
<tr><td>le CRS (Comprehensive Ranking System)</td><td>Système de classement des candidats</td></tr>
</table>
<h3>Vie pratique au Canada</h3>
<table class="vocab-table">
<tr><td>le RQAP / RQAP</td><td>Régime québécois de congé parental</td></tr>
<tr><td>la carte d'assurance maladie</td><td>health card (provincial)</td></tr>
<tr><td>le NAS (Numéro d'Assurance Sociale)</td><td>Social Insurance Number (SIN)</td></tr>
<tr><td>la SAQ</td><td>Société des alcools du Québec</td></tr>
<tr><td>le CLSC</td><td>Centre local de services communautaires (QC)</td></tr>
</table>
<h3>Spécificités du Québec</h3>
<table class="vocab-table">
<tr><td>Le français comme langue officielle</td><td>Loi 101 (Charte de la langue française)</td></tr>
<tr><td>Le MICC / MIFI</td><td>Ministère de l'Immigration du Québec</td></tr>
<tr><td>La CSQ</td><td>Certificat de Sélection du Québec</td></tr>
<tr><td>Le joual</td><td>Argot québécois (dialecte familier)</td></tr>
</table>
<div class="tip-box"><strong>💡 Expressions canadiennes à connaître :</strong><br>• "Dépanneur" = convenience store (QC)<br>• "Tuque" = bonnet/woollen hat<br>• "Présentement" = currently (utilisé au QC, faux ami avec l'anglais "presently")<br>• "Char" = voiture (en québécois informel)</div>
<div class="example-box">Pour l'immigration fédérale → Express Entry → TCF Canada ou TEF Canada obligatoire<br>Pour le Québec → CSQ → TEFAQ ou TCF Canada (avec modules EO/EE)</div>`,
    content_en:`<h2>🏛️ Life in Canada — What You Need to Know</h2>
<p>Topics related to life in Canada frequently appear in TCF/TEF documents. Knowing them also helps you integrate.</p>
<h3>Political structure</h3>
<table class="vocab-table">
<tr><td>Le gouvernement fédéral</td><td>Governs all of Canada (Ottawa)</td></tr>
<tr><td>Les provinces</td><td>10 provinces (including Quebec and Ontario)</td></tr>
<tr><td>Les territoires</td><td>3 territories (Yukon, NWT, Nunavut)</td></tr>
<tr><td>Le Premier ministre</td><td>Head of the federal government</td></tr>
<tr><td>Le Parlement</td><td>House of Commons + Senate</td></tr>
</table>
<h3>Immigration — Essential vocabulary</h3>
<table class="vocab-table">
<tr><td>la résidence permanente (RP)</td><td>permanent residency</td></tr>
<tr><td>la citoyenneté</td><td>citizenship</td></tr>
<tr><td>le permis de travail</td><td>work permit</td></tr>
<tr><td>le parrainage</td><td>sponsorship</td></tr>
<tr><td>l'IRCC</td><td>Immigration, Refugees and Citizenship Canada</td></tr>
<tr><td>Express Entry</td><td>Federal permanent residency selection system</td></tr>
<tr><td>le CRS</td><td>Comprehensive Ranking System</td></tr>
</table>
<h3>Quebec specifics</h3>
<table class="vocab-table">
<tr><td>Loi 101</td><td>Charter of the French Language — French is official</td></tr>
<tr><td>La CSQ</td><td>Quebec Selection Certificate</td></tr>
<tr><td>Le CLSC</td><td>Local community health centre (QC)</td></tr>
<tr><td>Le joual</td><td>Quebec slang / informal dialect</td></tr>
</table>
<div class="tip-box"><strong>💡 Canadian expressions to know:</strong><br>• "Dépanneur" = convenience store (QC)<br>• "Tuque" = woollen hat / beanie<br>• "Présentement" = currently (used in QC)<br>• "Char" = car (informal Quebec French)</div>
<div class="example-box">For federal immigration → Express Entry → TCF Canada or TEF Canada required<br>For Quebec → CSQ → TEFAQ or TCF Canada (with speaking/writing modules)</div>`,
    quiz:[
      {q:'Combien de provinces y a-t-il au Canada ?', q_en:'How many provinces are there in Canada?', opts:['8','9','10','13'], ans:2, exp:'Le Canada compte 10 provinces et 3 territoires (Yukon, Territoires du Nord-Ouest, Nunavut). Chaque province a ses propres programmes d\'immigration.', exp_en:'Canada has 10 provinces and 3 territories (Yukon, Northwest Territories, Nunavut). Each province runs its own immigration programmes.', exp_zh:'加拿大有10个省和3个地区（育空、西北地区、努纳武特）。各省有自己的移民项目。'},
      {q:'Que signifie "CRS" dans le contexte d\'Express Entry ?', q_en:'What does "CRS" stand for in the Express Entry context?', opts:['Canadian Registration System','Comprehensive Ranking System','Canada Residency Score','Canadian Review System'], ans:1, exp:'Le Comprehensive Ranking System attribue un score sur 1200 points. Le français y pèse lourd : un bon score au TCF peut rapporter jusqu\'à 50 points supplémentaires.', exp_en:'The Comprehensive Ranking System scores candidates out of 1200. French weighs heavily: a good TCF score can add up to 50 extra points.', exp_zh:'综合排名系统（CRS）满分1200分。法语权重很高：TCF成绩好最多可额外加50分。'},
      {q:'Quelle loi protège le français au Québec ?', q_en:'Which law protects the French language in Quebec?', opts:['Loi 99','Loi 101','Loi 78','Loi 21'], ans:1, exp:'La Loi 101, ou Charte de la langue française, adoptée en 1977, fait du français la langue officielle du Québec — dans l\'administration, le travail et l\'affichage.', exp_en:'Law 101, the Charter of the French Language, passed in 1977, makes French the official language of Quebec — in government, at work and on public signage.', exp_zh:'101法案（《法语宪章》）1977年通过，确立法语为魁北克的官方语言——涵盖行政、工作和公共标识。'},
      {q:'"Un dépanneur" au Québec est…', q_en:'"Un dépanneur" in Quebec is…', opts:['a mechanic','a repair shop','a convenience store','a department store'], ans:2, exp:'Au Québec, un dépanneur est une supérette de quartier ouverte tard. En France, un dépanneur est la personne qui vient réparer : le même mot, deux réalités.', exp_en:'In Quebec, un dépanneur is a small neighbourhood shop open late. In France, un dépanneur is the person who comes to repair things — same word, two realities.', exp_zh:'在魁北克，dépanneur 指营业到很晚的社区小超市。在法国，dépanneur 指上门维修的人——同一个词，两种含义。'},
      {q:'La CSQ est nécessaire pour immigrer…', q_en:'The CSQ is required to immigrate to…', opts:['Ontario','British Columbia','Alberta','Quebec'], ans:3, exp:'Le Certificat de sélection du Québec est délivré par la province, avant la demande de résidence permanente au fédéral. Le Québec sélectionne lui-même ses immigrants.', exp_en:'The Certificat de sélection du Québec is issued by the province, before the federal permanent residence application. Quebec selects its own immigrants.', exp_zh:'魁北克甄选证书（CSQ）由该省签发，先于联邦永久居民申请。魁北克自行甄选移民。'},
    ]
  },

  /* ─── 41 ─── */
  {
    id:41, level:'tcf',
    title:'Vocabulaire thématique TCF — Société et environnement', title_en:'TCF Vocabulary — Society and Environment',
    desc:'Les thèmes récurrents dans les textes du TCF/TEF', desc_en:'Recurring themes in TCF/TEF texts',
    content:`<h2>💡 Vocabulaire thématique — Société & Environnement</h2>
<p>Ces thèmes apparaissent très fréquemment dans les textes et documents du TCF/TEF.</p>
<h3>Environnement et écologie</h3>
<table class="vocab-table">
<tr><td>le réchauffement climatique</td><td>global warming</td></tr>
<tr><td>le développement durable</td><td>sustainable development</td></tr>
<tr><td>les énergies renouvelables</td><td>renewable energies</td></tr>
<tr><td>l'empreinte carbone</td><td>carbon footprint</td></tr>
<tr><td>le tri sélectif</td><td>selective waste sorting / recycling</td></tr>
<tr><td>la biodiversité</td><td>biodiversity</td></tr>
<tr><td>la pollution atmosphérique</td><td>air pollution</td></tr>
</table>
<h3>Société et économie</h3>
<table class="vocab-table">
<tr><td>le chômage / l'emploi</td><td>unemployment / employment</td></tr>
<tr><td>le pouvoir d'achat</td><td>purchasing power</td></tr>
<tr><td>les inégalités sociales</td><td>social inequalities</td></tr>
<tr><td>le logement / la crise du logement</td><td>housing / housing crisis</td></tr>
<tr><td>le télétravail</td><td>remote work / working from home</td></tr>
<tr><td>l'intelligence artificielle (IA)</td><td>artificial intelligence (AI)</td></tr>
<tr><td>la santé mentale</td><td>mental health</td></tr>
</table>
<h3>Éducation et famille</h3>
<table class="vocab-table">
<tr><td>la garde d'enfants</td><td>childcare</td></tr>
<tr><td>le congé parental</td><td>parental leave</td></tr>
<tr><td>l'intégration scolaire</td><td>school integration</td></tr>
<tr><td>les études supérieures</td><td>higher education</td></tr>
<tr><td>la formation continue</td><td>continuing education / lifelong learning</td></tr>
</table>
<h3>Transports et urbanisme</h3>
<table class="vocab-table">
<tr><td>les transports en commun</td><td>public transport</td></tr>
<tr><td>le covoiturage</td><td>carpooling</td></tr>
<tr><td>la mobilité urbaine</td><td>urban mobility</td></tr>
<tr><td>l'aménagement du territoire</td><td>regional planning</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Lisez des articles francophones sur ces sujets chaque semaine. Les sites <em>Le Devoir</em>, <em>La Presse</em> (Québec) et <em>Le Monde</em> sont parfaits pour vous préparer aux textes du TCF/TEF.</div>
<div class="example-box">Exemple de sujet TCF : "Le télétravail : avantages et inconvénients pour les salariés et les entreprises"<br>Exemple de sujet TEF : "Faut-il interdire les voitures en centre-ville ?"</div>`,
    content_en:`<h2>💡 Thematic Vocabulary — Society & Environment</h2>
<p>These themes appear very frequently in TCF/TEF texts and documents.</p>
<h3>Environment and ecology</h3>
<table class="vocab-table">
<tr><td>le réchauffement climatique</td><td>global warming</td></tr>
<tr><td>le développement durable</td><td>sustainable development</td></tr>
<tr><td>les énergies renouvelables</td><td>renewable energies</td></tr>
<tr><td>l'empreinte carbone</td><td>carbon footprint</td></tr>
<tr><td>le tri sélectif</td><td>selective waste sorting / recycling</td></tr>
<tr><td>la biodiversité</td><td>biodiversity</td></tr>
</table>
<h3>Society and economy</h3>
<table class="vocab-table">
<tr><td>le chômage / l'emploi</td><td>unemployment / employment</td></tr>
<tr><td>le pouvoir d'achat</td><td>purchasing power</td></tr>
<tr><td>les inégalités sociales</td><td>social inequalities</td></tr>
<tr><td>le télétravail</td><td>remote work / working from home</td></tr>
<tr><td>l'intelligence artificielle (IA)</td><td>artificial intelligence (AI)</td></tr>
<tr><td>la santé mentale</td><td>mental health</td></tr>
</table>
<h3>Education and family</h3>
<table class="vocab-table">
<tr><td>la garde d'enfants</td><td>childcare</td></tr>
<tr><td>le congé parental</td><td>parental leave</td></tr>
<tr><td>les études supérieures</td><td>higher education</td></tr>
<tr><td>la formation continue</td><td>continuing education / lifelong learning</td></tr>
</table>
<h3>Transport and urban planning</h3>
<table class="vocab-table">
<tr><td>les transports en commun</td><td>public transport</td></tr>
<tr><td>le covoiturage</td><td>carpooling</td></tr>
<tr><td>la mobilité urbaine</td><td>urban mobility</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Read French-language articles on these topics every week. <em>Le Devoir</em>, <em>La Presse</em> (Quebec) and <em>Le Monde</em> are perfect to prepare for TCF/TEF texts.</div>
<div class="example-box">Typical TCF topic: "Remote work: advantages and disadvantages for employees and businesses"<br>Typical TEF topic: "Should cars be banned from city centres?"</div>`,
    quiz:[
      {q:'Comment dit-on "global warming" en français ?', q_en:'How do you say "global warming" in French?', opts:['la pollution','le réchauffement climatique','le tri sélectif','la biodiversité'], ans:1, exp:'Le réchauffement climatique est le terme officiel dans la presse et dans les textes du TCF. « Le changement climatique » en est le synonyme le plus fréquent.', exp_en:'Le réchauffement climatique is the standard term in the press and in TCF texts. « Le changement climatique » is its most common synonym.', exp_zh:'Le réchauffement climatique（全球变暖）是媒体和TCF文章中的标准说法。« Le changement climatique »（气候变化）是最常见的同义词。'},
      {q:'"Le télétravail" signifie…', q_en:'"Le télétravail" means…', opts:['public transport','remote working','carpooling','urban mobility'], ans:1, exp:'Le télétravail : télé- (à distance) + travail. Même logique de construction dans télémédecine, téléconférence, téléphone.', exp_en:'Le télétravail: télé- (at a distance) + travail (work). The same construction appears in télémédecine, téléconférence, téléphone.', exp_zh:'Le télétravail：télé-（远距离）+ travail（工作）。同样的构词法：télémédecine、téléconférence、téléphone。'},
      {q:'Quelle ressource québécoise est recommandée pour se préparer ?', q_en:'Which Quebec resource is recommended for preparation?', opts:['Le Figaro','BBC French','Le Devoir / La Presse','RTL'],  ans:2, exp:'Le Devoir et La Presse sont des quotidiens québécois. Les lire vous habitue au français du Canada, celui qu\'utilise le TCF Canada.', exp_en:'Le Devoir and La Presse are Quebec dailies. Reading them accustoms you to Canadian French, the variety TCF Canada uses.', exp_zh:'Le Devoir 和 La Presse 是魁北克的日报。读它们能让你习惯加拿大法语，也就是 TCF Canada 使用的法语。'},
      {q:'"L\'empreinte carbone" signifie…', q_en:'"L\'empreinte carbone" means…', opts:['carbon footprint','carbon tax','air pollution','greenhouse gas'], ans:0, exp:'L\'empreinte carbone mesure les émissions de CO2 liées à une activité. C\'est un mot incontournable des sujets sur l\'environnement.', exp_en:'L\'empreinte carbone measures the CO2 emissions linked to an activity. It is unavoidable vocabulary in environment topics.', exp_zh:'L\'empreinte carbone（碳足迹）衡量某项活动产生的二氧化碳排放。这是环境类题目的必备词汇。'},
      {q:'"Le pouvoir d\'achat" concerne…', q_en:'"Le pouvoir d\'achat" relates to…', opts:['political power','purchasing power / buying power','electricity costs','tax returns'], ans:1, exp:'Le pouvoir d\'achat, c\'est ce que votre revenu permet réellement d\'acheter. Sujet récurrent à l\'écrit comme à l\'oral.', exp_en:'Le pouvoir d\'achat is what your income actually lets you buy. A recurring topic in both writing and speaking.', exp_zh:'Le pouvoir d\'achat（购买力）指你的收入实际能买到多少东西。这是写作和口语的常见话题。'},
    ]
  },

  /* ─── 42 ─── */
  {
    id:42, level:'tcf',
    title:'Grammaire avancée pour le TCF/TEF', title_en:'Advanced Grammar for TCF/TEF',
    desc:'Structures grammaticales qui font la différence', desc_en:'Grammar structures that make the difference',
    content:`<h2>📋 Grammaire avancée — Niveau B2/C1</h2>
<p>Ces structures grammaticales sont attendues aux niveaux B2 et C1 dans le TCF/TEF.</p>
<h3>Le subjonctif présent</h3>
<table class="vocab-table">
<tr><td>Il faut que vous <strong>soyez</strong> à l'heure.</td><td>You must be on time.</td></tr>
<tr><td>Je voudrais que tu <strong>viennes</strong>.</td><td>I'd like you to come.</td></tr>
<tr><td>Bien qu'il <strong>fasse</strong> froid…</td><td>Although it is cold…</td></tr>
<tr><td>Après <strong>avoir</strong> fini / <strong>être</strong> parti(e)</td><td>After finishing / leaving (infinitive parfait)</td></tr>
</table>
<h3>Le conditionnel présent et passé</h3>
<table class="vocab-table">
<tr><td>Je <strong>voudrais</strong> un café.</td><td>I would like a coffee. (polite request)</td></tr>
<tr><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td><td>If I had money, I would travel. (hypothèse)</td></tr>
<tr><td>J'<strong>aurais dû</strong> y aller.</td><td>I should have gone. (regret)</td></tr>
</table>
<h3>Les pronoms relatifs complexes</h3>
<table class="vocab-table">
<tr><td>dont</td><td>C'est le livre <strong>dont</strong> je t'ai parlé. (of which/whose)</td></tr>
<tr><td>lequel / laquelle / lesquels</td><td>La table <strong>sur laquelle</strong> il a écrit. (on which)</td></tr>
<tr><td>où</td><td>La ville <strong>où</strong> je suis né. (where)</td></tr>
<tr><td>ce qui / ce que</td><td><strong>Ce qui</strong> me plaît, c'est… (what)</td></tr>
</table>
<h3>La voix passive</h3>
<table class="vocab-table">
<tr><td>Active</td><td>Le gouvernement <em>a adopté</em> cette loi.</td></tr>
<tr><td>Passive</td><td>Cette loi <em>a été adoptée</em> par le gouvernement.</td></tr>
<tr><td>Formation</td><td>être + participe passé (accordé avec le sujet)</td></tr>
</table>
<h3>Discours indirect (rapporté)</h3>
<table class="vocab-table">
<tr><td>Direct : "Je suis fatigué."</td><td>Indirect : Il dit qu'il <strong>est</strong> fatigué.</td></tr>
<tr><td>Direct : "Je viendrai demain."</td><td>Indirect : Il a dit qu'il <strong>viendrait</strong> le lendemain.</td></tr>
</table>
<div class="tip-box"><strong>💡 Déclencheurs du subjonctif :</strong><br>• Volonté : vouloir que, désirer que, souhaiter que<br>• Obligation : falloir que, exiger que<br>• Émotion : être content que, regretter que<br>• Doute : douter que, ne pas croire que<br>• Conjonctions : bien que, pour que, avant que, à moins que</div>
<div class="example-box">Phrase niveau C1 : "Bien que le gouvernement ait adopté plusieurs mesures, il semble que la situation ne se soit pas encore améliorée, ce qui préoccupe de nombreux experts."</div>`,
    content_en:`<h2>📋 Advanced Grammar — B2/C1 Level</h2>
<p>These grammar structures are expected at B2 and C1 levels in the TCF/TEF.</p>
<h3>The present subjunctive</h3>
<table class="vocab-table">
<tr><td>Il faut que vous <strong>soyez</strong> à l'heure.</td><td>You must be on time.</td></tr>
<tr><td>Je voudrais que tu <strong>viennes</strong>.</td><td>I'd like you to come.</td></tr>
<tr><td>Bien qu'il <strong>fasse</strong> froid…</td><td>Although it is cold…</td></tr>
</table>
<h3>The conditional (present and past)</h3>
<table class="vocab-table">
<tr><td>Je <strong>voudrais</strong> un café.</td><td>I would like a coffee. (polite)</td></tr>
<tr><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td><td>If I had money, I would travel.</td></tr>
<tr><td>J'<strong>aurais dû</strong> y aller.</td><td>I should have gone. (regret)</td></tr>
</table>
<h3>Complex relative pronouns</h3>
<table class="vocab-table">
<tr><td>dont</td><td>C'est le livre <strong>dont</strong> je t'ai parlé. (of which/whose)</td></tr>
<tr><td>lequel / laquelle</td><td>La table <strong>sur laquelle</strong> il a écrit. (on which)</td></tr>
<tr><td>ce qui / ce que</td><td><strong>Ce qui</strong> me plaît, c'est… (what)</td></tr>
</table>
<h3>The passive voice</h3>
<table class="vocab-table">
<tr><td>Active</td><td>Le gouvernement <em>a adopté</em> cette loi.</td></tr>
<tr><td>Passive</td><td>Cette loi <em>a été adoptée</em> par le gouvernement.</td></tr>
<tr><td>Formation</td><td>être + past participle (agreed with subject)</td></tr>
</table>
<h3>Reported speech</h3>
<table class="vocab-table">
<tr><td>Direct: "Je suis fatigué."</td><td>Reported: Il dit qu'il <strong>est</strong> fatigué.</td></tr>
<tr><td>Direct: "Je viendrai demain."</td><td>Reported: Il a dit qu'il <strong>viendrait</strong> le lendemain.</td></tr>
</table>
<div class="tip-box"><strong>💡 Subjunctive triggers:</strong><br>• Wish/will: vouloir que, désirer que<br>• Obligation: falloir que, exiger que<br>• Emotion: être content que, regretter que<br>• Doubt: douter que, ne pas croire que<br>• Conjunctions: bien que, pour que, avant que, à moins que</div>
<div class="example-box">C1 level sentence: "Bien que le gouvernement ait adopté plusieurs mesures, il semble que la situation ne se soit pas encore améliorée, ce qui préoccupe de nombreux experts."</div>`,
    quiz:[
      {q:'"Bien qu\'il fasse froid" utilise quel mode ?', q_en:'"Bien qu\'il fasse froid" uses which mood?', opts:['Indicatif','Conditionnel','Subjonctif','Impératif'], ans:2, exp:'« Bien que » impose toujours le subjonctif : bien qu\'il fasse, bien qu\'elle soit, bien que nous ayons. Aucune exception.', exp_en:'« Bien que » always requires the subjunctive: bien qu\'il fasse, bien qu\'elle soit, bien que nous ayons. No exceptions.', exp_zh:'« Bien que » 永远要求虚拟式：bien qu\'il fasse, bien qu\'elle soit, bien que nous ayons。没有例外。'},
      {q:'Quelle phrase exprime un regret au conditionnel passé ?', q_en:'Which sentence expresses regret using the past conditional?', opts:['Je voyagerais.','Je voudrais.','J\'aurais dû y aller.','Il faut que je parte.'], ans:2, exp:'Le conditionnel passé exprime le regret : j\'aurais dû, j\'aurais pu, j\'aurais aimé. C\'est la structure qui signale un niveau B2 à l\'oral.', exp_en:'The past conditional expresses regret: j\'aurais dû, j\'aurais pu, j\'aurais aimé. It is the structure that signals B2 level in speaking.', exp_zh:'过去条件式表示遗憾：j\'aurais dû、j\'aurais pu、j\'aurais aimé。这是口语中体现B2水平的结构。'},
      {q:'Comment forme-t-on la voix passive ?', q_en:'How is the passive voice formed?', opts:['avoir + infinitif','être + participe passé','aller + infinitif','faire + infinitif'], ans:1, exp:'Voix passive = être conjugué + participe passé accordé : la loi est votée, les lois sont votées. C\'est l\'auxiliaire qui porte le temps.', exp_en:'Passive voice = être conjugated + past participle in agreement: la loi est votée, les lois sont votées. The auxiliary carries the tense.', exp_zh:'被动语态 = être 变位 + 过去分词（性数配合）：la loi est votée, les lois sont votées。时态由助动词体现。'},
      {q:'Quel pronom relatif traduit "of which" ou "whose" ?', q_en:'Which relative pronoun translates "of which" or "whose"?', opts:['que','qui','où','dont'], ans:3, exp:'« Dont » remplace un complément introduit par « de » : je parle DE ce livre → le livre DONT je parle. C\'est le pronom relatif le plus mal maîtrisé.', exp_en:'« Dont » replaces a complement introduced by « de »: je parle DE ce livre → le livre DONT je parle. It is the least-mastered relative pronoun.', exp_zh:'« Dont » 替代由 « de » 引出的补语：je parle DE ce livre → le livre DONT je parle。这是最难掌握的关系代词。'},
      {q:'"Il a dit qu\'il <u>viendrait</u> le lendemain." — quel temps est utilisé ?', q_en:'"Il a dit qu\'il viendrait le lendemain." — which tense is used?', opts:['Futur simple','Imparfait','Conditionnel présent','Subjonctif'], ans:2, exp:'Au discours indirect, le futur devient conditionnel présent : « Je viendrai » → Il a dit qu\'il viendrait. C\'est la concordance des temps.', exp_en:'In reported speech the future becomes the present conditional: « Je viendrai » → Il a dit qu\'il viendrait. This is the sequence of tenses.', exp_zh:'在间接引语中，将来时变为现在条件式：« Je viendrai » → Il a dit qu\'il viendrait。这就是时态一致。'},
    ]
  },

  /* ─── 43 ─── */
  {
    id:43, level:'tcf',
    title:'Expressions et registres de langue', title_en:'Expressions and Language Registers',
    desc:'Passer du langage familier au registre soutenu', desc_en:'Moving from informal to formal register',
    content:`<h2>🌍 Registres de langue — Du familier au soutenu</h2>
<p>Le TCF/TEF évalue votre capacité à utiliser le bon registre selon le contexte. Maîtriser les trois registres est essentiel.</p>
<h3>Les 3 registres</h3>
<table class="vocab-table">
<tr><td>Familier / Courant</td><td>Entre amis, oral spontané</td></tr>
<tr><td>Standard / Neutre</td><td>Contextes professionnels, écrits courants</td></tr>
<tr><td>Soutenu / Formel</td><td>Lettres officielles, discours, écrits académiques</td></tr>
</table>
<h3>Exemples de registres</h3>
<table class="vocab-table">
<tr><td>Familier → Soutenu</td><td></td></tr>
<tr><td>C'est bien → C'est satisfaisant</td><td>good → satisfactory</td></tr>
<tr><td>Un boulot → Un emploi / un poste</td><td>a job</td></tr>
<tr><td>Super ! → Excellent ! / Formidable !</td><td>great!</td></tr>
<tr><td>Y'a pas → Il n'y a pas</td><td>there isn't</td></tr>
<tr><td>T'as vu ? → Avez-vous vu ?</td><td>Have you seen?</td></tr>
<tr><td>Je sais pas → Je ne sais pas</td><td>I don't know</td></tr>
</table>
<h3>Formules formelles à connaître</h3>
<table class="vocab-table">
<tr><td>Je me permets de…</td><td>I take the liberty of…</td></tr>
<tr><td>Suite à notre entretien…</td><td>Following our interview…</td></tr>
<tr><td>Dans le cadre de…</td><td>In the context of…</td></tr>
<tr><td>Je vous prie de bien vouloir…</td><td>Please be so kind as to…</td></tr>
<tr><td>Nous vous remercions de…</td><td>We thank you for…</td></tr>
<tr><td>En vous souhaitant bonne réception…</td><td>Trusting this finds you well…</td></tr>
</table>
<h3>Nuances fréquentes dans les textes TCF</h3>
<table class="vocab-table">
<tr><td>néanmoins / toutefois</td><td>however / nonetheless (soutenu)</td></tr>
<tr><td>afin de + infinitif</td><td>in order to (plus formel que "pour")</td></tr>
<tr><td>quant à…</td><td>as for… / regarding… (soutenu)</td></tr>
<tr><td>à cet égard</td><td>in this regard (soutenu)</td></tr>
<tr><td>force est de constater que…</td><td>one cannot help but notice that…</td></tr>
</table>
<div class="tip-box"><strong>💡 Au TCF/TEF :</strong> Pour l'expression écrite tâche 2 et l'expression orale tâche 3, utilisez le registre soutenu/formel. Pour la tâche 1 (lettre à un ami), le registre standard est acceptable.</div>
<div class="example-box">Familier : "J'ai pas pu venir parce que j'avais trop de boulot."<br>Soutenu : "Il m'a été impossible d'assister à la réunion en raison d'obligations professionnelles."</div>`,
    content_en:`<h2>🌍 Language Registers — From Informal to Formal</h2>
<p>The TCF/TEF assesses your ability to use the right register for the context. Mastering the three registers is essential.</p>
<h3>The 3 registers</h3>
<table class="vocab-table">
<tr><td>Informal / Everyday</td><td>Between friends, spontaneous speech</td></tr>
<tr><td>Standard / Neutral</td><td>Professional contexts, everyday writing</td></tr>
<tr><td>Formal / Elevated</td><td>Official letters, speeches, academic writing</td></tr>
</table>
<h3>Register examples</h3>
<table class="vocab-table">
<tr><td>Informal → Formal</td><td></td></tr>
<tr><td>C'est bien → C'est satisfaisant</td><td>good → satisfactory</td></tr>
<tr><td>Un boulot → Un emploi / un poste</td><td>a job</td></tr>
<tr><td>Y'a pas → Il n'y a pas</td><td>there isn't</td></tr>
<tr><td>Je sais pas → Je ne sais pas</td><td>I don't know</td></tr>
</table>
<h3>Formal phrases to know</h3>
<table class="vocab-table">
<tr><td>Je me permets de…</td><td>I take the liberty of…</td></tr>
<tr><td>Suite à notre entretien…</td><td>Following our interview…</td></tr>
<tr><td>Dans le cadre de…</td><td>In the context of…</td></tr>
<tr><td>Je vous prie de bien vouloir…</td><td>Please be so kind as to…</td></tr>
<tr><td>Nous vous remercions de…</td><td>We thank you for…</td></tr>
</table>
<h3>Common nuances in TCF texts</h3>
<table class="vocab-table">
<tr><td>néanmoins / toutefois</td><td>however / nonetheless (formal)</td></tr>
<tr><td>afin de + infinitive</td><td>in order to (more formal than "pour")</td></tr>
<tr><td>quant à…</td><td>as for… / regarding…</td></tr>
<tr><td>à cet égard</td><td>in this regard</td></tr>
</table>
<div class="tip-box"><strong>💡 At the TCF/TEF:</strong> For writing task 2 and speaking task 3, use the formal register. For task 1 (letter to a friend), the standard register is acceptable.</div>
<div class="example-box">Informal: "J'ai pas pu venir parce que j'avais trop de boulot."<br>Formal: "Il m'a été impossible d'assister à la réunion en raison d'obligations professionnelles."</div>`,
    quiz:[
      {q:'Quel registre utiliser pour une lettre officielle ?', q_en:'Which register should you use for an official letter?', opts:['Familier','Standard','Soutenu / Formel','Argotique'], ans:2, exp:'Une lettre officielle exige le registre soutenu : vouvoiement, aucune abréviation, formules de politesse complètes.', exp_en:'An official letter requires the formal register: vous, no abbreviations, complete courtesy formulas.', exp_zh:'正式信函要求使用正式语体：用 vous、不用缩写、使用完整的礼貌套语。'},
      {q:'Quelle est la version soutenue de "un boulot" ?', q_en:'What is the formal version of "un boulot"?', opts:['une carrière','un emploi / un poste','une occupation','une activité'], ans:1, exp:'Boulot est familier et job est un anglicisme familier ; emploi et poste vont du neutre au formel. Au TCF, restez sur emploi.', exp_en:'Boulot is casual and job is a casual anglicism; emploi and poste range from neutral to formal. In the TCF, stick to emploi.', exp_zh:'Boulot 很口语，job 是口语化的英语借词；emploi 和 poste 属于中性到正式。TCF中请用 emploi。'},
      {q:'"Afin de" est plus formel que…', q_en:'"Afin de" is more formal than…', opts:['pour','afin que','quant à','néanmoins'], ans:0, exp:'« Afin de » et « pour » ont le même sens, mais « afin de » appartient au registre soutenu. Même logique pour « avant de » et « préalablement à ».', exp_en:'« Afin de » and « pour » mean the same, but « afin de » belongs to the formal register. Same logic for « avant de » and « préalablement à ».', exp_zh:'« Afin de » 和 « pour » 意思相同，但 « afin de » 属于正式语体。« avant de » 和 « préalablement à » 同理。'},
      {q:'"Je me permets de vous contacter" est une formule…', q_en:'"Je me permets de vous contacter" is a … formula', opts:['familière','standard','soutenue / formelle','argotique'], ans:2, exp:'« Je me permets de vous contacter » est une ouverture soutenue, typique des lettres de motivation et des courriels professionnels.', exp_en:'« Je me permets de vous contacter » is a formal opening, typical of cover letters and professional emails.', exp_zh:'« Je me permets de vous contacter » 是正式的开头语，常见于求职信和商务邮件。'},
      {q:'Pour la tâche 1 (lettre à un ami), quel registre est acceptable ?', q_en:'For task 1 (letter to a friend), which register is acceptable?', opts:['Soutenu uniquement','Standard / neutre','Argotique','Formel uniquement'], ans:1, exp:'Une lettre à un ami se rédige en registre standard : le tutoiement est permis, l\'argot non. Le TCF sanctionne autant l\'excès de familiarité que l\'excès de formalité.', exp_en:'A letter to a friend is written in the standard register: tu is allowed, slang is not. The TCF penalises excessive familiarity as much as excessive formality.', exp_zh:'写给朋友的信用标准语体：可以用 tu，但不能用俚语。TCF对过分随意和过分正式同样扣分。'},
    ]
  },

  /* ─── 44 ─── */
  {
    id:44, level:'tcf',
    title:'Stratégies par type de question', title_en:'Strategies by Question Type',
    desc:'Les bons réflexes selon le type de question', desc_en:'The right reflex for each type of question',
    content:`<h2>🎯 Stratégies par type de question</h2>
<p>Ce quiz simule le style et la difficulté des vraies questions du TCF/TEF Canada. Bonne chance !</p>
<h3>Conseils avant de commencer</h3>
<table class="vocab-table">
<tr><td>Lisez bien la question</td><td>Repérez les mots-clés de la question</td></tr>
<tr><td>Éliminez les distracteurs</td><td>Souvent 1-2 réponses sont clairement fausses</td></tr>
<tr><td>Méfiez-vous des extrêmes</td><td>"Toujours", "jamais", "tous" → souvent faux</td></tr>
<tr><td>Gérez le temps</td><td>Ne bloquez pas trop longtemps sur une question</td></tr>
</table>
<h3>Stratégies selon le type de question</h3>
<table class="vocab-table">
<tr><td>Question sur le "but" du texte</td><td>Cherchez le verbe d'intention : informer, convaincre, critiquer, décrire</td></tr>
<tr><td>Question sur l'"attitude"</td><td>Repérez les mots émotionnels : regretter, s'inquiéter, se réjouir</td></tr>
<tr><td>Question de vocabulaire</td><td>Utilisez le contexte de la phrase pour déduire le sens</td></tr>
<tr><td>Question "selon l'auteur"</td><td>Restez fidèle au texte — ne mélangez pas avec votre opinion</td></tr>
</table>
<h3>Grille de niveaux CLB — Rappel</h3>
<table class="vocab-table">
<tr><td>CLB 4-5 (B1)</td><td>Niveau minimal — suffisant pour peu de programmes</td></tr>
<tr><td>CLB 7 (B2)</td><td>Bon niveau — nécessaire pour Express Entry</td></tr>
<tr><td>CLB 9 (C1)</td><td>Excellent — nombreux points CRS supplémentaires</td></tr>
<tr><td>CLB 10-12 (C1/C2)</td><td>Exceptionnel — maximum des points linguistiques</td></tr>
</table>
<h3>Derniers conseils pour le jour du test</h3>
<table class="vocab-table">
<tr><td>Arrivez tôt</td><td>Au moins 30 minutes avant l'heure de convocation</td></tr>
<tr><td>Pièce d'identité</td><td>Passeport obligatoire (pas de carte d'identité seule)</td></tr>
<tr><td>Pas de dictionnaire</td><td>Aucun matériel autorisé pendant le test</td></tr>
<tr><td>Bien dormi</td><td>La fatigue affecte la compréhension orale surtout</td></tr>
</table>
<div class="tip-box"><strong>💡 Plan de révision (4 semaines) :</strong><br>• Semaine 1 : Vocabulaire thématique + grammaire B2<br>• Semaine 2 : CO/CE — 30 min d'écoute et lecture par jour<br>• Semaine 3 : EE — rédiger 2 textes par semaine + correction<br>• Semaine 4 : EO — s'enregistrer et écouter ses productions</div>
<div class="example-box">Rappel : le TCF/TEF Canada est valable 2 ans. Planifiez votre test au moins 2-3 mois avant votre dépôt de dossier d'immigration !</div>`,
    content_en:`<h2>🎯 Strategies by question type</h2>
<p>This quiz simulates the style and difficulty of real TCF/TEF Canada questions. Good luck!</p>
<h3>Tips before you start</h3>
<table class="vocab-table">
<tr><td>Read the question carefully</td><td>Identify the key words in the question</td></tr>
<tr><td>Eliminate distractors</td><td>Often 1-2 answers are clearly wrong</td></tr>
<tr><td>Watch out for extremes</td><td>"Always", "never", "all" → often false</td></tr>
<tr><td>Manage your time</td><td>Don't spend too long on one question</td></tr>
</table>
<h3>Strategies by question type</h3>
<table class="vocab-table">
<tr><td>"Purpose" of text</td><td>Look for intention verb: inform, persuade, criticise, describe</td></tr>
<tr><td>"Attitude" question</td><td>Spot emotional words: regretter, s'inquiéter, se réjouir</td></tr>
<tr><td>Vocabulary question</td><td>Use sentence context to deduce the meaning</td></tr>
<tr><td>"According to the author"</td><td>Stick to the text — don't mix in your own opinion</td></tr>
</table>
<h3>CLB level grid — Reminder</h3>
<table class="vocab-table">
<tr><td>CLB 4-5 (B1)</td><td>Minimum level — sufficient for few programmes</td></tr>
<tr><td>CLB 7 (B2)</td><td>Good level — required for Express Entry</td></tr>
<tr><td>CLB 9 (C1)</td><td>Excellent — many additional CRS points</td></tr>
<tr><td>CLB 10-12 (C1/C2)</td><td>Exceptional — maximum linguistic points</td></tr>
</table>
<h3>Final tips for test day</h3>
<table class="vocab-table">
<tr><td>Arrive early</td><td>At least 30 minutes before your appointment time</td></tr>
<tr><td>ID document</td><td>Passport required (ID card alone not accepted)</td></tr>
<tr><td>No dictionary</td><td>No materials allowed during the test</td></tr>
<tr><td>Sleep well</td><td>Fatigue especially affects listening comprehension</td></tr>
</table>
<div class="tip-box"><strong>💡 4-week revision plan:</strong><br>• Week 1: Thematic vocabulary + B2 grammar<br>• Week 2: CO/CE — 30 min listening and reading per day<br>• Week 3: Writing — 2 texts per week + corrections<br>• Week 4: Speaking — record yourself and listen back</div>
<div class="example-box">Remember: the TCF/TEF Canada is valid for 2 years. Book your test at least 2-3 months before submitting your immigration application!</div>`,
    quiz:[
      {q:'Combien de temps le TCF/TEF Canada est-il valable ?', q_en:'How long is the TCF/TEF Canada valid?', opts:['1 an','2 ans','3 ans','5 ans'], ans:1, exp:'Le TCF Canada et le TEF Canada sont valables 2 ans. Planifiez votre test pour qu\'il soit encore valide au moment de votre demande de résidence permanente.', exp_en:'TCF Canada and TEF Canada are valid for 2 years. Plan your test so it is still valid when you file your permanent residence application.', exp_zh:'TCF Canada 和 TEF Canada 成绩有效期为2年。安排考试时要确保递交永居申请时成绩仍然有效。'},
      {q:'Pour les questions sur "le but du texte", que cherche-t-on ?', q_en:'For questions about "the purpose of the text", what do you look for?', opts:['Le nom de l\'auteur','Le verbe d\'intention (informer, convaincre…)','Le nombre de paragraphes','La date de publication'], ans:1, exp:'Une question sur le but du texte cherche l\'intention de l\'auteur : informer, convaincre, dénoncer, divertir. Repérez le verbe, pas le sujet.', exp_en:'A question about the purpose of a text looks for the author\'s intention: to inform, persuade, denounce, entertain. Spot the verb, not the topic.', exp_zh:'关于文章目的的题目考的是作者意图：告知、说服、揭露、娱乐。要抓动词，而不是主题。'},
      {q:'Pour le test, quelle pièce d\'identité est obligatoire ?', q_en:'For the test, which ID document is required?', opts:['Carte d\'identité','Permis de conduire','Passeport','Carte étudiante'], ans:2, exp:'Seul un passeport en cours de validité est accepté le jour du test. Vérifiez sa date d\'expiration bien avant de vous inscrire.', exp_en:'Only a valid passport is accepted on test day. Check its expiry date well before you register.', exp_zh:'考试当天只接受有效护照。报名前请提前查看护照有效期。'},
      {q:'Un CLB 7 correspond à quel niveau CECRL ?', q_en:'CLB 7 corresponds to which CEFR level?', opts:['A2','B1','B2','C1'], ans:2, exp:'CLB 7 correspond à un B2 : c\'est le seuil qui rapporte le plus de points en Entrée express. Viser CLB 7 dans les quatre compétences est l\'objectif standard.', exp_en:'CLB 7 corresponds to B2: it is the threshold that earns the most points in Express Entry. Reaching CLB 7 in all four skills is the standard goal.', exp_zh:'CLB 7 相当于 B2：这是快速通道中最能加分的门槛。四项技能都达到 CLB 7 是通常的目标。'},
      {q:'En semaine 4 du plan de révision, que faut-il pratiquer ?', q_en:'In week 4 of the revision plan, what should you practise?', opts:['Vocabulaire thématique','Compréhension orale','Expression écrite','Expression orale — s\'enregistrer'], ans:3, exp:'S\'enregistrer est le seul moyen d\'entendre ses propres hésitations et ses fautes récurrentes. La semaine avant l\'examen, c\'est l\'exercice le plus rentable.', exp_en:'Recording yourself is the only way to hear your own hesitations and recurring mistakes. In the week before the exam it is the most profitable exercise.', exp_zh:'录下自己的声音，是唯一能听出自己犹豫和常犯错误的方法。考前一周，这是性价比最高的练习。'},
    ]
  },

  /* ─── 20 ─── */
  {
    id:20, level:'intermediate',
    title:"L'impératif", title_en:'The Imperative',
    desc:'Donner des ordres, conseils et instructions', desc_en:'Giving orders, advice and instructions',
    content:`<h2>👆 L'impératif</h2>
<p>L'impératif sert à donner des <strong>ordres</strong>, des <strong>conseils</strong> ou des <strong>instructions</strong>. Il a 3 personnes : tu, nous, vous.</p>
<h3>Formation</h3>
<table class="vocab-table">
<tr><td>-er verbes (tu)</td><td>Présent sans -s → <strong>Parle !</strong></td></tr>
<tr><td>-er verbes (nous)</td><td>Même que présent → <strong>Parlons !</strong></td></tr>
<tr><td>-er verbes (vous)</td><td>Même que présent → <strong>Parlez !</strong></td></tr>
<tr><td>-ir verbes (tu)</td><td>Même que présent → <strong>Finis !</strong></td></tr>
</table>
<h3>Exemples courants</h3>
<table class="vocab-table">
<tr><td>Mange tes légumes !</td><td>Eat your vegetables!</td></tr>
<tr><td>Écoute bien !</td><td>Listen carefully!</td></tr>
<tr><td>Allons-y !</td><td>Let's go!</td></tr>
<tr><td>Venez ici !</td><td>Come here!</td></tr>
</table>
<h3>Verbes irréguliers</h3>
<table class="vocab-table">
<tr><td>être</td><td>Sois / Soyons / Soyez</td></tr>
<tr><td>avoir</td><td>Aie / Ayons / Ayez</td></tr>
<tr><td>aller</td><td>Va / Allons / Allez</td></tr>
<tr><td>savoir</td><td>Sache / Sachons / Sachez</td></tr>
</table>
<h3>Forme négative</h3>
<table class="vocab-table">
<tr><td>Ne parle pas !</td><td>Don't speak!</td></tr>
<tr><td>Ne touchez pas !</td><td>Don't touch!</td></tr>
<tr><td>N'ayez pas peur !</td><td>Don't be afraid!</td></tr>
</table>
<div class="tip-box"><strong>💡 -er verbes (tu) :</strong> On enlève le -s → "tu parles" → "Parle !". Exception : "Va !" garde le -s devant y → "Vas-y !"</div>
<div class="example-box">Soyez à l'heure ! (Be on time!)<br>Mangeons ensemble ! (Let's eat together!)<br>N'oublie pas ton passeport ! (Don't forget your passport!)</div>`,
    content_en:`<h2>👆 The Imperative</h2>
<p>The imperative is used to give <strong>orders</strong>, <strong>advice</strong>, or <strong>instructions</strong>. It has 3 forms: tu, nous, and vous.</p>
<h3>How to form it</h3>
<table class="vocab-table">
<tr><td>-er verbs (tu)</td><td>Drop -s from present → <strong>Parle!</strong> (Speak!)</td></tr>
<tr><td>-er verbs (nous)</td><td>Same as present → <strong>Parlons!</strong> (Let's speak!)</td></tr>
<tr><td>-er verbs (vous)</td><td>Same as present → <strong>Parlez!</strong> (Speak!)</td></tr>
<tr><td>-ir verbs (tu)</td><td>Same as present → <strong>Finis!</strong> (Finish!)</td></tr>
</table>
<h3>Common examples</h3>
<table class="vocab-table">
<tr><td>Mange tes légumes !</td><td>Eat your vegetables!</td></tr>
<tr><td>Écoute bien !</td><td>Listen carefully!</td></tr>
<tr><td>Allons-y !</td><td>Let's go!</td></tr>
<tr><td>Venez ici !</td><td>Come here!</td></tr>
</table>
<h3>Irregular verbs</h3>
<table class="vocab-table">
<tr><td>être (to be)</td><td>Sois / Soyons / Soyez</td></tr>
<tr><td>avoir (to have)</td><td>Aie / Ayons / Ayez</td></tr>
<tr><td>aller (to go)</td><td>Va / Allons / Allez</td></tr>
<tr><td>savoir (to know)</td><td>Sache / Sachons / Sachez</td></tr>
</table>
<h3>Negative form</h3>
<table class="vocab-table">
<tr><td>Ne parle pas !</td><td>Don't speak!</td></tr>
<tr><td>Ne touchez pas !</td><td>Don't touch!</td></tr>
<tr><td>N'ayez pas peur !</td><td>Don't be afraid!</td></tr>
</table>
<div class="tip-box"><strong>💡 -er verbs (tu):</strong> Drop the -s from the present tense → "tu parles" → "Parle!". Exception: "Va!" keeps its -s before y → "Vas-y!" (Go on!)</div>
<div class="example-box">Soyez à l'heure! (Be on time!)<br>Mangeons ensemble! (Let's eat together!)<br>N'oublie pas ton passeport! (Don't forget your passport!)</div>`,
    quiz:[
      {q:'Comment dit-on "Speak!" (tu) à l\'impératif ?', q_en:'How do you say "Speak!" (tu) in the imperative?', opts:['Parles !','Parle !','Parlons !','Parlez !'], ans:1, exp:'À l\'impératif on supprime le pronom sujet. Pour les verbes en -er à la deuxième personne, on retire aussi le -s : tu parles donne Parle !', exp_en:'In the imperative you drop the subject pronoun. For -er verbs in the second person you also drop the -s: tu parles gives Parle !', exp_zh:'命令式中要去掉主语代词。第二人称的 -er 动词还要去掉 -s：tu parles → Parle !'},
      {q:'L\'impératif de "être" (vous) est…', q_en:'The imperative of "être" (vous) is…', opts:['Êtes !','Soyez !','Ayez !','Allez !'], ans:1, exp:'Quatre verbes ont un impératif irrégulier : être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir et vouloir.', exp_en:'Four verbs have an irregular imperative: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir and vouloir.', exp_zh:'四个动词的命令式不规则：être（sois, soyons, soyez）、avoir（aie, ayons, ayez）、savoir 和 vouloir。'},
      {q:'Quelle phrase est à l\'impératif négatif ?', q_en:'Which sentence uses the negative imperative?', opts:['Mange !','Allons !','Ne cours pas !','Soyez calme !'], ans:2, exp:'L\'impératif négatif encadre le verbe : Ne cours pas ! Ne partez pas ! Le pronom sujet reste absent.', exp_en:'The negative imperative wraps around the verb: Ne cours pas ! Ne partez pas ! The subject pronoun is still absent.', exp_zh:'否定命令式把动词框在中间：Ne cours pas !Ne partez pas !主语代词依然省略。'},
      {q:'"Allons !" est l\'impératif de quel verbe ?', q_en:'"Allons!" is the imperative of which verb?', opts:['avoir','être','aller','vouloir'], ans:2, exp:'« Allons ! » est l\'impératif de aller à la première personne du pluriel. Il sert aussi d\'encouragement : allons, courage !', exp_en:'« Allons ! » is the first person plural imperative of aller. It also works as encouragement: allons, courage !', exp_zh:'« Allons ! » 是 aller 的第一人称复数命令式，也可用作鼓励：allons, courage !'},
      {q:'Pour les -er verbes (tu), l\'impératif…', q_en:'For -er verbs (tu), the imperative…', opts:['ajoute -s','enlève le -s','ajoute -ez','ajoute -ons'], ans:1, exp:'Tu parles donne Parle ! Le -s revient devant « en » et « y » pour la liaison : Parles-en ! Vas-y !', exp_en:'Tu parles gives Parle ! The -s comes back before « en » and « y » for the liaison: Parles-en ! Vas-y !', exp_zh:'Tu parles → Parle !在 « en » 和 « y » 之前，为了联诵 -s 会回来：Parles-en !Vas-y !'},
    ]
  },

  /* ─── 21 ─── */
  {
    id:21, level:'intermediate',
    title:'Les pronoms COD et COI', title_en:'Direct & Indirect Object Pronouns',
    desc:'Remplacer les noms pour éviter les répétitions', desc_en:'Replace nouns to avoid repetition',
    content:`<h2>🔄 Les pronoms COD et COI</h2>
<p>Les pronoms remplacent un nom pour éviter les répétitions. Ils se placent <strong>avant le verbe</strong>.</p>
<h3>Pronoms COD (Complément d'Objet Direct)</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>me → Il me regarde. (He looks at me.)</td></tr>
<tr><td>te / t'</td><td>you → Elle te comprend. (She understands you.)</td></tr>
<tr><td>le / l'</td><td>him/it → Je le vois. (I see it.)</td></tr>
<tr><td>la / l'</td><td>her/it → Je la mange. (I eat it.)</td></tr>
<tr><td>nous</td><td>us → Vous nous appelez. (You call us.)</td></tr>
<tr><td>vous</td><td>you → Il vous écoute. (He listens to you.)</td></tr>
<tr><td>les</td><td>them → Je les adore. (I love them.)</td></tr>
</table>
<h3>Pronoms COI (Complément d'Objet Indirect)</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>to me → Il me parle. (He speaks to me.)</td></tr>
<tr><td>te / t'</td><td>to you → Elle te répond. (She replies to you.)</td></tr>
<tr><td>lui</td><td>to him/her → Je lui écris. (I write to him/her.)</td></tr>
<tr><td>nous</td><td>to us → Il nous explique. (He explains to us.)</td></tr>
<tr><td>vous</td><td>to you → Je vous dis. (I tell you.)</td></tr>
<tr><td>leur</td><td>to them → Il leur envoie. (He sends them.)</td></tr>
</table>
<h3>Position dans la phrase</h3>
<table class="vocab-table">
<tr><td>Présent</td><td>Je <strong>le</strong> mange. / Je <strong>lui</strong> parle.</td></tr>
<tr><td>Négatif</td><td>Je ne <strong>le</strong> mange pas.</td></tr>
<tr><td>Infinitif</td><td>Je veux <strong>le</strong> manger.</td></tr>
</table>
<div class="tip-box"><strong>💡 COD vs COI :</strong> COD répond à "quoi ?" ou "qui ?" directement. COI répond à "à qui ?" (avec <em>à</em>).<br>Je mange <em>la pomme</em> → Je <strong>la</strong> mange. (COD)<br>Je parle <em>à Marie</em> → Je <strong>lui</strong> parle. (COI)</div>
<div class="example-box">— Tu as vu le film ?<br>— Oui, je <strong>l'</strong>ai vu hier. (COD)<br>— Tu as parlé à ta mère ?<br>— Oui, je <strong>lui</strong> ai parlé. (COI)</div>`,
    content_en:`<h2>🔄 Direct & Indirect Object Pronouns</h2>
<p>Pronouns replace nouns to avoid repetition. In French, they go <strong>before the verb</strong>.</p>
<h3>Direct Object Pronouns (COD)</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>me → Il me regarde. (He looks at me.)</td></tr>
<tr><td>te / t'</td><td>you → Elle te comprend. (She understands you.)</td></tr>
<tr><td>le / l'</td><td>him/it → Je le vois. (I see it.)</td></tr>
<tr><td>la / l'</td><td>her/it → Je la mange. (I eat it.)</td></tr>
<tr><td>nous</td><td>us → Vous nous appelez. (You call us.)</td></tr>
<tr><td>vous</td><td>you → Il vous écoute. (He listens to you.)</td></tr>
<tr><td>les</td><td>them → Je les adore. (I love them.)</td></tr>
</table>
<h3>Indirect Object Pronouns (COI)</h3>
<table class="vocab-table">
<tr><td>me / m'</td><td>to me → Il me parle. (He speaks to me.)</td></tr>
<tr><td>te / t'</td><td>to you → Elle te répond. (She replies to you.)</td></tr>
<tr><td>lui</td><td>to him/her → Je lui écris. (I write to him/her.)</td></tr>
<tr><td>nous</td><td>to us → Il nous explique. (He explains to us.)</td></tr>
<tr><td>vous</td><td>to you → Je vous dis. (I tell you.)</td></tr>
<tr><td>leur</td><td>to them → Il leur envoie. (He sends them.)</td></tr>
</table>
<h3>Position in the sentence</h3>
<table class="vocab-table">
<tr><td>Present tense</td><td>Je <strong>le</strong> mange. / Je <strong>lui</strong> parle.</td></tr>
<tr><td>Negative</td><td>Je ne <strong>le</strong> mange pas.</td></tr>
<tr><td>With infinitive</td><td>Je veux <strong>le</strong> manger.</td></tr>
</table>
<div class="tip-box"><strong>💡 COD vs COI:</strong> COD answers "what?" or "who?" directly. COI answers "to whom?" (uses preposition <em>à</em>).<br>Je mange <em>la pomme</em> → Je <strong>la</strong> mange. (COD)<br>Je parle <em>à Marie</em> → Je <strong>lui</strong> parle. (COI)</div>
<div class="example-box">— Did you see the film?<br>— Yes, I saw it (l') yesterday. (COD)<br>— Did you speak to your mum?<br>— Yes, I spoke to her (lui). (COI)</div>`,
    quiz:[
      {q:'"Je mange la pomme." → avec pronom COD →', q_en:'"Je mange la pomme." → with COD pronoun →', opts:['Je lui mange.','Je le mange.','Je la mange.','Je les mange.'], ans:2, exp:'La pomme est féminin singulier, d\'où « la ». Au masculin le COD est « le », au pluriel « les ».', exp_en:'La pomme is feminine singular, hence « la ». The masculine direct object is « le », the plural « les ».', exp_zh:'La pomme 是阴性单数，所以用 « la »。阳性直接宾语用 le，复数用 les。'},
      {q:'Quel est le pronom COD pour "les livres" ?', q_en:'What is the COD pronoun for "les livres"?', opts:['lui','leur','le','les'], ans:3, exp:'Les pronoms COD sont me, te, le, la, nous, vous, les. Ils remplacent un complément sans préposition.', exp_en:'The direct object pronouns are me, te, le, la, nous, vous, les. They replace a complement with no preposition.', exp_zh:'直接宾语代词：me, te, le, la, nous, vous, les。用于替代不带介词的补语。'},
      {q:'"Je parle à Marie." → avec pronom COI →', q_en:'"Je parle à Marie." → with COI pronoun →', opts:['Je la parle.','Je lui parle.','Je leur parle.','Je le parle.'], ans:1, exp:'Parler À quelqu\'un donne un COI. Les pronoms COI : me, te, lui, nous, vous, leur. « Lui » vaut pour le masculin comme pour le féminin.', exp_en:'Parler À someone gives an indirect object. The indirect pronouns: me, te, lui, nous, vous, leur. « Lui » covers both genders.', exp_zh:'Parler À 某人 → 间接宾语。间接宾语代词：me, te, lui, nous, vous, leur。« Lui » 阳性阴性通用。'},
      {q:'Où se place le pronom COD en français ?', q_en:'Where does the COD pronoun go in French?', opts:['Après le verbe','Avant le verbe','À la fin','Avant le sujet'], ans:1, exp:'Contrairement à l\'anglais, le pronom se place avant le verbe : je la mange, je lui parle, il nous voit.', exp_en:'Unlike English, the pronoun goes before the verb: je la mange, je lui parle, il nous voit.', exp_zh:'与英语不同，代词放在动词之前：je la mange, je lui parle, il nous voit。'},
      {q:'"Il nous voit." — "nous" est un pronom…', q_en:'"Il nous voit." — "nous" is a … pronoun', opts:['sujet','COD','COI','réfléchi'], ans:1, exp:'Voir quelqu\'un, sans préposition, donne un COD. Me, te, nous et vous ont la même forme au COD et au COI : seul le verbe permet de trancher.', exp_en:'Voir someone, with no preposition, gives a direct object. Me, te, nous and vous look the same as direct or indirect: only the verb decides.', exp_zh:'Voir 某人，不带介词 → 直接宾语。Me、te、nous、vous 的直接和间接形式相同，只能靠动词判断。'},
    ]
  },

  /* ─── 22 ─── */
  {
    id:22, level:'intermediate',
    title:'La comparaison', title_en:'Comparison',
    desc:'Comparer des personnes, objets et actions', desc_en:'Comparing people, objects and actions',
    content:`<h2>⚖️ La comparaison</h2>
<p>En français, on compare avec des structures simples basées sur l'adjectif ou l'adverbe.</p>
<h3>Les comparatifs</h3>
<table class="vocab-table">
<tr><td>plus… que</td><td>more… than → Il est <strong>plus</strong> grand <strong>que</strong> moi.</td></tr>
<tr><td>moins… que</td><td>less… than → Elle est <strong>moins</strong> rapide <strong>que</strong> lui.</td></tr>
<tr><td>aussi… que</td><td>as… as → Je suis <strong>aussi</strong> fort <strong>que</strong> toi.</td></tr>
</table>
<h3>Comparatif des verbes</h3>
<table class="vocab-table">
<tr><td>plus que</td><td>Je mange <strong>plus que</strong> toi. (I eat more than you.)</td></tr>
<tr><td>moins que</td><td>Il travaille <strong>moins que</strong> nous.</td></tr>
<tr><td>autant que</td><td>Elle dort <strong>autant que</strong> moi. (as much as)</td></tr>
</table>
<h3>Les superlatifs</h3>
<table class="vocab-table">
<tr><td>le/la/les plus + adj.</td><td>C'est <strong>le plus beau</strong> film. (the most beautiful)</td></tr>
<tr><td>le/la/les moins + adj.</td><td>C'est <strong>la moins chère</strong>. (the least expensive)</td></tr>
</table>
<h3>Formes irrégulières</h3>
<table class="vocab-table">
<tr><td>bon → meilleur</td><td>Ce gâteau est <strong>meilleur</strong>. (better — adjective)</td></tr>
<tr><td>bien → mieux</td><td>Elle chante <strong>mieux</strong>. (better — adverb)</td></tr>
<tr><td>mauvais → pire</td><td>C'est <strong>pire</strong> qu'avant. (worse)</td></tr>
</table>
<div class="tip-box"><strong>💡 Bon vs Bien :</strong> <em>meilleur</em> = comparatif de "bon" (adjectif). <em>mieux</em> = comparatif de "bien" (adverbe).<br>Ce plat est <em>meilleur</em>. (adj.) / Elle danse <em>mieux</em>. (adv.)</div>
<div class="example-box">Paris est <strong>plus grand que</strong> Lyon.<br>Ce restaurant est <strong>le meilleur</strong> de la ville.<br>Je travaille <strong>aussi bien que</strong> mon collègue.</div>`,
    content_en:`<h2>⚖️ Comparison in French</h2>
<p>French uses simple structures to compare people, things, and actions.</p>
<h3>Comparative forms</h3>
<table class="vocab-table">
<tr><td>plus… que</td><td>more… than → Il est <strong>plus</strong> grand <strong>que</strong> moi. (He's taller than me.)</td></tr>
<tr><td>moins… que</td><td>less… than → Elle est <strong>moins</strong> rapide <strong>que</strong> lui. (She's slower than him.)</td></tr>
<tr><td>aussi… que</td><td>as… as → Je suis <strong>aussi</strong> fort <strong>que</strong> toi. (I'm as strong as you.)</td></tr>
</table>
<h3>Comparing verbs/actions</h3>
<table class="vocab-table">
<tr><td>plus que</td><td>Je mange <strong>plus que</strong> toi. (I eat more than you.)</td></tr>
<tr><td>moins que</td><td>Il travaille <strong>moins que</strong> nous. (He works less than us.)</td></tr>
<tr><td>autant que</td><td>Elle dort <strong>autant que</strong> moi. (She sleeps as much as me.)</td></tr>
</table>
<h3>Superlatives</h3>
<table class="vocab-table">
<tr><td>le/la/les plus + adj.</td><td>C'est <strong>le plus beau</strong> film. (the most beautiful film)</td></tr>
<tr><td>le/la/les moins + adj.</td><td>C'est <strong>la moins chère</strong>. (the least expensive)</td></tr>
</table>
<h3>Irregular forms</h3>
<table class="vocab-table">
<tr><td>bon → meilleur</td><td>Ce gâteau est <strong>meilleur</strong>. (better — adjective)</td></tr>
<tr><td>bien → mieux</td><td>Elle chante <strong>mieux</strong>. (better — adverb)</td></tr>
<tr><td>mauvais → pire</td><td>C'est <strong>pire</strong> qu'avant. (worse)</td></tr>
</table>
<div class="tip-box"><strong>💡 Bon vs Bien:</strong> <em>meilleur</em> = comparative of "bon" (adjective). <em>mieux</em> = comparative of "bien" (adverb).<br>Ce plat est <em>meilleur</em>. / Elle danse <em>mieux</em>.</div>
<div class="example-box">Paris is bigger than Lyon. (Paris est plus grand que Lyon.)<br>This restaurant is the best in the city. (C'est le meilleur de la ville.)</div>`,
    quiz:[
      {q:'"Il est ___ grand ___ son frère." (supériorité)', q_en:'"He is ___ tall ___ his brother." (superiority)', opts:['aussi… que','moins… que','plus… que','autant… que'], ans:2, exp:'Comparatif de supériorité : plus + adjectif + que. Il est plus grand que son frère.', exp_en:'Comparative of superiority: plus + adjective + que. Il est plus grand que son frère.', exp_zh:'比较级（更……）：plus + 形容词 + que。Il est plus grand que son frère。'},
      {q:'L\'inverse de "plus grand que" est…', q_en:'The opposite of "plus grand que" is…', opts:['aussi grand que','moins grand que','le plus grand','mieux que'], ans:1, exp:'Les trois degrés : plus… que pour la supériorité, aussi… que pour l\'égalité, moins… que pour l\'infériorité.', exp_en:'The three degrees: plus… que for superiority, aussi… que for equality, moins… que for inferiority.', exp_zh:'三个等级：plus… que（更）、aussi… que（同样）、moins… que（不如）。'},
      {q:'Comment dit-on "as fast as" ?', q_en:'How do you say "as fast as" in French?', opts:['plus rapide que','moins rapide que','aussi rapide que','mieux que'], ans:2, exp:'Égalité avec un adjectif : aussi… que. Avec un nom, on emploie « autant de… que ».', exp_en:'Equality with an adjective: aussi… que. With a noun, use « autant de… que ».', exp_zh:'形容词的同级比较用 aussi… que。名词则用 « autant de… que »。'},
      {q:'Le comparatif de "bon" (adjectif) est…', q_en:'The comparative of "bon" (adjective) is…', opts:['plus bon','mieux','meilleur','plus bien'], ans:2, exp:'Bon a un comparatif irrégulier : meilleur, jamais « plus bon ». Le superlatif est « le meilleur ».', exp_en:'Bon has an irregular comparative: meilleur, never « plus bon ». The superlative is « le meilleur ».', exp_zh:'Bon 的比较级不规则：meilleur，绝不说 « plus bon »。最高级是 « le meilleur »。'},
      {q:'"Elle court ___ lui." (mieux)', q_en:'"She runs ___ him." (better — for actions)', opts:['meilleure que','mieux que','plus bien que','plus mieux que'], ans:1, exp:'Meilleur qualifie un nom (un meilleur gâteau), mieux qualifie un verbe (elle court mieux). Adjectif d\'un côté, adverbe de l\'autre.', exp_en:'Meilleur qualifies a noun (un meilleur gâteau), mieux qualifies a verb (elle court mieux). Adjective on one side, adverb on the other.', exp_zh:'Meilleur 修饰名词（un meilleur gâteau），mieux 修饰动词（elle court mieux）。一个是形容词，一个是副词。'},
    ]
  },

  /* ─── 23 ─── */
  {
    id:23, level:'beginner',
    title:'La maison', title_en:'The House',
    desc:'Les pièces, les meubles et se repérer', desc_en:'Rooms, furniture and finding your way',
    content:`<h2>🏠 La maison</h2>
<p>Le vocabulaire de la maison est essentiel pour décrire où vous vivez et vous orienter.</p>
<h3>Les pièces de la maison</h3>
<table class="vocab-table">
<tr><td>le salon / le séjour</td><td>living room</td></tr>
<tr><td>la cuisine</td><td>kitchen</td></tr>
<tr><td>la chambre (à coucher)</td><td>bedroom</td></tr>
<tr><td>la salle de bains</td><td>bathroom</td></tr>
<tr><td>les toilettes / le WC</td><td>toilet</td></tr>
<tr><td>la salle à manger</td><td>dining room</td></tr>
<tr><td>le bureau</td><td>office / study</td></tr>
<tr><td>l'entrée / le couloir</td><td>entrance / corridor</td></tr>
<tr><td>le jardin / le garage</td><td>garden / garage</td></tr>
<tr><td>le sous-sol</td><td>basement</td></tr>
</table>
<h3>Les meubles et objets</h3>
<table class="vocab-table">
<tr><td>le canapé</td><td>sofa</td></tr>
<tr><td>le lit</td><td>bed</td></tr>
<tr><td>la table / la chaise</td><td>table / chair</td></tr>
<tr><td>l'armoire</td><td>wardrobe</td></tr>
<tr><td>le réfrigérateur / frigo</td><td>fridge</td></tr>
<tr><td>le four</td><td>oven</td></tr>
<tr><td>l'évier</td><td>kitchen sink</td></tr>
<tr><td>la douche / la baignoire</td><td>shower / bathtub</td></tr>
</table>
<h3>Se repérer dans la maison</h3>
<table class="vocab-table">
<tr><td>dans</td><td>in → dans la cuisine</td></tr>
<tr><td>sur / sous</td><td>on / under → sur la table</td></tr>
<tr><td>devant / derrière</td><td>in front of / behind</td></tr>
<tr><td>à côté de</td><td>next to</td></tr>
<tr><td>entre</td><td>between</td></tr>
</table>
<div class="tip-box"><strong>💡 Types de logement :</strong> un appartement (flat), une maison (house), une villa, un studio (studio flat), une colocation (house share). J'habite au 3ème étage. (I live on the 3rd floor.)</div>
<div class="example-box">J'habite dans un appartement au 3ème étage. (I live in a flat on the 3rd floor.)<br>Le canapé est dans le salon, à côté de la fenêtre. (The sofa is in the living room, next to the window.)</div>`,
    content_en:`<h2>🏠 The House</h2>
<p>House vocabulary is essential for describing where you live and getting around.</p>
<h3>Rooms of the house</h3>
<table class="vocab-table">
<tr><td>le salon / le séjour</td><td>living room</td></tr>
<tr><td>la cuisine</td><td>kitchen</td></tr>
<tr><td>la chambre (à coucher)</td><td>bedroom</td></tr>
<tr><td>la salle de bains</td><td>bathroom</td></tr>
<tr><td>les toilettes / le WC</td><td>toilet</td></tr>
<tr><td>la salle à manger</td><td>dining room</td></tr>
<tr><td>le bureau</td><td>office / study</td></tr>
<tr><td>l'entrée / le couloir</td><td>entrance / corridor</td></tr>
<tr><td>le jardin / le garage</td><td>garden / garage</td></tr>
<tr><td>le sous-sol</td><td>basement</td></tr>
</table>
<h3>Furniture and objects</h3>
<table class="vocab-table">
<tr><td>le canapé</td><td>sofa</td></tr>
<tr><td>le lit</td><td>bed</td></tr>
<tr><td>la table / la chaise</td><td>table / chair</td></tr>
<tr><td>l'armoire</td><td>wardrobe</td></tr>
<tr><td>le réfrigérateur / frigo</td><td>fridge</td></tr>
<tr><td>le four</td><td>oven</td></tr>
<tr><td>l'évier</td><td>kitchen sink</td></tr>
<tr><td>la douche / la baignoire</td><td>shower / bathtub</td></tr>
</table>
<h3>Finding your way around</h3>
<table class="vocab-table">
<tr><td>dans</td><td>in → dans la cuisine (in the kitchen)</td></tr>
<tr><td>sur / sous</td><td>on / under → sur la table (on the table)</td></tr>
<tr><td>devant / derrière</td><td>in front of / behind</td></tr>
<tr><td>à côté de</td><td>next to</td></tr>
<tr><td>entre</td><td>between</td></tr>
</table>
<div class="tip-box"><strong>💡 Types of housing:</strong> un appartement (flat), une maison (house), une villa, un studio (studio flat), une colocation (house share). J'habite au 3ème étage. (I live on the 3rd floor.)</div>
<div class="example-box">J'habite dans un appartement au 3ème étage. (I live in a flat on the 3rd floor.)<br>Le canapé est dans le salon, à côté de la fenêtre. (The sofa is in the living room, next to the window.)</div>`,
    quiz:[
      {q:'Comment dit-on "bedroom" en français ?', q_en:'How do you say "bedroom" in French?', opts:['le salon','la cuisine','la chambre','la salle de bains'], ans:2, exp:'La chambre = bedroom. Ne la confondez pas avec « le salon » (living room) ni avec « la salle de bains » (bathroom).', exp_en:'La chambre = bedroom. Do not confuse it with « le salon » (living room) or « la salle de bains » (bathroom).', exp_zh:'La chambre = 卧室。别与 « le salon »（客厅）或 « la salle de bains »（浴室）混淆。'},
      {q:'Qu\'est-ce que "l\'évier" ?', q_en:'What is "l\'évier"?', opts:['oven','fridge','kitchen sink','bathtub'], ans:2, exp:'L\'évier est celui de la cuisine. Celui de la salle de bains s\'appelle « le lavabo » : le français a deux mots là où l\'anglais n\'en a qu\'un.', exp_en:'L\'évier is the kitchen one. The bathroom one is called « le lavabo »: French has two words where English has one.', exp_zh:'L\'évier 指厨房水槽。浴室的洗手池叫 « le lavabo »：英语只有一个词，法语有两个。'},
      {q:'Où est le "sous-sol" ?', q_en:'Where is the "sous-sol"?', opts:['At the top floor','In the garden','Below ground level','In the corridor'], ans:2, exp:'Sous-sol = sous le sol, donc le niveau enterré, la cave. Le préfixe « sous- » indique toujours ce qui se trouve en dessous.', exp_en:'Sous-sol = under the ground, so the buried level, the cellar. The prefix « sous- » always marks what lies underneath.', exp_zh:'Sous-sol = 地面之下，即地下层、地窖。前缀 « sous- » 总是表示「在下面」。'},
      {q:'"À côté de" signifie…', q_en:'"À côté de" means…', opts:['in front of','under','next to','inside'], ans:2, exp:'À côté de = next to. Les autres repères de position : devant, derrière, sous, sur, entre, en face de.', exp_en:'À côté de = next to. The other position markers: devant, derrière, sous, sur, entre, en face de.', exp_zh:'À côté de = 在……旁边。其他方位词：devant（前）、derrière（后）、sous（下）、sur（上）、entre（之间）、en face de（对面）。'},
      {q:'Comment appelle-t-on un petit appartement d\'une pièce ?', q_en:'What do you call a small one-room flat?', opts:['une villa','un studio','une maison','une colocation'], ans:1, exp:'Un studio est un logement d\'une seule pièce. Les annonces françaises comptent les pièces principales : T1 = studio, T2 = une chambre séparée.', exp_en:'Un studio is a one-room flat. French listings count the main rooms: T1 = studio, T2 = one separate bedroom.', exp_zh:'Un studio 是单间公寓。法国租房广告按主要房间数标注：T1 = 单间，T2 = 带一间独立卧室。'},
    ]
  },

  /* ─── 24 ─── */
  {
    id:24, level:'beginner',
    title:'Les métiers', title_en:'Professions',
    desc:'Parler de son travail et de sa carrière', desc_en:'Talking about work and careers',
    content:`<h2>💼 Les métiers</h2>
<p>Parler de son travail est une base de la conversation en français.</p>
<h3>Métiers courants</h3>
<table class="vocab-table">
<tr><td>médecin (m/f)</td><td>doctor</td></tr>
<tr><td>professeur / prof</td><td>teacher / professor</td></tr>
<tr><td>ingénieur(e)</td><td>engineer</td></tr>
<tr><td>avocat(e)</td><td>lawyer</td></tr>
<tr><td>infirmier / infirmière</td><td>nurse</td></tr>
<tr><td>cuisinier / cuisinière</td><td>cook / chef</td></tr>
<tr><td>vendeur / vendeuse</td><td>salesperson</td></tr>
<tr><td>directeur / directrice</td><td>director / manager</td></tr>
<tr><td>policier / policière</td><td>police officer</td></tr>
<tr><td>architecte (m/f)</td><td>architect</td></tr>
<tr><td>journaliste (m/f)</td><td>journalist</td></tr>
<tr><td>informaticien(ne)</td><td>IT specialist / developer</td></tr>
<tr><td>pompier</td><td>firefighter</td></tr>
<tr><td>comptable (m/f)</td><td>accountant</td></tr>
</table>
<h3>Parler de son travail</h3>
<table class="vocab-table">
<tr><td>Je suis médecin.</td><td>I'm a doctor. (no article!)</td></tr>
<tr><td>Je travaille comme…</td><td>I work as a…</td></tr>
<tr><td>Je cherche un emploi.</td><td>I'm looking for a job.</td></tr>
<tr><td>Je suis au chômage.</td><td>I'm unemployed.</td></tr>
<tr><td>Je suis à mon compte.</td><td>I'm self-employed.</td></tr>
</table>
<h3>Le monde du travail</h3>
<table class="vocab-table">
<tr><td>le bureau / la réunion</td><td>office / meeting</td></tr>
<tr><td>le salaire / le congé</td><td>salary / leave</td></tr>
<tr><td>le collègue / le patron</td><td>colleague / boss</td></tr>
<tr><td>le contrat</td><td>contract</td></tr>
</table>
<div class="tip-box"><strong>💡 Pas d'article :</strong> Après "être", on n'utilise pas d'article → <em>Je suis professeur</em> (not "un professeur"). Mais avec un adjectif : <em>Je suis un bon professeur.</em></div>
<div class="example-box">— Qu'est-ce que vous faites dans la vie ? (What do you do for a living?)<br>— Je suis architecte. (I'm an architect.)<br>— Je travaille comme infirmière dans un hôpital. (I work as a nurse in a hospital.)</div>`,
    content_en:`<h2>💼 Professions</h2>
<p>Talking about your job is a key part of French conversation.</p>
<h3>Common professions</h3>
<table class="vocab-table">
<tr><td>médecin (m/f)</td><td>doctor</td></tr>
<tr><td>professeur / prof</td><td>teacher / professor</td></tr>
<tr><td>ingénieur(e)</td><td>engineer</td></tr>
<tr><td>avocat(e)</td><td>lawyer</td></tr>
<tr><td>infirmier / infirmière</td><td>nurse</td></tr>
<tr><td>cuisinier / cuisinière</td><td>cook / chef</td></tr>
<tr><td>vendeur / vendeuse</td><td>salesperson</td></tr>
<tr><td>directeur / directrice</td><td>director / manager</td></tr>
<tr><td>policier / policière</td><td>police officer</td></tr>
<tr><td>architecte (m/f)</td><td>architect</td></tr>
<tr><td>journaliste (m/f)</td><td>journalist</td></tr>
<tr><td>informaticien(ne)</td><td>IT specialist / developer</td></tr>
<tr><td>pompier</td><td>firefighter</td></tr>
<tr><td>comptable (m/f)</td><td>accountant</td></tr>
</table>
<h3>Talking about your job</h3>
<table class="vocab-table">
<tr><td>Je suis médecin.</td><td>I'm a doctor. (no article after être!)</td></tr>
<tr><td>Je travaille comme…</td><td>I work as a…</td></tr>
<tr><td>Je cherche un emploi.</td><td>I'm looking for a job.</td></tr>
<tr><td>Je suis au chômage.</td><td>I'm unemployed.</td></tr>
<tr><td>Je suis à mon compte.</td><td>I'm self-employed.</td></tr>
</table>
<h3>The world of work</h3>
<table class="vocab-table">
<tr><td>le bureau / la réunion</td><td>office / meeting</td></tr>
<tr><td>le salaire / le congé</td><td>salary / leave</td></tr>
<tr><td>le collègue / le patron</td><td>colleague / boss</td></tr>
<tr><td>le contrat</td><td>contract</td></tr>
</table>
<div class="tip-box"><strong>💡 No article:</strong> After "être", no article is used → <em>Je suis professeur</em> (not "un professeur"). But add an adjective and the article comes back: <em>Je suis un bon professeur.</em></div>
<div class="example-box">— Qu'est-ce que vous faites dans la vie? (What do you do for a living?)<br>— Je suis architecte. (I'm an architect.)<br>— Je travaille comme infirmière dans un hôpital. (I work as a nurse in a hospital.)</div>`,
    quiz:[
      {q:'Comment dit-on "lawyer" en français ?', q_en:'How do you say "lawyer" in French?', opts:['le médecin','l\'avocat','l\'ingénieur','le comptable'], ans:1, exp:'L\'avocat = lawyer… et aussi l\'avocat qu\'on mange. Deux mots identiques, c\'est le contexte qui tranche.', exp_en:'L\'avocat = lawyer… and also the avocado you eat. Two identical words; context decides.', exp_zh:'L\'avocat = 律师……也是可以吃的牛油果。同一个词，靠上下文区分。'},
      {q:'Quelle phrase est correcte pour parler de son métier ?', q_en:'Which sentence correctly states your job?', opts:['Je suis un médecin.','Je suis médecin.','J\'ai médecin.','Je fais médecin.'], ans:1, exp:'Avec un métier, le français supprime l\'article : je suis médecin, elle est ingénieure. « Je suis UN médecin » est la faute typique des anglophones.', exp_en:'With a profession, French drops the article: je suis médecin, elle est ingénieure. « Je suis UN médecin » is the classic English-speaker mistake.', exp_zh:'说职业时法语要省略冠词：je suis médecin, elle est ingénieure。« Je suis UN médecin » 是英语母语者的典型错误。'},
      {q:'"Je suis au chômage" signifie…', q_en:'What does "Je suis au chômage" mean?', opts:['I\'m retired','I\'m self-employed','I\'m unemployed','I\'m on holiday'], ans:2, exp:'Être au chômage = to be unemployed. « Je cherche un emploi » est plus neutre et passe mieux en entretien.', exp_en:'Être au chômage = to be unemployed. « Je cherche un emploi » sounds more neutral and works better in an interview.', exp_zh:'Être au chômage = 失业。« Je cherche un emploi »（我在找工作）语气更中性，面试时更合适。'},
      {q:'Comment dit-on "firefighter" en français ?', q_en:'How do you say "firefighter" in French?', opts:['policier','pompier','médecin','infirmier'], ans:1, exp:'Le pompier = firefighter, du verbe « pomper ». Le policier s\'occupe de la sécurité, l\'infirmier des soins.', exp_en:'Le pompier = firefighter, from the verb « pomper », to pump. Le policier handles security, l\'infirmier handles care.', exp_zh:'Le pompier = 消防员，来自动词 « pomper »（抽水）。Le policier 负责治安，l\'infirmier 负责护理。'},
      {q:'"Le patron" signifie…', q_en:'"Le patron" means…', opts:['the colleague','the client','the boss','the employee'], ans:2, exp:'Le patron = the boss, celui qui dirige. Le collègue travaille avec vous, l\'employé travaille pour l\'entreprise.', exp_en:'Le patron = the boss, the one in charge. Le collègue works with you, l\'employé works for the company.', exp_zh:'Le patron = 老板、负责人。Le collègue 是同事，l\'employé 是雇员。'},
    ]
  },

  /* ─── 25 ─── */
  {
    id:25, level:'beginner',
    title:'Les animaux', title_en:'Animals',
    desc:'Animaux domestiques, de ferme et sauvages', desc_en:'Pets, farm animals and wildlife',
    content:`<h2>🐾 Les animaux</h2>
<p>Le vocabulaire des animaux est utile pour la conversation quotidienne et pour décrire la nature.</p>
<h3>Animaux domestiques</h3>
<table class="vocab-table">
<tr><td>le chien / la chienne</td><td>dog</td></tr>
<tr><td>le chat / la chatte</td><td>cat</td></tr>
<tr><td>le lapin</td><td>rabbit</td></tr>
<tr><td>le poisson</td><td>fish</td></tr>
<tr><td>l'oiseau</td><td>bird</td></tr>
<tr><td>le hamster</td><td>hamster</td></tr>
<tr><td>la tortue</td><td>turtle</td></tr>
</table>
<h3>Animaux de la ferme</h3>
<table class="vocab-table">
<tr><td>la vache</td><td>cow</td></tr>
<tr><td>le cochon</td><td>pig</td></tr>
<tr><td>le mouton</td><td>sheep</td></tr>
<tr><td>la poule / le coq</td><td>hen / rooster</td></tr>
<tr><td>le cheval</td><td>horse</td></tr>
<tr><td>la chèvre</td><td>goat</td></tr>
</table>
<h3>Animaux sauvages</h3>
<table class="vocab-table">
<tr><td>le lion / la lionne</td><td>lion</td></tr>
<tr><td>l'éléphant</td><td>elephant</td></tr>
<tr><td>la girafe</td><td>giraffe</td></tr>
<tr><td>le tigre</td><td>tiger</td></tr>
<tr><td>l'ours</td><td>bear</td></tr>
<tr><td>le dauphin / le requin</td><td>dolphin / shark</td></tr>
<tr><td>l'aigle</td><td>eagle</td></tr>
</table>
<h3>Les cris des animaux</h3>
<table class="vocab-table">
<tr><td>aboyer</td><td>to bark (chien)</td></tr>
<tr><td>miauler</td><td>to meow (chat)</td></tr>
<tr><td>rugir</td><td>to roar (lion)</td></tr>
<tr><td>chanter</td><td>to sing (oiseau)</td></tr>
</table>
<div class="tip-box"><strong>💡 Expressions avec les animaux :</strong><br>• <em>Il pleut des cordes</em> = it's raining cats and dogs<br>• <em>Avoir le cafard</em> = to feel down (cafard = cockroach)<br>• <em>Poser un lapin</em> = to stand someone up</div>
<div class="example-box">J'ai un chien et deux chats. (I have a dog and two cats.)<br>Le lion est le roi des animaux. (The lion is the king of animals.)</div>`,
    content_en:`<h2>🐾 Animals</h2>
<p>Animal vocabulary is useful for everyday conversation and describing nature.</p>
<h3>Pets</h3>
<table class="vocab-table">
<tr><td>le chien / la chienne</td><td>dog</td></tr>
<tr><td>le chat / la chatte</td><td>cat</td></tr>
<tr><td>le lapin</td><td>rabbit</td></tr>
<tr><td>le poisson</td><td>fish</td></tr>
<tr><td>l'oiseau</td><td>bird</td></tr>
<tr><td>le hamster</td><td>hamster</td></tr>
<tr><td>la tortue</td><td>turtle</td></tr>
</table>
<h3>Farm animals</h3>
<table class="vocab-table">
<tr><td>la vache</td><td>cow</td></tr>
<tr><td>le cochon</td><td>pig</td></tr>
<tr><td>le mouton</td><td>sheep</td></tr>
<tr><td>la poule / le coq</td><td>hen / rooster</td></tr>
<tr><td>le cheval</td><td>horse</td></tr>
<tr><td>la chèvre</td><td>goat</td></tr>
</table>
<h3>Wild animals</h3>
<table class="vocab-table">
<tr><td>le lion / la lionne</td><td>lion</td></tr>
<tr><td>l'éléphant</td><td>elephant</td></tr>
<tr><td>la girafe</td><td>giraffe</td></tr>
<tr><td>le tigre</td><td>tiger</td></tr>
<tr><td>l'ours</td><td>bear</td></tr>
<tr><td>le dauphin / le requin</td><td>dolphin / shark</td></tr>
<tr><td>l'aigle</td><td>eagle</td></tr>
</table>
<h3>Animal sounds</h3>
<table class="vocab-table">
<tr><td>aboyer</td><td>to bark (dog)</td></tr>
<tr><td>miauler</td><td>to meow (cat)</td></tr>
<tr><td>rugir</td><td>to roar (lion)</td></tr>
<tr><td>chanter</td><td>to sing (bird)</td></tr>
</table>
<div class="tip-box"><strong>💡 Animal idioms:</strong><br>• <em>Il pleut des cordes</em> = it's raining cats and dogs<br>• <em>Avoir le cafard</em> = to feel down (cafard = cockroach)<br>• <em>Poser un lapin</em> = to stand someone up</div>
<div class="example-box">J'ai un chien et deux chats. (I have a dog and two cats.)<br>Le lion est le roi des animaux. (The lion is the king of animals.)</div>`,
    quiz:[
      {q:'Comment dit-on "dog" en français ?', q_en:'How do you say "dog" in French?', opts:['le chat','le chien','le lapin','l\'oiseau'], ans:1, exp:'Le chien = dog, la chienne au féminin. Même logique pour le chat et la chatte.', exp_en:'Le chien = dog, la chienne in the feminine. Same logic for le chat and la chatte.', exp_zh:'Le chien = 狗，阴性是 la chienne。猫也一样：le chat / la chatte。'},
      {q:'Quel animal est "le requin" ?', q_en:'What animal is "le requin"?', opts:['dolphin','whale','shark','eagle'], ans:2, exp:'Le requin = shark. Le dauphin est le dauphin et la baleine la baleine : trois animaux marins à ne pas confondre.', exp_en:'Le requin = shark. Le dauphin is the dolphin and la baleine the whale — three sea animals not to be confused.', exp_zh:'Le requin = 鲨鱼。Le dauphin 是海豚，la baleine 是鲸鱼——三种海洋动物别搞混。'},
      {q:'Comment dit-on "to bark" (chien) en français ?', q_en:'How do you say "to bark" in French?', opts:['miauler','rugir','aboyer','chanter'], ans:2, exp:'Chaque animal a son verbe : le chien aboie, le chat miaule, le lion rugit, l\'oiseau chante.', exp_en:'Each animal has its own verb: le chien aboie, le chat miaule, le lion rugit, l\'oiseau chante.', exp_zh:'每种动物都有专属动词：狗 aboie（吠），猫 miaule（喵），狮子 rugit（吼），鸟 chante（鸣）。'},
      {q:'Quel est l\'animal de ferme parmi ces options ?', q_en:'Which of these is a farm animal?', opts:['le dauphin','le tigre','la vache','le requin'], ans:2, exp:'La vache est un animal de ferme, comme le cochon, le mouton et la poule. Le dauphin, le tigre et le requin sont sauvages.', exp_en:'La vache is a farm animal, like le cochon, le mouton and la poule. Le dauphin, le tigre and le requin are wild.', exp_zh:'La vache（奶牛）是农场动物，还有 le cochon（猪）、le mouton（羊）、la poule（母鸡）。海豚、老虎、鲨鱼是野生动物。'},
      {q:'"L\'ours" signifie…', q_en:'"L\'ours" means…', opts:['eagle','bear','wolf','elephant'], ans:1, exp:'L\'ours = bear. Contrairement à la règle générale du « s » final muet, il se prononce ici : un ours [uʁs].', exp_en:'L\'ours = bear. Unlike the general rule of the silent final « s », it is pronounced here: un ours [uʁs].', exp_zh:'L\'ours = 熊。与词尾 « s » 通常不发音的规则相反，这里要发音：un ours [uʁs]。'},
    ]
  },

  /* ─── 26 ─── */
  {
    id:26, level:'beginner',
    title:'Les sports et loisirs', title_en:'Sports & Hobbies',
    desc:'Parler de vos activités préférées', desc_en:'Talking about your favourite activities',
    content:`<h2>⚽ Les sports et les loisirs</h2>
<p>Parler de ses activités préférées est essentiel pour faire connaissance.</p>
<h3>Les sports</h3>
<table class="vocab-table">
<tr><td>le football / le foot</td><td>football / soccer</td></tr>
<tr><td>le tennis</td><td>tennis</td></tr>
<tr><td>la natation</td><td>swimming</td></tr>
<tr><td>le cyclisme / le vélo</td><td>cycling</td></tr>
<tr><td>le basketball / le basket</td><td>basketball</td></tr>
<tr><td>la course à pied</td><td>running</td></tr>
<tr><td>le ski</td><td>skiing</td></tr>
<tr><td>le judo / le karaté</td><td>judo / karate</td></tr>
<tr><td>le yoga / la gym</td><td>yoga / gym</td></tr>
</table>
<h3>Les loisirs</h3>
<table class="vocab-table">
<tr><td>la musique / la danse</td><td>music / dancing</td></tr>
<tr><td>la lecture</td><td>reading</td></tr>
<tr><td>le cinéma</td><td>cinema</td></tr>
<tr><td>les jeux vidéo</td><td>video games</td></tr>
<tr><td>la cuisine / le jardinage</td><td>cooking / gardening</td></tr>
<tr><td>le dessin / la peinture</td><td>drawing / painting</td></tr>
<tr><td>les voyages</td><td>travelling</td></tr>
<tr><td>la photographie</td><td>photography</td></tr>
</table>
<h3>Comment en parler</h3>
<table class="vocab-table">
<tr><td>Je joue au foot / au tennis.</td><td>I play football / tennis. (team/racket sports)</td></tr>
<tr><td>Je fais du vélo / de la natation.</td><td>I cycle / I swim. (faire du/de la)</td></tr>
<tr><td>Je joue aux jeux vidéo.</td><td>I play video games.</td></tr>
<tr><td>Mon sport préféré est…</td><td>My favourite sport is…</td></tr>
</table>
<div class="tip-box"><strong>💡 Jouer à vs Faire du :</strong> Jouer <em>à</em> = ball/racket sports (jouer au foot, jouer au tennis).<br>Faire <em>du/de la</em> = most other activities (faire du vélo, faire de la natation, faire du yoga).</div>
<div class="example-box">Je joue au tennis deux fois par semaine. (I play tennis twice a week.)<br>Mon loisir préféré, c'est la lecture. (My favourite hobby is reading.)</div>`,
    content_en:`<h2>⚽ Sports & Hobbies</h2>
<p>Talking about your favourite activities is key to making friends in French.</p>
<h3>Sports</h3>
<table class="vocab-table">
<tr><td>le football / le foot</td><td>football / soccer</td></tr>
<tr><td>le tennis</td><td>tennis</td></tr>
<tr><td>la natation</td><td>swimming</td></tr>
<tr><td>le cyclisme / le vélo</td><td>cycling</td></tr>
<tr><td>le basketball / le basket</td><td>basketball</td></tr>
<tr><td>la course à pied</td><td>running</td></tr>
<tr><td>le ski</td><td>skiing</td></tr>
<tr><td>le judo / le karaté</td><td>judo / karate</td></tr>
<tr><td>le yoga / la gym</td><td>yoga / gym</td></tr>
</table>
<h3>Hobbies</h3>
<table class="vocab-table">
<tr><td>la musique / la danse</td><td>music / dancing</td></tr>
<tr><td>la lecture</td><td>reading</td></tr>
<tr><td>le cinéma</td><td>cinema</td></tr>
<tr><td>les jeux vidéo</td><td>video games</td></tr>
<tr><td>la cuisine / le jardinage</td><td>cooking / gardening</td></tr>
<tr><td>le dessin / la peinture</td><td>drawing / painting</td></tr>
<tr><td>les voyages</td><td>travelling</td></tr>
<tr><td>la photographie</td><td>photography</td></tr>
</table>
<h3>How to talk about them</h3>
<table class="vocab-table">
<tr><td>Je joue au foot / au tennis.</td><td>I play football / tennis. (ball/racket sports)</td></tr>
<tr><td>Je fais du vélo / de la natation.</td><td>I cycle / I swim. (faire du/de la)</td></tr>
<tr><td>Je joue aux jeux vidéo.</td><td>I play video games.</td></tr>
<tr><td>Mon sport préféré est…</td><td>My favourite sport is…</td></tr>
</table>
<div class="tip-box"><strong>💡 Jouer à vs Faire du:</strong> Use jouer <em>à</em> for ball/racket sports (jouer au foot, jouer au tennis).<br>Use faire <em>du/de la</em> for most other activities (faire du vélo, faire de la natation).</div>
<div class="example-box">Je joue au tennis deux fois par semaine. (I play tennis twice a week.)<br>Mon loisir préféré, c'est la lecture. (My favourite hobby is reading.)</div>`,
    quiz:[
      {q:'Quelle expression est correcte pour "I play football" ?', q_en:'Which expression is correct for "I play football"?', opts:['Je fais du foot.','Je joue au foot.','Je pratique du foot.','Je fais le foot.'], ans:1, exp:'Pour les sports d\'équipe et de balle : jouer À + article (jouer au foot, au tennis, aux cartes). Pour les instruments : jouer DE (jouer du piano).', exp_en:'For team and ball sports: jouer À + article (jouer au foot, au tennis, aux cartes). For instruments: jouer DE (jouer du piano).', exp_zh:'球类和团队运动用 jouer À + 冠词（jouer au foot, au tennis, aux cartes）。乐器用 jouer DE（jouer du piano）。'},
      {q:'Comment dit-on "swimming" en français ?', q_en:'How do you say "swimming" in French?', opts:['le ski','le vélo','la natation','le tennis'], ans:2, exp:'La natation = swimming, le sport. Le verbe correspondant est « nager » : je nage deux fois par semaine.', exp_en:'La natation = swimming, the sport. The matching verb is « nager »: je nage deux fois par semaine.', exp_zh:'La natation = 游泳（这项运动）。对应的动词是 « nager »：je nage deux fois par semaine。'},
      {q:'Pour "faire du vélo", quelle structure utilise-t-on ?', q_en:'Which structure is used for "faire du vélo"?', opts:['jouer à','faire du','jouer du','pratiquer à'], ans:1, exp:'« Faire du / de la » s\'emploie pour les activités sans ballon : faire du vélo, de la natation, du ski, de la danse.', exp_en:'« Faire du / de la » is used for activities without a ball: faire du vélo, de la natation, du ski, de la danse.', exp_zh:'« Faire du / de la » 用于非球类活动：faire du vélo, de la natation, du ski, de la danse。'},
      {q:'"La lecture" signifie…', q_en:'"La lecture" means…', opts:['painting','reading','dancing','photography'], ans:1, exp:'La lecture = reading, du verbe « lire ». Ne la confondez pas avec l\'anglais « lecture », qui veut dire un cours : c\'est un faux ami classique.', exp_en:'La lecture = reading, from the verb « lire ». Do not confuse it with English « lecture », which means a class — a classic false friend.', exp_zh:'La lecture = 阅读，来自动词 « lire »。别与英语 « lecture »（讲课）混淆——典型的「假朋友」。'},
      {q:'Pour les jeux vidéo, on dit…', q_en:'For video games, you say…', opts:['Je joue aux jeux vidéo.','Je fais du jeu vidéo.','Je pratique le jeu vidéo.','Je lis les jeux vidéo.'], ans:0, exp:'Jeux vidéo est un pluriel : on joue AUX jeux vidéo (à + les = aux). Dans cette expression, « vidéo » reste invariable.', exp_en:'Jeux vidéo is plural: you play AUX jeux vidéo (à + les = aux). In this phrase « vidéo » stays invariable.', exp_zh:'Jeux vidéo 是复数：说 jouer AUX jeux vidéo（à + les = aux）。这个词组里 « vidéo » 不变形。'},
    ]
  },

  /* ─── 27 ─── */
  {
    id:27, level:'intermediate',
    title:'La santé', title_en:'Health',
    desc:'Symptômes, médecin et médicaments', desc_en:'Symptoms, doctor and medication',
    content:`<h2>🏥 La santé</h2>
<p>Savoir parler de sa santé et comprendre les instructions médicales est indispensable.</p>
<h3>Symptômes courants</h3>
<table class="vocab-table">
<tr><td>J'ai de la fièvre.</td><td>I have a fever.</td></tr>
<tr><td>Je tousse.</td><td>I'm coughing.</td></tr>
<tr><td>J'ai le rhume / la grippe.</td><td>I have a cold / the flu.</td></tr>
<tr><td>J'ai mal à la gorge.</td><td>I have a sore throat.</td></tr>
<tr><td>J'ai mal au ventre / à la tête.</td><td>I have a stomachache / headache.</td></tr>
<tr><td>Je suis blessé(e).</td><td>I'm injured.</td></tr>
<tr><td>J'ai des nausées.</td><td>I feel nauseous.</td></tr>
<tr><td>Je suis allergique à…</td><td>I'm allergic to…</td></tr>
</table>
<h3>Chez le médecin</h3>
<table class="vocab-table">
<tr><td>prendre rendez-vous</td><td>to make an appointment</td></tr>
<tr><td>la salle d'attente</td><td>waiting room</td></tr>
<tr><td>l'ordonnance</td><td>prescription</td></tr>
<tr><td>les médicaments</td><td>medication</td></tr>
<tr><td>les comprimés / les cachets</td><td>tablets / pills</td></tr>
<tr><td>le sirop</td><td>syrup</td></tr>
<tr><td>le pansement</td><td>bandage / plaster</td></tr>
</table>
<h3>Conseils médicaux</h3>
<table class="vocab-table">
<tr><td>Vous devez vous reposer.</td><td>You need to rest.</td></tr>
<tr><td>Prenez ce médicament 3x/jour.</td><td>Take this medicine 3x a day.</td></tr>
<tr><td>Buvez beaucoup d'eau.</td><td>Drink plenty of water.</td></tr>
<tr><td>Évitez les efforts.</td><td>Avoid exertion.</td></tr>
</table>
<div class="tip-box"><strong>💡 Numéros d'urgence en France :</strong><br>• 15 = SAMU (medical emergency)<br>• 17 = Police<br>• 18 = Pompiers (fire brigade)<br>• 112 = numéro européen</div>
<div class="example-box">— Bonjour docteur, j'ai de la fièvre depuis deux jours. (I've had a fever for two days.)<br>— Je vais vous prescrire des médicaments. (I'll prescribe some medication.)</div>`,
    content_en:`<h2>🏥 Health</h2>
<p>Knowing how to talk about health and understand medical instructions is essential.</p>
<h3>Common symptoms</h3>
<table class="vocab-table">
<tr><td>J'ai de la fièvre.</td><td>I have a fever.</td></tr>
<tr><td>Je tousse.</td><td>I'm coughing.</td></tr>
<tr><td>J'ai le rhume / la grippe.</td><td>I have a cold / the flu.</td></tr>
<tr><td>J'ai mal à la gorge.</td><td>I have a sore throat.</td></tr>
<tr><td>J'ai mal au ventre / à la tête.</td><td>I have a stomachache / headache.</td></tr>
<tr><td>Je suis blessé(e).</td><td>I'm injured.</td></tr>
<tr><td>J'ai des nausées.</td><td>I feel nauseous.</td></tr>
<tr><td>Je suis allergique à…</td><td>I'm allergic to…</td></tr>
</table>
<h3>At the doctor's</h3>
<table class="vocab-table">
<tr><td>prendre rendez-vous</td><td>to make an appointment</td></tr>
<tr><td>la salle d'attente</td><td>waiting room</td></tr>
<tr><td>l'ordonnance</td><td>prescription</td></tr>
<tr><td>les médicaments</td><td>medication</td></tr>
<tr><td>les comprimés / les cachets</td><td>tablets / pills</td></tr>
<tr><td>le sirop</td><td>syrup</td></tr>
<tr><td>le pansement</td><td>bandage / plaster</td></tr>
</table>
<h3>Medical advice</h3>
<table class="vocab-table">
<tr><td>Vous devez vous reposer.</td><td>You need to rest.</td></tr>
<tr><td>Prenez ce médicament 3x/jour.</td><td>Take this medicine 3 times a day.</td></tr>
<tr><td>Buvez beaucoup d'eau.</td><td>Drink plenty of water.</td></tr>
<tr><td>Évitez les efforts.</td><td>Avoid exertion.</td></tr>
</table>
<div class="tip-box"><strong>💡 Emergency numbers in France:</strong><br>• 15 = SAMU (medical emergency)<br>• 17 = Police<br>• 18 = Fire brigade<br>• 112 = European emergency number</div>
<div class="example-box">— Bonjour docteur, j'ai de la fièvre depuis deux jours. (I've had a fever for two days.)<br>— Je vais vous prescrire des médicaments. (I'll prescribe some medication.)</div>`,
    quiz:[
      {q:'Comment dit-on "I have a fever" en français ?', q_en:'How do you say "I have a fever" in French?', opts:['J\'ai le rhume.','J\'ai de la fièvre.','Je tousse.','Je suis blessé.'], ans:1, exp:'Avoir de la fièvre : le français dit « avoir » là où l\'anglais dit « to have a ». Même logique dans avoir faim, avoir froid, avoir mal.', exp_en:'Avoir de la fièvre: French uses « avoir » where English says « to have a ». Same logic in avoir faim, avoir froid, avoir mal.', exp_zh:'Avoir de la fièvre：法语用 « avoir »，对应英语的 to have a。同理：avoir faim（饿）、avoir froid（冷）、avoir mal（疼）。'},
      {q:'Qu\'est-ce qu\'une "ordonnance" ?', q_en:'What is an "ordonnance"?', opts:['a waiting room','a pill','a prescription','a bandage'], ans:2, exp:'L\'ordonnance est le papier signé par le médecin. Sans elle, le pharmacien ne peut pas délivrer certains médicaments.', exp_en:'L\'ordonnance is the paper signed by the doctor. Without it the pharmacist cannot dispense certain medicines.', exp_zh:'L\'ordonnance 是医生签署的处方。没有它，药剂师不能配发某些药品。'},
      {q:'Quel est le numéro d\'urgence médicale en France ?', q_en:'What is the medical emergency number in France?', opts:['17','112','15','18'], ans:2, exp:'Le 15 est le SAMU, pour les urgences médicales. Le 18 est celui des pompiers, le 17 la police, et le 112 fonctionne partout en Europe.', exp_en:'15 is the SAMU, for medical emergencies. 18 is the fire brigade, 17 the police, and 112 works anywhere in Europe.', exp_zh:'15 是 SAMU 医疗急救。18 是消防，17 是警察，112 在全欧洲通用。'},
      {q:'"Je suis allergique à…" signifie…', q_en:'"Je suis allergique à…" means…', opts:['I feel nauseous from…','I\'m allergic to…','I\'m tired of…','I\'m afraid of…'], ans:1, exp:'« Être allergique à » se construit toujours avec « à » : je suis allergique aux arachides, à la pénicilline.', exp_en:'« Être allergique à » always takes « à »: je suis allergique aux arachides, à la pénicilline.', exp_zh:'« Être allergique à » 永远接 « à »：je suis allergique aux arachides, à la pénicilline。'},
      {q:'Comment dit-on "pills/tablets" en français ?', q_en:'How do you say "pills/tablets" in French?', opts:['le sirop','l\'ordonnance','les comprimés','le pansement'], ans:2, exp:'Un comprimé est une pastille solide, une gélule une capsule, et le sirop est liquide. Trois formes, trois mots.', exp_en:'Un comprimé is a solid tablet, une gélule a capsule, and le sirop is liquid. Three forms, three words.', exp_zh:'Un comprimé 是药片，une gélule 是胶囊，le sirop 是糖浆。三种剂型，三个词。'},
    ]
  },

  /* ─── 28 ─── */
  {
    id:28, level:'intermediate',
    title:'Au restaurant', title_en:'At the Restaurant',
    desc:'Commander, payer et s\'adapter à la culture', desc_en:'Ordering, paying and French dining culture',
    content:`<h2>🍽️ Au restaurant</h2>
<p>Manger au restaurant est une expérience culturelle centrale en France.</p>
<h3>Le menu</h3>
<table class="vocab-table">
<tr><td>l'entrée</td><td>starter / appetizer</td></tr>
<tr><td>le plat principal</td><td>main course</td></tr>
<tr><td>le dessert</td><td>dessert</td></tr>
<tr><td>la formule / le menu</td><td>set menu</td></tr>
<tr><td>la carte</td><td>à la carte menu</td></tr>
<tr><td>le plat du jour</td><td>dish of the day</td></tr>
<tr><td>la carte des vins</td><td>wine list</td></tr>
</table>
<h3>Commander</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>I would like…</td></tr>
<tr><td>Je vais prendre…</td><td>I'll have…</td></tr>
<tr><td>Qu'est-ce que vous recommandez ?</td><td>What do you recommend?</td></tr>
<tr><td>C'est quoi le plat du jour ?</td><td>What's today's special?</td></tr>
<tr><td>Sans gluten / végétarien</td><td>Gluten-free / vegetarian</td></tr>
</table>
<h3>Pendant et après le repas</h3>
<table class="vocab-table">
<tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr>
<tr><td>Le service est compris ?</td><td>Is service included?</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
<tr><td>bien cuit / à point / saignant</td><td>well done / medium / rare</td></tr>
<tr><td>Je suis allergique à…</td><td>I'm allergic to…</td></tr>
</table>
<div class="tip-box"><strong>💡 Culture :</strong> En France, le service (pourboire) est souvent inclus dans l'addition (15%). Laisser 1-2€ supplémentaires si le service était bon est apprécié. Pas besoin de laisser 20% comme aux États-Unis !</div>
<div class="example-box">— Bonsoir, une table pour deux, s'il vous plaît. (Good evening, a table for two please.)<br>— Je vais prendre la formule à 25€ — l'entrée du jour et le steak à point. (I'll have the €25 set menu — today's starter and the medium steak.)</div>`,
    content_en:`<h2>🍽️ At the Restaurant</h2>
<p>Eating at a restaurant is a central cultural experience in France.</p>
<h3>The menu</h3>
<table class="vocab-table">
<tr><td>l'entrée</td><td>starter / appetizer</td></tr>
<tr><td>le plat principal</td><td>main course</td></tr>
<tr><td>le dessert</td><td>dessert</td></tr>
<tr><td>la formule / le menu</td><td>set menu</td></tr>
<tr><td>la carte</td><td>à la carte menu</td></tr>
<tr><td>le plat du jour</td><td>dish of the day</td></tr>
<tr><td>la carte des vins</td><td>wine list</td></tr>
</table>
<h3>Ordering</h3>
<table class="vocab-table">
<tr><td>Je voudrais…</td><td>I would like…</td></tr>
<tr><td>Je vais prendre…</td><td>I'll have…</td></tr>
<tr><td>Qu'est-ce que vous recommandez ?</td><td>What do you recommend?</td></tr>
<tr><td>C'est quoi le plat du jour ?</td><td>What's today's special?</td></tr>
<tr><td>Sans gluten / végétarien</td><td>Gluten-free / vegetarian</td></tr>
</table>
<h3>During and after the meal</h3>
<table class="vocab-table">
<tr><td>L'addition, s'il vous plaît.</td><td>The bill, please.</td></tr>
<tr><td>Le service est compris ?</td><td>Is service included?</td></tr>
<tr><td>C'est délicieux !</td><td>It's delicious!</td></tr>
<tr><td>bien cuit / à point / saignant</td><td>well done / medium / rare</td></tr>
<tr><td>Je suis allergique à…</td><td>I'm allergic to…</td></tr>
</table>
<div class="tip-box"><strong>💡 Culture:</strong> In France, service (tip) is often included in the bill (15%). Leaving €1-2 extra is appreciated if the service was good — no need for 20% like in the US!</div>
<div class="example-box">— Bonsoir, a table for two please. (une table pour deux, s'il vous plaît)<br>— I'll have the €25 set menu — today's starter and the medium steak.</div>`,
    quiz:[
      {q:'Comment appelle-t-on le premier plat d\'un repas ?', q_en:'What do you call the first dish of a meal?', opts:['le dessert','l\'entrée','le plat principal','la formule'], ans:1, exp:'Attention au faux ami : « l\'entrée » est le premier plat, pas le plat principal. En anglais nord-américain, « entrée » désigne justement le plat principal.', exp_en:'Careful, false friend: « l\'entrée » is the first course, not the main one. In North American English, « entrée » means precisely the main course.', exp_zh:'注意假朋友：« l\'entrée » 是第一道菜（前菜），不是主菜。而北美英语的 entrée 恰恰指主菜。'},
      {q:'"Le plat du jour" signifie…', q_en:'"Le plat du jour" means…', opts:['the wine list','the set menu','the dish of the day','the dessert'], ans:2, exp:'Le plat du jour change chaque jour et coûte souvent moins cher. C\'est le réflexe des habitués au déjeuner.', exp_en:'Le plat du jour changes every day and is often cheaper. It is the regulars\' lunchtime reflex.', exp_zh:'Le plat du jour 每天更换，通常更便宜。这是常客午餐时的首选。'},
      {q:'Comment demander l\'addition ?', q_en:'How do you ask for the bill?', opts:['C\'est délicieux !','L\'addition, s\'il vous plaît.','Je vais prendre…','Qu\'est-ce que vous recommandez ?'], ans:1, exp:'L\'addition ne vient jamais spontanément en France : il faut la demander. Un simple geste de la main suffit aussi.', exp_en:'The bill never comes on its own in France: you have to ask for it. A small hand gesture works too.', exp_zh:'在法国账单不会主动送来，必须开口要。轻轻抬手示意也可以。'},
      {q:'"Bien cuit" pour un steak signifie…', q_en:'"Bien cuit" for a steak means…', opts:['rare','medium','well done','overcooked'], ans:2, exp:'Les cuissons, du moins au plus cuit : bleu, saignant, à point, bien cuit.', exp_en:'Cooking levels, from least to most done: bleu, saignant, à point, bien cuit.', exp_zh:'牛排熟度由生到熟：bleu、saignant、à point、bien cuit。'},
      {q:'Comment dit-on "I would like" pour commander ?', q_en:'How do you say "I would like" when ordering?', opts:['Je prends.','Je veux.','Je voudrais.','Je mange.'], ans:2, exp:'« Je voudrais » est le conditionnel de « vouloir ». Il adoucit la demande : « je veux » sonne brutal au restaurant.', exp_en:'« Je voudrais » is the conditional of « vouloir ». It softens the request: « je veux » sounds blunt in a restaurant.', exp_zh:'« Je voudrais » 是 vouloir 的条件式，让请求更委婉。在餐厅说 « je veux » 显得生硬。'},
    ]
  },

  /* ─── 29 ─── */
  {
    id:29, level:'intermediate',
    title:'À la pharmacie', title_en:'At the Pharmacy',
    desc:'Médicaments, conseils et produits de santé', desc_en:'Medicines, advice and health products',
    content:`<h2>💊 À la pharmacie</h2>
<p>En France, la pharmacie (reconnaissable à la <strong>croix verte lumineuse</strong>) est le premier recours pour les petits problèmes de santé.</p>
<h3>Les médicaments courants</h3>
<table class="vocab-table">
<tr><td>l'aspirine / le paracétamol</td><td>aspirin / paracetamol</td></tr>
<tr><td>le sirop pour la toux</td><td>cough syrup</td></tr>
<tr><td>les antihistaminiques</td><td>antihistamines (allergy)</td></tr>
<tr><td>la crème / la pommade</td><td>cream / ointment</td></tr>
<tr><td>les vitamines</td><td>vitamins</td></tr>
<tr><td>le désinfectant</td><td>disinfectant</td></tr>
</table>
<h3>Accessoires de santé</h3>
<table class="vocab-table">
<tr><td>le pansement</td><td>bandage / plaster</td></tr>
<tr><td>la crème solaire</td><td>sunscreen</td></tr>
<tr><td>le thermomètre</td><td>thermometer</td></tr>
<tr><td>les lentilles de contact</td><td>contact lenses</td></tr>
</table>
<h3>Phrases utiles</h3>
<table class="vocab-table">
<tr><td>J'ai besoin de quelque chose pour…</td><td>I need something for…</td></tr>
<tr><td>Avez-vous quelque chose contre… ?</td><td>Do you have something for…?</td></tr>
<tr><td>C'est sur ordonnance ?</td><td>Is this prescription-only?</td></tr>
<tr><td>Quelle est la posologie ?</td><td>What is the dosage?</td></tr>
<tr><td>Combien de fois par jour ?</td><td>How many times a day?</td></tr>
<tr><td>Y a-t-il des effets secondaires ?</td><td>Are there any side effects?</td></tr>
</table>
<div class="tip-box"><strong>💡 Pharmacies en France :</strong> Le pharmacien peut vous conseiller sans ordonnance pour les cas bénins. En France, de nombreux médicaments sont remboursés par la <strong>Sécurité Sociale</strong>. La croix verte = pharmacie !</div>
<div class="example-box">— J'ai mal à la gorge et de la fièvre. Avez-vous quelque chose ? (I have a sore throat and fever. Do you have something?)<br>— Je vous conseille ce sirop et du paracétamol. À prendre trois fois par jour. (I recommend this syrup and paracetamol, three times a day.)</div>`,
    content_en:`<h2>💊 At the Pharmacy</h2>
<p>In France, the pharmacy (recognisable by the <strong>glowing green cross</strong>) is the first stop for minor health issues.</p>
<h3>Common medicines</h3>
<table class="vocab-table">
<tr><td>l'aspirine / le paracétamol</td><td>aspirin / paracetamol</td></tr>
<tr><td>le sirop pour la toux</td><td>cough syrup</td></tr>
<tr><td>les antihistaminiques</td><td>antihistamines (allergy)</td></tr>
<tr><td>la crème / la pommade</td><td>cream / ointment</td></tr>
<tr><td>les vitamines</td><td>vitamins</td></tr>
<tr><td>le désinfectant</td><td>disinfectant</td></tr>
</table>
<h3>Health accessories</h3>
<table class="vocab-table">
<tr><td>le pansement</td><td>bandage / plaster</td></tr>
<tr><td>la crème solaire</td><td>sunscreen</td></tr>
<tr><td>le thermomètre</td><td>thermometer</td></tr>
<tr><td>les lentilles de contact</td><td>contact lenses</td></tr>
</table>
<h3>Useful phrases</h3>
<table class="vocab-table">
<tr><td>J'ai besoin de quelque chose pour…</td><td>I need something for…</td></tr>
<tr><td>Avez-vous quelque chose contre… ?</td><td>Do you have something for…?</td></tr>
<tr><td>C'est sur ordonnance ?</td><td>Is this prescription-only?</td></tr>
<tr><td>Quelle est la posologie ?</td><td>What is the dosage?</td></tr>
<tr><td>Combien de fois par jour ?</td><td>How many times a day?</td></tr>
<tr><td>Y a-t-il des effets secondaires ?</td><td>Are there any side effects?</td></tr>
</table>
<div class="tip-box"><strong>💡 French pharmacies:</strong> The pharmacist can advise you without a prescription for minor issues. Many medicines are reimbursed by the French Social Security. The glowing green cross = pharmacy!</div>
<div class="example-box">— I have a sore throat and fever. Do you have something? (Avez-vous quelque chose contre ça?)<br>— I recommend this syrup and paracetamol, three times a day.</div>`,
    quiz:[
      {q:'Que cherchez-vous à la pharmacie pour la toux ?', q_en:'What do you look for at the pharmacy for a cough?', opts:['le thermomètre','le sirop pour la toux','la crème solaire','les vitamines'], ans:1, exp:'Le sirop pour la toux se vend sans ordonnance. « Tousser » est le verbe, « la toux » le nom.', exp_en:'Cough syrup is sold without a prescription. « Tousser » is the verb, « la toux » the noun.', exp_zh:'止咳糖浆无需处方即可购买。动词是 « tousser »，名词是 « la toux »。'},
      {q:'"C\'est sur ordonnance ?" signifie…', q_en:'What does "C\'est sur ordonnance?" mean?', opts:['Is it on sale?','Is this prescription-only?','Does it work?','Is it expensive?'], ans:1, exp:'« Sur ordonnance » signifie délivré uniquement sur prescription. L\'inverse se dit « en vente libre ».', exp_en:'« Sur ordonnance » means dispensed only on prescription. The opposite is « en vente libre ».', exp_zh:'« Sur ordonnance » = 需凭处方。反义说法是 « en vente libre »（非处方）。'},
      {q:'À quoi sert un "pansement" ?', q_en:'What is a "pansement" used for?', opts:['coughs','wounds and cuts','fever','eyes'], ans:1, exp:'Un pansement couvre une plaie. Ne le confondez pas avec « un bandage », plus large, ni avec « une compresse ».', exp_en:'Un pansement covers a wound. Do not confuse it with « un bandage », which is larger, or with « une compresse ».', exp_zh:'Un pansement 是创可贴，用于覆盖伤口。别与更大的 « un bandage »（绷带）或 « une compresse »（纱布）混淆。'},
      {q:'"La posologie" signifie…', q_en:'"La posologie" means…', opts:['the side effect','the price','the dosage','the prescription'], ans:2, exp:'La posologie indique combien et quand prendre le médicament. C\'est un mot systématique sur les notices.', exp_en:'La posologie states how much to take and when. It is a word that appears on every medicine leaflet.', exp_zh:'La posologie 指用法用量。这个词出现在每一份药品说明书上。'},
      {q:'Comment reconnaît-on une pharmacie en France ?', q_en:'How do you recognise a pharmacy in France?', opts:['A red cross','A blue H sign','A glowing green cross','A white snake'], ans:2, exp:'La croix verte lumineuse signale une pharmacie dans tous les pays francophones. Elle affiche souvent la température et l\'heure.', exp_en:'The glowing green cross marks a pharmacy throughout the French-speaking world. It often displays the temperature and the time.', exp_zh:'发光的绿十字是法语国家药房的标志，上面常同时显示气温和时间。'},
    ]
  },

  /* ─── 30 ─── */
  {
    id:30, level:'intermediate',
    title:'Au téléphone et par email', title_en:'Phone & Email',
    desc:'Communiquer professionnellement en français', desc_en:'Communicating professionally in French',
    content:`<h2>📱 Au téléphone et par email</h2>
<p>La communication professionnelle en français exige des formules spécifiques.</p>
<h3>Phrases téléphoniques</h3>
<table class="vocab-table">
<tr><td>Allô ?</td><td>Hello? (on the phone)</td></tr>
<tr><td>Je voudrais parler à M./Mme…</td><td>I'd like to speak to Mr./Ms…</td></tr>
<tr><td>C'est de la part de qui ?</td><td>Who's calling?</td></tr>
<tr><td>Ne quittez pas. / Patientez.</td><td>Please hold.</td></tr>
<tr><td>Il/Elle n'est pas disponible.</td><td>He/She is not available.</td></tr>
<tr><td>Voulez-vous laisser un message ?</td><td>Would you like to leave a message?</td></tr>
<tr><td>Je rappellerai plus tard.</td><td>I'll call back later.</td></tr>
</table>
<h3>Problèmes de communication</h3>
<table class="vocab-table">
<tr><td>La ligne est mauvaise.</td><td>The line is bad.</td></tr>
<tr><td>Pouvez-vous répéter ?</td><td>Could you repeat?</td></tr>
<tr><td>Je n'entends pas bien.</td><td>I can't hear well.</td></tr>
<tr><td>On a été coupés.</td><td>We got cut off.</td></tr>
</table>
<h3>Formules d'email</h3>
<table class="vocab-table">
<tr><td>Objet :</td><td>Subject:</td></tr>
<tr><td>Madame, Monsieur,</td><td>Dear Sir/Madam,</td></tr>
<tr><td>Je me permets de vous contacter…</td><td>I'm writing to you regarding…</td></tr>
<tr><td>Suite à notre conversation…</td><td>Following our conversation…</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>Awaiting your reply,</td></tr>
<tr><td>Cordialement,</td><td>Kind regards,</td></tr>
</table>
<div class="tip-box"><strong>💡 Emails formels :</strong> En France, les emails professionnels sont plus formels qu'en anglais. On commence par "Madame, Monsieur," et on termine par "Cordialement," ou "Bien cordialement,".</div>
<div class="example-box">— Allô, bonjour. Je voudrais parler à Madame Dupont, s'il vous plaît. (Hello, I'd like to speak to Madame Dupont please.)<br>— C'est de la part de qui ? (Who's calling?)<br>— C'est Paul Martin. (It's Paul Martin.)</div>`,
    content_en:`<h2>📱 Phone & Email</h2>
<p>Professional communication in French requires specific formulas.</p>
<h3>Phone phrases</h3>
<table class="vocab-table">
<tr><td>Allô ?</td><td>Hello? (on the phone)</td></tr>
<tr><td>Je voudrais parler à M./Mme…</td><td>I'd like to speak to Mr./Ms…</td></tr>
<tr><td>C'est de la part de qui ?</td><td>Who's calling?</td></tr>
<tr><td>Ne quittez pas. / Patientez.</td><td>Please hold.</td></tr>
<tr><td>Il/Elle n'est pas disponible.</td><td>He/She is not available.</td></tr>
<tr><td>Voulez-vous laisser un message ?</td><td>Would you like to leave a message?</td></tr>
<tr><td>Je rappellerai plus tard.</td><td>I'll call back later.</td></tr>
</table>
<h3>Communication problems</h3>
<table class="vocab-table">
<tr><td>La ligne est mauvaise.</td><td>The line is bad.</td></tr>
<tr><td>Pouvez-vous répéter ?</td><td>Could you repeat?</td></tr>
<tr><td>Je n'entends pas bien.</td><td>I can't hear well.</td></tr>
<tr><td>On a été coupés.</td><td>We got cut off.</td></tr>
</table>
<h3>Email formulas</h3>
<table class="vocab-table">
<tr><td>Objet :</td><td>Subject:</td></tr>
<tr><td>Madame, Monsieur,</td><td>Dear Sir/Madam,</td></tr>
<tr><td>Je me permets de vous contacter…</td><td>I'm writing to you regarding…</td></tr>
<tr><td>Suite à notre conversation…</td><td>Following our conversation…</td></tr>
<tr><td>Dans l'attente de votre réponse,</td><td>Awaiting your reply,</td></tr>
<tr><td>Cordialement,</td><td>Kind regards,</td></tr>
</table>
<div class="tip-box"><strong>💡 Formal emails:</strong> French professional emails are more formal than English. Start with "Madame, Monsieur," and end with "Cordialement," or "Bien cordialement,".</div>
<div class="example-box">— Allô, bonjour. Je voudrais parler à Madame Dupont, s'il vous plaît. (Hello, I'd like to speak to Madame Dupont.)<br>— C'est de la part de qui? (Who's calling?)<br>— C'est Paul Martin. (It's Paul Martin.)</div>`,
    quiz:[
      {q:'Comment répond-on au téléphone en français ?', q_en:'How do you answer the phone in French?', opts:['Bonjour !','Allô ?','Salut !','Oui ?'], ans:1, exp:'« Allô » ne s\'emploie qu\'au téléphone, jamais pour saluer quelqu\'un en face.', exp_en:'« Allô » is only used on the phone, never to greet someone face to face.', exp_zh:'« Allô » 只用于接电话，绝不用于当面打招呼。'},
      {q:'"Ne quittez pas" signifie…', q_en:'What does "Ne quittez pas" mean?', opts:['Goodbye','Please hold','Call back later','Speak louder'], ans:1, exp:'« Ne quittez pas » veut dire « restez en ligne ». Littéralement : ne raccrochez pas.', exp_en:'« Ne quittez pas » means « stay on the line ». Literally: do not hang up.', exp_zh:'« Ne quittez pas » 意思是请稍等、别挂断。字面意思是「别离开」。'},
      {q:'Comment commence-t-on un email formel ?', q_en:'How do you begin a formal email in French?', opts:['Salut,','Bonjour !','Madame, Monsieur,','Coucou,'], ans:2, exp:'Quand on ignore le destinataire, on écrit « Madame, Monsieur, ». Si on connaît le nom : « Madame Dupont, ».', exp_en:'When you do not know the recipient, write « Madame, Monsieur, ». If you know the name: « Madame Dupont, ».', exp_zh:'不知道收件人时写 « Madame, Monsieur, »。知道姓名则写 « Madame Dupont, »。'},
      {q:'"C\'est de la part de qui ?" signifie…', q_en:'What does "C\'est de la part de qui?" mean?', opts:['Who is it for?','Who\'s calling?','What time is it?','Can you speak slower?'], ans:1, exp:'« C\'est de la part de qui ? » demande l\'identité de l\'appelant. Réponse type : « C\'est Marc, de la part de la société X ».', exp_en:'« C\'est de la part de qui ? » asks who is calling. Typical answer: « C\'est Marc, de la part de la société X ».', exp_zh:'« C\'est de la part de qui ? » 是问对方是谁。典型回答：« C\'est Marc, de la part de la société X »。'},
      {q:'Quelle formule de fin d\'email est courante en France ?', q_en:'Which closing formula is most common in French emails?', opts:['Bisous,','Bye,','Cordialement,','À bientôt,'], ans:2, exp:'« Cordialement » est la formule neutre par excellence. Plus chaleureux : « Bien à vous ». Très formel : « Je vous prie d\'agréer… ».', exp_en:'« Cordialement » is the neutral sign-off par excellence. Warmer: « Bien à vous ». Very formal: « Je vous prie d\'agréer… ».', exp_zh:'« Cordialement » 是最典型的中性结尾。更亲切：« Bien à vous »。非常正式：« Je vous prie d\'agréer… »。'},
    ]
  },

  /* ─── 31 ─── */
  {
    id:31, level:'intermediate',
    title:'Faire des achats', title_en:'Shopping',
    desc:'Magasins, paiement et soldes', desc_en:'Shops, payment and sales',
    content:`<h2>🛍️ Faire des achats</h2>
<p>Que ce soit dans un magasin, un marché ou en ligne, le vocabulaire des courses est indispensable.</p>
<h3>Dans le magasin</h3>
<table class="vocab-table">
<tr><td>Vous avez… en stock ?</td><td>Do you have… in stock?</td></tr>
<tr><td>Je cherche…</td><td>I'm looking for…</td></tr>
<tr><td>Je fais du M / L / XL.</td><td>I'm a M / L / XL.</td></tr>
<tr><td>C'est combien ?</td><td>How much is it?</td></tr>
<tr><td>C'est trop cher.</td><td>It's too expensive.</td></tr>
<tr><td>Avez-vous quelque chose de moins cher ?</td><td>Do you have something cheaper?</td></tr>
<tr><td>Je vais le/la prendre.</td><td>I'll take it.</td></tr>
</table>
<h3>Payer</h3>
<table class="vocab-table">
<tr><td>payer en espèces</td><td>to pay cash</td></tr>
<tr><td>payer par carte (bleue)</td><td>to pay by card</td></tr>
<tr><td>le reçu / le ticket de caisse</td><td>receipt</td></tr>
<tr><td>le remboursement</td><td>refund</td></tr>
<tr><td>l'échange</td><td>exchange</td></tr>
</table>
<h3>Les promotions</h3>
<table class="vocab-table">
<tr><td>les soldes</td><td>sales (January & July in France)</td></tr>
<tr><td>une promotion / une promo</td><td>a promotion / deal</td></tr>
<tr><td>la réduction / la remise</td><td>discount</td></tr>
<tr><td>deux pour le prix d'un</td><td>two for the price of one</td></tr>
<tr><td>gratuit</td><td>free</td></tr>
</table>
<div class="tip-box"><strong>💡 Les soldes en France :</strong> Les soldes ont lieu 2 fois par an — <strong>janvier</strong> et <strong>juillet</strong>. C'est réglementé par la loi. C'est le meilleur moment pour faire de bonnes affaires !</div>
<div class="example-box">— Bonjour, je cherche une veste en taille M. (Hello, I'm looking for a jacket in size M.)<br>— Voilà, elle est en promotion à 49€ au lieu de 80€. (It's on promotion at €49 instead of €80.)</div>`,
    content_en:`<h2>🛍️ Shopping</h2>
<p>Whether in a shop, market, or online, shopping vocabulary is indispensable.</p>
<h3>In the shop</h3>
<table class="vocab-table">
<tr><td>Vous avez… en stock ?</td><td>Do you have… in stock?</td></tr>
<tr><td>Je cherche…</td><td>I'm looking for…</td></tr>
<tr><td>Je fais du M / L / XL.</td><td>I'm a M / L / XL.</td></tr>
<tr><td>C'est combien ?</td><td>How much is it?</td></tr>
<tr><td>C'est trop cher.</td><td>It's too expensive.</td></tr>
<tr><td>Avez-vous quelque chose de moins cher ?</td><td>Do you have something cheaper?</td></tr>
<tr><td>Je vais le/la prendre.</td><td>I'll take it.</td></tr>
</table>
<h3>Paying</h3>
<table class="vocab-table">
<tr><td>payer en espèces</td><td>to pay cash</td></tr>
<tr><td>payer par carte (bleue)</td><td>to pay by card</td></tr>
<tr><td>le reçu / le ticket de caisse</td><td>receipt</td></tr>
<tr><td>le remboursement</td><td>refund</td></tr>
<tr><td>l'échange</td><td>exchange</td></tr>
</table>
<h3>Promotions</h3>
<table class="vocab-table">
<tr><td>les soldes</td><td>sales (January & July in France)</td></tr>
<tr><td>une promotion / une promo</td><td>a deal / promotion</td></tr>
<tr><td>la réduction / la remise</td><td>discount</td></tr>
<tr><td>deux pour le prix d'un</td><td>two for the price of one</td></tr>
<tr><td>gratuit</td><td>free</td></tr>
</table>
<div class="tip-box"><strong>💡 Sales in France:</strong> The sales (soldes) happen twice a year — <strong>January</strong> and <strong>July</strong>. They're regulated by law. The best time to get a bargain!</div>
<div class="example-box">— Bonjour, je cherche une veste en taille M. (Hello, I'm looking for a jacket in size M.)<br>— Voilà, elle est en promotion à 49€ au lieu de 80€. (It's on sale at €49 instead of €80.)</div>`,
    quiz:[
      {q:'Comment demander le prix d\'un article ?', q_en:'How do you ask the price of an item?', opts:['C\'est quoi ?','C\'est combien ?','Vous avez ?','Je cherche.'], ans:1, exp:'« C\'est combien ? » est la forme orale courante. Plus soutenu : « Combien cela coûte-t-il ? » ou « Quel est le prix ? ».', exp_en:'« C\'est combien ? » is the everyday spoken form. More formal: « Combien cela coûte-t-il ? » or « Quel est le prix ? ».', exp_zh:'« C\'est combien ? » 是日常口语说法。更正式：« Combien cela coûte-t-il ? » 或 « Quel est le prix ? »。'},
      {q:'"Payer en espèces" signifie…', q_en:'"Payer en espèces" means…', opts:['to pay by card','to pay cash','to pay later','to pay online'], opts_zh:['刷卡支付','现金支付','延后支付','在线支付'], ans:1, exp:'Payer en espèces, c\'est payer en billets et en pièces. Les autres moyens : par carte, par chèque, par virement.', exp_en:'Payer en espèces means paying with notes and coins. Other means: par carte, par chèque, par virement.', exp_zh:'Payer en espèces = 付现金（纸币和硬币）。其他方式：par carte（刷卡）、par chèque（支票）、par virement（转账）。'},
      {q:'Quand ont lieu les soldes en France ?', q_en:'When do the sales take place in France?', opts:['March and October','April and December','January and July','June and November'], opts_zh:['3月和10月','4月和12月','1月和7月','6月和11月'], ans:2, exp:'Les soldes sont encadrés par la loi en France : deux périodes de quatre semaines, l\'une en janvier, l\'autre en été.', exp_en:'Sales are regulated by law in France: two four-week periods, one in January, one in summer.', exp_zh:'法国的打折季受法律规定：每年两次，各四周，一次在一月，一次在夏季。'},
      {q:'"Le remboursement" signifie…', q_en:'"Le remboursement" means…', opts:['exchange','receipt','refund','discount'], opts_zh:['换货','收据','退款','折扣'], ans:2, exp:'Le remboursement, c\'est récupérer son argent. « L\'échange » consiste à repartir avec un autre article, « l\'avoir » avec un crédit en magasin.', exp_en:'Le remboursement means getting your money back. « L\'échange » means leaving with a different item, « l\'avoir » with a store credit.', exp_zh:'Le remboursement 是退款。« L\'échange » 是换货，« l\'avoir » 是商店代金券。'},
      {q:'Comment dit-on "I\'m a size M" en français ?', q_en:'How do you say "I\'m a size M" in French?', opts:['Je cherche du M.','Je fais du M.','J\'ai du M.','J\'achète du M.'], ans:1, exp:'Pour les tailles, on emploie « faire du » : je fais du 38, je fais du M. Pour les chaussures aussi : je fais du 42.', exp_en:'For sizes, use « faire du »: je fais du 38, je fais du M. Same for shoes: je fais du 42.', exp_zh:'说尺码用 « faire du »：je fais du 38, je fais du M。鞋码也一样：je fais du 42。'},
    ]
  },

  /* ─── 32 ─── */
  {
    id:32, level:'intermediate',
    title:'Expressions idiomatiques', title_en:'Idiomatic Expressions',
    desc:'Les expressions imagées du français quotidien', desc_en:'Figurative expressions in everyday French',
    content:`<h2>💬 Expressions idiomatiques</h2>
<p>Les expressions idiomatiques donnent vie et naturel à votre français ! Ne les traduisez jamais mot à mot.</p>
<h3>Humeur et état</h3>
<table class="vocab-table">
<tr><td>avoir le cafard</td><td>to feel down / blue (lit: have the cockroach)</td></tr>
<tr><td>avoir le coup de foudre</td><td>love at first sight (lit: lightning strike)</td></tr>
<tr><td>être aux anges</td><td>to be over the moon (lit: be with the angels)</td></tr>
<tr><td>tomber dans les pommes</td><td>to faint (lit: fall in the apples)</td></tr>
</table>
<h3>Situations sociales</h3>
<table class="vocab-table">
<tr><td>poser un lapin à qqn</td><td>to stand someone up (lit: put a rabbit)</td></tr>
<tr><td>mettre les pieds dans le plat</td><td>to put your foot in it</td></tr>
<tr><td>casser les pieds à qqn</td><td>to annoy someone (lit: break the feet)</td></tr>
<tr><td>se creuser la tête</td><td>to rack your brain</td></tr>
</table>
<h3>Autres expressions courantes</h3>
<table class="vocab-table">
<tr><td>il pleut des cordes</td><td>it's raining cats and dogs (lit: ropes)</td></tr>
<tr><td>c'est du gâteau</td><td>it's a piece of cake (lit: it's cake)</td></tr>
<tr><td>coûter les yeux de la tête</td><td>to cost an arm and a leg (lit: the eyes of the head)</td></tr>
<tr><td>en avoir marre</td><td>to be fed up</td></tr>
<tr><td>ne pas tourner autour du pot</td><td>to get straight to the point</td></tr>
<tr><td>ça coule de source</td><td>it goes without saying (lit: it flows from the source)</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Apprenez ces expressions comme des unités de sens entières. Avoir le "cafard" (cockroach) n'a rien à voir avec les blattes — c'est purement figuratif !</div>
<div class="example-box">J'ai le cafard ce matin, il pleut des cordes. (I'm feeling down, it's raining cats and dogs.)<br>Il m'a posé un lapin — il est vraiment casse-pieds ! (He stood me up — he's so annoying!)</div>`,
    content_en:`<h2>💬 Idiomatic Expressions</h2>
<p>Idiomatic expressions bring your French to life! Never translate them word for word.</p>
<h3>Mood and state</h3>
<table class="vocab-table">
<tr><td>avoir le cafard</td><td>to feel down / blue (lit: have the cockroach)</td></tr>
<tr><td>avoir le coup de foudre</td><td>love at first sight (lit: lightning strike)</td></tr>
<tr><td>être aux anges</td><td>to be over the moon (lit: be with the angels)</td></tr>
<tr><td>tomber dans les pommes</td><td>to faint (lit: fall in the apples)</td></tr>
</table>
<h3>Social situations</h3>
<table class="vocab-table">
<tr><td>poser un lapin à qqn</td><td>to stand someone up (lit: put a rabbit)</td></tr>
<tr><td>mettre les pieds dans le plat</td><td>to put your foot in it</td></tr>
<tr><td>casser les pieds à qqn</td><td>to annoy someone (lit: break the feet)</td></tr>
<tr><td>se creuser la tête</td><td>to rack your brain</td></tr>
</table>
<h3>Other common expressions</h3>
<table class="vocab-table">
<tr><td>il pleut des cordes</td><td>it's raining cats and dogs (lit: ropes)</td></tr>
<tr><td>c'est du gâteau</td><td>it's a piece of cake (lit: it's cake)</td></tr>
<tr><td>coûter les yeux de la tête</td><td>to cost an arm and a leg (lit: the eyes of the head)</td></tr>
<tr><td>en avoir marre</td><td>to be fed up</td></tr>
<tr><td>ne pas tourner autour du pot</td><td>to get straight to the point</td></tr>
<tr><td>ça coule de source</td><td>it goes without saying</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Learn these as complete units of meaning. Avoir le "cafard" has nothing to do with cockroaches in real life — it's purely figurative!</div>
<div class="example-box">J'ai le cafard ce matin, il pleut des cordes. (I'm feeling down, it's raining cats and dogs.)<br>Il m'a posé un lapin — il est vraiment casse-pieds! (He stood me up — he's so annoying!)</div>`,
    quiz:[
      {q:'"Avoir le cafard" signifie…', q_en:'"Avoir le cafard" means…', opts:['to have a cold','to feel down/blue','to be happy','to be tired'], opts_zh:['感冒了','感到沮丧/忧郁','感到开心','感到疲惫'], ans:1, exp:'Avoir le cafard, c\'est être déprimé. Le cafard est l\'insecte : l\'image est celle d\'une pensée noire qui vous ronge.', exp_en:'Avoir le cafard means to be down. Le cafard is the cockroach — the image is of a dark thought gnawing at you.', exp_zh:'Avoir le cafard 意思是情绪低落。cafard 是蟑螂，形象上指一种啃噬人的阴郁念头。'},
      {q:'"Il pleut des cordes" signifie…', q_en:'What does "il pleut des cordes" mean?', opts:['It\'s sunny','It\'s foggy','It\'s raining heavily','It\'s snowing'], ans:2, exp:'Il pleut des cordes : la pluie tombe si dru qu\'elle semble former des cordes. Variantes : il pleut à verse, il pleut des hallebardes.', exp_en:'Il pleut des cordes: the rain falls so hard it seems to form ropes. Variants: il pleut à verse, il pleut des hallebardes.', exp_zh:'Il pleut des cordes：雨大得像绳子一样落下。同义说法：il pleut à verse、il pleut des hallebardes。'},
      {q:'"C\'est du gâteau !" exprime…', q_en:'"C\'est du gâteau!" expresses…', opts:['I\'m hungry','It\'s delicious','It\'s easy','It\'s expensive'], ans:2, exp:'« C\'est du gâteau » signifie que c\'est facile, exactement comme l\'anglais « a piece of cake ». Expression proche : « c\'est dans la poche ».', exp_en:'« C\'est du gâteau » means it is easy, exactly like English « a piece of cake ». A close expression: « c\'est dans la poche ».', exp_zh:'« C\'est du gâteau » = 很容易，与英语 a piece of cake 完全对应。类似说法：« c\'est dans la poche »。'},
      {q:'"Poser un lapin à quelqu\'un" signifie…', q_en:'"Poser un lapin à quelqu\'un" means…', opts:['to give someone a gift','to stand someone up','to help someone','to trick someone'], ans:1, exp:'Poser un lapin, c\'est ne pas venir à un rendez-vous sans prévenir. L\'origine du lapin reste incertaine.', exp_en:'Poser un lapin means failing to turn up to a meeting without warning. The origin of the rabbit remains unclear.', exp_zh:'Poser un lapin = 不打招呼就爽约。为什么用「兔子」，来源已不可考。'},
      {q:'"Avoir le coup de foudre" signifie…', q_en:'"Avoir le coup de foudre" means…', opts:['to be afraid','to be angry','love at first sight','to be struck by lightning'], ans:2, exp:'Le coup de foudre, c\'est le coup de tonnerre amoureux : tomber amoureux instantanément.', exp_en:'Le coup de foudre is the thunderbolt of love: falling in love instantly.', exp_zh:'Le coup de foudre 字面是「雷击」，指一见钟情。'},
    ]
  },

  /* ─── 33 ─── */
  {
    id:33, level:'intermediate',
    title:'Les faux amis', title_en:'False Friends',
    desc:'Les mots qui ressemblent à l\'anglais mais sont différents', desc_en:'Words that look like English but mean something different',
    content:`<h2>⚠️ Les faux amis</h2>
<p>Les "faux amis" sont des mots français qui ressemblent à des mots anglais mais ont un sens différent. Attention !</p>
<h3>Faux amis courants</h3>
<table class="vocab-table">
<tr><td>actuellement</td><td>currently (≠ actually → en réalité)</td></tr>
<tr><td>librairie</td><td>bookshop (≠ library → bibliothèque)</td></tr>
<tr><td>sensible</td><td>sensitive (≠ sensible → raisonnable)</td></tr>
<tr><td>large</td><td>wide / broad (≠ large → grand / gros)</td></tr>
<tr><td>chance</td><td>luck (≠ chance as opportunity → occasion)</td></tr>
<tr><td>raisin</td><td>grape (≠ raisin → raisin sec)</td></tr>
<tr><td>collège</td><td>middle school age 11-15 (≠ college → université)</td></tr>
<tr><td>journée</td><td>daytime / the day (≠ journey → voyage)</td></tr>
</table>
<h3>Autres faux amis importants</h3>
<table class="vocab-table">
<tr><td>sympathique</td><td>nice / friendly (≠ sympathetic → compatissant)</td></tr>
<tr><td>déception</td><td>disappointment (≠ deception → tromperie)</td></tr>
<tr><td>assister à</td><td>to attend (≠ to assist → aider)</td></tr>
<tr><td>blesser</td><td>to injure / hurt (≠ to bless → bénir)</td></tr>
<tr><td>rester</td><td>to stay / remain (≠ to rest → se reposer)</td></tr>
<tr><td>éventuellement</td><td>possibly (≠ eventually → finalement)</td></tr>
</table>
<h3>Exemples pour éviter les erreurs</h3>
<table class="vocab-table">
<tr><td>En réalité… (= actually)</td><td>pas "actuellement"</td></tr>
<tr><td>la bibliothèque (= library)</td><td>pas "la librairie"</td></tr>
<tr><td>raisonnable (= sensible)</td><td>pas "sensible"</td></tr>
<tr><td>raisin sec (= raisin)</td><td>pas "raisin"</td></tr>
</table>
<div class="tip-box"><strong>💡 Conseil :</strong> Quand vous voyez un mot français qui ressemble à un mot anglais, ne supposez pas qu'ils ont le même sens ! Vérifiez toujours dans un dictionnaire.</div>
<div class="example-box">❌ Je vais à la librairie pour emprunter un livre.<br>✓ Je vais à la <strong>bibliothèque</strong> pour emprunter un livre. (I'm going to the library to borrow a book.)<br>❌ Actuellement, je suis surpris.<br>✓ <strong>En réalité</strong>, je suis surpris. (Actually, I'm surprised.)</div>`,
    content_en:`<h2>⚠️ False Friends (Faux Amis)</h2>
<p>"False friends" are French words that look like English words but have a different meaning. Be careful!</p>
<h3>Common false friends</h3>
<table class="vocab-table">
<tr><td>actuellement</td><td>currently (≠ actually → en réalité)</td></tr>
<tr><td>librairie</td><td>bookshop (≠ library → bibliothèque)</td></tr>
<tr><td>sensible</td><td>sensitive (≠ sensible → raisonnable)</td></tr>
<tr><td>large</td><td>wide / broad (≠ large → grand / gros)</td></tr>
<tr><td>chance</td><td>luck (≠ chance as opportunity → occasion)</td></tr>
<tr><td>raisin</td><td>grape (≠ raisin → raisin sec)</td></tr>
<tr><td>collège</td><td>middle school age 11-15 (≠ college → université)</td></tr>
<tr><td>journée</td><td>daytime / the day (≠ journey → voyage)</td></tr>
</table>
<h3>More important false friends</h3>
<table class="vocab-table">
<tr><td>sympathique</td><td>nice / friendly (≠ sympathetic → compatissant)</td></tr>
<tr><td>déception</td><td>disappointment (≠ deception → tromperie)</td></tr>
<tr><td>assister à</td><td>to attend (≠ to assist → aider)</td></tr>
<tr><td>blesser</td><td>to injure / hurt (≠ to bless → bénir)</td></tr>
<tr><td>rester</td><td>to stay / remain (≠ to rest → se reposer)</td></tr>
<tr><td>éventuellement</td><td>possibly (≠ eventually → finalement)</td></tr>
</table>
<h3>How to avoid mistakes</h3>
<table class="vocab-table">
<tr><td>En réalité… (= actually)</td><td>not "actuellement"</td></tr>
<tr><td>la bibliothèque (= library)</td><td>not "la librairie"</td></tr>
<tr><td>raisonnable (= sensible)</td><td>not "sensible"</td></tr>
<tr><td>raisin sec (= raisin)</td><td>not "raisin"</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> When you see a French word that looks like an English word, don't assume they mean the same thing! Always check in a dictionary.</div>
<div class="example-box">❌ Je vais à la librairie pour emprunter un livre.<br>✓ Je vais à la <strong>bibliothèque</strong> pour emprunter un livre. (I'm going to the library to borrow a book.)<br>❌ Actuellement, je suis surpris.<br>✓ <strong>En réalité</strong>, je suis surpris. (Actually, I'm surprised.)</div>`,
    quiz:[
      {q:'"Actuellement" en français signifie…', q_en:'What does "actuellement" mean in French?', opts:['actually','currently','recently','actively'], ans:1, exp:'« Actuellement » signifie en ce moment, et non « actually ». Pour « actually », dites « en fait » ou « en réalité ».', exp_en:'« Actuellement » means at the moment, not « actually ». For « actually », say « en fait » or « en réalité ».', exp_zh:'« Actuellement » = 目前、现在，不是英语的 actually。表达 actually 要用 « en fait » 或 « en réalité »。'},
      {q:'"La librairie" est…', q_en:'"La librairie" is…', opts:['a library','a bookshop','a newsagent','a school'], ans:1, exp:'La librairie vend des livres, la bibliothèque les prête. C\'est exactement l\'inverse de l\'anglais « library ».', exp_en:'La librairie sells books, la bibliothèque lends them. It is exactly the reverse of English « library ».', exp_zh:'La librairie 是书店（卖书），la bibliothèque 是图书馆（借书）。与英语 library 正好相反。'},
      {q:'Le vrai sens de "sensible" en français est…', q_en:'The real meaning of "sensible" in French is…', opts:['sensible / reasonable','sensitive','noticeable','logical'], ans:1, exp:'« Sensible » en français veut dire sensitive. Pour l\'anglais « sensible », dites « raisonnable » ou « sensé ».', exp_en:'« Sensible » in French means sensitive. For English « sensible », say « raisonnable » or « sensé ».', exp_zh:'法语 « sensible » = 敏感的。英语的 sensible（明智的）要说 « raisonnable » 或 « sensé »。'},
      {q:'Comment dit-on "grape" en français ?', q_en:'How do you say "grape" in French?', opts:['raisin sec','citron','raisin','pomme'], ans:2, exp:'Le raisin est le fruit frais ; le raisin sec est ce que l\'anglais appelle « raisin ». Un piège classique au marché.', exp_en:'Le raisin is the fresh fruit; le raisin sec is what English calls a « raisin ». A classic trap at the market.', exp_zh:'法语 raisin = 葡萄（新鲜的）；英语的 raisin（葡萄干）在法语里是 « le raisin sec »。这是市场上的经典陷阱。'},
      {q:'"Assister à un concert" signifie…', q_en:'"Assister à un concert" means…', opts:['to help at a concert','to assist at a concert','to attend a concert','to perform at a concert'], ans:2, exp:'« Assister à » signifie être présent, et non aider. Pour l\'anglais « to assist », dites « aider ».', exp_en:'« Assister à » means to be present at, not to assist. For English « to assist », say « aider ».', exp_zh:'« Assister à » = 出席、参加，不是「协助」。英语的 to assist 要用 « aider »。'},
    ]
  },

  /* ─── 34 ─── */
  {
    id:34, level:'intermediate',
    title:'La culture française', title_en:'French Culture',
    desc:'Comprendre les codes culturels de la France', desc_en:'Understanding French cultural codes',
    content:`<h2>🗼 La culture française</h2>
<p>Comprendre la culture française vous aidera à mieux vous intégrer et à parler naturellement.</p>
<h3>Les salutations : la bise</h3>
<table class="vocab-table">
<tr><td>la bise</td><td>greeting kiss on the cheek(s)</td></tr>
<tr><td>Nombre de bises</td><td>1 à 4 selon la région ! Paris : souvent 2</td></tr>
<tr><td>Quand ?</td><td>Entre amis et famille — généralement pas au bureau</td></tr>
</table>
<h3>L'importance des repas</h3>
<table class="vocab-table">
<tr><td>Le déjeuner</td><td>Principal repas (12h–14h), souvent 1h minimum</td></tr>
<tr><td>L'apéro</td><td>Pre-dinner drinks & snacks (très convivial !)</td></tr>
<tr><td>La gastronomie</td><td>Patrimoine culturel immatériel UNESCO depuis 2010</td></tr>
<tr><td>La baguette</td><td>Symbole national, achetée fraîche chaque jour</td></tr>
</table>
<h3>Jours fériés importants</h3>
<table class="vocab-table">
<tr><td>Le 14 juillet</td><td>Fête nationale — Bastille Day (défilé + feux d'artifice)</td></tr>
<tr><td>Le 1er mai</td><td>Fête du Travail — Labour Day</td></tr>
<tr><td>Noël (25 déc.)</td><td>Christmas</td></tr>
<tr><td>L'Assomption (15 août)</td><td>Assumption of Mary — jour chômé</td></tr>
</table>
<h3>Éducation et société</h3>
<table class="vocab-table">
<tr><td>Le baccalauréat / bac</td><td>End of secondary school exam (age ~18)</td></tr>
<tr><td>Les grandes écoles</td><td>Elite higher education institutions</td></tr>
<tr><td>La laïcité</td><td>Secularism — principle of the French Republic</td></tr>
<tr><td>Victor Hugo / Marie Curie / Molière</td><td>Personnalités françaises célèbres</td></tr>
</table>
<div class="tip-box"><strong>💡 La politesse :</strong> Toujours dire "Bonjour" en entrant dans un magasin ou une salle d'attente. Dire "Merci, au revoir" en partant. Les Français sont formels avec les inconnus — utilisez "vous" par défaut !</div>
<div class="example-box">Chaque 14 juillet, il y a un défilé militaire sur les Champs-Élysées et des feux d'artifice à la tour Eiffel. (Every 14th July, there's a military parade and fireworks at the Eiffel Tower.)</div>`,
    content_en:`<h2>🗼 French Culture</h2>
<p>Understanding French culture will help you integrate better and speak more naturally.</p>
<h3>Greetings: la bise</h3>
<table class="vocab-table">
<tr><td>la bise</td><td>greeting kiss on the cheek(s)</td></tr>
<tr><td>Number of kisses</td><td>1 to 4 depending on the region! Paris: usually 2</td></tr>
<tr><td>When?</td><td>Between friends and family — generally not at the office</td></tr>
</table>
<h3>The importance of meals</h3>
<table class="vocab-table">
<tr><td>Le déjeuner</td><td>Main meal (12–2pm), often at least 1 hour</td></tr>
<tr><td>L'apéro</td><td>Pre-dinner drinks & snacks (very convivial!)</td></tr>
<tr><td>La gastronomie</td><td>UNESCO cultural heritage since 2010</td></tr>
<tr><td>La baguette</td><td>National symbol, bought fresh every day</td></tr>
</table>
<h3>Important public holidays</h3>
<table class="vocab-table">
<tr><td>Le 14 juillet</td><td>National Day — Bastille Day (parade + fireworks)</td></tr>
<tr><td>Le 1er mai</td><td>Labour Day</td></tr>
<tr><td>Noël (25 Dec.)</td><td>Christmas</td></tr>
<tr><td>L'Assomption (15 Aug.)</td><td>Assumption of Mary — public holiday</td></tr>
</table>
<h3>Education and society</h3>
<table class="vocab-table">
<tr><td>Le baccalauréat / bac</td><td>End of secondary school exam (age ~18)</td></tr>
<tr><td>Les grandes écoles</td><td>Elite higher education institutions</td></tr>
<tr><td>La laïcité</td><td>Secularism — principle of the French Republic</td></tr>
<tr><td>Victor Hugo / Marie Curie / Molière</td><td>Famous French figures</td></tr>
</table>
<div class="tip-box"><strong>💡 Politeness:</strong> Always say "Bonjour" when entering a shop or waiting room. Say "Merci, au revoir" when leaving. French people are formal with strangers — use "vous" by default!</div>
<div class="example-box">Every 14th July, there's a military parade on the Champs-Élysées and fireworks at the Eiffel Tower. (Chaque 14 juillet, il y a un défilé militaire sur les Champs-Élysées.)</div>`,
    quiz:[
      {q:'Qu\'est-ce que "la bise" ?', q_en:'What is "la bise"?', opts:['a French kiss','a greeting kiss on the cheeks','a handshake','a hug'], ans:1, exp:'La bise est le salut par un baiser sur la joue. Le nombre varie selon les régions : le plus souvent deux, parfois trois ou quatre.', exp_en:'La bise is the greeting kiss on the cheek. The number varies by region: most often two, sometimes three or four.', exp_zh:'La bise 是贴面吻的问候方式。次数因地区而异：通常两下，有时三下或四下。'},
      {q:'Quelle est la fête nationale française ?', q_en:'What is the French national holiday?', opts:['Le 1er mai','Le 25 décembre','Le 14 juillet','Le 11 novembre'], ans:2, exp:'Le 14 juillet commémore la prise de la Bastille en 1789. En français on dit « la fête nationale », jamais « Bastille Day ».', exp_en:'14 July commemorates the storming of the Bastille in 1789. In French you say « la fête nationale », never « Bastille Day ».', exp_zh:'7月14日纪念1789年攻占巴士底狱。法语说 « la fête nationale »，从不说 Bastille Day。'},
      {q:'Qu\'est-ce que "le baccalauréat" ?', q_en:'What is "le baccalauréat"?', opts:['A university degree','An end of secondary school exam','An entrance exam for grandes écoles','A professional certification'], ans:1, exp:'Le baccalauréat, ou « le bac », clôt le lycée et ouvre l\'accès à l\'université. « Passer le bac » veut dire le subir, « avoir le bac » le réussir.', exp_en:'Le baccalauréat, or « le bac », ends secondary school and opens access to university. « Passer le bac » means to sit it, « avoir le bac » to pass it.', exp_zh:'Le baccalauréat（简称 le bac）是高中毕业会考，通过后可进入大学。« Passer le bac » 是参加考试，« avoir le bac » 才是通过。'},
      {q:'"La laïcité" représente…', q_en:'"La laïcité" represents…', opts:['monarchy','secularism','nationalism','the church'], ans:1, exp:'La laïcité sépare l\'État et les religions. C\'est un principe inscrit dans le droit français depuis la loi de 1905.', exp_en:'La laïcité separates the state from religion. It has been a principle of French law since the 1905 act.', exp_zh:'La laïcité 指政教分离。这是法国自1905年法律以来确立的原则。'},
      {q:'Qui a écrit "Les Misérables" ?', q_en:'Who wrote "Les Misérables"?', opts:['Albert Camus','Marie Curie','Molière','Victor Hugo'], ans:3, exp:'Victor Hugo (1802-1885) a écrit Les Misérables et Notre-Dame de Paris. Il est enterré au Panthéon.', exp_en:'Victor Hugo (1802–1885) wrote Les Misérables and Notre-Dame de Paris. He is buried in the Panthéon.', exp_zh:'维克多·雨果（1802-1885）著有《悲惨世界》和《巴黎圣母院》，安葬于先贤祠。'},
    ]
  },
  /* ══ NIVEAU AVANCÉ ══ */
  {id:45,level:'advanced',title:'Le subjonctif présent',title_en:'The Present Subjunctive',
    desc:'Exprimer le doute, la volonté et les émotions.',desc_en:'Express doubt, will and emotions.',
    content:`<h2>🌀 Le subjonctif présent</h2>
<p>Le subjonctif est un mode verbal utilisé après certaines expressions de volonté, doute, émotion ou obligation.</p>
<h3>Formation</h3>
<p>Radical de la 3e personne du pluriel (ils) + terminaisons : -e, -es, -e, -ions, -iez, -ent</p>
<table class="vocab-table">
<tr><td>parler → ils parlent</td><td>que je parle, que tu parles…</td></tr>
<tr><td>finir → ils finissent</td><td>que je finisse, que tu finisses…</td></tr>
<tr><td>être (irrég.)</td><td>que je sois, que tu sois, qu'il soit…</td></tr>
<tr><td>avoir (irrég.)</td><td>que j'aie, que tu aies, qu'il ait…</td></tr>
<tr><td>aller (irrég.)</td><td>que j'aille, que tu ailles, qu'il aille…</td></tr>
</table>
<h3>Quand l'utiliser ?</h3>
<table class="vocab-table">
<tr><td>Volonté</td><td>Je veux que tu <strong>viennes</strong>.</td></tr>
<tr><td>Doute</td><td>Je doute qu'il <strong>soit</strong> là.</td></tr>
<tr><td>Émotion</td><td>Je suis content que tu <strong>aies</strong> réussi.</td></tr>
<tr><td>Obligation</td><td>Il faut que vous <strong>partiez</strong>.</td></tr>
<tr><td>Conjonctions</td><td>bien que, pour que, avant que, à moins que…</td></tr>
</table>
<h3>Attention !</h3>
<div class="tip-box"><strong>💡 Astuce :</strong> Le subjonctif nécessite toujours un sujet différent dans la subordonnée. Si même sujet → infinitif : <em>Je veux <strong>partir</strong></em> (pas "que je parte").</div>
<div class="example-box">Il est important que nous <strong>prenions</strong> soin de la planète. / Je suis ravi que vous <strong>puissiez</strong> venir.</div>`,
    content_en:`<h2>🌀 The Present Subjunctive</h2>
<p>The subjunctive is a verb mood used after expressions of will, doubt, emotion or obligation.</p>
<h3>Formation</h3>
<p>Take the ils/elles form, drop -ent, add: -e, -es, -e, -ions, -iez, -ent</p>
<table class="vocab-table">
<tr><td>parler → ils parlent</td><td>que je parle, que tu parles…</td></tr>
<tr><td>finir → ils finissent</td><td>que je finisse, que tu finisses…</td></tr>
<tr><td>être (irreg.)</td><td>que je sois, que tu sois, qu'il soit…</td></tr>
<tr><td>avoir (irreg.)</td><td>que j'aie, que tu aies, qu'il ait…</td></tr>
<tr><td>aller (irreg.)</td><td>que j'aille, que tu ailles, qu'il aille…</td></tr>
</table>
<h3>When to use it?</h3>
<table class="vocab-table">
<tr><td>Will / desire</td><td>Je veux que tu <strong>viennes</strong>. (I want you to come.)</td></tr>
<tr><td>Doubt</td><td>Je doute qu'il <strong>soit</strong> là. (I doubt he is there.)</td></tr>
<tr><td>Emotion</td><td>Je suis content que tu <strong>aies</strong> réussi. (I'm glad you succeeded.)</td></tr>
<tr><td>Obligation</td><td>Il faut que vous <strong>partiez</strong>. (You must leave.)</td></tr>
<tr><td>Conjunctions</td><td>bien que (although), pour que (so that), avant que (before)…</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Subjunctive requires a different subject in the subordinate clause. Same subject → infinitive: <em>Je veux <strong>partir</strong></em>.</div>`,
    quiz:[
      {q:'Quelle est la forme correcte du subjonctif de "aller" ?', q_en:'What is the correct subjunctive form of "aller"?', opts:['que j\'aille','que j\'alle','que j\'aile','que j\'allie'], ans:0, exp:'Aller au subjonctif est irrégulier : que j\'aille, tu ailles, il aille, nous allions, vous alliez, ils aillent.', exp_en:'Aller in the subjunctive is irregular: que j\'aille, tu ailles, il aille, nous allions, vous alliez, ils aillent.', exp_zh:'Aller 的虚拟式不规则：que j\'aille, tu ailles, il aille, nous allions, vous alliez, ils aillent。'},
      {q:'Après quelle expression utilise-t-on le subjonctif ?', q_en:'After which expression do we use the subjunctive?', opts:['Je pense que…','Il est certain que…','Il faut que…','Je sais que…'], ans:2, exp:'« Il faut que » exprime la nécessité et impose le subjonctif : il faut que tu partes, il faut que je sache.', exp_en:'« Il faut que » expresses necessity and requires the subjunctive: il faut que tu partes, il faut que je sache.', exp_zh:'« Il faut que » 表示必要性，要求用虚拟式：il faut que tu partes, il faut que je sache。'},
      {q:'Conjuguez "être" au subjonctif : "Il est dommage qu\'il… absent."', q_en:'Conjugate "être" in subjunctive: "Il est dommage qu\'il… absent."', opts:['est','soit','sera','étant'], ans:1, exp:'Être au subjonctif : que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient.', exp_en:'Être in the subjunctive: que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient.', exp_zh:'Être 的虚拟式：que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient。'},
      {q:'Pourquoi dit-on "Je veux partir" et non "Je veux que je parte" ?', q_en:'Why do we say "Je veux partir" not "Je veux que je parte"?', opts:['Le subjonctif est incorrect ici','Les deux sujets sont identiques','"Partir" est un verbe irrégulier','C\'est une exception grammaticale'], ans:1, exp:'Quand le sujet est le même dans les deux propositions, on emploie l\'infinitif : je veux partir. Sujets différents, alors subjonctif : je veux qu\'il parte.', exp_en:'When the subject is the same in both clauses, use the infinitive: je veux partir. Different subjects, then subjunctive: je veux qu\'il parte.', exp_zh:'两个分句主语相同时用不定式：je veux partir。主语不同时用虚拟式：je veux qu\'il parte。'},
      {q:'Quelle conjonction déclenche le subjonctif ?', q_en:'Which conjunction triggers the subjunctive?', opts:['parce que','puisque','bien que','pendant que'], ans:2, exp:'« Bien que » et « quoique » déclenchent le subjonctif. « Parce que » et « puisque », qui expriment une cause réelle, prennent l\'indicatif.', exp_en:'« Bien que » and « quoique » trigger the subjunctive. « Parce que » and « puisque », which express a real cause, take the indicative.', exp_zh:'« Bien que » 和 « quoique » 要求虚拟式。表示真实原因的 « parce que » 和 « puisque » 则用直陈式。'},
    ]
  },
  {id:46,level:'advanced',title:'Le conditionnel',title_en:'The Conditional',
    desc:'Politesse, hypothèses et situations imaginaires.',desc_en:'Politeness, hypotheses and imaginary situations.',
    content:`<h2>🔮 Le conditionnel</h2>
<p>Le conditionnel exprime des actions hypothétiques, des souhaits et s'utilise pour la politesse.</p>
<h3>Formation — Conditionnel présent</h3>
<p>Infinitif + terminaisons de l'imparfait : -ais, -ais, -ait, -ions, -iez, -aient</p>
<table class="vocab-table">
<tr><td>parler</td><td>je parlerais, tu parlerais, il parlerait…</td></tr>
<tr><td>finir</td><td>je finirais, tu finirais, il finirait…</td></tr>
<tr><td>être (irrég.)</td><td>je serais, tu serais, il serait…</td></tr>
<tr><td>avoir (irrég.)</td><td>j'aurais, tu aurais, il aurait…</td></tr>
<tr><td>aller (irrég.)</td><td>j'irais, tu irais, il irait…</td></tr>
</table>
<h3>Emplois</h3>
<table class="vocab-table">
<tr><td>Politesse</td><td>Je <strong>voudrais</strong> un café, s'il vous plaît.</td></tr>
<tr><td>Hypothèse (si + imparfait)</td><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td></tr>
<tr><td>Souhait</td><td>J'<strong>aimerais</strong> vivre à Paris.</td></tr>
<tr><td>Information non confirmée</td><td>Il <strong>serait</strong> malade selon les rumeurs.</td></tr>
</table>
<h3>Conditionnel passé</h3>
<p>Auxiliaire au conditionnel présent + participe passé</p>
<div class="example-box">Si j'avais étudié, j'<strong>aurais réussi</strong> l'examen. / Elle <strong>serait venue</strong> si elle avait su.</div>
<div class="tip-box"><strong>💡 Attention :</strong> Jamais "si + conditionnel" — la proposition avec "si" prend toujours l'imparfait ou le plus-que-parfait.</div>`,
    content_en:`<h2>🔮 The Conditional</h2>
<p>The conditional expresses hypothetical actions, wishes and is used for politeness.</p>
<h3>Formation — Present conditional</h3>
<p>Infinitive + imperfect endings: -ais, -ais, -ait, -ions, -iez, -aient</p>
<table class="vocab-table">
<tr><td>parler</td><td>je parlerais, tu parlerais, il parlerait…</td></tr>
<tr><td>avoir (irreg.)</td><td>j'aurais, tu aurais, il aurait…</td></tr>
<tr><td>être (irreg.)</td><td>je serais, tu serais, il serait…</td></tr>
<tr><td>aller (irreg.)</td><td>j'irais, tu irais, il irait…</td></tr>
</table>
<h3>Uses</h3>
<table class="vocab-table">
<tr><td>Politeness</td><td>Je <strong>voudrais</strong> un café. (I would like a coffee.)</td></tr>
<tr><td>Hypothesis (si + imperfect)</td><td>Si j'avais de l'argent, je <strong>voyagerais</strong>.</td></tr>
<tr><td>Wish</td><td>J'<strong>aimerais</strong> vivre à Paris.</td></tr>
<tr><td>Unconfirmed info</td><td>Il <strong>serait</strong> malade. (He is reportedly ill.)</td></tr>
</table>
<div class="tip-box"><strong>💡 Rule:</strong> Never "si + conditional" — the "si" clause always takes imperfect or pluperfect.</div>`,
    quiz:[
      {q:'Quelle est la règle pour "si" + conditionnel ?', q_en:'What is the rule for "si" + conditional?', opts:['Si + conditionnel est correct','Si prend toujours l\'imparfait','Si prend toujours le subjonctif','Si prend toujours le futur'], ans:1, exp:'Après « si », jamais de conditionnel. Si + imparfait donne un conditionnel présent : si j\'avais le temps, je viendrais.', exp_en:'After « si », never a conditional. Si + imperfect gives a present conditional: si j\'avais le temps, je viendrais.', exp_zh:'« si » 之后绝不用条件式。Si + 未完成过去时 → 现在条件式：si j\'avais le temps, je viendrais。'},
      {q:'Conjuguez "avoir" au conditionnel présent (je) :', q_en:'Conjugate "avoir" at present conditional (je):', opts:['j\'avais','j\'aurais','j\'aurai','j\'aie'], ans:1, exp:'Le conditionnel se forme sur le radical du futur avec les terminaisons de l\'imparfait : j\'aurai (futur) devient j\'aurais (conditionnel).', exp_en:'The conditional is built on the future stem with imperfect endings: j\'aurai (future) becomes j\'aurais (conditional).', exp_zh:'条件式 = 将来时词干 + 未完成过去时词尾：j\'aurai（将来）→ j\'aurais（条件式）。'},
      {q:'Comment exprimer la politesse avec "vouloir" ?', q_en:'How to express politeness with "vouloir"?', opts:['Je veux','Je voulais','Je voudrais','Je voudrai'], ans:2, exp:'Le conditionnel adoucit la demande : « je voudrais » au lieu de « je veux », « pourriez-vous » au lieu de « pouvez-vous ».', exp_en:'The conditional softens a request: « je voudrais » instead of « je veux », « pourriez-vous » instead of « pouvez-vous ».', exp_zh:'条件式让语气更委婉：用 « je voudrais » 代替 « je veux »，用 « pourriez-vous » 代替 « pouvez-vous »。'},
      {q:'Complétez : "Si elle avait su, elle… venue."', q_en:'Complete: "Si elle avait su, elle… venue."', opts:['est','sera','serait','soit'], ans:2, exp:'Venir se conjugue avec être : elle serait venue. Le participe s\'accorde avec le sujet féminin, d\'où le « e » final.', exp_en:'Venir takes être: elle serait venue. The participle agrees with the feminine subject, hence the final « e ».', exp_zh:'Venir 用 être 作助动词：elle serait venue。过去分词与阴性主语配合，所以加词尾 « e »。'},
      {q:'Le conditionnel passé se forme avec :', q_en:'The past conditional is formed with:', opts:['Futur + participe passé','Imparfait + participe passé','Auxiliaire au conditionnel + participe passé','Subjonctif + infinitif'], ans:2, exp:'Conditionnel passé = avoir ou être au conditionnel + participe passé : j\'aurais fini, elle serait partie.', exp_en:'Past conditional = avoir or être in the conditional + past participle: j\'aurais fini, elle serait partie.', exp_zh:'过去条件式 = avoir 或 être 的条件式 + 过去分词：j\'aurais fini, elle serait partie。'},
    ]
  },
  {id:47,level:'advanced',title:'Le discours indirect',title_en:'Reported Speech',
    desc:'Rapporter les paroles de quelqu\'un.',desc_en:'Report what someone said.',
    content:`<h2>💬 Le discours indirect</h2>
<p>Le discours indirect permet de rapporter les paroles de quelqu'un sans les citer directement.</p>
<h3>Transformations principales</h3>
<table class="vocab-table">
<tr><td>Discours direct</td><td>Discours indirect</td></tr>
<tr><td>"Je suis fatigué."</td><td>Il dit qu'il <strong>est</strong> fatigué.</td></tr>
<tr><td>"J'ai mangé."</td><td>Il dit qu'il <strong>avait mangé</strong>.</td></tr>
<tr><td>"Je mangerai."</td><td>Il dit qu'il <strong>mangerait</strong>.</td></tr>
<tr><td>"Mange !"</td><td>Il lui dit de <strong>manger</strong>.</td></tr>
<tr><td>"Es-tu prêt ?"</td><td>Il demande s'il <strong>est</strong> prêt.</td></tr>
</table>
<h3>Concordance des temps (verbe introducteur au passé)</h3>
<table class="vocab-table">
<tr><td>Présent → Imparfait</td><td>"Je travaille" → il disait qu'il <strong>travaillait</strong></td></tr>
<tr><td>Passé composé → Plus-que-parfait</td><td>"J'ai fini" → il disait qu'il <strong>avait fini</strong></td></tr>
<tr><td>Futur → Conditionnel</td><td>"Je viendrai" → il disait qu'il <strong>viendrait</strong></td></tr>
</table>
<h3>Changements de pronoms et expressions</h3>
<table class="vocab-table">
<tr><td>aujourd'hui → ce jour-là</td><td>ici → là</td></tr>
<tr><td>demain → le lendemain</td><td>hier → la veille</td></tr>
</table>
<div class="example-box">Elle a dit : "Je pars demain." → Elle a dit qu'elle <strong>partait le lendemain</strong>.</div>`,
    content_en:`<h2>💬 Reported Speech</h2>
<p>Reported speech allows you to report someone's words without quoting them directly.</p>
<h3>Main transformations</h3>
<table class="vocab-table">
<tr><td>Direct speech</td><td>Reported speech</td></tr>
<tr><td>"I am tired."</td><td>He says he <strong>is</strong> tired.</td></tr>
<tr><td>"I ate."</td><td>He says he <strong>had eaten</strong>.</td></tr>
<tr><td>"I will eat."</td><td>He says he <strong>would eat</strong>.</td></tr>
<tr><td>"Eat!"</td><td>He tells him <strong>to eat</strong>.</td></tr>
</table>
<h3>Tense backshift (introductory verb in past)</h3>
<table class="vocab-table">
<tr><td>Present → Imperfect</td><td>"Je travaille" → il disait qu'il <strong>travaillait</strong></td></tr>
<tr><td>Perfect → Pluperfect</td><td>"J'ai fini" → il disait qu'il <strong>avait fini</strong></td></tr>
<tr><td>Future → Conditional</td><td>"Je viendrai" → il disait qu'il <strong>viendrait</strong></td></tr>
</table>`,
    quiz:[
      {q:'Transformez : Il dit "Je suis prêt." → Il dit qu\'il…', q_en:'Transform: He says "Je suis prêt." → He says he…', opts:['est prêt','était prêt','sera prêt','soit prêt'], ans:0, exp:'Quand le verbe introducteur est au présent, le temps ne change pas : il dit « je suis prêt » devient il dit qu\'il est prêt.', exp_en:'When the introducing verb is in the present, the tense does not change: il dit « je suis prêt » becomes il dit qu\'il est prêt.', exp_zh:'当引导动词是现在时，时态不变：il dit « je suis prêt » → il dit qu\'il est prêt。'},
      {q:'Au passé : Elle a dit "Je viendrai." → Elle a dit qu\'elle…', q_en:'In past: She said "Je viendrai." → She said she…', opts:['viendrait','venait','est venue','vient'], ans:0, exp:'Verbe introducteur au passé : le futur devient conditionnel. « Je viendrai » donne elle a dit qu\'elle viendrait.', exp_en:'Introducing verb in the past: the future becomes the conditional. « Je viendrai » gives elle a dit qu\'elle viendrait.', exp_zh:'引导动词是过去时：将来时变条件式。« Je viendrai » → elle a dit qu\'elle viendrait。'},
      {q:'"Mange tes légumes !" au discours indirect :', q_en:'"Eat your vegetables!" in reported speech:', opts:['Il dit qu\'il mange','Il dit de manger','Il dit qu\'il mangeait','Il dit manges'], ans:1, exp:'L\'impératif se rend par « de » + infinitif au discours indirect : « Mange ! » devient il dit de manger.', exp_en:'The imperative becomes « de » + infinitive in reported speech: « Mange ! » becomes il dit de manger.', exp_zh:'命令式在间接引语中变为 « de » + 不定式：« Mange ! » → il dit de manger。'},
      {q:'"aujourd\'hui" devient au discours indirect :', q_en:'"aujourd\'hui" becomes in reported speech:', opts:['demain','ce jour-là','hier','maintenant'], ans:1, exp:'Les repères de temps se décalent : aujourd\'hui devient ce jour-là, hier devient la veille, demain devient le lendemain.', exp_en:'Time markers shift: aujourd\'hui becomes ce jour-là, hier becomes la veille, demain becomes le lendemain.', exp_zh:'时间标记要相应转换：aujourd\'hui → ce jour-là，hier → la veille，demain → le lendemain。'},
      {q:'Comment transformer une question en discours indirect ?', q_en:'How to transform a question into reported speech?', opts:['Avec "que"','Avec "si" ou un mot interrogatif','Avec "quand"','Avec "parce que"'], ans:1, exp:'Question fermée : on emploie « si » — il demande si tu viens. Question ouverte : on garde le mot interrogatif — il demande où tu vas.', exp_en:'Closed question: use « si » — il demande si tu viens. Open question: keep the question word — il demande où tu vas.', exp_zh:'一般疑问句用 « si »：il demande si tu viens。特殊疑问句保留疑问词：il demande où tu vas。'},
    ]
  },
  {id:48,level:'advanced',title:'Les pronoms relatifs',title_en:'Relative Pronouns',
    desc:'Qui, que, dont, où et les formes composées.',desc_en:'Qui, que, dont, où and compound forms.',
    content:`<h2>🔗 Les pronoms relatifs</h2>
<p>Les pronoms relatifs permettent de relier deux propositions en remplaçant un nom.</p>
<h3>Les pronoms simples</h3>
<table class="vocab-table">
<tr><td><strong>qui</strong></td><td>sujet</td><td>L'homme <strong>qui</strong> parle est mon père.</td></tr>
<tr><td><strong>que/qu'</strong></td><td>COD</td><td>Le livre <strong>que</strong> je lis est passionnant.</td></tr>
<tr><td><strong>dont</strong></td><td>complément avec "de"</td><td>Le sujet <strong>dont</strong> je parle est complexe.</td></tr>
<tr><td><strong>où</strong></td><td>lieu / temps</td><td>La ville <strong>où</strong> je vis est belle.</td></tr>
</table>
<h3>Les pronoms composés</h3>
<p>Utilisés après une préposition : lequel, laquelle, lesquels, lesquelles</p>
<table class="vocab-table">
<tr><td>La table <strong>sur laquelle</strong> je travaille</td><td>féminin singulier</td></tr>
<tr><td>Le stylo <strong>avec lequel</strong> j'écris</td><td>masculin singulier</td></tr>
<tr><td>Les raisons <strong>pour lesquelles</strong> je pars</td><td>féminin pluriel</td></tr>
<tr><td>Les amis <strong>auxquels</strong> je pense</td><td>à + lesquels = auxquels</td></tr>
<tr><td>Le projet <strong>duquel</strong> je parle</td><td>de + lequel = duquel</td></tr>
</table>
<div class="tip-box"><strong>💡 Dont vs. duquel :</strong> Après une préposition complexe (à côté de, en face de…) on utilise <em>duquel/de laquelle</em>, pas "dont".</div>
<div class="example-box">C'est un problème <strong>dont</strong> nous devons parler. / La chaise <strong>sur laquelle</strong> tu t'assieds est fragile.</div>`,
    content_en:`<h2>🔗 Relative Pronouns</h2>
<p>Relative pronouns link two clauses by replacing a noun.</p>
<h3>Simple pronouns</h3>
<table class="vocab-table">
<tr><td><strong>qui</strong></td><td>subject</td><td>The man <strong>who</strong> is speaking is my father.</td></tr>
<tr><td><strong>que/qu'</strong></td><td>direct object</td><td>The book <strong>that</strong> I'm reading is fascinating.</td></tr>
<tr><td><strong>dont</strong></td><td>complement with "de"</td><td>The subject <strong>of which</strong> I speak is complex.</td></tr>
<tr><td><strong>où</strong></td><td>place / time</td><td>The city <strong>where</strong> I live is beautiful.</td></tr>
</table>
<h3>Compound pronouns</h3>
<p>Used after a preposition: lequel, laquelle, lesquels, lesquelles</p>
<table class="vocab-table">
<tr><td>La table <strong>sur laquelle</strong> je travaille</td><td>the table on which I work</td></tr>
<tr><td>Les amis <strong>auxquels</strong> je pense</td><td>à + lesquels = auxquels</td></tr>
</table>`,
    quiz:[
      {q:'Choisissez le bon pronom : "La femme ___ travaille ici est médecin."', q_en:'Choose: "La femme ___ travaille ici est médecin."', opts:['que','qui','dont','où'], ans:1, exp:'« Qui » est sujet du verbe qui suit, « que » en est le complément d\'objet : la femme QUI travaille / la femme QUE je connais.', exp_en:'« Qui » is the subject of the verb that follows, « que » its object: la femme QUI travaille / la femme QUE je connais.', exp_zh:'« Qui » 是后面动词的主语，« que » 是宾语：la femme QUI travaille / la femme QUE je connais。'},
      {q:'"Le film ___ je t\'ai parlé est sorti." Quel pronom ?', q_en:'"Le film ___ je t\'ai parlé est sorti." Which pronoun?', opts:['qui','que','dont','lequel'], ans:2, exp:'Parler DE quelque chose donne « dont ». C\'est le verbe qui commande le pronom : penser À donne auquel, parler DE donne dont.', exp_en:'Parler DE something gives « dont ». The verb governs the pronoun: penser À gives auquel, parler DE gives dont.', exp_zh:'Parler DE → dont。动词决定用哪个代词：penser À → auquel，parler DE → dont。'},
      {q:'"La ville ___ j\'habite est magnifique." Quel pronom ?', q_en:'"La ville ___ j\'habite est magnifique." Which pronoun?', opts:['qui','que','dont','où'], ans:3, exp:'« Où » remplace un complément de lieu ou de temps : la ville où j\'habite, le jour où il est parti.', exp_en:'« Où » replaces a complement of place or of time: la ville où j\'habite, le jour où il est parti.', exp_zh:'« Où » 替代地点或时间补语：la ville où j\'habite, le jour où il est parti。'},
      {q:'Après une préposition, on utilise :', q_en:'After a preposition, we use:', opts:['qui','que','dont','lequel/laquelle/lesquels'], ans:3, exp:'Après une préposition, on emploie lequel et ses formes : la table sur laquelle, les amis avec lesquels.', exp_en:'After a preposition, use lequel and its forms: la table sur laquelle, les amis avec lesquels.', exp_zh:'介词之后用 lequel 及其变化形式：la table sur laquelle, les amis avec lesquels。'},
      {q:'"à + lesquels" se contracte en :', q_en:'"à + lesquels" contracts to:', opts:['ausquels','auxquels','àlesquels','desquels'], ans:1, exp:'À + lequel donne auquel, à + lesquels donne auxquels, à + lesquelles donne auxquelles. Seule « à laquelle » ne se contracte pas.', exp_en:'À + lequel gives auquel, à + lesquels gives auxquels, à + lesquelles gives auxquelles. Only « à laquelle » does not contract.', exp_zh:'À + lequel = auquel，à + lesquels = auxquels，à + lesquelles = auxquelles。只有 « à laquelle » 不缩合。'},
    ]
  },
  {id:49,level:'advanced',title:'La concordance des temps',title_en:'Sequence of Tenses',
    desc:'Maîtriser les temps dans les phrases complexes.',desc_en:'Master tenses in complex sentences.',
    content:`<h2>⏱️ La concordance des temps</h2>
<p>La concordance des temps régit le choix du temps dans la proposition subordonnée selon le temps de la principale.</p>
<h3>Propositions avec "si" (hypothèses)</h3>
<table class="vocab-table">
<tr><td>Si + présent</td><td>→ futur ou impératif</td><td>S'il fait beau, <strong>nous sortirons</strong>.</td></tr>
<tr><td>Si + imparfait</td><td>→ conditionnel présent</td><td>S'il faisait beau, <strong>nous sortirions</strong>.</td></tr>
<tr><td>Si + plus-que-parfait</td><td>→ conditionnel passé</td><td>S'il avait fait beau, <strong>nous serions sortis</strong>.</td></tr>
</table>
<h3>Dans les subordonnées (verbe principal au passé)</h3>
<table class="vocab-table">
<tr><td>Action simultanée</td><td>→ imparfait</td><td>Il a dit qu'il <strong>était</strong> fatigué.</td></tr>
<tr><td>Action antérieure</td><td>→ plus-que-parfait</td><td>Il a dit qu'il <strong>avait fini</strong>.</td></tr>
<tr><td>Action postérieure</td><td>→ conditionnel</td><td>Il a dit qu'il <strong>viendrait</strong>.</td></tr>
</table>
<h3>Temps littéraires</h3>
<table class="vocab-table">
<tr><td>Passé simple</td><td>Récit littéraire au passé : Il <strong>arriva</strong> à minuit.</td></tr>
<tr><td>Subjonctif imparfait</td><td>Littérature classique : Bien qu'il <strong>fût</strong> tard…</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Dans la vie courante, on utilise passé composé, imparfait et conditionnel. Le passé simple est réservé à l'écrit littéraire.</div>`,
    content_en:`<h2>⏱️ Sequence of Tenses</h2>
<p>The sequence of tenses governs tense choice in subordinate clauses based on the main clause tense.</p>
<h3>"Si" clauses (hypotheses)</h3>
<table class="vocab-table">
<tr><td>Si + present</td><td>→ future or imperative</td><td>If it's nice, <strong>we will go out</strong>.</td></tr>
<tr><td>Si + imperfect</td><td>→ present conditional</td><td>If it were nice, <strong>we would go out</strong>.</td></tr>
<tr><td>Si + pluperfect</td><td>→ past conditional</td><td>If it had been nice, <strong>we would have gone out</strong>.</td></tr>
</table>
<h3>In subordinate clauses (main verb in the past)</h3>
<table class="vocab-table">
<tr><td>Simultaneous action</td><td>→ imperfect</td><td>He said he <strong>was</strong> tired.</td></tr>
<tr><td>Prior action</td><td>→ pluperfect</td><td>He said he <strong>had finished</strong>.</td></tr>
<tr><td>Subsequent action</td><td>→ conditional</td><td>He said he <strong>would come</strong>.</td></tr>
</table>
<h3>Literary tenses</h3>
<table class="vocab-table">
<tr><td>Passé simple</td><td>Literary past narrative: He <strong>arrived</strong> at midnight.</td></tr>
<tr><td>Imperfect subjunctive</td><td>Classical literature: Although it <strong>were</strong> late…</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> In everyday speech, use passé composé, imperfect and conditional. The passé simple is reserved for literary writing.</div>`,
    quiz:[
      {q:'Complétez : "Si tu ___ (travailler) plus, tu réussirais."', q_en:'Complete: "Si tu ___ (travailler) plus, tu réussirais."', opts:['travailles','travaillais','travailleras','travaillerais'], ans:1, exp:'Si + imparfait dans la subordonnée, conditionnel présent dans la principale : si tu travaillais plus, tu réussirais.', exp_en:'Si + imperfect in the subordinate clause, present conditional in the main clause: si tu travaillais plus, tu réussirais.', exp_zh:'从句用 si + 未完成过去时，主句用现在条件式：si tu travaillais plus, tu réussirais。'},
      {q:'Quel temps utilise-t-on dans la principale avec "si + imparfait" ?', q_en:'What tense is used in the main clause with "si + imperfect"?', opts:['Futur simple','Conditionnel présent','Impératif','Présent'], ans:1, exp:'C\'est la deuxième structure hypothétique : si + imparfait donne un conditionnel présent. Elle exprime l\'irréel du présent.', exp_en:'This is the second hypothetical structure: si + imperfect gives a present conditional. It expresses what is contrary to present fact.', exp_zh:'这是第二类假设结构：si + 未完成过去时 → 现在条件式，表示与现在事实相反。'},
      {q:'"Il a dit qu\'il ___ fatigué." Quel temps ?', q_en:'"He said he ___ tired." Which tense?', opts:['est','était','sera','serait'], ans:1, exp:'Discours indirect au passé : le présent devient imparfait. « Je suis fatigué » donne il a dit qu\'il était fatigué.', exp_en:'Reported speech in the past: the present becomes the imperfect. « Je suis fatigué » gives il a dit qu\'il était fatigué.', exp_zh:'过去时的间接引语：现在时变未完成过去时。« Je suis fatigué » → il a dit qu\'il était fatigué。'},
      {q:'Le passé simple est principalement utilisé :', q_en:'The passé simple is mainly used:', opts:['À l\'oral courant','Dans les SMS','Dans les textes littéraires','Avec "si"'], ans:2, exp:'Le passé simple ne s\'emploie plus à l\'oral. On le rencontre dans les romans, les contes et les textes historiques.', exp_en:'The passé simple is no longer used in speech. You meet it in novels, tales and historical texts.', exp_zh:'简单过去时已不用于口语，只出现在小说、童话和历史文本中。'},
      {q:'"Si + plus-que-parfait" → la principale est au :', q_en:'"Si + pluperfect" → the main clause uses:', opts:['Futur','Conditionnel présent','Conditionnel passé','Subjonctif'], ans:2, exp:'Troisième structure hypothétique : si + plus-que-parfait donne un conditionnel passé. Elle exprime le regret : si j\'avais su, je serais venu.', exp_en:'Third hypothetical structure: si + pluperfect gives a past conditional. It expresses regret: si j\'avais su, je serais venu.', exp_zh:'第三类假设结构：si + 愈过去时 → 过去条件式，表示遗憾：si j\'avais su, je serais venu。'},
    ]
  },


  /* ─── 50 ─── */
  {
    id:50, level:'advanced',
    title:'La voix passive',title_en:'The Passive Voice',
    desc:'Transformer une phrase active en passive.',desc_en:'Transform active sentences into passive.',
    content:`<h2>🔄 La voix passive</h2>
<p>La voix passive met l'accent sur l'objet de l'action plutôt que sur son auteur.</p>
<h3>Formation</h3>
<p><strong>Sujet + être (conjugué) + participe passé + par + agent</strong></p>
<table class="vocab-table">
<tr><th>Voix active</th><th>Voix passive</th></tr>
<tr><td>Le chef prépare le repas.</td><td>Le repas <strong>est préparé</strong> par le chef.</td></tr>
<tr><td>La police a arrêté le suspect.</td><td>Le suspect <strong>a été arrêté</strong> par la police.</td></tr>
<tr><td>On construira un pont.</td><td>Un pont <strong>sera construit</strong>.</td></tr>
</table>
<h3>Accord du participe passé</h3>
<p>Le participe passé s'accorde avec le <strong>sujet</strong> de la phrase passive.</p>
<div class="example-box">Les lettres <strong>ont été écrites</strong> par Marie. / La maison <strong>sera vendue</strong> demain.</div>
<h3>Cas particuliers</h3>
<table class="vocab-table">
<tr><td>Agent omis (inconnu)</td><td>La fenêtre a été cassée.</td></tr>
<tr><td>Verbe + de</td><td>Il est <strong>respecté de</strong> tous ses collègues.</td></tr>
<tr><td>Éviter le passif</td><td>Préférer "on" : <em>On a volé la voiture</em></td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> En français parlé, on préfère souvent la tournure avec "on" plutôt que le passif complet.</div>`,
    content_en:`<h2>🔄 The Passive Voice</h2>
<p>The passive voice emphasizes the object of the action rather than its author.</p>
<h3>Formation</h3>
<p><strong>Subject + être (conjugated) + past participle + par + agent</strong></p>
<table class="vocab-table">
<tr><th>Active</th><th>Passive</th></tr>
<tr><td>Le chef prépare le repas.</td><td>Le repas <strong>est préparé</strong> par le chef.</td></tr>
<tr><td>La police a arrêté le suspect.</td><td>Le suspect <strong>a été arrêté</strong> par la police.</td></tr>
</table>
<p>The past participle agrees with the <strong>subject</strong> of the passive sentence.</p>
<div class="tip-box"><strong>💡 Tip:</strong> In spoken French, "on" constructions are often preferred: <em>On a volé la voiture</em> instead of <em>La voiture a été volée</em>.</div>`,
    quiz:[
      {q:'Quelle est la voix passive de "Le professeur corrige les copies" ?', q_en:'What is the passive form of "Le professeur corrige les copies"?', opts:['Les copies sont corrigées par le professeur','Les copies corrigent le professeur','Le professeur est corrigé par les copies','Les copies ont corrigé le professeur'], ans:0, exp:'Le COD devient sujet et le sujet devient complément d\'agent, introduit par « par ». Le participe s\'accorde avec le nouveau sujet.', exp_en:'The direct object becomes the subject and the subject becomes the agent, introduced by « par ». The participle agrees with the new subject.', exp_zh:'直接宾语变主语，原主语变为由 « par » 引出的施动补语。过去分词与新主语配合。'},
      {q:'Mettez au passé composé passif : "On a mangé le gâteau."', q_en:'Passive form of "On a mangé le gâteau":', opts:['Le gâteau était mangé','Le gâteau a été mangé','Le gâteau sera mangé','Le gâteau est mangé'], ans:1, exp:'Passif au passé composé = être au passé composé (a été) + participe passé.', exp_en:'Passive in the passé composé = être in the passé composé (a été) + past participle.', exp_zh:'复合过去时的被动 = être 的复合过去时（a été）+ 过去分词。'},
      {q:'Quel accord est correct ? "Les documents ___ signés par la directrice."', q_en:'"Les documents ___ signés par la directrice." — correct form?', opts:['a été','ont été','est','avait été'], ans:1, exp:'Les documents est masculin pluriel : ils ont été signés. Au passif, le participe s\'accorde toujours avec le sujet.', exp_en:'Les documents is masculine plural: ils ont été signés. In the passive the participle always agrees with the subject.', exp_zh:'Les documents 是阳性复数：ils ont été signés。被动语态中，过去分词永远与主语配合。'},
      {q:'Pourquoi préfère-t-on parfois "on" au passif en français parlé ?', q_en:'Why is "on" sometimes preferred over the passive in spoken French?', opts:['Le passif est incorrect en français','Le passif est réservé à l\'écrit littéraire','La tournure avec "on" est plus naturelle à l\'oral','Le passif ne peut pas exprimer le passé'], ans:2, exp:'Le français parlé préfère « on » : on a mangé le gâteau plutôt que le gâteau a été mangé. Le passif reste fréquent à l\'écrit formel.', exp_en:'Spoken French prefers « on »: on a mangé le gâteau rather than le gâteau a été mangé. The passive remains common in formal writing.', exp_zh:'法语口语更常用 « on »：说 on a mangé le gâteau，而不是 le gâteau a été mangé。被动语态在正式书面语中仍然常见。'},
      {q:'Quel préposition introduit l\'agent au passif ?', q_en:'Which preposition introduces the agent in passive sentences?', opts:['"avec"','"pour"','"par" ou "de"','"dans"'], ans:2, exp:'« Par » introduit une action (détruit par l\'incendie), « de » un état ou un sentiment (aimé de tous, couvert de neige).', exp_en:'« Par » introduces an action (détruit par l\'incendie), « de » a state or feeling (aimé de tous, couvert de neige).', exp_zh:'« Par » 引出动作（détruit par l\'incendie），« de » 引出状态或情感（aimé de tous, couvert de neige）。'},
    ]
  },

  /* ─── 51 ─── */
  {
    id:51, level:'advanced',
    title:'Le participe présent et le gérondif',title_en:'Present Participle & Gerund',
    desc:'Exprimer la simultanéité et la manière.',desc_en:'Express simultaneity and manner.',
    content:`<h2>🌿 Le participe présent et le gérondif</h2>
<h3>Le participe présent</h3>
<p>Formé sur la base de <strong>nous</strong> au présent → remplacer <em>-ons</em> par <em>-ant</em></p>
<table class="vocab-table">
<tr><td>parler → nous parlons</td><td>→ <strong>parlant</strong></td></tr>
<tr><td>finir → nous finissons</td><td>→ <strong>finissant</strong></td></tr>
<tr><td>être (irrég.)</td><td>→ <strong>étant</strong></td></tr>
<tr><td>avoir (irrég.)</td><td>→ <strong>ayant</strong></td></tr>
<tr><td>savoir (irrég.)</td><td>→ <strong>sachant</strong></td></tr>
</table>
<p>Le participe présent est <strong>invariable</strong> (ne s'accorde pas).</p>
<div class="example-box">Les étudiants <strong>parlant</strong> français ont un avantage. / <strong>Étant</strong> fatigué, il est parti tôt.</div>
<h3>Le gérondif</h3>
<p><strong>En + participe présent</strong> — exprime la simultanéité ou la manière</p>
<table class="vocab-table">
<tr><td>Simultanéité</td><td>Il écoute de la musique <strong>en travaillant</strong>.</td></tr>
<tr><td>Manière</td><td>Elle a appris le français <strong>en regardant</strong> des films.</td></tr>
<tr><td>Condition</td><td><strong>En partant</strong> tôt, tu éviteras les bouchons.</td></tr>
</table>
<div class="tip-box"><strong>💡 Différence clé :</strong> Le participe présent qualifie un nom (<em>un enfant souriant</em>), le gérondif indique comment ou quand une action se fait (<em>en souriant</em>).</div>`,
    content_en:`<h2>🌿 Present Participle & Gerund</h2>
<h3>Present Participle</h3>
<p>Formed from the <strong>nous</strong> present form → replace <em>-ons</em> with <em>-ant</em></p>
<table class="vocab-table">
<tr><td>parler → parlons</td><td>→ <strong>parlant</strong> (speaking)</td></tr>
<tr><td>finir → finissons</td><td>→ <strong>finissant</strong> (finishing)</td></tr>
<tr><td>être (irreg.)</td><td>→ <strong>étant</strong> (being)</td></tr>
<tr><td>avoir (irreg.)</td><td>→ <strong>ayant</strong> (having)</td></tr>
</table>
<p>The present participle is <strong>invariable</strong> — it never agrees with the noun.</p>
<h3>The Gerund (en + present participle)</h3>
<table class="vocab-table">
<tr><td>Simultaneous action</td><td>Il écoute de la musique <strong>en travaillant</strong>. (while working)</td></tr>
<tr><td>Manner</td><td>Elle a appris le français <strong>en regardant</strong> des films. (by watching)</td></tr>
<tr><td>Condition</td><td><strong>En partant</strong> tôt, tu éviteras les bouchons. (By leaving early…)</td></tr>
</table>
<div class="tip-box"><strong>💡 Key difference:</strong> Present participle qualifies a noun (<em>un enfant souriant</em>), the gerund tells how/when an action happens (<em>en souriant</em>).</div>`,
    quiz:[
      {q:'Quel est le participe présent de "boire" ?', q_en:'What is the present participle of "boire"?', opts:['boivant','buvant','buivant','boirant'], ans:1, exp:'Participe présent = radical du « nous » au présent + -ant : nous buvons donne buvant, nous finissons donne finissant.', exp_en:'Present participle = the « nous » present stem + -ant: nous buvons gives buvant, nous finissons gives finissant.', exp_zh:'现在分词 = 现在时 nous 形式的词干 + -ant：nous buvons → buvant，nous finissons → finissant。'},
      {q:'Complétez : "Il a réussi l\'examen ___ beaucoup."', q_en:'Complete: "He passed the exam ___ a lot."', opts:['travaillant','en travaillant','de travailler','avoir travaillé'], ans:1, exp:'Le gérondif, c\'est « en » + participe présent. Il exprime le moyen, la manière ou la simultanéité.', exp_en:'The gérondif is « en » + present participle. It expresses means, manner or simultaneity.', exp_zh:'副动词 = « en » + 现在分词，表示方式、方法或同时性。'},
      {q:'Le participe présent s\'accorde-t-il avec le nom ?', q_en:'Does the present participle agree with the noun?', opts:['Oui, toujours','Non, il est invariable','Seulement au féminin','Seulement au pluriel'], ans:1, exp:'Le participe présent employé comme verbe ne s\'accorde jamais. Attention : l\'adjectif verbal, lui, s\'accorde (une histoire amusante).', exp_en:'The present participle used as a verb never agrees. Careful: the verbal adjective does agree (une histoire amusante).', exp_zh:'作动词用的现在分词永远不变形。注意：作形容词用时要配合（une histoire amusante）。'},
      {q:'Quelle phrase utilise correctement le gérondif ?', q_en:'Which sentence correctly uses the gerund?', opts:['Elle chante en dansant','Elle en chante dansant','En elle chante dansant','Elle chantant danse'], ans:0, exp:'Le gérondif exige que les deux actions aient le même sujet : c\'est bien elle qui chante et qui danse.', exp_en:'The gérondif requires both actions to share a subject: she is the one both singing and dancing.', exp_zh:'副动词要求两个动作的主语相同：唱歌和跳舞的是同一个人。'},
      {q:'Quelle est la forme du gérondif de "avoir" ?', q_en:'What is the gerund form of "avoir"?', opts:['en avantant','en ayant','en avait','en avoir'], ans:1, exp:'Avoir a un participe présent irrégulier, ayant, d\'où « en ayant ». Être donne étant, savoir donne sachant.', exp_en:'Avoir has an irregular present participle, ayant, hence « en ayant ». Être gives étant, savoir gives sachant.', exp_zh:'Avoir 的现在分词不规则，是 ayant，所以写作 « en ayant »。Être 是 étant，savoir 是 sachant。'},
    ]
  },

  /* ─── 52 ─── */
  {
    id:52, level:'advanced',
    title:'Le plus-que-parfait',title_en:'The Pluperfect (Past Perfect)',
    desc:'Une action antérieure à une autre dans le passé.',desc_en:'Express an action before another past action.',
    content:`<h2>⏮️ Le plus-que-parfait</h2>
<p>Le plus-que-parfait exprime une action passée <strong>antérieure à une autre action passée</strong>.</p>
<h3>Formation</h3>
<p><strong>Auxiliaire avoir ou être à l'imparfait + participe passé</strong></p>
<table class="vocab-table">
<tr><th>Avec avoir</th><th>Avec être</th></tr>
<tr><td>j'avais mangé</td><td>j'étais parti(e)</td></tr>
<tr><td>tu avais fini</td><td>tu étais arrivé(e)</td></tr>
<tr><td>il avait parlé</td><td>elle était sortie</td></tr>
<tr><td>nous avions vu</td><td>nous étions allé(e)s</td></tr>
</table>
<h3>Emplois</h3>
<table class="vocab-table">
<tr><td>Antériorité</td><td>Quand je suis arrivé, elle <strong>était déjà partie</strong>.</td></tr>
<tr><td>Cause passée</td><td>Il était fatigué car il <strong>avait travaillé</strong> toute la nuit.</td></tr>
<tr><td>Condition irréelle (si + PQP)</td><td>Si j'<strong>avais su</strong>, je serais venu.</td></tr>
<tr><td>Discours indirect</td><td>Il a dit qu'il <strong>avait vu</strong> le film.</td></tr>
</table>
<div class="example-box">Lorsqu'elle a ouvert le frigo, quelqu'un <strong>avait mangé</strong> toute la tarte. / Si nous <strong>étions partis</strong> plus tôt, nous n'aurions pas raté le train.</div>
<div class="tip-box"><strong>💡 Repère :</strong> Plus-que-parfait → passé composé → présent (du plus loin au plus proche dans le temps).</div>`,
    content_en:`<h2>⏮️ The Pluperfect</h2>
<p>The pluperfect expresses an action that happened <strong>before another past action</strong>.</p>
<h3>Formation: avoir/être at imperfect + past participle</h3>
<table class="vocab-table">
<tr><th>With avoir</th><th>With être</th></tr>
<tr><td>j'avais mangé (I had eaten)</td><td>j'étais parti(e) (I had left)</td></tr>
<tr><td>tu avais fini (you had finished)</td><td>tu étais arrivé(e) (you had arrived)</td></tr>
<tr><td>il avait parlé (he had spoken)</td><td>elle était sortie (she had gone out)</td></tr>
</table>
<h3>Uses</h3>
<table class="vocab-table">
<tr><td>Prior past action</td><td>Quand je suis arrivé, elle <strong>était déjà partie</strong>. (She had already left.)</td></tr>
<tr><td>Impossible past condition</td><td>Si j'<strong>avais su</strong>, je serais venu. (If I had known, I would have come.)</td></tr>
</table>
<div class="tip-box"><strong>💡 Memory tip:</strong> Pluperfect = furthest back → passé composé → present (moving forward in time).</div>`,
    quiz:[
      {q:'Comment forme-t-on le plus-que-parfait ?', q_en:'How is the pluperfect formed?', opts:['Infinitif + avais/étais','Avoir/être à l\'imparfait + participe passé','Avoir/être au présent + participe passé','Infinitif + terminaisons de l\'imparfait'], ans:1, exp:'Plus-que-parfait = auxiliaire à l\'imparfait + participe passé : j\'avais mangé, elle était partie.', exp_en:'Pluperfect = auxiliary in the imperfect + past participle: j\'avais mangé, elle était partie.', exp_zh:'愈过去时 = 助动词的未完成过去时 + 过去分词：j\'avais mangé, elle était partie。'},
      {q:'Conjuguez "partir" au plus-que-parfait (je) :', q_en:'Conjugate "partir" in the pluperfect (je):', opts:['j\'avais parti','j\'étais parti','je suis parti','j\'ai parti'], ans:1, exp:'Partir se conjugue avec être, d\'où j\'étais parti. Le participe s\'accorde avec le sujet.', exp_en:'Partir takes être, hence j\'étais parti. The participle agrees with the subject.', exp_zh:'Partir 用 être 作助动词：j\'étais parti。过去分词与主语配合。'},
      {q:'Choisissez la phrase correcte :', q_en:'Choose the correct sentence:', opts:['Quand il est arrivé, je mangeais déjà.','Quand il est arrivé, j\'avais déjà mangé.','Quand il est arrivé, j\'ai déjà mangé.','Quand il arrivait, j\'avais mangé.'], ans:1, exp:'Le plus-que-parfait marque l\'antériorité : manger vient avant arriver, donc c\'est manger qui passe au plus-que-parfait.', exp_en:'The pluperfect marks anteriority: eating comes before arriving, so eating is what goes into the pluperfect.', exp_zh:'愈过去时表示更早发生：「吃」在「到达」之前，所以「吃」用愈过去时。'},
      {q:'"Si j\'___ étudié, j\'aurais réussi." — Quel temps ?', q_en:'"Si j\'___ étudié, j\'aurais réussi." — What tense?', opts:['avais','ai','aurai','aurais'], ans:0, exp:'Troisième structure hypothétique : si + plus-que-parfait donne un conditionnel passé. Si j\'avais étudié, j\'aurais réussi.', exp_en:'Third hypothetical structure: si + pluperfect gives a past conditional. Si j\'avais étudié, j\'aurais réussi.', exp_zh:'第三类假设结构：si + 愈过去时 → 过去条件式。Si j\'avais étudié, j\'aurais réussi。'},
      {q:'Quel temps est le plus éloigné dans le passé ?', q_en:'Which tense is furthest back in the past?', opts:['L\'imparfait','Le passé composé','Le plus-que-parfait','Le présent'], ans:2, exp:'Ordre chronologique, du plus lointain au plus proche : plus-que-parfait, puis imparfait ou passé composé, puis présent.', exp_en:'Chronological order, from most distant to nearest: pluperfect, then imperfect or passé composé, then present.', exp_zh:'时间由远及近的顺序：愈过去时 → 未完成过去时或复合过去时 → 现在时。'},
    ]
  },

  /* ─── 53 ─── */
  {
    id:53, level:'advanced',
    title:'Les registres de langue',title_en:'Language Registers',
    desc:'Soutenu, courant et familier : parler selon le contexte.',desc_en:'Formal, standard and informal French.',
    content:`<h2>🎭 Les registres de langue</h2>
<p>Le français possède trois registres principaux selon le contexte de communication.</p>
<table class="vocab-table">
<tr><th>Registre</th><th>Contexte</th><th>Exemple</th></tr>
<tr><td><strong>Soutenu</strong></td><td>Écrit formel, discours officiel</td><td><em>Je ne puis vous répondre dans l'immédiat.</em></td></tr>
<tr><td><strong>Courant</strong></td><td>Conversation normale, presse</td><td><em>Je ne peux pas vous répondre maintenant.</em></td></tr>
<tr><td><strong>Familier</strong></td><td>Amis, famille, texto</td><td><em>Je peux pas te répondre là.</em></td></tr>
</table>
<h3>Comparaison de vocabulaire</h3>
<table class="vocab-table">
<tr><th>Soutenu</th><th>Courant</th><th>Familier</th></tr>
<tr><td>De nombreuses personnes</td><td>Beaucoup de gens</td><td>Plein de monde</td></tr>
<tr><td>Je ne sais pas</td><td>Je ne sais pas</td><td>Chais pas</td></tr>
<tr><td>Automobile</td><td>Voiture</td><td>Bagnole / Caisse</td></tr>
<tr><td>De l'argent</td><td>De l'argent</td><td>Du fric / de la thune</td></tr>
<tr><td>Un enfant</td><td>Un enfant / gamin</td><td>Un gosse / môme</td></tr>
</table>
<h3>La négation selon le registre</h3>
<table class="vocab-table">
<tr><td>Soutenu / Courant</td><td>Je <strong>ne</strong> veux <strong>pas</strong> partir.</td></tr>
<tr><td>Familier</td><td>Je veux <strong>pas</strong> partir. (<em>ne</em> souvent omis)</td></tr>
</table>
<div class="tip-box"><strong>💡 Conseil :</strong> Pour le TCF/TEF et les situations professionnelles, utilisez le registre courant ou soutenu. Le registre familier est réservé aux échanges informels.</div>`,
    content_en:`<h2>🎭 Language Registers</h2>
<p>French has three main registers depending on context.</p>
<table class="vocab-table">
<tr><th>Register</th><th>Context</th><th>Example</th></tr>
<tr><td><strong>Formal (soutenu)</strong></td><td>Official writing, speeches</td><td><em>Je ne puis vous répondre dans l'immédiat.</em></td></tr>
<tr><td><strong>Standard (courant)</strong></td><td>Normal conversation, press</td><td><em>Je ne peux pas vous répondre maintenant.</em></td></tr>
<tr><td><strong>Informal (familier)</strong></td><td>Friends, family, texting</td><td><em>Je peux pas te répondre là.</em></td></tr>
</table>
<h3>Vocabulary comparison</h3>
<table class="vocab-table">
<tr><th>Formal</th><th>Standard</th><th>Informal</th></tr>
<tr><td>De nombreuses personnes</td><td>Beaucoup de gens</td><td>Plein de monde</td></tr>
<tr><td>Automobile</td><td>Voiture</td><td>Bagnole / Caisse</td></tr>
<tr><td>De l'argent</td><td>De l'argent</td><td>Du fric / de la thune</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> For TCF/TEF and professional settings, use standard or formal register. Informal is for casual exchanges only.</div>`,
    quiz:[
      {q:'Quel registre utilise-t-on pour une lettre de motivation ?', q_en:'Which register is used for a cover letter?', opts:['Familier','Courant','Soutenu','Argotique'], ans:2, exp:'Une lettre de motivation exige le registre soutenu : vouvoiement, phrases complètes, aucune abréviation.', exp_en:'A cover letter requires the formal register: vous, complete sentences, no abbreviations.', exp_zh:'求职信要求正式语体：用 vous、完整句子、不用缩写。'},
      {q:'"Chais pas" appartient à quel registre ?', q_en:'"Chais pas" belongs to which register?', opts:['Soutenu','Courant','Familier','Scientifique'], ans:2, exp:'« Chais pas » est la contraction orale de « je ne sais pas ». Réservée à l\'oral entre proches, jamais à l\'écrit.', exp_en:'« Chais pas » is the spoken contraction of « je ne sais pas ». For casual speech only, never in writing.', exp_zh:'« Chais pas » 是 « je ne sais pas » 的口语缩略，只用于熟人之间，绝不用于书面。'},
      {q:'Dans quel registre le "ne" de la négation est-il souvent omis ?', q_en:'In which register is the "ne" often dropped?', opts:['Soutenu','Courant','Familier','Les trois'], ans:2, exp:'À l\'oral familier, le « ne » disparaît : « je sais pas », « il vient pas ». À l\'écrit, il reste obligatoire.', exp_en:'In casual speech the « ne » drops: « je sais pas », « il vient pas ». In writing it remains compulsory.', exp_zh:'口语中 « ne » 会脱落：« je sais pas »、« il vient pas »。书面语中则必须保留。'},
      {q:'Quel mot familier signifie "voiture" ?', q_en:'Which informal word means "voiture" (car)?', opts:['Automobile','Véhicule','Bagnole','Carrosse'], ans:2, exp:'Bagnole et caisse sont familiers, voiture est neutre, automobile est soutenu. Trois registres pour un même objet.', exp_en:'Bagnole and caisse are casual, voiture is neutral, automobile is formal. Three registers for one object.', exp_zh:'Bagnole 和 caisse 很口语，voiture 是中性，automobile 是正式。同一样东西，三种语体。'},
      {q:'Quelle phrase est au registre soutenu ?', q_en:'Which sentence is in the formal register?', opts:['"Je peux pas venir"','"Je ne peux pas venir"','"Il m\'est impossible de venir"','"Venir, c\'est pas possible"'], ans:2, exp:'La tournure impersonnelle et l\'inversion signalent le registre soutenu. En français courant : « je ne peux pas venir ».', exp_en:'The impersonal turn of phrase and the inversion signal the formal register. In everyday French: « je ne peux pas venir ».', exp_zh:'无人称结构和倒装是正式语体的标志。日常说法是 « je ne peux pas venir »。'},
    ]
  },

  /* ─── 54 ─── */
  {
    id:54, level:'advanced',
    title:'Le passé simple',title_en:'The Passé Simple (Literary Past)',
    desc:'Le temps du récit littéraire et des textes formels.',desc_en:'The literary tense of written narratives.',
    content:`<h2>📖 Le passé simple</h2>
<p>Le passé simple est utilisé dans les <strong>textes littéraires, historiques et formels</strong>. On ne l'utilise <em>pas</em> à l'oral courant.</p>
<h3>Formation — verbes en -ER</h3>
<table class="vocab-table">
<tr><td>je parlai</td><td>nous parlâmes</td></tr>
<tr><td>tu parlas</td><td>vous parlâtes</td></tr>
<tr><td>il/elle parla</td><td>ils/elles parlèrent</td></tr>
</table>
<h3>Formation — verbes en -IR / -RE</h3>
<table class="vocab-table">
<tr><td>je finis / je pris</td><td>nous finîmes / nous prîmes</td></tr>
<tr><td>tu finis / tu pris</td><td>vous finîtes / vous prîtes</td></tr>
<tr><td>il finit / il prit</td><td>ils finirent / ils prirent</td></tr>
</table>
<h3>Verbes irréguliers fréquents</h3>
<table class="vocab-table">
<tr><td>être</td><td>je fus, tu fus, il fut, nous fûmes, ils furent</td></tr>
<tr><td>avoir</td><td>j'eus, tu eus, il eut, nous eûmes, ils eurent</td></tr>
<tr><td>faire</td><td>je fis, tu fis, il fit, nous fîmes, ils firent</td></tr>
<tr><td>venir</td><td>je vins, tu vins, il vint, nous vînmes, ils vinrent</td></tr>
<tr><td>voir</td><td>je vis, tu vis, il vit, nous vîmes, ils virent</td></tr>
</table>
<div class="example-box">Il <strong>naquit</strong> en 1769 et <strong>mourut</strong> en 1821. / Elle <strong>prit</strong> la plume et <strong>écrivit</strong> ces mots célèbres.</div>
<div class="tip-box"><strong>💡 Lecture :</strong> Vous le rencontrerez dans les romans, contes (<em>il était une fois… il arriva que…</em>) et textes historiques. À l'oral, utilisez toujours le passé composé.</div>`,
    content_en:`<h2>📖 The Passé Simple</h2>
<p>The passé simple is used in <strong>literary, historical and formal written texts</strong>. It is never used in everyday speech.</p>
<h3>-ER verbs</h3>
<table class="vocab-table">
<tr><td>je parlai (I spoke)</td><td>nous parlâmes</td></tr>
<tr><td>tu parlas</td><td>vous parlâtes</td></tr>
<tr><td>il/elle parla</td><td>ils/elles parlèrent</td></tr>
</table>
<h3>Common irregular verbs</h3>
<table class="vocab-table">
<tr><td>être</td><td>je fus, tu fus, il fut (I/you/he was)</td></tr>
<tr><td>avoir</td><td>j'eus, tu eus, il eut (I/you/he had)</td></tr>
<tr><td>faire</td><td>je fis, tu fis, il fit (I/you/he did)</td></tr>
<tr><td>venir</td><td>je vins, tu vins, il vint (I/you/he came)</td></tr>
</table>
<div class="tip-box"><strong>💡 Remember:</strong> You'll see the passé simple in novels and history books. In everyday spoken French, always use the passé composé instead.</div>`,
    quiz:[
      {q:'Dans quel contexte utilise-t-on principalement le passé simple ?', q_en:'The passé simple is mainly used in:', opts:['Conversation courante','Textes littéraires et écrits formels','SMS et réseaux sociaux','Langage familier'], ans:1, exp:'Le passé simple a disparu de l\'oral. On le rencontre dans les romans, les contes et les récits historiques.', exp_en:'The passé simple has vanished from speech. You meet it in novels, tales and historical narratives.', exp_zh:'简单过去时已从口语中消失，只出现在小说、童话和历史叙事中。'},
      {q:'Conjuguez "parler" au passé simple (il) :', q_en:'Conjugate "parler" in the passé simple (il):', opts:['il parlait','il a parlé','il parla','il parlera'], ans:2, exp:'Verbes en -er au passé simple : je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent.', exp_en:'-er verbs in the passé simple: je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent.', exp_zh:'-er 动词的简单过去时：je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent。'},
      {q:'Quel est le passé simple de "être" (nous) ?', q_en:'Passé simple of "être" (nous):', opts:['nous étions','nous avons été','nous fûmes','nous sommes'], ans:2, exp:'Être au passé simple : je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent. Accent circonflexe sur nous et vous.', exp_en:'Être in the passé simple: je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent. Circumflex on nous and vous.', exp_zh:'Être 的简单过去时：je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent。nous 和 vous 带长音符。'},
      {q:'Quelle phrase est au passé simple ?', q_en:'Which sentence is in the passé simple?', opts:['"Il a pris son chapeau et est parti"','"Il prit son chapeau et partit"','"Il prenait son chapeau et partait"','"Il prend son chapeau et part"'], ans:1, exp:'Prit et partit sont des passés simples. Au passé composé, la même phrase donnerait : il a pris son chapeau et est parti.', exp_en:'Prit and partit are passé simple forms. In the passé composé the same sentence would be: il a pris son chapeau et est parti.', exp_zh:'Prit 和 partit 是简单过去时。用复合过去时则是：il a pris son chapeau et est parti。'},
      {q:'Quel temps remplace le passé simple à l\'oral ?', q_en:'Which tense replaces the passé simple in speech?', opts:['L\'imparfait','Le plus-que-parfait','Le passé composé','Le futur antérieur'], ans:2, exp:'À l\'oral et dans l\'écrit courant, le passé composé remplace intégralement le passé simple.', exp_en:'In speech and in everyday writing, the passé composé replaces the passé simple entirely.', exp_zh:'在口语和日常书面语中，复合过去时完全取代了简单过去时。'},
    ]
  },

  /* ─── 55 ─── */
  {
    id:55, level:'tcf',
    title:'Vocabulaire de l\'immigration — Express Entry',
    title_en:'Immigration Vocabulary — Express Entry',
    desc:'Entrée express, score CRS, résidence permanente et parrainage', desc_en:'Express Entry, CRS score, permanent residence and sponsorship',
    content:`<h2>🍁 Vocabulaire de l'immigration canadienne</h2>
<p>Pour réussir le TCF/TEF Canada, il est essentiel de maîtriser le vocabulaire lié à l'immigration fédérale.</p>
<h3>Système Entrée express</h3>
<table class="vocab-table">
<tr><td><strong>Entrée express</strong></td><td>Système de gestion des candidatures pour les travailleurs qualifiés</td></tr>
<tr><td><strong>Le score CRS</strong></td><td>Système de classement global — détermine votre rang</td></tr>
<tr><td><strong>Une invitation à présenter une demande (ITA)</strong></td><td>Invitation officielle à soumettre sa candidature</td></tr>
<tr><td><strong>Le profil Entrée express</strong></td><td>Dossier numérique créé dans le bassin de candidats</td></tr>
</table>
<h3>Catégories d'immigration</h3>
<table class="vocab-table">
<tr><td>La résidence permanente (RP)</td><td>Statut permettant de vivre et travailler au Canada indéfiniment</td></tr>
<tr><td>Le Programme des travailleurs qualifiés (PTQF)</td><td>Voie fédérale principale pour les candidats internationaux</td></tr>
<tr><td>Le Programme des Programmes des Nominés Provinciaux (PNP)</td><td>Voie via une province canadienne</td></tr>
<tr><td>Le regroupement familial</td><td>Immigration par parrainage d'un membre de la famille</td></tr>
<tr><td>Le parrainage</td><td>Engagement financier d'un citoyen ou RP envers un proche</td></tr>
</table>
<h3>Documents et procédures</h3>
<table class="vocab-table">
<tr><td>Les pièces justificatives</td><td>Documents requis pour la demande</td></tr>
<tr><td>Le délai de traitement</td><td>Temps nécessaire à IRCC pour examiner le dossier</td></tr>
<tr><td>IRCC</td><td>Immigration, Réfugiés et Citoyenneté Canada</td></tr>
<tr><td>La CLB (Compétence linguistique canadienne)</td><td>Échelle mesurant le niveau de français ou d'anglais</td></tr>
</table>
<div class="tip-box"><strong>💡 TCF/TEF :</strong> Les textes d'immigration apparaissent souvent en compréhension écrite. Repérez les mots-clés : <em>demande, délai, admissible, résidence permanente</em>.</div>`,
    content_en:`<h2>🍁 Canadian Immigration Vocabulary</h2>
<p>To succeed in TCF/TEF Canada, mastering federal immigration vocabulary is essential.</p>
<h3>Express Entry System</h3>
<table class="vocab-table">
<tr><td><strong>Entrée express (Express Entry)</strong></td><td>Management system for skilled worker applications</td></tr>
<tr><td><strong>CRS score</strong></td><td>Comprehensive Ranking System — determines your rank in the pool</td></tr>
<tr><td><strong>ITA (Invitation to Apply)</strong></td><td>Official invitation to submit your application</td></tr>
<tr><td><strong>Express Entry profile</strong></td><td>Digital file created in the candidate pool</td></tr>
</table>
<h3>Immigration Categories</h3>
<table class="vocab-table">
<tr><td>Permanent Residence (PR)</td><td>Status allowing you to live and work in Canada indefinitely</td></tr>
<tr><td>Federal Skilled Worker Program</td><td>Main federal pathway for international candidates</td></tr>
<tr><td>Provincial Nominee Program (PNP)</td><td>Pathway through a Canadian province</td></tr>
<tr><td>Family Reunification (regroupement familial)</td><td>Immigration by sponsoring a family member</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Immigration texts often appear in the reading section. Look for key words: <em>application, processing time, eligible, permanent residence</em>.</div>`,
    quiz:[
      {q:'Que signifie "Entrée express" ?', q_en:'What does "Entrée express" mean?', opts:['Un visa de visiteur','Un système de sélection pour travailleurs qualifiés','Un titre de voyage','Un permis d\'étude'], ans:1, exp:'Entrée express gère trois programmes fédéraux pour travailleurs qualifiés. Ce n\'est pas un visa, mais le système qui trie les candidatures.', exp_en:'Express Entry manages three federal programmes for skilled workers. It is not a visa but the system that sorts applications.', exp_zh:'快速通道（Entrée express）管理三个联邦技术移民项目。它不是签证，而是筛选申请的系统。'},
      {q:'Le score CRS sert à :', q_en:'The CRS score is used to:', opts:['Évaluer le niveau de français','Classer les candidats dans le bassin Entrée express','Calculer les impôts','Déterminer la province de résidence'], ans:1, exp:'Le CRS attribue un score sur 1200 points et classe les candidats dans le bassin. Seuls les mieux classés reçoivent une invitation.', exp_en:'The CRS gives a score out of 1200 and ranks candidates within the pool. Only the highest-ranked receive an invitation.', exp_zh:'CRS 给出满分1200的分数，对候选池中的申请人排名。只有排名靠前的才会收到邀请。'},
      {q:'Qu\'est-ce qu\'une ITA ?', q_en:'What is an ITA?', opts:['Un formulaire médical','Une invitation à présenter une demande de résidence permanente','Un test de langue','Un contrat de travail'], ans:1, exp:'ITA signifie Invitation To Apply. Elle arrive après un tirage : vous disposez ensuite d\'un délai limité pour déposer votre dossier complet.', exp_en:'ITA stands for Invitation To Apply. It arrives after a draw: you then have a limited window to submit your complete file.', exp_zh:'ITA = 申请邀请（Invitation To Apply）。抽签后发出，之后你只有有限的时间提交完整材料。'},
      {q:'Le "regroupement familial" permet de :', q_en:'"Regroupement familial" allows you to:', opts:['Changer de province','Parrainer un proche pour qu\'il immigre au Canada','Obtenir un permis de travail','Étudier gratuitement'], ans:1, exp:'Le regroupement familial permet à un résident permanent ou à un citoyen de parrainer conjoint, enfants ou parents. C\'est une voie distincte d\'Entrée express.', exp_en:'Family reunification lets a permanent resident or citizen sponsor a spouse, children or parents. It is a route separate from Express Entry.', exp_zh:'家庭团聚允许永久居民或公民担保配偶、子女或父母移民。这是与快速通道并行的另一条途径。'},
      {q:'CLB signifie :', q_en:'CLB stands for:', opts:['Compétence Linguistique Bilingue','Compétence Linguistique Canadienne','Certificat de Langue de Base','Cours de Langue au Canada'], ans:1, exp:'CLB signifie Canadian Language Benchmark, en français les Niveaux de compétence linguistique canadiens. L\'échelle va de 1 à 12.', exp_en:'CLB stands for Canadian Language Benchmark, in French Niveaux de compétence linguistique canadiens. The scale runs from 1 to 12.', exp_zh:'CLB = 加拿大语言标准（Canadian Language Benchmark），法语称 Niveaux de compétence linguistique canadiens。等级从1到12。'},
    ]
  },

  /* ─── 56 ─── */
  {
    id:56, level:'tcf',
    title:'Phonétique — Liaisons, élision et prononciation',
    title_en:'Phonetics — Liaisons, Elision and Pronunciation',
    desc:'Maîtrisez les sons du français pour la compréhension orale', desc_en:'Master French sounds for listening comprehension',
    content:`<h2>🎵 Phonétique française — L'essentiel</h2>
<p>La phonétique est cruciale pour le TCF/TEF : une bonne oreille améliore directement votre score en compréhension orale.</p>
<h3>La liaison</h3>
<table class="vocab-table">
<tr><td><strong>Liaison obligatoire</strong></td><td>les amis [lez‿ami] — article + nom</td></tr>
<tr><td></td><td>nous allons [nuz‿allɔ̃] — pronom + verbe</td></tr>
<tr><td></td><td>très important [trɛz‿ɛ̃pɔrtɑ̃] — adverbe + adjectif</td></tr>
<tr><td><strong>Liaison interdite</strong></td><td>Après "et" : un café et / une eau ❌</td></tr>
<tr><td></td><td>Avant h aspiré : les / haricots ❌</td></tr>
</table>
<h3>L'élision</h3>
<table class="vocab-table">
<tr><td>le / la → l'</td><td>l'école, l'ami, l'heure</td></tr>
<tr><td>de → d'</td><td>d'accord, d'abord, d'ici</td></tr>
<tr><td>que → qu'</td><td>qu'il parte, qu'elle vienne</td></tr>
<tr><td>se → s'</td><td>s'appelle, s'il vous plaît</td></tr>
</table>
<h3>Les voyelles nasales</h3>
<table class="vocab-table">
<tr><td>[ɑ̃] — "an/en"</td><td><em>enfant, temps, France</em></td></tr>
<tr><td>[ɛ̃] — "in/ain"</td><td><em>important, demain, pain</em></td></tr>
<tr><td>[ɔ̃] — "on"</td><td><em>bonjour, maison, non</em></td></tr>
</table>
<h3>Le "e" muet (schwa)</h3>
<p>Le "e" non accentué en fin de syllabe ne se prononce souvent pas : <em>une petite fille</em> → [yn ptit fij].</p>
<div class="tip-box"><strong>💡 Astuce :</strong> À l'oral, les Français parlent vite et font beaucoup de liaisons et d'élisions. Entraînez-vous à écouter des podcasts ou des émissions françaises.</div>`,
    content_en:`<h2>🎵 French Phonetics — The Essentials</h2>
<p>Phonetics is crucial for TCF/TEF: a good ear directly improves your listening comprehension score.</p>
<h3>Liaison (Linking sounds)</h3>
<table class="vocab-table">
<tr><td><strong>Mandatory liaison</strong></td><td>les amis [lez‿ami] — article + noun</td></tr>
<tr><td></td><td>nous allons [nuz‿allɔ̃] — pronoun + verb</td></tr>
<tr><td><strong>Forbidden liaison</strong></td><td>After "et": un café et / une eau ❌</td></tr>
<tr><td></td><td>Before aspirated h: les / haricots ❌</td></tr>
</table>
<h3>Elision</h3>
<table class="vocab-table">
<tr><td>le / la → l'</td><td>l'école, l'ami, l'heure</td></tr>
<tr><td>de → d'</td><td>d'accord, d'abord</td></tr>
<tr><td>que → qu'</td><td>qu'il parte, qu'elle vienne</td></tr>
</table>
<h3>Nasal vowels</h3>
<table class="vocab-table">
<tr><td>[ɑ̃] — "an/en"</td><td><em>enfant, temps, France</em></td></tr>
<tr><td>[ɛ̃] — "in/ain"</td><td><em>important, demain, pain</em></td></tr>
<tr><td>[ɔ̃] — "on"</td><td><em>bonjour, maison, non</em></td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> In spoken French, liaisons and elisions happen very fast. Train your ear by listening to French podcasts and radio programmes.</div>`,
    quiz:[
      {q:'Dans "les amis", comment se prononce la liaison ?', q_en:'In "les amis", how is the liaison pronounced?', opts:['"les" sans liaison','[lez‿ami] — le "s" se prononce [z]','[les‿ami] — le "s" se prononce [s]','Pas de liaison possible'], ans:1, exp:'Devant une voyelle, le « s » final se prononce [z] : les amis [lezami], des enfants [dezafa]. C\'est la liaison la plus fréquente du français.', exp_en:'Before a vowel the final « s » is pronounced [z]: les amis [lezami], des enfants. It is the most frequent liaison in French.', exp_zh:'在元音前，词尾的 « s » 发 [z]：les amis [lezami], des enfants。这是法语中最常见的联诵。'},
      {q:'La liaison est INTERDITE après :', q_en:'Liaison is FORBIDDEN after:', opts:['Un article (les, des)','La conjonction "et"','Un pronom sujet (nous, vous)','Un adverbe (très, bien)'], ans:1, exp:'Après « et », la liaison est toujours interdite : un homme et / une femme. Après un article ou un pronom sujet, elle est au contraire obligatoire.', exp_en:'After « et », liaison is always forbidden: un homme et / une femme. After an article or a subject pronoun it is compulsory instead.', exp_zh:'« et » 之后绝对禁止联诵：un homme et / une femme。而在冠词或主语代词之后，联诵是必须的。'},
      {q:'"L\'élision" consiste à :', q_en:'"Elision" consists of:', opts:['Ajouter un son entre deux mots','Supprimer la voyelle finale d\'un mot devant une voyelle','Prononcer toutes les consonnes finales','Répéter deux fois le même mot'], ans:1, exp:'L\'élision remplace la voyelle finale par une apostrophe : le + arbre → l\'arbre, je + ai → j\'ai, que + il → qu\'il.', exp_en:'Elision replaces the final vowel with an apostrophe: le + arbre → l\'arbre, je + ai → j\'ai, que + il → qu\'il.', exp_zh:'省音用撇号替代词尾元音：le + arbre → l\'arbre，je + ai → j\'ai，que + il → qu\'il。'},
      {q:'Quelle voyelle nasale trouve-t-on dans "bonjour" ?', q_en:'Which nasal vowel is found in "bonjour"?', opts:['[ɑ̃]','[ɛ̃]','[ɔ̃]','[œ̃]'], ans:2, exp:'« Bonjour » commence par la nasale de « on ». Les trois autres nasales correspondent à « an », « in » et « un », ce dernier disparaissant chez beaucoup de locuteurs.', exp_en:'« Bonjour » starts with the nasal of « on ». The three other nasals correspond to « an », « in » and « un », the last of which many speakers no longer distinguish.', exp_zh:'« Bonjour » 以 « on » 的鼻化音开头。另外三个鼻化元音对应 « an »、« in » 和 « un »，很多人已不再区分最后一个。'},
      {q:'Le "e" muet en français :', q_en:'The silent "e" in French:', opts:['Se prononce toujours clairement','Ne se prononce souvent pas en fin de syllabe','S\'écrit toujours avec un accent','Est obligatoire à l\'oral'], ans:1, exp:'Le « e » muet tombe à l\'oral courant : « je ne sais pas » devient souvent [chepa]. C\'est la première cause d\'incompréhension à l\'écoute.', exp_en:'The mute « e » drops in everyday speech: « je ne sais pas » often becomes [chepa]. It is the number-one cause of listening breakdowns.', exp_zh:'哑音 e 在日常口语中会脱落：« je ne sais pas » 常常变成 [chepa]。这是听力理解失败的首要原因。'},
    ]
  },

  /* ─── 57 ─── */
  {
    id:57, level:'tcf',
    title:'Les connecteurs logiques — Argumenter à l\'écrit',
    title_en:'Logical Connectors — Building Written Arguments',
    desc:'Structurez vos réponses écrites avec les bons connecteurs', desc_en:'Structure your written responses with the right connectors',
    content:`<h2>🔗 Les connecteurs logiques</h2>
<p>Pour la <strong>tâche 2 de l'expression écrite</strong> (120–150 mots), les connecteurs logiques sont indispensables pour obtenir un bon score.</p>
<h3>Introduction et structure</h3>
<table class="vocab-table">
<tr><td>Tout d'abord / Premièrement</td><td>Pour introduire le premier argument</td></tr>
<tr><td>Ensuite / De plus / En outre</td><td>Pour ajouter un argument</td></tr>
<tr><td>Par ailleurs</td><td>Pour apporter un élément complémentaire</td></tr>
<tr><td>Enfin / Pour conclure</td><td>Pour conclure</td></tr>
</table>
<h3>Opposition et nuance</h3>
<table class="vocab-table">
<tr><td>Cependant / Néanmoins</td><td>Nuance polie — "however"</td></tr>
<tr><td>Toutefois</td><td>Restriction — "nevertheless"</td></tr>
<tr><td>En revanche / Par contre</td><td>Contraste direct — "on the other hand"</td></tr>
<tr><td>Bien que + subjonctif</td><td>Concession — "although"</td></tr>
</table>
<h3>Cause et conséquence</h3>
<table class="vocab-table">
<tr><td>En effet / Car / Puisque</td><td>Cause — "because / indeed"</td></tr>
<tr><td>Donc / Ainsi / Par conséquent</td><td>Conséquence — "therefore"</td></tr>
<tr><td>C'est pourquoi</td><td>Conséquence explicite — "that is why"</td></tr>
<tr><td>De ce fait</td><td>Résultat direct — "as a result"</td></tr>
</table>
<h3>Exemple de structure</h3>
<div class="example-box">Tout d'abord, les réseaux sociaux facilitent la communication. De plus, ils permettent de rester en contact avec des proches à l'étranger. Cependant, ils peuvent également être source d'isolement. En conclusion, un usage modéré est recommandé.</div>
<div class="tip-box"><strong>💡 Règle d'or :</strong> Utilisez minimum 3 connecteurs différents dans votre production écrite. Les examinateurs les valorisent dans les critères de cohérence et cohésion.</div>`,
    content_en:`<h2>🔗 Logical Connectors</h2>
<p>For the <strong>writing task 2</strong> (120–150 words), logical connectors are essential to score well.</p>
<h3>Introduction and structure</h3>
<table class="vocab-table">
<tr><td>Tout d'abord / Premièrement</td><td>To introduce the first argument</td></tr>
<tr><td>Ensuite / De plus / En outre</td><td>To add an argument</td></tr>
<tr><td>Enfin / Pour conclure</td><td>To conclude</td></tr>
</table>
<h3>Opposition and nuance</h3>
<table class="vocab-table">
<tr><td>Cependant / Néanmoins</td><td>Polite nuance — "however"</td></tr>
<tr><td>En revanche / Par contre</td><td>Direct contrast — "on the other hand"</td></tr>
<tr><td>Bien que + subjunctive</td><td>Concession — "although"</td></tr>
</table>
<h3>Cause and consequence</h3>
<table class="vocab-table">
<tr><td>En effet / Car / Puisque</td><td>Cause — "because / indeed"</td></tr>
<tr><td>Donc / Par conséquent</td><td>Consequence — "therefore"</td></tr>
<tr><td>C'est pourquoi</td><td>"That is why"</td></tr>
</table>
<div class="tip-box"><strong>💡 Golden rule:</strong> Use at least 3 different connectors in your written production. Examiners reward them in coherence and cohesion criteria.</div>`,
    quiz:[
      {q:'Quel connecteur introduit une OPPOSITION ?', q_en:'Which connector introduces a CONTRAST?', opts:['De plus','En effet','Cependant','Par conséquent'], ans:2, exp:'Cependant, néanmoins, toutefois et en revanche marquent l\'opposition. De plus ajoute, en effet explique, par conséquent conclut.', exp_en:'Cependant, néanmoins, toutefois and en revanche mark contrast. De plus adds, en effet explains, par conséquent concludes.', exp_zh:'Cependant、néanmoins、toutefois、en revanche 表示转折。De plus 补充，en effet 解释，par conséquent 得出结论。'},
      {q:'"C\'est pourquoi" exprime :', q_en:'"C\'est pourquoi" expresses:', opts:['Une cause','Une conséquence','Une concession','Une addition'], ans:1, exp:'« C\'est pourquoi » introduit le résultat : il pleut, c\'est pourquoi le match est annulé. Synonymes : donc, par conséquent, ainsi.', exp_en:'« C\'est pourquoi » introduces the result: il pleut, c\'est pourquoi le match est annulé. Synonyms: donc, par conséquent, ainsi.', exp_zh:'« C\'est pourquoi » 引出结果：il pleut, c\'est pourquoi le match est annulé。同义词：donc、par conséquent、ainsi。'},
      {q:'Pour CONCLURE un paragraphe, on utilise :', q_en:'To CONCLUDE a paragraph, we use:', opts:['Premièrement','De plus','En conclusion','En effet'], ans:2, exp:'Pour conclure : en conclusion, pour finir, en somme, en définitive. Premièrement ouvre, de plus enchaîne, en effet justifie.', exp_en:'To conclude: en conclusion, pour finir, en somme, en définitive. Premièrement opens, de plus continues, en effet justifies.', exp_zh:'用于总结：en conclusion、pour finir、en somme、en définitive。Premièrement 开头，de plus 承接，en effet 论证。'},
      {q:'"Bien que" est suivi du :', q_en:'"Bien que" is followed by the:', opts:['Futur simple','Conditionnel','Subjonctif','Infinitif'], ans:2, exp:'« Bien que » exige le subjonctif, tout comme « quoique », « pour que », « avant que » et « à moins que ».', exp_en:'« Bien que » requires the subjunctive, as do « quoique », « pour que », « avant que » and « à moins que ».', exp_zh:'« Bien que » 要求虚拟式，« quoique »、« pour que »、« avant que »、« à moins que » 也一样。'},
      {q:'Quel connecteur ajoute une idée supplémentaire ?', q_en:'Which connector adds an additional idea?', opts:['Cependant','En outre','C\'est pourquoi','Bien que'], ans:1, exp:'En outre, de plus, par ailleurs et qui plus est ajoutent tous une idée. « En outre » est le plus soutenu des quatre.', exp_en:'En outre, de plus, par ailleurs and qui plus est all add an idea. « En outre » is the most formal of the four.', exp_zh:'En outre、de plus、par ailleurs、qui plus est 都用于补充观点。四者中 « en outre » 最正式。'},
    ]
  },

  /* ─── 58 ─── */
  {
    id:58, level:'tcf',
    title:'Vocabulaire thématique — Santé, éducation, technologie',
    title_en:'Thematic Vocabulary — Health, Education, Technology',
    desc:'Les trois thèmes les plus fréquents aux épreuves TCF/TEF', desc_en:'The three most frequent themes in TCF/TEF exams',
    content:`<h2>📚 Vocabulaire thématique TCF/TEF</h2>
<p>Ces trois thèmes reviennent très régulièrement dans les épreuves de compréhension orale et écrite.</p>
<h3>🏥 Santé et médecine</h3>
<table class="vocab-table">
<tr><td>le médecin généraliste</td><td>General practitioner (GP)</td></tr>
<tr><td>une ordonnance</td><td>Prescription</td></tr>
<tr><td>l'assurance maladie</td><td>Health insurance</td></tr>
<tr><td>se faire vacciner</td><td>To get vaccinated</td></tr>
<tr><td>une mutuelle</td><td>Supplementary health insurance</td></tr>
<tr><td>le tiers payant</td><td>Direct billing (no upfront payment)</td></tr>
<tr><td>un arrêt maladie</td><td>Sick leave certificate</td></tr>
</table>
<h3>🎓 Éducation</h3>
<table class="vocab-table">
<tr><td>le baccalauréat (le bac)</td><td>French high school diploma</td></tr>
<tr><td>s'inscrire à l'université</td><td>To register at university</td></tr>
<tr><td>une bourse d'études</td><td>Scholarship / grant</td></tr>
<tr><td>un diplôme reconnu</td><td>Accredited degree</td></tr>
<tr><td>l'équivalence de diplôme</td><td>Foreign degree recognition</td></tr>
</table>
<h3>💻 Technologie et numérique</h3>
<table class="vocab-table">
<tr><td>le numérique</td><td>Digital / digital technology</td></tr>
<tr><td>les réseaux sociaux</td><td>Social media / social networks</td></tr>
<tr><td>l'intelligence artificielle (IA)</td><td>Artificial intelligence (AI)</td></tr>
<tr><td>la fracture numérique</td><td>Digital divide</td></tr>
<tr><td>la vie privée / les données personnelles</td><td>Privacy / personal data</td></tr>
</table>
<div class="tip-box"><strong>💡 Stratégie :</strong> Pour chaque thème, apprenez 5 mots-clés. Lors de l'épreuve, repérez ces mots dans les documents pour comprendre le sujet global sans tout comprendre.</div>`,
    content_en:`<h2>📚 Thematic Vocabulary for TCF/TEF</h2>
<p>These three themes appear very frequently in listening and reading comprehension tasks.</p>
<h3>🏥 Health and Medicine</h3>
<table class="vocab-table">
<tr><td>le médecin généraliste</td><td>General practitioner (GP)</td></tr>
<tr><td>une ordonnance</td><td>Prescription</td></tr>
<tr><td>l'assurance maladie</td><td>Health insurance</td></tr>
<tr><td>se faire vacciner</td><td>To get vaccinated</td></tr>
<tr><td>un arrêt maladie</td><td>Sick leave certificate</td></tr>
</table>
<h3>🎓 Education</h3>
<table class="vocab-table">
<tr><td>s'inscrire à l'université</td><td>To register at university</td></tr>
<tr><td>une bourse d'études</td><td>Scholarship / grant</td></tr>
<tr><td>l'équivalence de diplôme</td><td>Foreign degree recognition</td></tr>
</table>
<h3>💻 Technology</h3>
<table class="vocab-table">
<tr><td>le numérique</td><td>Digital technology</td></tr>
<tr><td>les réseaux sociaux</td><td>Social media</td></tr>
<tr><td>l'intelligence artificielle (IA)</td><td>Artificial intelligence</td></tr>
<tr><td>la fracture numérique</td><td>Digital divide</td></tr>
</table>
<div class="tip-box"><strong>💡 Strategy:</strong> For each theme, learn 5 key words. During the exam, spot these words in documents to grasp the topic without understanding everything.</div>`,
    quiz:[
      {q:'Qu\'est-ce qu\'une "ordonnance" ?', q_en:'What is "une ordonnance"?', opts:['Une loi gouvernementale','Un document médical prescrivant des médicaments','Un type d\'assurance','Un formulaire d\'immigration'], ans:1, exp:'Une ordonnance est le papier signé par le médecin pour obtenir des médicaments. En contexte juridique, le même mot désigne un texte de loi.', exp_en:'Une ordonnance is the paper a doctor signs so you can obtain medication. In a legal context the same word means a piece of legislation.', exp_zh:'Une ordonnance 是医生签署的取药单（处方）。在法律语境中，同一个词指法令。'},
      {q:'"La fracture numérique" désigne :', q_en:'"La fracture numérique" refers to:', opts:['Une panne d\'internet','Les inégalités d\'accès aux technologies numériques','Un virus informatique','La coupure d\'un câble téléphonique'], ans:1, exp:'La fracture numérique désigne l\'écart entre ceux qui ont accès aux outils numériques et les autres. Sujet fréquent à la tâche 3.', exp_en:'La fracture numérique is the gap between those with access to digital tools and those without. A frequent task 3 topic.', exp_zh:'La fracture numérique（数字鸿沟）指能接触数字工具的人与其他人之间的差距。这是任务三的常见话题。'},
      {q:'Qu\'est-ce qu\'une "bourse d\'études" ?', q_en:'What is "une bourse d\'études"?', opts:['Un sac à dos scolaire','Une aide financière pour les études','Un lieu d\'échange commercial','Un diplôme universitaire'], ans:1, exp:'Une bourse d\'études est une aide financière, attribuée sur critères sociaux ou de mérite. À ne pas confondre avec « la Bourse », le marché financier.', exp_en:'Une bourse d\'études is financial aid awarded on social or merit criteria. Not to be confused with « la Bourse », the stock market.', exp_zh:'Une bourse d\'études 是助学金，按经济状况或成绩发放。别与 « la Bourse »（证券交易所）混淆。'},
      {q:'"L\'équivalence de diplôme" est utile pour :', q_en:'"L\'équivalence de diplôme" is useful for:', opts:['Faire reconnaître son diplôme étranger au Canada','Passer un examen de langue','Obtenir un permis de conduire','S\'abonner à une mutuelle'], ans:0, exp:'L\'équivalence de diplôme, ou évaluation des diplômes d\'études, est exigée pour Entrée express. Elle prend souvent plusieurs semaines : anticipez.', exp_en:'Diploma equivalence, the Educational Credential Assessment, is required for Express Entry. It often takes several weeks — plan ahead.', exp_zh:'学历认证（EDE / ECA）是快速通道的必要材料。办理通常需要数周，要提前准备。'},
      {q:'"Les données personnelles" concernent :', q_en:'"Les données personnelles" concern:', opts:['Les statistiques nationales','Les informations privées d\'un individu','Les fichiers d\'entreprise','Les données météorologiques'], ans:1, exp:'Les données personnelles sont toute information identifiant une personne : nom, adresse, numéro d\'assurance sociale. Sujet lié à la vie privée et à la protection des données.', exp_en:'Personal data is any information identifying a person: name, address, social insurance number. A topic tied to privacy and data protection.', exp_zh:'个人数据指任何能识别个人身份的信息：姓名、地址、社会保险号。这与隐私和数据保护相关。'},
    ]
  },

  /* ─── 59 ─── */
  {
    id:59, level:'tcf',
    title:'Simulation TCF/TEF 2 — Textes et quiz intégral',
    title_en:'TCF/TEF Simulation 2 — Full Texts and Quiz',
    desc:'Entraînement final avec textes authentiques et questions progressives', desc_en:'Final practice with authentic texts and progressive questions',
    content:`<h2>🎯 Simulation TCF/TEF 2 — Entraînement final</h2>
<p>Cette leçon simule les conditions réelles du TCF/TEF avec des textes authentiques et des questions progressives.</p>
<h3>Texte 1 — Compréhension écrite</h3>
<div class="example-box"><strong>Le système de santé canadien</strong><br><br>Au Canada, le système de santé est géré par les provinces et territoires. Chaque résident possède une carte d'assurance maladie provinciale qui lui donne accès aux soins de base gratuitement. Cependant, les soins dentaires et la vision ne sont généralement pas couverts. Pour les nouveaux arrivants permanents, un délai de carence de trois mois peut s'appliquer selon la province.</div>
<h3>Vocabulaire du texte</h3>
<table class="vocab-table">
<tr><td>géré par</td><td>Managed / administered by</td></tr>
<tr><td>un délai de carence</td><td>Waiting period</td></tr>
<tr><td>les soins de base</td><td>Basic healthcare</td></tr>
<tr><td>couvert(e)</td><td>Covered (by insurance)</td></tr>
</table>
<h3>Texte 2 — Expression écrite (sujet type)</h3>
<div class="example-box"><strong>Sujet :</strong> Certains pensent que les réseaux sociaux sont bénéfiques pour les jeunes. D'autres estiment qu'ils sont nuisibles. Donnez votre opinion en vous appuyant sur des exemples. (120–150 mots)</div>
<h3>Plan suggéré</h3>
<table class="vocab-table">
<tr><td>Introduction</td><td>Posez la question et annoncez votre position</td></tr>
<tr><td>Argument 1 (pour)</td><td>Avantages + exemple concret</td></tr>
<tr><td>Argument 2 (nuance)</td><td>Risques avec connecteur d'opposition</td></tr>
<tr><td>Conclusion</td><td>Synthèse et prise de position claire</td></tr>
</table>
<div class="tip-box"><strong>💡 Rappel final :</strong> TCF Canada — 4 épreuves : CO (39 q.), CE (39 q.), EE (3 tâches), EO (3 tâches). Chaque compétence est notée sur l'échelle CLB 1–12. Visez CLB 7+ pour Express Entry !</div>`,
    content_en:`<h2>🎯 TCF/TEF Simulation 2 — Final Practice</h2>
<p>This lesson simulates real TCF/TEF conditions with authentic texts and progressive questions.</p>
<h3>Text 1 — Reading Comprehension</h3>
<div class="example-box"><strong>The Canadian Healthcare System</strong><br><br>In Canada, the healthcare system is managed by provinces and territories. Each resident has a provincial health insurance card providing access to basic care at no cost. However, dental and vision care are generally not covered. For new permanent residents, a waiting period of up to three months may apply depending on the province.</div>
<h3>Text vocabulary</h3>
<table class="vocab-table">
<tr><td>géré par</td><td>Managed / administered by</td></tr>
<tr><td>un délai de carence</td><td>Waiting period</td></tr>
<tr><td>les soins de base</td><td>Basic healthcare</td></tr>
<tr><td>couvert(e)</td><td>Covered (by insurance)</td></tr>
</table>
<h3>Text 2 — Writing topic (sample)</h3>
<div class="example-box"><strong>Topic:</strong> Some people think social media is beneficial for young people. Others believe it is harmful. Give your opinion supported by examples. (120–150 words)</div>
<div class="tip-box"><strong>💡 Final reminder:</strong> TCF Canada — 4 skills: Listening (39 q.), Reading (39 q.), Writing (3 tasks), Speaking (3 tasks). Each is scored on CLB scale 1–12. Aim for CLB 7+ for Express Entry!</div>`,
    quiz:[
      {q:'D\'après le texte, que couvre l\'assurance maladie canadienne ?', q_en:'According to the text, what does Canadian health insurance cover?', opts:['Les soins dentaires uniquement','Les soins de base gratuitement','Tous les soins sans exception','Seulement les urgences'], ans:1, exp:'Le système canadien couvre les soins médicaux de base, mais ni les soins dentaires ni la plupart des médicaments : d\'où les assurances complémentaires.', exp_en:'The Canadian system covers basic medical care but neither dental care nor most medication — hence the private top-up insurance.', exp_zh:'加拿大医保覆盖基本医疗，但不含牙科和大部分药物——因此才需要补充商业保险。'},
      {q:'Un "délai de carence" est :', q_en:'A "délai de carence" is:', opts:['Une période d\'attente avant d\'accéder aux soins','Un type de carte de santé','Une aide financière','Un document médical'], ans:0, exp:'Le délai de carence est la période entre l\'arrivée et le début de la couverture. Il varie selon la province, jusqu\'à trois mois dans certaines.', exp_en:'The waiting period runs from your arrival to the start of coverage. It varies by province — up to three months in some.', exp_zh:'等待期是从抵达到医保生效之间的时间。各省不同，有些长达三个月。'},
      {q:'Dans un texte argumentatif, que doit contenir l\'introduction ?', q_en:'In an argumentative text, what should the introduction contain?', opts:['La conclusion uniquement','La présentation du sujet et votre position','Uniquement des exemples','Des statistiques chiffrées'], ans:1, exp:'L\'introduction pose le sujet et annonce votre position. Les exemples et les chiffres viennent dans le développement, jamais en ouverture.', exp_en:'The introduction sets out the topic and states your position. Examples and figures belong in the body, never in the opening.', exp_zh:'引言部分点明主题并表明立场。例子和数据放在正文，绝不放在开头。'},
      {q:'CLB 7 correspond à quel niveau de français ?', q_en:'CLB 7 corresponds to which French level?', opts:['Débutant — A1','Intermédiaire supérieur — B2','Niveau natif — C2','Niveau élémentaire — A2'], ans:1, exp:'CLB 7 correspond à un B2, le niveau le plus souvent demandé pour l\'immigration. CLB 9 correspond à un C1 et rapporte encore plus de points.', exp_en:'CLB 7 corresponds to B2, the level most often required for immigration. CLB 9 corresponds to C1 and earns even more points.', exp_zh:'CLB 7 相当于 B2，是移民最常要求的等级。CLB 9 相当于 C1，可以拿到更多分数。'},
      {q:'Le TCF Canada comporte combien d\'épreuves obligatoires ?', q_en:'How many mandatory components does the TCF Canada have?', opts:['2','3','4','6'], ans:2, exp:'Quatre épreuves obligatoires : compréhension orale, compréhension écrite, expression écrite et expression orale. Chacune est notée séparément sur l\'échelle CLB.', exp_en:'Four compulsory papers: listening, reading, writing and speaking. Each is scored separately on the CLB scale.', exp_zh:'四项必考科目：听力理解、阅读理解、书面表达、口语表达。每项按CLB等级单独评分。'},
    ]
  },

  /* ─── 60 ─── */
  {
    id:60, level:'beginner',
    title:"L'heure et les jours", title_en:'Time and days',
    desc:"Dire l'heure, les jours et les mois.", desc_en:'Telling time, days and months.',
    content:`<h2>🕐 L'heure et les jours</h2>
<p>Savoir lire et dire l'heure est essentiel pour la vie quotidienne.</p>
<h3>Demander l'heure</h3>
<table class="vocab-table">
<tr><td>Quelle heure est-il ?</td><td>What time is it?</td></tr>
<tr><td>Il est… heure(s).</td><td>It is… o'clock.</td></tr>
<tr><td>Avez-vous l'heure ?</td><td>Do you have the time?</td></tr>
</table>
<h3>Les heures et les minutes</h3>
<table class="vocab-table">
<tr><td>Il est huit heures.</td><td>It is 8:00.</td></tr>
<tr><td>Il est midi.</td><td>It is noon (12:00).</td></tr>
<tr><td>Il est minuit.</td><td>It is midnight (00:00).</td></tr>
<tr><td>Il est huit heures et quart.</td><td>It is 8:15.</td></tr>
<tr><td>Il est huit heures et demie.</td><td>It is 8:30.</td></tr>
<tr><td>Il est neuf heures moins le quart.</td><td>It is 8:45.</td></tr>
<tr><td>Il est huit heures dix.</td><td>It is 8:10.</td></tr>
<tr><td>Il est neuf heures moins cinq.</td><td>It is 8:55.</td></tr>
</table>
<h3>Matin, après-midi, soir</h3>
<table class="vocab-table">
<tr><td>du matin</td><td>a.m. / in the morning</td></tr>
<tr><td>de l'après-midi</td><td>p.m. / in the afternoon</td></tr>
<tr><td>du soir</td><td>p.m. / in the evening</td></tr>
</table>
<h3>Les jours de la semaine</h3>
<table class="vocab-table">
<tr><td>lundi</td><td>Monday</td></tr>
<tr><td>mardi</td><td>Tuesday</td></tr>
<tr><td>mercredi</td><td>Wednesday</td></tr>
<tr><td>jeudi</td><td>Thursday</td></tr>
<tr><td>vendredi</td><td>Friday</td></tr>
<tr><td>samedi</td><td>Saturday</td></tr>
<tr><td>dimanche</td><td>Sunday</td></tr>
</table>
<h3>Les mois de l'année</h3>
<table class="vocab-table">
<tr><td>janvier · février · mars</td><td>January · February · March</td></tr>
<tr><td>avril · mai · juin</td><td>April · May · June</td></tr>
<tr><td>juillet · août · septembre</td><td>July · August · September</td></tr>
<tr><td>octobre · novembre · décembre</td><td>October · November · December</td></tr>
</table>
<p>💡 En français, les jours et les mois s'écrivent en <strong>minuscule</strong>.</p>`,
    quiz:[
      {q:"Comment demande-t-on l'heure ?", q_en:'How do you ask for the time?', opts:["Quel jour est-il ?","Quelle heure est-il ?","Quelle est la date ?","Combien de temps ?"], ans:1, exp:'On demande l\'heure avec « Quelle heure est-il ? ». « Quel jour est-il ? » demande le jour, pas l\'heure.', exp_en:'You ask the time with « Quelle heure est-il ? ». « Quel jour est-il ? » asks for the day, not the time.', exp_zh:'问时间用 « Quelle heure est-il ? »。« Quel jour est-il ? » 问的是星期几，不是时间。'},
      {q:'Comment dit-on "8:30" ?', q_en:'How do you say “8:30”?', opts:["Il est huit heures et quart","Il est neuf heures moins demie","Il est huit heures et demie","Il est midi et demi"], ans:2, exp:'« Et demie » = 30 minutes après l\'heure. Il est huit heures et demie = 8h30. « Et quart » = 15 minutes.', exp_en:'« Et demie » = 30 minutes past the hour. Il est huit heures et demie = 8:30. « Et quart » = 15 minutes past.', exp_zh:'« Et demie » = 半点（过 30 分钟）。Il est huit heures et demie = 8:30。« Et quart » = 过一刻钟。'},
      {q:'Quel jour vient après mercredi ?', q_en:'Which day comes after mercredi?', opts:["mardi","lundi","vendredi","jeudi"], ans:3, exp:'L\'ordre des jours : lundi, mardi, mercredi, JEUDI, vendredi, samedi, dimanche.', exp_en:'Order of the days: lundi, mardi, mercredi, JEUDI, vendredi, samedi, dimanche.', exp_zh:'星期顺序：lundi（一）、mardi（二）、mercredi（三）、JEUDI（四）、vendredi（五）、samedi（六）、dimanche（日）。'},
      {q:'"Du matin" correspond à :', q_en:'“Du matin” corresponds to:', opts:["p.m.","minuit","a.m.","l'après-midi"], ans:2, exp:'« Du matin » = a.m. (avant midi). « De l\'après-midi » et « du soir » correspondent à p.m.', exp_en:'« Du matin » = a.m. (before noon). « De l\'après-midi » and « du soir » correspond to p.m.', exp_zh:'« Du matin » = 上午（a.m.）。« De l\'après-midi » 和 « du soir » 对应下午和晚上（p.m.）。'},
      {q:'Quelle affirmation est correcte ?', q_en:'Which statement is correct?', opts:["Les mois prennent une majuscule","Midi = minuit","Il est midi = It is noon","Dimanche est le premier jour"], ans:2, exp:'Midi = 12h (noon), minuit = 0h. En français, les jours et les mois s\'écrivent en minuscule, et lundi est le premier jour de la semaine.', exp_en:'Midi = 12 p.m. (noon), minuit = midnight. In French, days and months are written in lower case, and lundi is the first day of the week.', exp_zh:'Midi = 中午 12 点，minuit = 午夜。法语中星期和月份都用小写，而且一周从 lundi（周一）开始。'},
    ]
  },
  /* ─── 61 ─── */
  {
    id:61, level:'beginner',
    title:'Les adjectifs qualificatifs', title_en:'Descriptive adjectives',
    desc:"Accorder et placer les adjectifs correctement.", desc_en:'Adjective agreement and placement.',
    content:`<h2>🎨 Les adjectifs qualificatifs</h2>
<p>En français, les adjectifs s'accordent en <strong>genre</strong> (masculin/féminin) et en <strong>nombre</strong> (singulier/pluriel).</p>
<h3>Accord masculin / féminin</h3>
<table class="vocab-table">
<tr><th>Masculin</th><th>Féminin</th><th>Sens</th></tr>
<tr><td>petit</td><td>petite</td><td>small</td></tr>
<tr><td>grand</td><td>grande</td><td>tall / big</td></tr>
<tr><td>beau</td><td>belle</td><td>beautiful</td></tr>
<tr><td>nouveau</td><td>nouvelle</td><td>new</td></tr>
<tr><td>vieux</td><td>vieille</td><td>old</td></tr>
<tr><td>heureux</td><td>heureuse</td><td>happy</td></tr>
<tr><td>actif</td><td>active</td><td>active</td></tr>
</table>
<h3>Accord singulier / pluriel</h3>
<p>On ajoute généralement un <strong>-s</strong> au pluriel :</p>
<table class="vocab-table">
<tr><td>un chat noir</td><td>des chats noirs</td></tr>
<tr><td>une robe rouge</td><td>des robes rouges</td></tr>
</table>
<h3>Place de l'adjectif</h3>
<p>La plupart des adjectifs se placent <strong>après</strong> le nom :</p>
<table class="vocab-table">
<tr><td>une voiture rouge</td><td>a red car</td></tr>
<tr><td>un homme intelligent</td><td>an intelligent man</td></tr>
</table>
<p>Mais quelques adjectifs courts et courants se placent <strong>avant</strong> le nom (BAGS : Beauty, Age, Goodness, Size) :</p>
<table class="vocab-table">
<tr><td>un beau jardin</td><td>a beautiful garden</td></tr>
<tr><td>un jeune homme</td><td>a young man</td></tr>
<tr><td>un bon repas</td><td>a good meal</td></tr>
<tr><td>une petite maison</td><td>a small house</td></tr>
</table>
<p>💡 Certains adjectifs changent de sens selon leur position : <em>un grand homme</em> (a great man) ≠ <em>un homme grand</em> (a tall man).</p>`,
    quiz:[
      {q:'Quelle est la forme féminine de "heureux" ?', q_en:'What is the feminine form of “heureux”?', opts:["heureuse","heureuxe","heureusse","heureux"], ans:0, exp:'Les adjectifs en -eux font leur féminin en -euse : heureux → heureuse, sérieux → sérieuse.', exp_en:'Adjectives ending in -eux form their feminine in -euse: heureux → heureuse, sérieux → sérieuse.', exp_zh:'以 -eux 结尾的形容词，阴性变为 -euse：heureux → heureuse，sérieux → sérieuse。'},
      {q:'Comment dit-on "a red car" ?', q_en:'How do you say “a red car”?', opts:["une rouge voiture","une voiture rouge","une voiture rouges","un voiture rouge"], ans:1, exp:'En français, l\'adjectif de couleur se place APRÈS le nom : une voiture rouge, et non « une rouge voiture ».', exp_en:'In French, colour adjectives go AFTER the noun: une voiture rouge, not « une rouge voiture ».', exp_zh:'法语中颜色形容词放在名词之后：une voiture rouge，不能说 « une rouge voiture »。'},
      {q:'Quel adjectif se place AVANT le nom ?', q_en:'Which adjective goes BEFORE the noun?', opts:["intelligent","intéressant","petit","rouge"], ans:2, exp:'Les adjectifs courts et fréquents (BAGS : Beauté, Âge, Grandeur, Sûreté) se placent avant le nom : un PETIT chat, une BELLE maison.', exp_en:'Short, frequent adjectives (BAGS: Beauty, Age, Goodness, Size) go before the noun: un PETIT chat, une BELLE maison.', exp_zh:'常用的短形容词（美、年龄、好坏、大小）放在名词之前：un PETIT chat，une BELLE maison。'},
      {q:'"Des chats noirs" est le pluriel de :', q_en:'“Des chats noirs” is the plural of:', opts:["un chat noirs","une chatte noire","un chat noir","des chats noir"], ans:2, exp:'Au pluriel, l\'article ET le nom ET l\'adjectif prennent la marque : un chat noir → des chats noirs.', exp_en:'In the plural, the article AND the noun AND the adjective all take the mark: un chat noir → des chats noirs.', exp_zh:'变复数时，冠词、名词和形容词都要加复数标记：un chat noir → des chats noirs。'},
      {q:'"Un grand homme" signifie :', q_en:'“Un grand homme” means:', opts:["a tall man","a big man","a great man","an old man"], ans:2, exp:'La place change le sens : « un grand homme » = a great man (par ses mérites), « un homme grand » = a tall man (par la taille).', exp_en:'Position changes the meaning: « un grand homme » = a great man (by his merits), « un homme grand » = a tall man (by his height).', exp_zh:'位置不同，意思不同：« un grand homme » = 伟人（品格），« un homme grand » = 个子高的人（身高）。'},
    ]
  },
  /* ─── 62 ─── */
  {
    id:62, level:'intermediate',
    title:'Les verbes pronominaux', title_en:'Reflexive verbs',
    desc:"Se lever, s'appeler, se coucher…", desc_en:"Se lever, s'appeler, se coucher…",
    content:`<h2>🔄 Les verbes pronominaux</h2>
<p>Les verbes pronominaux sont accompagnés d'un <strong>pronom réfléchi</strong> (me, te, se, nous, vous, se). Ils expriment souvent une action que le sujet fait sur lui-même.</p>
<h3>Conjugaison de "se lever" (présent)</h3>
<table class="vocab-table">
<tr><td>je me lève</td><td>I get up</td></tr>
<tr><td>tu te lèves</td><td>you get up</td></tr>
<tr><td>il/elle se lève</td><td>he/she gets up</td></tr>
<tr><td>nous nous levons</td><td>we get up</td></tr>
<tr><td>vous vous levez</td><td>you get up</td></tr>
<tr><td>ils/elles se lèvent</td><td>they get up</td></tr>
</table>
<h3>Verbes pronominaux courants</h3>
<table class="vocab-table">
<tr><td>s'appeler</td><td>to be called</td></tr>
<tr><td>se lever</td><td>to get up</td></tr>
<tr><td>se coucher</td><td>to go to bed</td></tr>
<tr><td>se laver</td><td>to wash (oneself)</td></tr>
<tr><td>s'habiller</td><td>to get dressed</td></tr>
<tr><td>se reposer</td><td>to rest</td></tr>
<tr><td>se souvenir</td><td>to remember</td></tr>
<tr><td>se promener</td><td>to go for a walk</td></tr>
</table>
<h3>À la forme négative</h3>
<p>Le <strong>ne</strong> se place avant le pronom réfléchi :</p>
<table class="vocab-table">
<tr><td>Je ne me lève pas tôt.</td><td>I don't get up early.</td></tr>
<tr><td>Elle ne se souvient pas.</td><td>She doesn't remember.</td></tr>
</table>
<h3>Au passé composé</h3>
<p>Les verbes pronominaux se conjuguent avec <strong>être</strong> au passé composé :</p>
<table class="vocab-table">
<tr><td>Je me suis levé(e).</td><td>I got up.</td></tr>
<tr><td>Elle s'est couchée.</td><td>She went to bed.</td></tr>
<tr><td>Ils se sont promenés.</td><td>They went for a walk.</td></tr>
</table>
<p>💡 Le participe passé s'accorde avec le sujet !</p>`,
    quiz:[
      {q:'Quelle est la bonne conjugaison de "se laver" à la 1ère personne du singulier ?', q_en:'What is the correct conjugation of “se laver” in the first person singular?', opts:["je se lave","je me lave","je te lave","je lève"], ans:1, exp:'Le pronom réfléchi s\'accorde avec le sujet : je ME lave, tu TE laves, il SE lave, nous NOUS lavons.', exp_en:'The reflexive pronoun agrees with the subject: je ME lave, tu TE laves, il SE lave, nous NOUS lavons.', exp_zh:'自反代词要与主语一致：je ME lave，tu TE laves，il SE lave，nous NOUS lavons。'},
      {q:'Comment dit-on "She goes to bed" ?', q_en:'How do you say “She goes to bed”?', opts:["Elle couche","Elle se couche","Elle te couche","Elle nous couche"], ans:1, exp:'« Se coucher » est pronominal : le pronom se reste à la 3e personne. Elle SE couche = She goes to bed.', exp_en:'« Se coucher » is reflexive: the pronoun se stays in the third person. Elle SE couche = She goes to bed.', exp_zh:'« Se coucher » 是代词式动词，第三人称用 se。Elle SE couche = 她去睡觉。'},
      {q:'Quelle forme négative est correcte ?', q_en:'Which negative form is correct?', opts:["Je me ne lève pas","Je ne me lève pas","Je ne lève me pas","Je ne pas me lève"], ans:1, exp:'À la négation, ne…pas encadre le pronom ET le verbe : je NE me lève PAS. Le pronom réfléchi reste collé au verbe.', exp_en:'In the negative, ne…pas wraps around the pronoun AND the verb: je NE me lève PAS. The reflexive pronoun stays glued to the verb.', exp_zh:'否定时，ne…pas 把「代词＋动词」整体框起来：je NE me lève PAS。自反代词始终紧贴动词。'},
      {q:'Au passé composé, les verbes pronominaux se conjuguent avec :', q_en:'In the passé composé, reflexive verbs are conjugated with:', opts:["avoir","être","faire","aller"], ans:1, exp:'Tous les verbes pronominaux se conjuguent avec ÊTRE au passé composé, sans exception : je me suis levé, nous nous sommes vus.', exp_en:'All reflexive verbs take ÊTRE in the passé composé, without exception: je me suis levé, nous nous sommes vus.', exp_zh:'所有代词式动词在复合过去时中一律用助动词 ÊTRE，没有例外：je me suis levé，nous nous sommes vus。'},
      {q:'Quelle phrase est correcte au passé composé ?', q_en:'Which sentence is correct in the passé composé?', opts:["Elle a se couchée","Elle s'est couché","Elle s'est couchée","Elle est se couchée"], ans:2, exp:'Avec être, le participe s\'accorde avec le sujet quand le pronom est COD : elle s\'est couchéE (féminin singulier).', exp_en:'With être, the participle agrees with the subject when the pronoun is a direct object: elle s\'est couchéE (feminine singular).', exp_zh:'用 être 时，如果自反代词是直接宾语，过去分词要与主语性数一致：elle s\'est couchéE（阴性单数）。'},
    ]
  },
  /* ─── 63 ─── */
  {
    id:63, level:'intermediate',
    title:'Les adverbes', title_en:'Adverbs',
    desc:"Former et utiliser les adverbes en français.", desc_en:'Forming and using French adverbs.',
    content:`<h2>⚡ Les adverbes</h2>
<p>Les adverbes modifient un verbe, un adjectif ou un autre adverbe. Ils sont <strong>invariables</strong> (ils ne s'accordent pas).</p>
<h3>Formation des adverbes en -ment</h3>
<p>On ajoute <strong>-ment</strong> à la forme féminine de l'adjectif :</p>
<table class="vocab-table">
<tr><th>Adjectif (masc.)</th><th>Adjectif (fém.)</th><th>Adverbe</th><th>Sens</th></tr>
<tr><td>lent</td><td>lente</td><td>lentement</td><td>slowly</td></tr>
<tr><td>rapide</td><td>rapide</td><td>rapidement</td><td>quickly</td></tr>
<tr><td>doux</td><td>douce</td><td>doucement</td><td>gently</td></tr>
<tr><td>heureux</td><td>heureuse</td><td>heureusement</td><td>fortunately</td></tr>
<tr><td>certain</td><td>certaine</td><td>certainement</td><td>certainly</td></tr>
</table>
<h3>Adverbes fréquents (à mémoriser)</h3>
<table class="vocab-table">
<tr><td>bien</td><td>well</td></tr>
<tr><td>mal</td><td>badly</td></tr>
<tr><td>très</td><td>very</td></tr>
<tr><td>beaucoup</td><td>a lot</td></tr>
<tr><td>peu</td><td>little / few</td></tr>
<tr><td>souvent</td><td>often</td></tr>
<tr><td>toujours</td><td>always</td></tr>
<tr><td>jamais</td><td>never</td></tr>
<tr><td>déjà</td><td>already</td></tr>
<tr><td>encore</td><td>still / again</td></tr>
<tr><td>vite</td><td>fast / quickly</td></tr>
</table>
<h3>Place de l'adverbe</h3>
<table class="vocab-table">
<tr><td>Elle parle <strong>bien</strong> français.</td><td>She speaks French well.</td></tr>
<tr><td>Il mange <strong>beaucoup</strong>.</td><td>He eats a lot.</td></tr>
<tr><td>Nous allons <strong>souvent</strong> au cinéma.</td><td>We often go to the cinema.</td></tr>
</table>
<p>💡 Au passé composé, l'adverbe court se place entre l'auxiliaire et le participe : <em>J'ai bien dormi.</em></p>`,
    quiz:[
      {q:'Quel est l\'adverbe formé à partir de "heureux" ?', q_en:'Which adverb is formed from “heureux”?', opts:["heureuxement","heureusement","heurément","heureusment"], ans:1, exp:'On forme l\'adverbe sur le FÉMININ de l\'adjectif + -ment : heureux → heureuse → heureusement.', exp_en:'You form the adverb on the FEMININE of the adjective + -ment: heureux → heureuse → heureusement.', exp_zh:'副词由形容词的阴性形式加 -ment 构成：heureux → heureuse → heureusement。'},
      {q:'Que signifie "souvent" ?', q_en:'What does “souvent” mean?', opts:["never","sometimes","often","always"], opts_zh:["从不","有时","经常","总是"], ans:2, exp:'« Souvent » = often. À retenir avec ses voisins : toujours (always), parfois (sometimes), jamais (never).', exp_en:'« Souvent » = often. Learn it with its neighbours: toujours (always), parfois (sometimes), jamais (never).', exp_zh:'« Souvent » = 经常。一起记：toujours（总是）、parfois（有时）、jamais（从不）。'},
      {q:'Quelle phrase est correcte ?', q_en:'Which sentence is correct?', opts:["Elle parle française bien","Elle bien parle français","Elle parle bien français","Elle parle français bien"], ans:2, exp:'L\'adverbe court se place juste APRÈS le verbe conjugué : elle parle BIEN français. Jamais entre le sujet et le verbe.', exp_en:'The short adverb goes right AFTER the conjugated verb: elle parle BIEN français. Never between subject and verb.', exp_zh:'短副词紧跟在变位动词之后：elle parle BIEN français。绝不能放在主语和动词之间。'},
      {q:'Les adverbes sont :', q_en:'Adverbs are:', opts:["variables en genre","variables en nombre","invariables","accordés avec le sujet"], ans:2, exp:'Contrairement aux adjectifs, les adverbes sont INVARIABLES : ils ne s\'accordent ni en genre ni en nombre.', exp_en:'Unlike adjectives, adverbs are INVARIABLE: they agree neither in gender nor in number.', exp_zh:'与形容词不同，副词是不变的：既不随性变化，也不随数变化。'},
      {q:'Au passé composé, où se place l\'adverbe court "bien" ?', q_en:'In the passé composé, where does the short adverb “bien” go?', opts:["Avant l\'auxiliaire","Après le participe","Entre l\'auxiliaire et le participe","En fin de phrase"], ans:2, exp:'Au passé composé, l\'adverbe court se glisse ENTRE l\'auxiliaire et le participe : elle a BIEN travaillé.', exp_en:'In the passé composé, the short adverb slips BETWEEN the auxiliary and the participle: elle a BIEN travaillé.', exp_zh:'在复合过去时中，短副词插在助动词和过去分词之间：elle a BIEN travaillé。'},
    ]
  },
  /* ─── 64 ─── */
  {
    id:64, level:'intermediate',
    title:'Pouvoir, Vouloir, Devoir', title_en:'Modal verbs: can, want, must',
    desc:"Les trois verbes modaux essentiels en français.", desc_en:'The three essential French modal verbs.',
    content:`<h2>💪 Pouvoir, Vouloir, Devoir</h2>
<p>Ces trois verbes modaux sont indispensables. Ils expriment la <strong>capacité</strong>, le <strong>désir</strong> et l'<strong>obligation</strong>.</p>
<h3>POUVOIR (can / to be able to)</h3>
<table class="vocab-table">
<tr><td>je peux</td><td>tu peux</td></tr>
<tr><td>il/elle peut</td><td>nous pouvons</td></tr>
<tr><td>vous pouvez</td><td>ils/elles peuvent</td></tr>
</table>
<p>→ <em>Je peux venir demain.</em> (I can come tomorrow.)</p>
<h3>VOULOIR (to want)</h3>
<table class="vocab-table">
<tr><td>je veux</td><td>tu veux</td></tr>
<tr><td>il/elle veut</td><td>nous voulons</td></tr>
<tr><td>vous voulez</td><td>ils/elles veulent</td></tr>
</table>
<p>→ <em>Elle veut apprendre le français.</em> (She wants to learn French.)</p>
<p>💡 Pour être poli, utilisez le conditionnel : <em>Je voudrais un café.</em> (I would like a coffee.)</p>
<h3>DEVOIR (must / to have to)</h3>
<table class="vocab-table">
<tr><td>je dois</td><td>tu dois</td></tr>
<tr><td>il/elle doit</td><td>nous devons</td></tr>
<tr><td>vous devez</td><td>ils/elles doivent</td></tr>
</table>
<p>→ <em>Tu dois étudier.</em> (You must study.)</p>
<h3>Constructions utiles</h3>
<table class="vocab-table">
<tr><td>Je peux vous aider ?</td><td>Can I help you?</td></tr>
<tr><td>Je voudrais réserver.</td><td>I would like to book.</td></tr>
<tr><td>Vous devez remplir ce formulaire.</td><td>You must fill in this form.</td></tr>
<tr><td>On peut y aller à pied.</td><td>We can walk there.</td></tr>
</table>`,
    quiz:[
      {q:'Quelle est la bonne conjugaison de "pouvoir" à la 3ème personne du pluriel ?', q_en:'What is the correct conjugation of “pouvoir” in the third person plural?', opts:["ils pouvent","ils peuvent","ils pouvoir","ils peuvont"], ans:1, exp:'Pouvoir est irrégulier : je peux, tu peux, il peut, nous pouvons, vous pouvez, ils PEUVENT.', exp_en:'Pouvoir is irregular: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils PEUVENT.', exp_zh:'Pouvoir 是不规则动词：je peux, tu peux, il peut, nous pouvons, vous pouvez, ils PEUVENT。'},
      {q:'"Tu dois partir" signifie :', q_en:'“Tu dois partir” means:', opts:["You want to leave","You can leave","You must leave","You are leaving"], opts_zh:["你想离开","你可以离开","你必须离开","你正在离开"], ans:2, exp:'Devoir exprime l\'obligation : tu dois partir = you must leave. Pouvoir = can, vouloir = want.', exp_en:'Devoir expresses obligation: tu dois partir = you must leave. Pouvoir = can, vouloir = want.', exp_zh:'Devoir 表示义务：tu dois partir = 你必须走。Pouvoir = 能／可以，vouloir = 想要。'},
      {q:'Quelle phrase est la plus polie pour commander ?', q_en:'Which sentence is the most polite way to order?', opts:["Je veux un café.","Je dois un café.","Je voudrais un café.","Je peux un café."], ans:2, exp:'« Je voudrais » est le conditionnel de vouloir : c\'est la formule polie pour commander. « Je veux » sonne brusque.', exp_en:'« Je voudrais » is the conditional of vouloir: it is the polite way to order. « Je veux » sounds abrupt.', exp_zh:'« Je voudrais » 是 vouloir 的条件式，点餐时最礼貌。« Je veux » 听起来生硬。'},
      {q:'Comment dit-on "She can speak French" ?', q_en:'How do you say “She can speak French”?', opts:["Elle veut parler français","Elle doit parler français","Elle peut parler français","Elle parle pouvoir français"], ans:2, exp:'Pouvoir + infinitif exprime la capacité : elle PEUT parler français. Le second verbe reste à l\'infinitif.', exp_en:'Pouvoir + infinitive expresses ability: elle PEUT parler français. The second verb stays in the infinitive.', exp_zh:'Pouvoir + 动词原形表示能力：elle PEUT parler français。第二个动词保持原形。'},
      {q:'Quelle conjugaison de "vouloir" est correcte ?', q_en:'Which conjugation of “vouloir” is correct?', opts:["nous voulons","nous voulez","nous veulent","nous voulont"], ans:0, exp:'Vouloir : je veux, tu veux, il veut, NOUS VOULONS, vous voulez, ils veulent. Nous et vous gardent le radical voul-.', exp_en:'Vouloir: je veux, tu veux, il veut, NOUS VOULONS, vous voulez, ils veulent. Nous and vous keep the stem voul-.', exp_zh:'Vouloir：je veux, tu veux, il veut, NOUS VOULONS, vous voulez, ils veulent。nous 和 vous 保留词干 voul-。'},
    ]
  },
  /* ══════════════════════════════════════
     GRAMMAIRE
  ══════════════════════════════════════ */
  {
    id:65, level:'beginner', tag:'🔤',
    title:'Conjugaison au présent — Verbes du 1er groupe',
    title_en:'Present Tense — 1st Group Verbs',
    desc:'Maîtrisez la conjugaison des verbes en -ER au présent.',
    desc_en:'Master the conjugation of -ER verbs in the present tense.',
    tip:'Les verbes du 1er groupe (en -ER) suivent le modèle : je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
    tip_en:'1st group verbs (-ER) follow the pattern: je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
    example:'Parler → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.',
    example_en:'Parler → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.',
    content:`<h2>🔤 Conjugaison au présent — Verbes du 1er groupe</h2>
<p>Les verbes du <strong>1er groupe</strong> (infinitif en <strong>-ER</strong>) sont les plus nombreux en français. Ils suivent tous le même modèle de conjugaison.</p>
<h3>Terminaisons au présent</h3>
<table class="vocab-table">
<tr><th>Pronom</th><th>Terminaison</th><th>Exemple (parler)</th></tr>
<tr><td>je</td><td>-e</td><td>je parle</td></tr>
<tr><td>tu</td><td>-es</td><td>tu parles</td></tr>
<tr><td>il / elle / on</td><td>-e</td><td>il parle</td></tr>
<tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr>
<tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr>
<tr><td>ils / elles</td><td>-ent</td><td>ils parlent</td></tr>
</table>
<h3>Exemples de verbes du 1er groupe</h3>
<table class="vocab-table">
<tr><td>parler</td><td>to speak</td></tr>
<tr><td>manger</td><td>to eat</td></tr>
<tr><td>aimer</td><td>to love / to like</td></tr>
<tr><td>travailler</td><td>to work</td></tr>
<tr><td>habiter</td><td>to live</td></tr>
<tr><td>écouter</td><td>to listen</td></tr>
<tr><td>regarder</td><td>to watch / to look</td></tr>
<tr><td>chanter</td><td>to sing</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Retirez <strong>-ER</strong> de l'infinitif pour obtenir le radical, puis ajoutez les terminaisons : -e, -es, -e, -ons, -ez, -ent.</div>
<div class="example-box">Parler → <strong>parl</strong> + e → je parle<br>Manger → <strong>mang</strong> + ons → nous mangeons (notez le -e- avant -ons !)</div>`,
    content_en:`<h2>🔤 Present Tense — 1st Group Verbs</h2>
<p><strong>1st group verbs</strong> (infinitive ending in <strong>-ER</strong>) are the most common in French. They all follow the same conjugation pattern.</p>
<h3>Present tense endings</h3>
<table class="vocab-table">
<tr><th>Pronoun</th><th>Ending</th><th>Example (parler)</th></tr>
<tr><td>je</td><td>-e</td><td>je parle</td></tr>
<tr><td>tu</td><td>-es</td><td>tu parles</td></tr>
<tr><td>il / elle / on</td><td>-e</td><td>il parle</td></tr>
<tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr>
<tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr>
<tr><td>ils / elles</td><td>-ent</td><td>ils parlent</td></tr>
</table>
<h3>Common 1st group verbs</h3>
<table class="vocab-table">
<tr><td>parler</td><td>to speak</td></tr>
<tr><td>manger</td><td>to eat</td></tr>
<tr><td>aimer</td><td>to love / to like</td></tr>
<tr><td>travailler</td><td>to work</td></tr>
<tr><td>habiter</td><td>to live</td></tr>
<tr><td>écouter</td><td>to listen</td></tr>
<tr><td>regarder</td><td>to watch / to look</td></tr>
<tr><td>chanter</td><td>to sing</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Remove <strong>-ER</strong> from the infinitive to get the stem, then add the endings: -e, -es, -e, -ons, -ez, -ent.</div>
<div class="example-box">Parler → <strong>parl</strong> + e → je parle<br>Manger → <strong>mang</strong> + ons → nous mangeons (note the extra -e- before -ons!)</div>`,
    quiz:[
      {q:'Conjuguez "parler" — Je ___ français.', q_en:'Conjugate “parler” — Je ___ français.', opts:['parle','parles','parlons','parlent'], ans:0, exp:'1er groupe (-er) au présent : je parlE. Terminaisons : -e, -es, -e, -ons, -ez, -ent.', exp_en:'First group (-er) in the present: je parlE. Endings: -e, -es, -e, -ons, -ez, -ent.', exp_zh:'第一组（-er）现在时：je parlE。词尾：-e, -es, -e, -ons, -ez, -ent。'},
      {q:'Conjuguez "manger" — Nous ___ au restaurant.', q_en:'Conjugate “manger” — Nous ___ au restaurant.', opts:['mangeons','mangez','mangent','manges'], ans:0, exp:'Les verbes en -ger gardent le e devant -ons pour conserver le son [ʒ] : nous mangEons, nous voyageons.', exp_en:'Verbs in -ger keep the e before -ons to preserve the [ʒ] sound: nous mangEons, nous voyageons.', exp_zh:'以 -ger 结尾的动词在 -ons 前保留 e，以保持 [ʒ] 音：nous mangEons，nous voyageons。'},
      {q:'Conjuguez "aimer" — Ils ___ la musique.', q_en:'Conjugate “aimer” — Ils ___ la musique.', opts:['aiment','aime','aimons','aimez'], ans:0, exp:'3e personne du pluriel : -ent. Ils aiment. Attention : cette terminaison ne se prononce pas.', exp_en:'Third person plural: -ent. Ils aiment. Careful: this ending is silent.', exp_zh:'第三人称复数：-ent。Ils aiment。注意：这个词尾不发音。'},
      {q:'Conjuguez "travailler" — Tu ___ beaucoup.', q_en:'Conjugate “travailler” — Tu ___ beaucoup.', opts:['travailles','travaille','travaillons','travaillez'], ans:0, exp:'2e personne du singulier : -es. Tu travailles. Le -s final est muet, mais obligatoire à l\'écrit.', exp_en:'Second person singular: -es. Tu travailles. The final -s is silent but compulsory in writing.', exp_zh:'第二人称单数：-es。Tu travailles。词尾的 -s 不发音，但书写时必须有。'},
      {q:'Conjuguez "habiter" — Vous ___ à Paris.', q_en:'Conjugate “habiter” — Vous ___ à Paris.', opts:['habitez','habite','habitons','habitent'], ans:0, exp:'2e personne du pluriel : -ez. Vous habitez. C\'est aussi la forme de politesse (vouvoiement).', exp_en:'Second person plural: -ez. Vous habitez. It is also the polite form (vouvoiement).', exp_zh:'第二人称复数：-ez。Vous habitez。这也是敬语形式（用 vous）。'},
      {q:'Conjuguez "regarder" — Elle ___ la télévision.', q_en:'Conjugate “regarder” — Elle ___ la télévision.', opts:['regarde','regardes','regardons','regardez'], ans:0, exp:'Elle = 3e personne du singulier : -e. Elle regarde. Même forme que « je » pour le 1er groupe.', exp_en:'Elle = third person singular: -e. Elle regarde. Same form as « je » for the first group.', exp_zh:'Elle = 第三人称单数：-e。Elle regarde。第一组动词中它和 « je » 形式相同。'},
      {q:'Conjuguez "écouter" — Nous ___ de la musique.', q_en:'Conjugate “écouter” — Nous ___ de la musique.', opts:['écoutons','écoutez','écoutent','écoute'], ans:0, exp:'Nous → -ons, toujours. Nous écoutons. Devant une voyelle, on fait la liaison : nous_écoutons.', exp_en:'Nous → -ons, always. Nous écoutons. Before a vowel you make the liaison: nous_écoutons.', exp_zh:'Nous 永远用 -ons。Nous écoutons。后接元音时要连诵：nous_écoutons。'},
      {q:'Conjuguez "chanter" — Je ___ sous la pluie.', q_en:'Conjugate “chanter” — Je ___ sous la pluie.', opts:['chante','chantes','chantons','chantent'], ans:0, exp:'Je → -e. Je chante. Attention à ne pas ajouter de -s : « je chantes » est une faute fréquente.', exp_en:'Je → -e. Je chante. Careful not to add an -s: « je chantes » is a common mistake.', exp_zh:'Je → -e。Je chante。注意不要加 -s：« je chantes » 是常见错误。'},
    ]
  },
  {
    id:66, level:'beginner', tag:'🔤',
    title:"L'accord des adjectifs en genre et en nombre",
    title_en:'Adjective Agreement in Gender and Number',
    desc:'Apprenez à accorder les adjectifs avec le nom.',
    desc_en:'Learn to make adjectives agree with the noun.',
    tip:"En français, l'adjectif s'accorde avec le nom : on ajoute -e pour le féminin et -s pour le pluriel.",
    tip_en:'In French, adjectives agree with the noun: add -e for feminine, -s for plural.',
    example:'Un homme grand → une femme grande. Un livre intéressant → des livres intéressants.',
    example_en:'Un homme grand → une femme grande. Un livre intéressant → des livres intéressants.',
    content:`<h2>🔤 L'accord des adjectifs en genre et en nombre</h2>
<p>En français, les adjectifs <strong>s'accordent</strong> avec le nom qu'ils qualifient en genre (masculin/féminin) et en nombre (singulier/pluriel).</p>
<h3>Règles de base</h3>
<table class="vocab-table">
<tr><th>Forme</th><th>Règle</th><th>Exemple</th></tr>
<tr><td>Masculin singulier</td><td>Forme de base</td><td>un livre <strong>intéressant</strong></td></tr>
<tr><td>Féminin singulier</td><td>+ -e</td><td>une histoire <strong>intéressante</strong></td></tr>
<tr><td>Masculin pluriel</td><td>+ -s</td><td>des livres <strong>intéressants</strong></td></tr>
<tr><td>Féminin pluriel</td><td>+ -es</td><td>des histoires <strong>intéressantes</strong></td></tr>
</table>
<h3>Cas particuliers</h3>
<table class="vocab-table">
<tr><th>Cas</th><th>Masculin</th><th>Féminin</th></tr>
<tr><td>-eux / -euse</td><td>heureux</td><td>heureuse</td></tr>
<tr><td>-if / -ive</td><td>actif</td><td>active</td></tr>
<tr><td>-eau / -elle</td><td>beau</td><td>belle</td></tr>
<tr><td>-eau pluriel</td><td>beaux</td><td>belles</td></tr>
<tr><td>-al / -aux</td><td>national / nationaux</td><td>nationale / nationales</td></tr>
<tr><td>-el / -elle</td><td>naturel</td><td>naturelle</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Si l'adjectif masculin se termine par -e (comme <em>jeune</em>, <em>rouge</em>, <em>rapide</em>), il ne change pas au féminin !</div>
<div class="example-box">Un homme <strong>grand</strong> → une femme <strong>grande</strong><br>Un garçon <strong>sérieux</strong> → une fille <strong>sérieuse</strong><br>Un film <strong>nouveau</strong> → des films <strong>nouveaux</strong></div>`,
    content_en:`<h2>🔤 Adjective Agreement in Gender and Number</h2>
<p>In French, adjectives <strong>agree</strong> with the noun they describe in gender (masculine/feminine) and number (singular/plural).</p>
<h3>Basic rules</h3>
<table class="vocab-table">
<tr><th>Form</th><th>Rule</th><th>Example</th></tr>
<tr><td>Masculine singular</td><td>Base form</td><td>un livre <strong>intéressant</strong></td></tr>
<tr><td>Feminine singular</td><td>Add -e</td><td>une histoire <strong>intéressante</strong></td></tr>
<tr><td>Masculine plural</td><td>Add -s</td><td>des livres <strong>intéressants</strong></td></tr>
<tr><td>Feminine plural</td><td>Add -es</td><td>des histoires <strong>intéressantes</strong></td></tr>
</table>
<h3>Irregular patterns</h3>
<table class="vocab-table">
<tr><th>Pattern</th><th>Masculine</th><th>Feminine</th></tr>
<tr><td>-eux / -euse</td><td>heureux</td><td>heureuse</td></tr>
<tr><td>-if / -ive</td><td>actif</td><td>active</td></tr>
<tr><td>-eau / -elle</td><td>beau</td><td>belle</td></tr>
<tr><td>-eau plural</td><td>beaux</td><td>belles</td></tr>
<tr><td>-al / -aux</td><td>national / nationaux</td><td>nationale / nationales</td></tr>
<tr><td>-el / -elle</td><td>naturel</td><td>naturelle</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> If the masculine adjective already ends in -e (like <em>jeune</em>, <em>rouge</em>, <em>rapide</em>), the feminine form stays the same!</div>
<div class="example-box">Un homme <strong>grand</strong> → une femme <strong>grande</strong><br>Un garçon <strong>sérieux</strong> → une fille <strong>sérieuse</strong><br>Un film <strong>nouveau</strong> → des films <strong>nouveaux</strong></div>`,
    quiz:[
      {q:'Choisissez la bonne forme : Une maison ___ (grand).', q_en:'Choose the correct form: Une maison ___ (grand).', opts:['grande','grand','grands','grandes'], ans:0, exp:'Nom féminin singulier → adjectif au féminin singulier : une maison grandE.', exp_en:'Feminine singular noun → feminine singular adjective: une maison grandE.', exp_zh:'阴性单数名词 → 形容词用阴性单数：une maison grandE。'},
      {q:'Choisissez la bonne forme : Des enfants ___ (heureux).', q_en:'Choose the correct form: Des enfants ___ (heureux).', opts:['heureux','heureuse','heureuses','heureus'], ans:0, exp:'Les adjectifs déjà terminés par -x (ou -s) ne changent pas au masculin pluriel : des enfants heureux.', exp_en:'Adjectives already ending in -x (or -s) do not change in the masculine plural: des enfants heureux.', exp_zh:'本来就以 -x（或 -s）结尾的形容词，阳性复数不变：des enfants heureux。'},
      {q:'Choisissez la bonne forme : Une femme ___ (beau).', q_en:'Choose the correct form: Une femme ___ (beau).', opts:['belle','beau','beaux','belles'], ans:0, exp:'Beau a une forme féminine irrégulière : beau → BELLE (et bel devant une voyelle : un bel homme).', exp_en:'Beau has an irregular feminine: beau → BELLE (and bel before a vowel: un bel homme).', exp_zh:'Beau 的阴性形式不规则：beau → BELLE（元音前用 bel：un bel homme）。'},
      {q:'Choisissez la bonne forme : Des fleurs ___ (rouge).', q_en:'Choose the correct form: Des fleurs ___ (rouge).', opts:['rouges','rouge','rougeuse','rougs'], ans:0, exp:'Les adjectifs en -e ne changent pas au féminin, mais prennent bien le -s au pluriel : des fleurs rougeS.', exp_en:'Adjectives ending in -e do not change in the feminine, but they do take -s in the plural: des fleurs rougeS.', exp_zh:'以 -e 结尾的形容词阴性不变，但复数仍要加 -s：des fleurs rougeS。'},
      {q:'Choisissez la bonne forme : Un garçon ___ (sérieux).', q_en:'Choose the correct form: Un garçon ___ (sérieux).', opts:['sérieux','sérieuse','sérieuses','sérieusse'], ans:0, exp:'Sérieux se termine déjà par -x : au masculin singulier comme au masculin pluriel, la forme est identique.', exp_en:'Sérieux already ends in -x: the masculine singular and masculine plural are identical.', exp_zh:'Sérieux 本来就以 -x 结尾：阳性单数和阳性复数形式相同。'},
      {q:'Choisissez la bonne forme : Une fille ___ (actif).', q_en:'Choose the correct form: Une fille ___ (actif).', opts:['active','actif','actifs','actives'], ans:0, exp:'Les adjectifs en -f font leur féminin en -ve : actif → active, sportif → sportive, neuf → neuve.', exp_en:'Adjectives in -f form their feminine in -ve: actif → active, sportif → sportive, neuf → neuve.', exp_zh:'以 -f 结尾的形容词阴性变 -ve：actif → active，sportif → sportive，neuf → neuve。'},
      {q:'Choisissez la bonne forme : Des livres ___ (nouveau).', q_en:'Choose the correct form: Des livres ___ (nouveau).', opts:['nouveaux','nouveau','nouvelles','nouvel'], ans:0, exp:'Les adjectifs en -eau font leur pluriel en -eaux : nouveau → nouveaux, beau → beaux.', exp_en:'Adjectives in -eau form their plural in -eaux: nouveau → nouveaux, beau → beaux.', exp_zh:'以 -eau 结尾的形容词复数变 -eaux：nouveau → nouveaux，beau → beaux。'},
      {q:'Choisissez la bonne forme : Une histoire ___ (long).', q_en:'Choose the correct form: Une histoire ___ (long).', opts:['longue','long','longs','longues'], ans:0, exp:'Long a un féminin irrégulier avec deux u : long → longUE (comme blanc → blanche).', exp_en:'Long has an irregular feminine spelling: long → longUE (like blanc → blanche).', exp_zh:'Long 的阴性拼写不规则：long → longUE（类似 blanc → blanche）。'},
    ]
  },
  {
    id:67, level:'beginner', tag:'🔤',
    title:'Compléter la phrase — Les prépositions',
    title_en:'Fill in the Blank — Prepositions',
    desc:'Pratiquez les prépositions de lieu, temps et direction.',
    desc_en:'Practice prepositions of place, time and direction.',
    tip:"Les prépositions clés : à (at/to), de (from/of), en (in), dans (in/inside), sur (on), sous (under), avec (with), pour (for), sans (without).",
    tip_en:"Key prepositions: à (at/to), de (from/of), en (in), dans (in/inside), sur (on), sous (under), avec (with), pour (for), sans (without).",
    example:"Je vais à Paris. Il vient de Lyon. Elle est dans la maison.",
    example_en:"I'm going to Paris. He comes from Lyon. She is inside the house.",
    content:`<h2>🔤 Les prépositions — Compléter la phrase</h2>
<p>Les prépositions relient les mots entre eux et indiquent des relations de <strong>lieu</strong>, de <strong>temps</strong>, de <strong>direction</strong> ou de <strong>manière</strong>.</p>
<h3>Prépositions de lieu</h3>
<table class="vocab-table">
<tr><td>à</td><td>at / to (city)</td><td>Je suis à Paris.</td></tr>
<tr><td>de</td><td>from / of</td><td>Il vient de Lyon.</td></tr>
<tr><td>en</td><td>in (country/fem.)</td><td>Elle habite en France.</td></tr>
<tr><td>au / aux</td><td>in/to (country/masc.)</td><td>Il va au Canada.</td></tr>
<tr><td>dans</td><td>in / inside</td><td>Le chat est dans la boîte.</td></tr>
<tr><td>sur</td><td>on</td><td>Le livre est sur la table.</td></tr>
<tr><td>sous</td><td>under</td><td>Le chien est sous le lit.</td></tr>
</table>
<h3>Autres prépositions essentielles</h3>
<table class="vocab-table">
<tr><td>avec</td><td>with</td><td>Je travaille avec Marie.</td></tr>
<tr><td>pour</td><td>for</td><td>C'est pour toi.</td></tr>
<tr><td>sans</td><td>without</td><td>Un café sans sucre.</td></tr>
<tr><td>par</td><td>by / through</td><td>On passe par Lyon.</td></tr>
<tr><td>en</td><td>by (transport)</td><td>Je voyage en avion.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Pays fémins → <em>en</em> (en France, en Espagne). Pays masculins → <em>au</em> (au Japon, au Brésil). Pays pluriels → <em>aux</em> (aux États-Unis).</div>`,
    content_en:`<h2>🔤 Prepositions — Fill in the Blank</h2>
<p>Prepositions link words and indicate relationships of <strong>place</strong>, <strong>time</strong>, <strong>direction</strong> or <strong>manner</strong>.</p>
<h3>Prepositions of place</h3>
<table class="vocab-table">
<tr><td>à</td><td>at / to (city)</td><td>Je suis à Paris. (I'm in Paris.)</td></tr>
<tr><td>de</td><td>from / of</td><td>Il vient de Lyon. (He comes from Lyon.)</td></tr>
<tr><td>en</td><td>in (feminine country)</td><td>Elle habite en France. (She lives in France.)</td></tr>
<tr><td>au / aux</td><td>in/to (masculine country)</td><td>Il va au Canada. (He goes to Canada.)</td></tr>
<tr><td>dans</td><td>in / inside</td><td>Le chat est dans la boîte. (The cat is in the box.)</td></tr>
<tr><td>sur</td><td>on</td><td>Le livre est sur la table. (The book is on the table.)</td></tr>
<tr><td>sous</td><td>under</td><td>Le chien est sous le lit. (The dog is under the bed.)</td></tr>
</table>
<h3>Other essential prepositions</h3>
<table class="vocab-table">
<tr><td>avec</td><td>with</td></tr>
<tr><td>pour</td><td>for</td></tr>
<tr><td>sans</td><td>without</td></tr>
<tr><td>par</td><td>by / through</td></tr>
<tr><td>en</td><td>by (transport)</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Feminine countries → <em>en</em> (en France, en Espagne). Masculine countries → <em>au</em> (au Japon, au Brésil). Plural countries → <em>aux</em> (aux États-Unis).</div>`,
    quiz:[
      {q:"Je vais ___ Paris ce weekend.", opts:['à','de','en','sur'], ans:0, exp:'Devant un nom de ville, on emploie À : je vais à Paris, à Tokyo, à Montréal.', exp_en:'Before a city name you use À: je vais à Paris, à Tokyo, à Montréal.', exp_zh:'城市名前用 À：je vais à Paris，à Tokyo，à Montréal。'},
      {q:"Le livre est ___ la table.", opts:['sur','sous','dans','avec'], ans:0, exp:'SUR indique le contact par-dessus : le livre est sur la table. SOUS = en dessous.', exp_en:'SUR indicates contact from above: le livre est sur la table. SOUS = underneath.', exp_zh:'SUR 表示在……上面（有接触）：le livre est sur la table。SOUS = 在下面。'},
      {q:"Elle vient ___ Canada.", opts:['du','de','en','au'], ans:0, exp:'Provenance d\'un pays masculin : de + le = DU. Elle vient DU Canada, DU Japon, mais DE France (féminin).', exp_en:'Origin from a masculine country: de + le = DU. Elle vient DU Canada, DU Japon, but DE France (feminine).', exp_zh:'来自阳性国家：de + le = DU。Elle vient DU Canada，DU Japon；阴性国家用 DE：DE France。'},
      {q:"Il travaille ___ une banque.", opts:['dans','sur','à','de'], ans:0, exp:'DANS indique l\'intérieur d\'un lieu délimité : il travaille dans une banque, dans un bureau.', exp_en:'DANS indicates the inside of an enclosed place: il travaille dans une banque, dans un bureau.', exp_zh:'DANS 表示在某个封闭空间内部：il travaille dans une banque，dans un bureau。'},
      {q:"Nous partons ___ avion.", opts:['en','par','avec','à'], ans:0, exp:'Moyen de transport dans lequel on entre : EN avion, EN train, EN voiture. Mais À pied, À vélo.', exp_en:'Transport you get inside: EN avion, EN train, EN voiture. But À pied, À vélo.', exp_zh:'可以进入内部的交通工具用 EN：EN avion，EN train，EN voiture。但步行、骑车用 À：À pied，À vélo。'},
      {q:"Le chat est ___ le canapé.", opts:['sous','sur','dans','avec'], ans:0, exp:'SOUS = en dessous de. Le chat est sous le canapé (il est caché dessous).', exp_en:'SOUS = underneath. Le chat est sous le canapé (it is hidden below it).', exp_zh:'SOUS = 在……下面。Le chat est sous le canapé（藏在沙发底下）。'},
      {q:"Je parle ___ mon ami.", opts:['avec','à','de','pour'], ans:0, exp:'Parler AVEC quelqu\'un = converser ensemble. Parler À quelqu\'un = s\'adresser à lui. Parler DE = au sujet de.', exp_en:'Parler AVEC someone = converse together. Parler À someone = address them. Parler DE = about.', exp_zh:'Parler AVEC 某人 = 与某人交谈。Parler À 某人 = 对某人说。Parler DE = 谈论某事。'},
      {q:"Il rentre ___ travail à 18h.", opts:['du','de','au','en'], ans:0, exp:'Rentrer de + le travail = DU travail. Même contraction que « du Canada » : de + le = du.', exp_en:'Rentrer de + le travail = DU travail. Same contraction as « du Canada »: de + le = du.', exp_zh:'Rentrer de + le travail = DU travail。与 « du Canada » 同样的缩合：de + le = du。'},
    ]
  },
  /* ══════════════════════════════════════
     CONNECTEURS LOGIQUES
  ══════════════════════════════════════ */
  {
    id:68, level:'intermediate', tag:'🔗',
    title:'Les connecteurs logiques — Addition & Opposition',
    title_en:'Logical Connectors — Addition & Opposition',
    desc:'Maîtrisez les connecteurs pour relier vos idées.',
    desc_en:'Master connectors to link your ideas.',
    tip:"Addition : de plus, en outre, également, non seulement... mais aussi. Opposition : cependant, néanmoins, toutefois, en revanche, par contre, or, malgré.",
    tip_en:"Addition: de plus, en outre, également, non seulement... mais aussi. Opposition: cependant, néanmoins, toutefois, en revanche, par contre, or, malgré.",
    example:"Il est intelligent. De plus, il est travailleur. Il est riche. Cependant, il n'est pas heureux.",
    example_en:"He is intelligent. Moreover, he is hardworking. He is rich. However, he is not happy.",
    content:`<h2>🔗 Les connecteurs logiques — Addition & Opposition</h2>
<p>Les connecteurs logiques organisent vos idées et rendent votre discours plus clair et cohérent.</p>
<h3>Connecteurs d'addition</h3>
<table class="vocab-table">
<tr><th>Connecteur</th><th>Anglais</th><th>Exemple</th></tr>
<tr><td>de plus</td><td>moreover / furthermore</td><td>Il travaille dur. De plus, il est talentueux.</td></tr>
<tr><td>en outre</td><td>in addition</td><td>En outre, il parle trois langues.</td></tr>
<tr><td>également</td><td>also / as well</td><td>Elle est également très créative.</td></tr>
<tr><td>non seulement… mais aussi</td><td>not only… but also</td><td>Non seulement il chante, mais il danse aussi.</td></tr>
<tr><td>par ailleurs</td><td>besides / moreover</td><td>Par ailleurs, les résultats sont excellents.</td></tr>
</table>
<h3>Connecteurs d'opposition</h3>
<table class="vocab-table">
<tr><th>Connecteur</th><th>Anglais</th><th>Exemple</th></tr>
<tr><td>cependant</td><td>however</td><td>Il est riche. Cependant, il n'est pas heureux.</td></tr>
<tr><td>néanmoins</td><td>nevertheless</td><td>Il était fatigué. Néanmoins, il a continué.</td></tr>
<tr><td>toutefois</td><td>however / yet</td><td>C'est difficile. Toutefois, c'est possible.</td></tr>
<tr><td>en revanche</td><td>on the other hand</td><td>Le nord est froid. En revanche, le sud est chaud.</td></tr>
<tr><td>malgré (+ nom)</td><td>despite</td><td>Malgré la pluie, il est sorti.</td></tr>
<tr><td>or</td><td>now / yet (logical)</td><td>Je cherchais Marc. Or, il était parti.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> <em>De plus</em> et <em>en outre</em> s'emploient en début de phrase. <em>Également</em> se place généralement avant le verbe ou en fin de phrase.</div>`,
    content_en:`<h2>🔗 Logical Connectors — Addition & Opposition</h2>
<p>Logical connectors organise your ideas and make your writing clearer and more coherent.</p>
<h3>Addition connectors</h3>
<table class="vocab-table">
<tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
<tr><td>de plus</td><td>moreover / furthermore</td><td>Il travaille dur. De plus, il est talentueux.</td></tr>
<tr><td>en outre</td><td>in addition</td><td>En outre, il parle trois langues.</td></tr>
<tr><td>également</td><td>also / as well</td><td>Elle est également très créative.</td></tr>
<tr><td>non seulement… mais aussi</td><td>not only… but also</td><td>Non seulement il chante, mais il danse aussi.</td></tr>
<tr><td>par ailleurs</td><td>besides / moreover</td><td>Par ailleurs, les résultats sont excellents.</td></tr>
</table>
<h3>Opposition connectors</h3>
<table class="vocab-table">
<tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
<tr><td>cependant</td><td>however</td><td>Il est riche. Cependant, il n'est pas heureux.</td></tr>
<tr><td>néanmoins</td><td>nevertheless</td><td>Il était fatigué. Néanmoins, il a continué.</td></tr>
<tr><td>toutefois</td><td>however / yet</td><td>C'est difficile. Toutefois, c'est possible.</td></tr>
<tr><td>en revanche</td><td>on the other hand</td><td>Le nord est froid. En revanche, le sud est chaud.</td></tr>
<tr><td>malgré (+ noun)</td><td>despite</td><td>Malgré la pluie, il est sorti.</td></tr>
<tr><td>or</td><td>now / yet (logical)</td><td>Je cherchais Marc. Or, il était parti.</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> <em>De plus</em> and <em>en outre</em> come at the start of a sentence. <em>Également</em> usually goes before the verb or at the end of the sentence.</div>`,
    quiz:[
      {q:"Il travaille beaucoup. ___, il réussit toujours. (addition)", q_en:'Il travaille beaucoup. ___, il réussit toujours. (addition)', opts:['De plus','Cependant','Or','Malgré'], ans:0, exp:'« De plus » ajoute un argument dans le même sens. « Cependant » et « or » marquent au contraire une opposition.', exp_en:'« De plus » adds an argument in the same direction. « Cependant » and « or » mark an opposition instead.', exp_zh:'« De plus » 用来补充同方向的论据。« Cependant » 和 « or » 则表示转折。'},
      {q:"Il fait beau. ___, il reste chez lui. (opposition)", q_en:'Il fait beau. ___, il reste chez lui. (contrast)', opts:['Cependant','De plus','En effet','Donc'], ans:0, exp:'« Cependant » introduit une opposition : le beau temps aurait dû le faire sortir, mais il reste chez lui.', exp_en:'« Cependant » introduces an opposition: the good weather should have made him go out, but he stays home.', exp_zh:'« Cependant » 引出转折：天气好本该出门，但他却待在家里。'},
      {q:"Elle aime le café. ___, elle en boit cinq par jour. (addition)", q_en:'Elle aime le café. ___, elle en boit cinq par jour. (addition)', opts:['En outre','Toutefois','Malgré','Or'], ans:0, exp:'« En outre » = de plus, en supplément. C\'est un connecteur d\'addition, plus soutenu que « et ».', exp_en:'« En outre » = furthermore, in addition. It is an addition connector, more formal than « et ».', exp_zh:'« En outre » = 此外、而且。属于递进连接词，比 « et » 更正式。'},
      {q:"Il voulait partir. ___, son patron l'en a empêché. (opposition)", q_en:'Il voulait partir. ___, son patron l\'en a empêché. (contrast)', opts:['Néanmoins','De plus','En outre','Ainsi'], ans:0, exp:'« Néanmoins » = pourtant, malgré cela. Il marque une opposition entre l\'intention et ce qui s\'est passé.', exp_en:'« Néanmoins » = nevertheless, in spite of that. It marks an opposition between the intention and what happened.', exp_zh:'« Néanmoins » = 然而、尽管如此。表示意愿与结果之间的对立。'},
      {q:"Le nord est froid. ___, le sud est chaud. (opposition)", q_en:'Le nord est froid. ___, le sud est chaud. (contrast)', opts:['En revanche','De plus','En effet','Car'], ans:0, exp:'« En revanche » oppose deux réalités symétriques : le nord est froid, en revanche le sud est chaud.', exp_en:'« En revanche » contrasts two symmetrical facts: the north is cold, en revanche the south is hot.', exp_zh:'« En revanche » 用于两个对称事实的对比：北方冷，而南方热。'},
      {q:"Il est fort en maths. ___, il est bon en langues. (addition)", q_en:'Il est fort en maths. ___, il est bon en langues. (addition)', opts:['Non seulement... mais aussi','Cependant','Or','Malgré'], ans:0, exp:'« Non seulement… mais aussi » est la structure d\'addition emphatique : elle cumule deux qualités.', exp_en:'« Non seulement… mais aussi » is the emphatic addition structure: it stacks two qualities.', exp_zh:'« Non seulement… mais aussi »（不但……而且……）是强调式的递进结构，叠加两个优点。'},
      {q:"Elle était fatiguée. ___, elle a fini son travail. (opposition)", q_en:'Elle était fatiguée. ___, elle a fini son travail. (contrast)', opts:['Malgré tout','En outre','De plus','En effet'], ans:0, exp:'« Malgré tout » = en dépit de la fatigue. C\'est une opposition : le résultat contredit l\'obstacle.', exp_en:'« Malgré tout » = in spite of the tiredness. It is an opposition: the result contradicts the obstacle.', exp_zh:'« Malgré tout » = 尽管如此。表示转折：结果与困难相反。'},
      {q:"Il parle français. ___, il parle espagnol. (addition)", q_en:'Il parle français. ___, il parle espagnol. (addition)', opts:['En outre','Toutefois','Or','Bien que'], ans:0, exp:'« En outre » ajoute une deuxième langue à la première. « Toutefois » et « or » marqueraient une opposition.', exp_en:'« En outre » adds a second language to the first. « Toutefois » and « or » would mark an opposition.', exp_zh:'« En outre » 在第一门语言之外补充第二门。« Toutefois » 和 « or » 则表示转折。'},
    ]
  },
  {
    id:69, level:'intermediate', tag:'🔗',
    title:'Les connecteurs logiques — Cause & Conséquence',
    title_en:'Logical Connectors — Cause & Consequence',
    desc:'Exprimez les liens de cause et conséquence à l\'écrit.',
    desc_en:'Express cause and consequence links in writing.',
    tip:"Cause : car, parce que, puisque, étant donné que, en effet, grâce à, à cause de. Conséquence : donc, ainsi, par conséquent, c'est pourquoi, d'où.",
    tip_en:"Cause: car, parce que, puisque, étant donné que, en effet, grâce à, à cause de. Consequence: donc, ainsi, par conséquent, c'est pourquoi, d'où.",
    example:"Il est absent car il est malade. Il a travaillé dur. Par conséquent, il a réussi.",
    example_en:"He is absent because he is sick. He worked hard. Consequently, he succeeded.",
    content:`<h2>🔗 Les connecteurs logiques — Cause & Conséquence</h2>
<p>Ces connecteurs expriment le <strong>pourquoi</strong> (cause) et le <strong>résultat</strong> (conséquence) d'une action ou d'un événement.</p>
<h3>Connecteurs de cause</h3>
<table class="vocab-table">
<tr><th>Connecteur</th><th>Anglais</th><th>Exemple</th></tr>
<tr><td>car</td><td>for / because</td><td>Il est absent <strong>car</strong> il est malade.</td></tr>
<tr><td>parce que</td><td>because</td><td>Je reste <strong>parce qu'</strong>il pleut.</td></tr>
<tr><td>puisque</td><td>since / as</td><td><strong>Puisque</strong> tu es là, aide-moi.</td></tr>
<tr><td>étant donné que</td><td>given that</td><td><strong>Étant donné qu'</strong>il est tard, on part.</td></tr>
<tr><td>grâce à (+ nom)</td><td>thanks to</td><td><strong>Grâce à</strong> ton aide, j'ai réussi.</td></tr>
<tr><td>à cause de (+ nom)</td><td>because of</td><td><strong>À cause de</strong> la grève, les trains sont bloqués.</td></tr>
</table>
<h3>Connecteurs de conséquence</h3>
<table class="vocab-table">
<tr><th>Connecteur</th><th>Anglais</th><th>Exemple</th></tr>
<tr><td>donc</td><td>therefore / so</td><td>Je pense, <strong>donc</strong> je suis.</td></tr>
<tr><td>par conséquent</td><td>consequently</td><td>Il a travaillé dur. <strong>Par conséquent</strong>, il a réussi.</td></tr>
<tr><td>c'est pourquoi</td><td>that is why</td><td>Il pleut. <strong>C'est pourquoi</strong> le match est annulé.</td></tr>
<tr><td>ainsi</td><td>thus / so</td><td><strong>Ainsi</strong>, la paix fut rétablie.</td></tr>
<tr><td>d'où</td><td>hence / whence</td><td>Il ne comprend pas. <strong>D'où</strong> sa confusion.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Différence clé : <em>grâce à</em> = cause positive (bonne chose), <em>à cause de</em> = cause négative (mauvaise chose ou neutre).</div>
<div class="example-box">Grâce à son talent, il a réussi. ✅ (positive)<br>À cause de la pluie, le match est annulé. ✅ (negative)</div>`,
    content_en:`<h2>🔗 Logical Connectors — Cause & Consequence</h2>
<p>These connectors express the <strong>reason why</strong> (cause) and the <strong>result</strong> (consequence) of an action or event.</p>
<h3>Cause connectors</h3>
<table class="vocab-table">
<tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
<tr><td>car</td><td>for / because</td><td>Il est absent <strong>car</strong> il est malade.</td></tr>
<tr><td>parce que</td><td>because</td><td>Je reste <strong>parce qu'</strong>il pleut.</td></tr>
<tr><td>puisque</td><td>since / as</td><td><strong>Puisque</strong> tu es là, aide-moi.</td></tr>
<tr><td>étant donné que</td><td>given that</td><td><strong>Étant donné qu'</strong>il est tard, on part.</td></tr>
<tr><td>grâce à (+ noun)</td><td>thanks to</td><td><strong>Grâce à</strong> ton aide, j'ai réussi.</td></tr>
<tr><td>à cause de (+ noun)</td><td>because of</td><td><strong>À cause de</strong> la grève, les trains sont bloqués.</td></tr>
</table>
<h3>Consequence connectors</h3>
<table class="vocab-table">
<tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
<tr><td>donc</td><td>therefore / so</td><td>Je pense, <strong>donc</strong> je suis.</td></tr>
<tr><td>par conséquent</td><td>consequently</td><td>Il a travaillé dur. <strong>Par conséquent</strong>, il a réussi.</td></tr>
<tr><td>c'est pourquoi</td><td>that is why</td><td>Il pleut. <strong>C'est pourquoi</strong> le match est annulé.</td></tr>
<tr><td>ainsi</td><td>thus / so</td><td><strong>Ainsi</strong>, la paix fut rétablie.</td></tr>
<tr><td>d'où</td><td>hence / whence</td><td>Il ne comprend pas. <strong>D'où</strong> sa confusion.</td></tr>
</table>
<div class="tip-box"><strong>💡 Tip:</strong> Key difference: <em>grâce à</em> = positive cause (good thing), <em>à cause de</em> = negative cause (bad thing or neutral).</div>
<div class="example-box">Grâce à son talent, il a réussi. ✅ (positive)<br>À cause de la pluie, le match est annulé. ✅ (negative)</div>`,
    quiz:[
      {q:"Il est absent ___ il est malade. (cause)", q_en:'Il est absent ___ il est malade. (cause)', opts:['car','donc','ainsi','or'], ans:0, exp:'« Car » introduit la cause et se place toujours en milieu de phrase, après la conséquence.', exp_en:'« Car » introduces the cause and always comes mid-sentence, after the consequence.', exp_zh:'« Car » 引出原因，永远位于句中，放在结果之后。'},
      {q:"Il a beaucoup étudié. ___, il a réussi. (conséquence)", q_en:'Il a beaucoup étudié. ___, il a réussi. (consequence)', opts:['Par conséquent','Car','Puisque','Bien que'], ans:0, exp:'« Par conséquent » introduit la conséquence : beaucoup d\'efforts → réussite. « Car » et « puisque » donnent la cause.', exp_en:'« Par conséquent » introduces the consequence: a lot of effort → success. « Car » and « puisque » give the cause.', exp_zh:'« Par conséquent » 引出结果：努力 → 成功。« Car » 和 « puisque » 引出原因。'},
      {q:"___ tu es là, aide-moi ! (cause)", q_en:'___ tu es là, aide-moi ! (cause)', opts:['Puisque','Donc','Ainsi','Par conséquent'], ans:0, exp:'« Puisque » introduit une cause connue de tous, souvent en début de phrase : puisque tu es là…', exp_en:'« Puisque » introduces a cause everyone already knows, often at the start of the sentence: puisque tu es là…', exp_zh:'« Puisque » 引出双方都已知的原因，常放在句首：puisque tu es là…（既然你在这儿……）'},
      {q:"Il pleut. ___, le match est annulé. (conséquence)", q_en:'Il pleut. ___, le match est annulé. (consequence)', opts:["C'est pourquoi",'Car','Puisque','Grâce à'], ans:0, exp:'« C\'est pourquoi » annonce la conséquence : il pleut, donc le match est annulé.', exp_en:'« C\'est pourquoi » announces the consequence: it is raining, so the match is cancelled.', exp_zh:'« C\'est pourquoi » 引出结果：下雨了，所以比赛取消。'},
      {q:"___ à ton aide, j'ai réussi. (cause positive)", q_en:'___ à ton aide, j\'ai réussi. (positive cause)', opts:['Grâce','À cause','Par','En'], ans:0, exp:'« Grâce à » introduit une cause POSITIVE : grâce à ton aide, j\'ai réussi.', exp_en:'« Grâce à » introduces a POSITIVE cause: grâce à ton aide, j\'ai réussi.', exp_zh:'« Grâce à » 引出正面原因：多亏你的帮助，我成功了。'},
      {q:"___ de la grève, les transports sont bloqués. (cause négative)", q_en:'___ de la grève, les transports sont bloqués. (negative cause)', opts:['À cause','Grâce','Car','Donc'], ans:0, exp:'« À cause de » introduit une cause NÉGATIVE : à cause de la grève, les transports sont bloqués.', exp_en:'« À cause de » introduces a NEGATIVE cause: à cause de la grève, les transports sont bloqués.', exp_zh:'« À cause de » 引出负面原因：由于罢工，交通瘫痪。'},
      {q:"Il ne parle pas français. ___, il comprend tout. (conséquence inattendue)", q_en:'Il ne parle pas français. ___, il comprend tout. (unexpected consequence)', opts:["D'où",'Car','Puisque','Grâce à'], ans:0, exp:'« D\'où » relie un fait à ce qui en découle. Ici l\'enchaînement surprend, mais reste une conséquence.', exp_en:'« D\'où » links a fact to what follows from it. Here the link is surprising, but it is still a consequence.', exp_zh:'« D\'où » 把一个事实与由此产生的结果连接起来。这里的衔接出人意料，但仍是结果。'},
      {q:"Je pense. ___, je suis. (conséquence)", q_en:'Je pense. ___, je suis. (consequence)', opts:['Donc','Car','Puisque','Ainsi que'], ans:0, exp:'« Donc » est le connecteur de conséquence le plus courant. Cogito ergo sum : je pense, DONC je suis.', exp_en:'« Donc » is the most common consequence connector. Cogito ergo sum: je pense, DONC je suis.', exp_zh:'« Donc » 是最常用的结果连接词。Cogito ergo sum：我思故我在（je pense, DONC je suis）。'},
    ]
  },
  /* ─── 70 ─── */
  {
    id:70, level:'advanced',
    title:'Le subjonctif passé',title_en:'The Past Subjunctive',
    desc:'Exprimer le doute et l’émotion dans le passé.',desc_en:'Express doubt and emotion about past events.',
    content:`<h2>🔮 Le subjonctif passé</h2>
<p>Le subjonctif passé exprime une action antérieure à celle du verbe principal, dans des contextes où le subjonctif est requis.</p>
<h3>Formation</h3>
<table class="vocab-table">
<tr><th>Auxiliaire au subjonctif</th><th>+ Participe passé</th></tr>
<tr><td>que j’aie / que je sois</td><td>parlé / parti(e)</td></tr>
<tr><td>que tu aies / que tu sois</td><td>fini / arrivé(e)</td></tr>
<tr><td>qu’il ait / qu’il soit</td><td>fait / venu</td></tr>
</table>
<h3>Emplois principaux</h3>
<table class="vocab-table">
<tr><td>Bien qu’il <strong>soit parti</strong>, elle l’attend.</td><td>Although he left, she waits.</td></tr>
<tr><td>Je suis content que tu <strong>aies réussi</strong>.</td><td>I’m glad you succeeded.</td></tr>
<tr><td>C’est dommage qu’elle <strong>n’ait pas pu</strong> venir.</td><td>It’s a shame she couldn’t come.</td></tr>
<tr><td>Avant qu’il <strong>soit arrivé</strong>, tout était calme.</td><td>Before he arrived, all was calm.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Le subjonctif passé = auxiliaire (avoir/être) au subjonctif présent + participe passé. Les règles d’accord du participe passé s’appliquent normalement.</div>
<h3>Verbes déclencheurs (passé)</h3>
<table class="vocab-table">
<tr><td>regretter que</td><td>to regret that</td></tr>
<tr><td>être surpris(e) que</td><td>to be surprised that</td></tr>
<tr><td>ne pas croire que</td><td>not to believe that</td></tr>
<tr><td>douter que</td><td>to doubt that</td></tr>
</table>`,
    quiz:[
      {q:'Quelle est la formation du subjonctif passé ?', q_en:'How is the past subjunctive formed?', opts:['Auxiliaire au conditionnel + participe passé','Auxiliaire au subjonctif présent + participe passé','Verbe à l’imparfait du subjonctif','Infinitif passé'], ans:1, exp:'Subjonctif passé = avoir/être au subjonctif présent + participe passé.', exp_en:'Past subjunctive = avoir/être in present subjunctive + past participle.', exp_zh:'过去虚拟式 = avoir/être 的现在虚拟式 + 过去分词。'},
      {q:'Choisissez la forme correcte : "Je suis content qu’elle ___ ."', q_en:'Choose the correct form: "I am glad that she ___ ."', opts:['est venue','soit venue','serait venue','était venue'], ans:1, exp:'ÊTRE au subjonctif présent (soit) + participe passé (venue).', exp_en:'ÊTRE in present subjunctive (soit) + past participle (venue).', exp_zh:'ÊTRE 的现在虚拟式（soit）+ 过去分词（venue）。'},
      {q:'Complétez : "C’est dommage qu’il n’___ pas fini à temps."', q_en:'Complete: "It’s a shame he didn’t finish in time."', opts:['avait','ait','aurait','a'], ans:1, exp:'AVOIR au subjonctif présent = ait. Subjonctif passé : qu’il n’ait pas fini.', exp_en:'AVOIR in present subjunctive = ait. Past subjunctive: qu’il n’ait pas fini.', exp_zh:'AVOIR 的现在虚拟式是 ait。过去虚拟式：qu\'il n\'ait pas fini。'},
      {q:'Dans quelle phrase emploie-t-on le subjonctif passé ?', q_en:'In which sentence is the past subjunctive used?', opts:['“Je pense qu’il est parti.”','“Bien qu’il soit parti, je reste.”','“Il est parti hier.”','“Quand il est parti, j’ai pleuré.”'], ans:1, exp:'« Bien que » déclenche le subjonctif. L’action est antérieure → subjonctif passé.', exp_en:'"Bien que" triggers the subjunctive. The action is prior → past subjunctive.', exp_zh:'« Bien que » 要求用虚拟式。动作发生在前 → 用过去虚拟式。'},
      {q:'Quel auxiliaire prend le verbe "partir" au subjonctif passé ?', q_en:'Which auxiliary does "partir" take in the past subjunctive?', opts:['être','avoir','les deux selon le contexte','aucun'], ans:0, exp:'Partir est un verbe d’état/mouvement qui se conjugue avec être.', exp_en:'"Partir" is a motion/state verb conjugated with être.', exp_zh:'« Partir » 是位移／状态动词，助动词用 être。'},
      {q:'Traduisez : "I’m surprised she didn’t call."', q_en:'Translate: "I’m surprised she didn’t call."', opts:['“Je suis surpris qu’elle n’a pas appelé.”','“Je suis surpris qu’elle n’ait pas appelé.”','“Je suis surpris qu’elle n’aurait pas appelé.”','“Je suis surpris qu’elle n’avait pas appelé.”'], ans:1, exp:'Subjonctif passé après « être surpris que » : qu’elle n’ait pas appelé.', exp_en:'Past subjunctive after "être surpris que": qu’elle n’ait pas appelé.', exp_zh:'« être surpris que » 之后用过去虚拟式：qu\'elle n\'ait pas appelé。'},
    ]
  },
  /* ─── 71 ─── */
  {
    id:71, level:'advanced',
    title:'Les expressions idiomatiques',title_en:'French Idiomatic Expressions',
    desc:'Maîtrisez les expressions du français courant.',desc_en:'Master everyday French expressions native speakers use.',
    content:`<h2>💬 Les expressions idiomatiques</h2>
<p>Les expressions idiomatiques ne se traduisent pas mot à mot. Elles sont essentielles pour parler comme un(e) natif(ve).</p>
<h3>Expressions du quotidien</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Sens</th><th>English</th></tr>
<tr><td>avoir le cafard</td><td>se sentir déprimé</td><td>to feel down / blue</td></tr>
<tr><td>casser les pieds</td><td>ennuyer, agacer</td><td>to annoy, bore to death</td></tr>
<tr><td>avoir du pain sur la planche</td><td>avoir beaucoup de travail</td><td>to have a lot on one’s plate</td></tr>
<tr><td>poser un lapin</td><td>ne pas se présenter à un rendez-vous</td><td>to stand someone up</td></tr>
<tr><td>avoir le coup de foudre</td><td>tomber amoureux instantanément</td><td>love at first sight</td></tr>
<tr><td>mettre les pieds dans le plat</td><td>dire quelque chose de maladroit</td><td>to put your foot in it</td></tr>
</table>
<h3>Corps et émotions</h3>
<table class="vocab-table">
<tr><td>avoir le cœur gros</td><td>être triste, le cœur serré</td><td>to have a heavy heart</td></tr>
<tr><td>garder la tête hors de l’eau</td><td>s’en sortir difficilement</td><td>to keep one’s head above water</td></tr>
<tr><td>avoir d’autres chats à fouetter</td><td>avoir des choses plus importantes à faire</td><td>to have bigger fish to fry</td></tr>
<tr><td>ne pas y aller par quatre chemins</td><td>aller droit au but</td><td>to not beat around the bush</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Pour mémoriser ces expressions, associez-les à une image mentale ou une situation vécue. Les expressions avec des parties du corps (pied, tête, cœur) sont particulièrement fréquentes en français !</div>`,
    quiz:[
      {q:'Que signifie "avoir le cafard" ?', q_en:'What does "avoir le cafard" mean?', opts:['Avoir peur des insectes','Se sentir déprimé','Avoir faim','Être en colère'], ans:1, exp:'« Avoir le cafard » = se sentir triste ou déprimé.', exp_en:'"Avoir le cafard" = to feel sad or depressed.', exp_zh:'« Avoir le cafard » = 情绪低落、沮丧。'},
      {q:'Mon voisin me ___ avec sa musique trop forte.', q_en:'My neighbor is really ___ me with his loud music.', opts:['pose un lapin','casse les pieds','a le cafard','met les pieds dans le plat'], ans:1, exp:'« Casser les pieds » = ennuyer, agacer quelqu’un.', exp_en:'"Casser les pieds" = to annoy or bore someone.', exp_zh:'« Casser les pieds » = 让人厌烦、打扰别人。'},
      {q:'Il avait rendez-vous mais il ne s’est pas présenté. Il a…', q_en:'He had a date but didn’t show up. He…', opts:['été coup de foudre','posé un lapin','été sur la planche','eu le cœur gros'], ans:1, exp:'« Poser un lapin » = ne pas venir à un rendez-vous convenu.', exp_en:'"Poser un lapin" = to stand someone up.', exp_zh:'« Poser un lapin » = 放某人鸽子、爽约。'},
      {q:'Que veut dire "avoir du pain sur la planche" ?', q_en:'What does "avoir du pain sur la planche" mean?', opts:['Avoir faim','Travailler dans une boulangerie','Avoir beaucoup de travail devant soi','Être bien préparé'], ans:2, exp:'Cette expression signifie qu’il reste beaucoup de travail à accomplir.', exp_en:'This expression means there is a lot of work still to be done.', exp_zh:'这个表达的意思是：还有一大堆工作要做。'},
      {q:'Ils se sont vus une fois et sont tombés amoureux. C’était…', q_en:'They met once and fell in love instantly. It was…', opts:['un lapin','un coup de foudre','du pain sur la planche','le cafard'], ans:1, exp:'« Avoir le coup de foudre » = tomber amoureux(se) au premier regard.', exp_en:'"Avoir le coup de foudre" = to fall in love at first sight.', exp_zh:'« Avoir le coup de foudre » = 一见钟情。'},
      {q:'Il a dit quelque chose de très maladroit à table. Il a…', q_en:'He said something very awkward at dinner. He…', opts:['gardé la tête hors de l’eau','eu d’autres chats à fouetter','mis les pieds dans le plat','eu le cœur gros'], ans:2, exp:'« Mettre les pieds dans le plat » = dire quelque chose d’inapproprié ou de maladroit.', exp_en:'"Mettre les pieds dans le plat" = to say something inappropriate or clumsy.', exp_zh:'« Mettre les pieds dans le plat » = 说了不该说的话，冒失失言。'},
    ]
  },
  /* ─── 72 ─── */
  {
    id:72, level:'advanced',
    title:'La négation avancée',title_en:'Advanced Negation',
    desc:'Ne…que, ne…aucun, ne…nulle part et bien plus.',desc_en:'Ne…que, ne…aucun, ne…nulle part and more.',
    content:`<h2>🚫 La négation avancée</h2>
<p>Au-delà du simple <em>ne…pas</em>, le français possède de nombreuses structures négatives nuancées.</p>
<h3>Les structures négatives</h3>
<table class="vocab-table">
<tr><th>Structure</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>ne…que</td><td>seulement (restriction)</td><td>Il ne mange que des légumes.</td></tr>
<tr><td>ne…guère</td><td>à peine, presque pas (littéraire)</td><td>Elle ne dort guère.</td></tr>
<tr><td>ne…aucun(e)</td><td>pas un seul</td><td>Je n’ai aucune idée.</td></tr>
<tr><td>ne…nulle part</td><td>en aucun endroit</td><td>Il ne va nulle part.</td></tr>
<tr><td>ne…plus</td><td>not anymore</td><td>Elle ne fume plus.</td></tr>
<tr><td>ne…jamais plus</td><td>never again</td><td>Je ne ferai jamais plus ça.</td></tr>
<tr><td>ne…ni…ni</td><td>neither…nor</td><td>Il ne mange ni viande ni poisson.</td></tr>
</table>
<h3>Ne…que (restriction)</h3>
<p><em>Ne…que</em> n’est pas une vraie négation — c’est une restriction qui signifie <strong>seulement</strong>.</p>
<table class="vocab-table">
<tr><td>Je n’ai que 10 euros.</td><td>I only have 10 euros.</td></tr>
<tr><td>Il ne parle qu’à sa sœur.</td><td>He only talks to his sister.</td></tr>
</table>
<h3>Ne…aucun(e)</h3>
<table class="vocab-table">
<tr><td>Je n’ai aucun problème.</td><td>I have no problem at all.</td></tr>
<tr><td>Aucune solution n’est parfaite.</td><td>No solution is perfect.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> Dans la langue parlée, le <em>ne</em> est souvent omis : « J’ai qu’ça », « Il mange plus ». Dans l’écrit et le niveau soutenu, le <em>ne</em> est indispensable.</div>`,
    quiz:[
      {q:'Que signifie "ne…que" ?', q_en:'What does "ne…que" express?', opts:['Une double négation','Une restriction (seulement)','Une négation totale','Une opposition'], ans:1, exp:'« Ne…que » exprime une restriction : cela équivaut à « seulement ».', exp_en:'"Ne…que" expresses restriction, equivalent to "only".', exp_zh:'« Ne…que » 表示限制，相当于「只」。'},
      {q:'Complétez : "Il ne mange ___ des pâtes." (seulement)', q_en:'Complete: "He only eats pasta."', opts:['pas','que','plus','guère'], ans:1, exp:'« Ne…que » = seulement. Il ne mange que des pâtes.', exp_en:'"Ne…que" = only. Il ne mange que des pâtes.', exp_zh:'« Ne…que » = 只。Il ne mange que des pâtes（他只吃意面）。'},
      {q:'Que signifie "ne…aucun" ?', q_en:'What does "ne…aucun" mean?', opts:['À peine','Pas un seul / pas du tout','Seulement','Plus jamais'], ans:1, exp:'« Aucun » renforce la négation : zéro, pas un seul.', exp_en:'"Aucun" reinforces negation: zero, not a single one.', exp_zh:'« Aucun » 加强否定：一个也没有。'},
      {q:'"Elle ne sort ___ ." (en aucun endroit)', q_en:'"She goes ___ ." (to no place)', opts:['jamais','plus','nulle part','guère'], ans:2, exp:'« Nulle part » = en aucun endroit. She goes nowhere.', exp_en:'"Nulle part" = nowhere, to no place.', exp_zh:'« Nulle part » = 哪里也不、无处。'},
      {q:'Laquelle de ces phrases utilise une double négation correcte ?', q_en:'Which sentence uses correct double negation?', opts:['“Il ne mange ni viande ni poisson.”','“Il ne mange pas ni viande ni poisson.”','“Il mange ni viande ni poisson.”','“Il ne mange pas viande pas poisson.”'], ans:0, exp:'« Ne…ni…ni » : le verbe est encadré par <em>ne</em> au début et les éléments reliés par <em>ni</em>.', exp_en:'"Ne…ni…ni": the verb is framed by ne at the start and elements linked by ni.', exp_zh:'« Ne…ni…ni »：ne 放句首，各成分之间用 ni 连接，把动词框在中间。'},
      {q:'Dans la langue orale, que devient souvent "ne…plus" ?', q_en:'In spoken French, what does "ne…plus" often become?', opts:['«…pas plus»','«…plus» (sans ne)','«ne…pas du tout»','«ne…jamais»'], ans:1, exp:'En langue parlée, le « ne » disparaît souvent : « Je mange plus de viande. »', exp_en:'In spoken French, the "ne" often disappears: "Je mange plus de viande."', exp_zh:'口语中 « ne » 常常省略：« Je mange plus de viande. »'},
    ]
  },
  /* ─── 73 ─── */
  {
    id:73, level:'advanced',
    title:'L’hypothèse et la condition',title_en:'Hypothesis and Conditionals',
    desc:'Si + conditionnel, pourvu que, à condition de…',desc_en:'Si clauses, pourvu que, à condition de and more.',
    content:`<h2>🔀 L’hypothèse et la condition</h2>
<p>Exprimer une condition ou une hypothèse est essentiel pour argumenter et nuancer ses propos.</p>
<h3>Les trois types de si</h3>
<table class="vocab-table">
<tr><th>Si + temps</th><th>Résultat</th><th>Sens</th></tr>
<tr><td>si + présent</td><td>futur simple</td><td>hypothèse réelle</td></tr>
<tr><td>si + imparfait</td><td>conditionnel présent</td><td>hypothèse irréelle (présent)</td></tr>
<tr><td>si + plus-que-parfait</td><td>conditionnel passé</td><td>hypothèse irréelle (passé)</td></tr>
</table>
<h3>Exemples</h3>
<table class="vocab-table">
<tr><td>Si tu <strong>travailles</strong>, tu <strong>réussiras</strong>.</td><td>If you work, you will succeed.</td></tr>
<tr><td>Si j’<strong>étais</strong> riche, je <strong>voyagerais</strong>.</td><td>If I were rich, I would travel.</td></tr>
<tr><td>Si elle <strong>avait étudié</strong>, elle <strong>aurait réussi</strong>.</td><td>If she had studied, she would have succeeded.</td></tr>
</table>
<h3>Autres expressions de la condition</h3>
<table class="vocab-table">
<tr><td>pourvu que + subjonctif</td><td>provided that</td><td>Pourvu qu’il fasse beau !</td></tr>
<tr><td>à condition que + subjonctif</td><td>on condition that</td><td>À condition qu’il soit présent.</td></tr>
<tr><td>à moins que + subjonctif</td><td>unless</td><td>À moins qu’il pleuve.</td></tr>
<tr><td>à condition de + infinitif</td><td>on condition of</td><td>À condition d’être à l’heure.</td></tr>
<tr><td>en cas de + nom</td><td>in case of</td><td>En cas de problème, appelez-moi.</td></tr>
</table>
<div class="tip-box"><strong>⚠️ Attention :</strong> On n’utilise <strong>jamais</strong> le conditionnel après <em>si</em> dans les propositions hypothétiques. Si + conditionnel = ERREUR !</div>`,
    quiz:[
      {q:'Complétez : "Si tu ___ (venir), on ira au cinéma."', q_en:'Complete: "If you ___ (come), we\'ll go to the cinema."', opts:['viendrais','viens','venais','es venu'], ans:1, exp:'Si + présent → futur. Hypothèse réelle : si tu viens, on ira.', exp_en:'Si + present → future. Real hypothesis: si tu viens, on ira.', exp_zh:'Si + 现在时 → 简单将来时。真实假设：si tu viens, on ira。'},
      {q:'"Si j’étais toi, je ___." Quel temps ?', q_en:'"If I were you, I ___." Which tense?', opts:['futur simple','conditionnel présent','subjonctif présent','imparfait'], ans:1, exp:'Si + imparfait → conditionnel présent. Hypothèse irréelle au présent.', exp_en:'Si + imparfait → conditionnel présent. Unreal hypothesis in the present.', exp_zh:'Si + 未完成过去时 → 现在条件式。表示与现在事实相反的假设。'},
      {q:'Quelle erreur est à éviter après "si" ?', q_en:'What mistake must be avoided after "si"?', opts:['Le présent','L’imparfait','Le conditionnel','Le plus-que-parfait'], ans:2, exp:'On ne dit pas : « si tu viendrais ». Après si, jamais de conditionnel.', exp_en:'We don’t say: "si tu viendrais". After si, never use the conditional.', exp_zh:'不能说 « si tu viendrais »。si 之后绝不用条件式。'},
      {q:'Que signifie "à moins que" ?', q_en:'What does "à moins que" mean?', opts:['Pourvu que','Unless','Provided that','In case of'], ans:1, exp:'« À moins que » = unless. Elle viendra, à moins qu’il pleuve.', exp_en:'"À moins que" = unless. She will come, unless it rains.', exp_zh:'« À moins que » = 除非。她会来，除非下雨。'},
      {q:'Quel mode suit "pourvu que" et "à condition que" ?', q_en:'Which mood follows "pourvu que" and "à condition que"?', opts:['L’indicatif','Le conditionnel','Le subjonctif','L’infinitif'], ans:2, exp:'Ces locutions conjonctives sont suivies du subjonctif.', exp_en:'These conjunctional phrases are followed by the subjunctive.', exp_zh:'这些连词短语后面要接虚拟式。'},
      {q:'Complétez : "Si elle ___ (partir) plus tôt, elle n’___ pas raté son train."', q_en:'Complete: "If she had left earlier, she wouldn’t have missed her train."', opts:['partait / aurait','est partie / a','était partie / aurait','partait / a'], ans:2, exp:'Si + plus-que-parfait (était partie) → conditionnel passé (aurait raté).', exp_en:'Si + plus-que-parfait (était partie) → conditionnel passé (aurait raté).', exp_zh:'Si + 愈过去时（était partie）→ 过去条件式（aurait raté）。'},
    ]
  },
  /* ─── 74 ─── */
  {
    id:74, level:'advanced',
    title:'Les figures de style',title_en:'Figures of Speech',
    desc:'Métaphore, comparaison, hyperbole et ironie.',desc_en:'Metaphor, simile, hyperbole and irony.',
    content:`<h2>🎨 Les figures de style</h2>
<p>Les figures de style enrichissent la langue et permettent d’exprimer des idées de façon originale et fraîppante.</p>
<h3>Principales figures de style</h3>
<table class="vocab-table">
<tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><strong>La comparaison</strong></td><td>Rapproche deux éléments avec un outil comparatif (comme, tel que, ainsi que)</td><td>Il est fort <em>comme</em> un bœuf.</td></tr>
<tr><td><strong>La métaphore</strong></td><td>Identification directe sans outil comparatif</td><td>La vie est un long fleuve tranquille.</td></tr>
<tr><td><strong>L’hyperbole</strong></td><td>Exagération pour renforcer une idée</td><td>Je meurs de faim !</td></tr>
<tr><td><strong>L’ironie</strong></td><td>Dire le contraire de ce qu’on pense</td><td>Quelle chârmante journée ! (par temps de pluie)</td></tr>
<tr><td><strong>La personnification</strong></td><td>Donner des caractéristiques humaines à une chose</td><td>Le vent <em>gémit</em> dans les arbres.</td></tr>
<tr><td><strong>L’oxymore</strong></td><td>Associer deux termes contraires</td><td>Un silence <em>assourdissant</em>.</td></tr>
<tr><td><strong>L’allitération</strong></td><td>Répétition de sons consonantiques</td><td>Pour qui sont ces serpents qui sifflent sur vos têtes ?</td></tr>
</table>
<h3>La comparaison vs la métaphore</h3>
<table class="vocab-table">
<tr><th>Comparaison</th><th>Métaphore</th></tr>
<tr><td>Il est <em>comme</em> un lion.</td><td>C’est un lion. (= il est très courageux)</td></tr>
<tr><td>Sa voix est <em>telle</em> une musique.</td><td>Sa voix est une musique.</td></tr>
</table>
<div class="tip-box"><strong>💡 Astuce :</strong> La métaphore est une comparaison <strong>sans outil comparatif</strong>. Si vous voyez « comme », « tel que », « ainsi que » (dans un sens comparatif), c’est une comparaison.</div>`,
    quiz:[
      {q:'Quelle figure de style contient un outil comparatif (comme, tel) ?', q_en:'Which figure of speech contains a comparative word (like, such as)?', opts:['La métaphore','La comparaison','L’hyperbole','L’oxymore'], ans:1, exp:'La comparaison utilise un outil : « comme », « tel que ». La métaphore l’évite.', exp_en:'A simile uses a comparative word like "comme" or "tel que". A metaphor avoids it.', exp_zh:'明喻使用比较词，如 « comme » 或 « tel que »。暗喻则不用。'},
      {q:'"La vie est un long fleuve tranquille." C’est…', q_en:'"Life is a long quiet river." This is…', opts:['Une comparaison','Une métaphore','Une hyperbole','Une personnification'], ans:1, exp:'Pas d’outil comparatif : c’est une métaphore (identification directe).', exp_en:'No comparative word: it’s a metaphor (direct identification).', exp_zh:'没有比较词：这是暗喻（直接等同）。'},
      {q:'"Je meurs de faim !" est un exemple de…', q_en:'"I’m starving to death!" is an example of…', opts:['Ironie','Personnification','Hyperbole','Allitération'], ans:2, exp:'L’hyperbole est une exagération délibérée pour renforcer l’expression.', exp_en:'Hyperbole is a deliberate exaggeration to strengthen expression.', exp_zh:'夸张是有意的夸大，用来加强表达效果。'},
      {q:'Identifier la figure : "Le vent gémit dans les arbres."', q_en:'Identify the figure: "The wind moans in the trees."', opts:['Métaphore','Oxymore','Personnification','Ironie'], ans:2, exp:'Le vent gémit = le vent a une action humaine → personnification.', exp_en:'The wind moans = the wind has a human action → personification.', exp_zh:'风在呻吟 = 赋予风人的动作 → 拟人。'},
      {q:'Qu’est-ce qu’un oxymore ?', q_en:'What is an oxymoron?', opts:['Une exagération','L’association de deux contraires','Une comparaison sans outil','Un son répété'], ans:1, exp:'Oxymore = deux termes opposés associés : « un silence assourdissant ».', exp_en:'Oxymoron = two opposite terms combined: "a deafening silence".', exp_zh:'矛盾修辞 = 把两个相反的词并置：« 震耳欲聋的寂静 »。'},
      {q:'Quelle figure utilise à l’ironie un beau compliment pour désigner le contraire ?', q_en:'Which figure uses a compliment to mean the opposite?', opts:['La métaphore','L’hyperbole','L’ironie','La personnification'], ans:2, exp:'L’ironie dit le contraire de ce qu’elle signifie pour moquer ou critiquer.', exp_en:'Irony says the opposite of what it means, to mock or criticize.', exp_zh:'反语说的是与本意相反的话，用来嘲讽或批评。'},
    ],
  },
  {
    id:76, level:'advanced',
    title:'Expressions idiomatiques', title_en:'Idiomatic Expressions',
    desc:'Les expressions courantes que les Français utilisent vraiment.', desc_en:'Common expressions that French people actually use.',
    tip:'Les expressions idiomatiques ne se traduisent pas mot à mot — elles s\'apprennent dans le contexte !',
    tip_en:'Idioms can\'t be translated word for word — learn them in context!',
    example:'"Casser les pieds" = embêter quelqu\'un',
    example_en:'"Casser les pieds" = to annoy someone',
    content:`<h2>💬 Expressions idiomatiques françaises</h2>
<p>Les vrais locuteurs français utilisent ces expressions quotidiennement. Apprends-les pour parler comme un natif !</p>

<h3>1. Exprimer la colère ou l'ennui</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Sens littéral</th><th>Sens réel</th></tr>
<tr><td><strong>Casser les pieds</strong></td><td>Casser les pieds</td><td>Ennuyer, agacer quelqu'un</td></tr>
<tr><td><strong>Se lever du pied gauche</strong></td><td>Se lever du pied gauche</td><td>Être de mauvaise humeur</td></tr>
<tr><td><strong>Avoir le cafard</strong></td><td>Avoir le cafard</td><td>Se sentir déprimé, triste</td></tr>
<tr><td><strong>En avoir marre</strong></td><td>—</td><td>En avoir assez, être fatigué de</td></tr>
</table>

<h3>2. Le temps qu'il fait... vraiment</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Traduction</th></tr>
<tr><td><strong>Il pleut des cordes</strong></td><td>It's raining cats and dogs</td></tr>
<tr><td><strong>Un temps de chien</strong></td><td>Awful weather</td></tr>
<tr><td><strong>Il fait un froid de canard</strong></td><td>It's freezing cold</td></tr>
</table>

<h3>3. Réussite et chance</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Sens</th></tr>
<tr><td><strong>Avoir le vent en poupe</strong></td><td>To have the wind in one's sails / être en plein succès</td></tr>
<tr><td><strong>Tomber à pic</strong></td><td>To come at just the right time / arriver au bon moment</td></tr>
<tr><td><strong>C'est le bout du tunnel</strong></td><td>Light at the end of the tunnel / la fin des difficultés</td></tr>
<tr><td><strong>Avoir le beurre et l'argent du beurre</strong></td><td>To have one's cake and eat it too</td></tr>
</table>

<h3>4. Relations sociales</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Sens</th></tr>
<tr><td><strong>Donner sa langue au chat</strong></td><td>To give up guessing / abandonner une devinette</td></tr>
<tr><td><strong>Poser un lapin</strong></td><td>To stand someone up / ne pas se présenter à un rendez-vous</td></tr>
<tr><td><strong>Avoir le cafard</strong></td><td>To feel blue / se sentir déprimé</td></tr>
</table>`,
    content_en:`<h2>💬 French Idiomatic Expressions</h2>
<p>Real French speakers use these expressions every day. Learn them to speak like a native!</p>
<table class="vocab-table">
<tr><th>Expression</th><th>Literal meaning</th><th>Real meaning</th></tr>
<tr><td><strong>Casser les pieds</strong></td><td>Break the feet</td><td>To annoy/bother someone</td></tr>
<tr><td><strong>Il pleut des cordes</strong></td><td>It's raining ropes</td><td>It's raining cats and dogs</td></tr>
<tr><td><strong>Avoir le cafard</strong></td><td>To have the cockroach</td><td>To feel depressed/blue</td></tr>
<tr><td><strong>Poser un lapin</strong></td><td>To put a rabbit</td><td>To stand someone up</td></tr>
<tr><td><strong>Tomber à pic</strong></td><td>To fall like a pike</td><td>To come at the right moment</td></tr>
<tr><td><strong>Avoir le vent en poupe</strong></td><td>To have wind in the stern</td><td>To be on a roll / succeeding</td></tr>
<tr><td><strong>Se lever du pied gauche</strong></td><td>Get up on the left foot</td><td>To wake up in a bad mood</td></tr>
<tr><td><strong>Donner sa langue au chat</strong></td><td>Give your tongue to the cat</td><td>To give up guessing</td></tr>
</table>`,
    quiz:[
      {q:'Que signifie "il pleut des cordes" ?', q_en:'What does “il pleut des cordes” mean?',opts:['Il pleut très fort','Il fait beau','Il neige','Il fait du vent'],ans:0,exp:'Littéralement "des cordes" tombent du ciel — une pluie très forte !',exp_en:'Literally "ropes" fall from the sky — very heavy rain!', exp_zh:'字面意思是天上掉下「绳子」——形容雨下得非常大！'},
      {q:'"Poser un lapin à quelqu\'un" signifie :', q_en:'“Poser un lapin à quelqu\'un” means:',opts:['Offrir un cadeau','Ne pas se présenter au RDV','Arriver en avance','Apporter un animal'],ans:1,exp:'Poser un lapin = ne pas venir à un rendez-vous sans prévenir.',exp_en:'Poser un lapin = to stand someone up.', exp_zh:'Poser un lapin = 放某人鸽子。'},
      {q:'Si quelqu\'un "a le cafard", il :', q_en:'If someone “a le cafard”, they:',opts:['Fait de l\'escalade','Est heureux','Se sent déprimé','A un animal de compagnie'],ans:2,exp:'Avoir le cafard = se sentir triste ou déprimé.',exp_en:'Avoir le cafard = to feel sad or depressed.', exp_zh:'Avoir le cafard = 情绪低落、沮丧。'},
      {q:'"Casser les pieds" à quelqu\'un, c\'est :', q_en:'To “casser les pieds” to someone means:',opts:['Le faire danser','L\'ennuyer','L\'aider','Le féliciter'],ans:1,exp:'Casser les pieds = agacer, embêter quelqu\'un.',exp_en:'Casser les pieds = to annoy or bother someone.', exp_zh:'Casser les pieds = 让人厌烦、打扰别人。'},
      {q:'"Tomber à pic" signifie :', q_en:'“Tomber à pic” means:',opts:['Tomber par terre','Arriver au mauvais moment','Arriver au bon moment','Sauter en parachute'],ans:2,exp:'Tomber à pic = arriver exactement au bon moment.',exp_en:'Tomber à pic = to arrive at exactly the right moment.', exp_zh:'Tomber à pic = 来得正是时候。'},
    ]
  },
  {
    id:77, level:'advanced',
    title:'Français des affaires', title_en:'Business French',
    desc:'Vocabulaire essentiel pour le monde professionnel.', desc_en:'Essential vocabulary for the professional world.',
    tip:'Le français des affaires est plus formel que le français courant. Maîtrisez ces expressions pour briller en réunion !',
    tip_en:'Business French is more formal than everyday French. Master these expressions to shine in meetings!',
    example:'"Suite à notre entretien téléphonique..."',
    example_en:'"Following our phone call..."',
    content:`<h2>💼 Français des affaires</h2>
<p>Que ce soit pour un entretien, un email professionnel ou une réunion, ce vocabulaire est indispensable.</p>

<h3>1. Réunions et présentations</h3>
<table class="vocab-table">
<tr><th>Français</th><th>English</th></tr>
<tr><td><strong>Prendre la parole</strong></td><td>To speak up / take the floor</td></tr>
<tr><td><strong>Mettre à l'ordre du jour</strong></td><td>To put on the agenda</td></tr>
<tr><td><strong>Faire le point</strong></td><td>To take stock / review the situation</td></tr>
<tr><td><strong>Atteindre les objectifs</strong></td><td>To meet/achieve the objectives</td></tr>
<tr><td><strong>En bref / En résumé</strong></td><td>In brief / In summary</td></tr>
</table>

<h3>2. Emails professionnels</h3>
<table class="vocab-table">
<tr><th>Formule</th><th>Traduction</th><th>Usage</th></tr>
<tr><td>Monsieur / Madame</td><td>Dear Sir / Madam</td><td>Ouverture formelle</td></tr>
<tr><td>Suite à notre entretien...</td><td>Following our interview/call...</td><td>Référence à un échange</td></tr>
<tr><td>Je me permets de vous contacter</td><td>I take the liberty of contacting you</td><td>Premier contact</td></tr>
<tr><td>Dans l'attente de votre réponse</td><td>Awaiting your reply</td><td>Avant la signature</td></tr>
<tr><td>Veuillez agréer mes salutations</td><td>Yours sincerely</td><td>Clôture formelle</td></tr>
</table>

<h3>3. Négociation</h3>
<table class="vocab-table">
<tr><th>Français</th><th>Sens</th></tr>
<tr><td><strong>Parvenir à un accord</strong></td><td>To reach an agreement</td></tr>
<tr><td><strong>Proposer un compromis</strong></td><td>To propose a compromise</td></tr>
<tr><td><strong>Réviser à la hausse/baisse</strong></td><td>To revise upward/downward</td></tr>
<tr><td><strong>Conclure un partenariat</strong></td><td>To finalize a partnership</td></tr>
<tr><td><strong>Appel d'offres</strong></td><td>Request for proposals (RFP)</td></tr>
</table>

<h3>4. Ressources humaines</h3>
<table class="vocab-table">
<tr><th>Terme</th><th>Traduction</th></tr>
<tr><td>Entretien d'embauche</td><td>Job interview</td></tr>
<tr><td>Lettre de motivation</td><td>Cover letter</td></tr>
<tr><td>Candidature spontanée</td><td>Unsolicited application</td></tr>
<tr><td>Avantages en nature</td><td>Benefits in kind / perks</td></tr>
<tr><td>Période d'essai</td><td>Probationary period</td></tr>
</table>`,
    content_en:`<h2>💼 Business French</h2>
<p>Essential vocabulary for interviews, professional emails, and meetings.</p>
<table class="vocab-table">
<tr><th>French</th><th>English</th><th>Context</th></tr>
<tr><td>Prendre la parole</td><td>To take the floor</td><td>Meetings</td></tr>
<tr><td>Ordre du jour</td><td>Agenda</td><td>Meetings</td></tr>
<tr><td>Faire le point</td><td>To review / debrief</td><td>Meetings</td></tr>
<tr><td>Entretien d'embauche</td><td>Job interview</td><td>HR</td></tr>
<tr><td>Lettre de motivation</td><td>Cover letter</td><td>HR</td></tr>
<tr><td>Appel d'offres</td><td>Request for proposals</td><td>Business</td></tr>
<tr><td>Parvenir à un accord</td><td>To reach an agreement</td><td>Negotiation</td></tr>
<tr><td>Veuillez agréer mes salutations</td><td>Yours sincerely</td><td>Email</td></tr>
</table>`,
    quiz:[
      {q:'"Faire le point" en réunion, c\'est :',q_en:'In a meeting, "faire le point" means:',opts:['Marquer des points','Résumer la situation actuelle','Terminer la réunion','Pointer les absents'],ans:1,exp:'Faire le point = résumer, évaluer la situation actuelle.',exp_en:'Faire le point = to review the current situation.', exp_zh:'Faire le point = 梳理当前的进展和情况。'},
      {q:'Comment termine-t-on un email formel en français ?',q_en:'How do you end a formal French email?',opts:['À bientôt !','Bisous','Veuillez agréer mes salutations distinguées','Ciao'],ans:2,exp:'Les emails formels se terminent par des formules de politesse élaborées.',exp_en:'Formal emails end with elaborate courtesy formulas.', exp_zh:'正式邮件的结尾要用一套繁复的礼貌套语。'},
      {q:'Une "candidature spontanée" est :',q_en:'An "unsolicited application" is:',opts:['Une candidature refusée','Envoyer son CV sans offre d\'emploi','Une candidature urgente','Un test surprise'],ans:1,exp:'Spontanée = sans offre d\'emploi publiée. Vous proposez vos services directement.',exp_en:'Spontaneous = without a job posting. You offer your services directly.', exp_zh:'Spontanée（自荐）= 没有招聘启事，主动向公司毛遂自荐。'},
      {q:'"Prendre la parole" signifie :',q_en:'"Prendre la parole" means:',opts:['Commencer à parler','Apprendre une langue','Écrire un discours','Interrompre quelqu\'un'],ans:0,exp:'Prendre la parole = commencer à s\'exprimer en public ou en réunion.',exp_en:'Prendre la parole = to start speaking in public or in a meeting.', exp_zh:'Prendre la parole = 在公开场合或会议上开始发言。'},
      {q:'Un "appel d\'offres" concerne :',q_en:'A "request for proposals" concerns:',opts:['Un appel téléphonique','Proposer un marché à des fournisseurs','Une offre d\'emploi','Un appel à l\'aide'],ans:1,exp:'Un appel d\'offres = invitation à des entreprises à soumettre leurs propositions.',exp_en:'An RFP = invitation to companies to submit their proposals.', exp_zh:'招标书（appel d\'offres）= 邀请各公司提交方案。'},
    ]
  },
  {
    id:78, level:'advanced',
    title:'Le français familier et argotique', title_en:'Colloquial & Slang French',
    desc:'Les expressions que les jeunes Français utilisent entre eux.', desc_en:'Expressions French young people use among themselves.',
    tip:'L\'argot évolue vite ! Apprends les classiques intemporels plutôt que les tendances éphémères.',
    tip_en:'Slang evolves fast! Learn the timeless classics rather than fleeting trends.',
    example:'"C\'est ouf !" = C\'est fou ! (verlan)',
    example_en:'"C\'est ouf!" = It\'s crazy! (verlan = reversed syllables)',
    culture:'En France, le "verlan" (l\'envers) est un argot qui inverse les syllabes des mots. Né dans les banlieues dans les années 80, il est aujourd\'hui utilisé par toute une génération.',
    culture_en:'In France, "verlan" (l\'envers = reverse) is slang that inverts word syllables. Born in the suburbs in the 1980s, it is now used by an entire generation.',
    content:`<h2>🗣️ Le français familier et argotique</h2>
<p>Le français parlé entre amis est très différent du français "scolaire". Voici les expressions incontournables !</p>

<h3>1. Le verlan (syllabes inversées)</h3>
<table class="vocab-table">
<tr><th>Argot</th><th>Mot d\'origine</th><th>Sens</th></tr>
<tr><td><strong>ouf</strong></td><td>fou</td><td>fou, dingue, incroyable</td></tr>
<tr><td><strong>chelou</strong></td><td>louche</td><td>bizarre, suspect</td></tr>
<tr><td><strong>meuf</strong></td><td>femme</td><td>femme, fille (familier)</td></tr>
<tr><td><strong>keum</strong></td><td>mec</td><td>homme, gars (familier)</td></tr>
<tr><td><strong>laisse béton</strong></td><td>laisse tomber</td><td>laisse tomber, oublie</td></tr>
<tr><td><strong>à donf</strong></td><td>à fond</td><td>à fond, complètement</td></tr>
</table>

<h3>2. Expressions familières courantes</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><strong>C\'est relou</strong></td><td>C\'est lourd/pénible</td><td>"Ce devoir est relou."</td></tr>
<tr><td><strong>J\'en ai rien à faire</strong></td><td>Je m\'en fiche</td><td>"J\'en ai rien à faire de son avis."</td></tr>
<tr><td><strong>C\'est chaud</strong></td><td>C\'est difficile/risqué</td><td>"Le devoir était chaud !"</td></tr>
<tr><td><strong>Ça le fait</strong></td><td>C\'est bien, ça marche</td><td>"Nouvelle coupe ? Ça le fait !"</td></tr>
<tr><td><strong>Nickel</strong></td><td>Parfait, impeccable</td><td>"C\'est nickel !"</td></tr>
<tr><td><strong>Kiffer</strong></td><td>Aimer, adorer</td><td>"Je kiffe ce film !"</td></tr>
</table>

<h3>3. Registres de langue</h3>
<table class="vocab-table">
<tr><th>Soutenu</th><th>Standard</th><th>Familier</th></tr>
<tr><td>Je n\'ai pas d\'argent</td><td>Je n\'ai pas d\'argent</td><td>J\'ai pas de thune / de blé</td></tr>
<tr><td>Je suis fatigué</td><td>Je suis fatigué</td><td>Je suis crevé / naze</td></tr>
<tr><td>Voiture</td><td>Voiture</td><td>Bagnole / caisse</td></tr>
<tr><td>Maison</td><td>Maison</td><td>Baraque / piaule</td></tr>
<tr><td>Travailler</td><td>Travailler</td><td>Bosser / taffer</td></tr>
</table>
<div class="tip-box"><strong>💡 Culture :</strong> Le verlan est né dans les banlieues françaises dans les années 80. Des mots comme "ouf", "meuf" et "chelou" sont maintenant compris par tous les Français.</div>`,
    content_en:`<h2>🗣️ Colloquial & Slang French</h2>
<p>Spoken French between friends is very different from "school" French. Here are the essential expressions!</p>
<h3>Verlan (reversed syllables)</h3>
<table class="vocab-table">
<tr><th>Slang</th><th>Original word</th><th>Meaning</th></tr>
<tr><td><strong>ouf</strong></td><td>fou (crazy)</td><td>crazy, insane, incredible</td></tr>
<tr><td><strong>chelou</strong></td><td>louche (shady)</td><td>weird, sketchy</td></tr>
<tr><td><strong>meuf</strong></td><td>femme (woman)</td><td>woman, girl (informal)</td></tr>
<tr><td><strong>keum</strong></td><td>mec (guy)</td><td>guy, man (informal)</td></tr>
<tr><td><strong>laisse béton</strong></td><td>laisse tomber (forget it)</td><td>forget it, drop it</td></tr>
</table>
<h3>Common colloquial expressions</h3>
<table class="vocab-table">
<tr><th>Expression</th><th>Meaning</th></tr>
<tr><td>C\'est relou</td><td>It\'s annoying / a pain</td></tr>
<tr><td>C\'est chaud</td><td>It\'s tough / risky</td></tr>
<tr><td>Ça le fait</td><td>That works / looks good</td></tr>
<tr><td>Kiffer</td><td>To love / be into something</td></tr>
<tr><td>Bosser / taffer</td><td>To work (informal)</td></tr>
<tr><td>Crevé / naze</td><td>Exhausted</td></tr>
</table>`,
    quiz:[
      {q:'Quel mot verlan désigne quelque chose d\'incroyable ou de fou ?', q_en:'Which verlan word describes something amazing or crazy?',opts:['chelou','ouf','meuf','relou'],ans:1,exp:'Ouf = verlan de "fou". C\'est ouf ! = C\'est incroyable !',exp_en:'Ouf = verlan of "fou" (crazy). C\'est ouf! = That\'s crazy!', exp_zh:'Ouf = « fou »（疯狂）的倒读词。C\'est ouf ! = 太疯狂了！'},
      {q:'"Chelou" est le verlan de :', q_en:'“Chelou” is the verlan of:',opts:['chaud','lourd','louche','chouette'],ans:2,exp:'Chelou = louche (bizarre, suspect). Inverser "lou-che" donne "che-lou".',exp_en:'Chelou = louche (shady, weird). Reversing "lou-che" gives "che-lou".', exp_zh:'Chelou = louche（可疑、古怪）的倒读。把 lou-che 倒过来就是 che-lou。'},
      {q:'"Kiffer" signifie :', q_en:'“Kiffer” means:',opts:['Travailler dur','Aimer, adorer','Se reposer','Partir'],ans:1,exp:'Kiffer = aimer vraiment. "Je kiffe ce film !" = J\'adore ce film !',exp_en:'Kiffer = to really like. "Je kiffe ce film!" = I love this film!', exp_zh:'Kiffer = 非常喜欢。« Je kiffe ce film ! » = 我超喜欢这部电影！'},
      {q:'"Je suis crevé" signifie :', q_en:'“Je suis crevé” means:',opts:['J\'ai faim','Je suis perdu','Je suis épuisé','Je suis en retard'],ans:2,exp:'Crevé = très fatigué. Synonyme familier : naze, à plat.',exp_en:'Crevé = very tired. Informal synonyms: naze, à plat.', exp_zh:'Crevé = 累坏了。同类口语说法：naze、à plat。'},
      {q:'Quel mot argotique désigne une voiture ?', q_en:'Which slang word means a car?',opts:['Baraque','Bagnole','Thune','Piaule'],ans:1,exp:'Bagnole (ou caisse) = voiture en argot. Baraque = maison, thune = argent, piaule = chambre.',exp_en:'Bagnole (or caisse) = car in slang. Baraque = house, thune = money, piaule = room.', exp_zh:'Bagnole（或 caisse）= 汽车的俚语。Baraque = 房子，thune = 钱，piaule = 房间。'},
    ]
  },
  {
    id:79, level:'advanced',
    title:'Les pronoms relatifs avancés', title_en:'Advanced Relative Pronouns',
    desc:'Dont, lequel, auquel, duquel — maîtrisez les cas complexes.', desc_en:'Dont, lequel, auquel, duquel — master the complex cases.',
    tip:'Le choix du pronom relatif dépend de la préposition utilisée avec le verbe principal.',
    tip_en:'The choice of relative pronoun depends on the preposition used with the main verb.',
    example:'"La ville dont je viens s\'appelle Lyon."',
    example_en:'"The city I come from is called Lyon."',
    culture:'Les pronoms relatifs complexes sont souvent omis dans le français parlé familier, mais indispensables à l\'écrit et dans un registre soutenu.',
    culture_en:'Complex relative pronouns are often omitted in informal spoken French, but are essential in writing and formal registers.',
    content:`<h2>🔗 Les pronoms relatifs avancés</h2>
<p>Au-delà de "qui" et "que", le français possède des pronoms relatifs plus complexes qui permettent des constructions élégantes.</p>

<h3>1. DONT — complément introduit par "de"</h3>
<p>"Dont" remplace un complément précédé de <strong>de</strong>.</p>
<table class="vocab-table">
<tr><th>Structure</th><th>Exemple</th></tr>
<tr><td>parler de → dont</td><td>Le livre <strong>dont</strong> je parle est passionnant.</td></tr>
<tr><td>avoir besoin de → dont</td><td>C\'est l\'outil <strong>dont</strong> j\'ai besoin.</td></tr>
<tr><td>être fier de → dont</td><td>C\'est un résultat <strong>dont</strong> je suis fier.</td></tr>
<tr><td>venir de → dont</td><td>La ville <strong>dont</strong> je viens s\'appelle Lyon.</td></tr>
</table>

<h3>2. OÙ — lieu et temps</h3>
<table class="vocab-table">
<tr><th>Usage</th><th>Exemple</th></tr>
<tr><td>Lieu</td><td>Le café <strong>où</strong> nous nous sommes rencontrés a fermé.</td></tr>
<tr><td>Temps</td><td>L\'année <strong>où</strong> je suis né, il neigeait en mai.</td></tr>
</table>

<h3>3. LEQUEL / LAQUELLE / LESQUELS / LESQUELLES — après préposition</h3>
<table class="vocab-table">
<tr><th>Préposition</th><th>Pronom</th><th>Exemple</th></tr>
<tr><td>avec</td><td>avec lequel/laquelle</td><td>Le stylo <strong>avec lequel</strong> j\'écris est rouge.</td></tr>
<tr><td>sans</td><td>sans lequel/laquelle</td><td>C\'est un ami <strong>sans lequel</strong> je ne peux pas vivre.</td></tr>
<tr><td>pour</td><td>pour lequel/laquelle</td><td>La raison <strong>pour laquelle</strong> j\'ai choisi ce métier…</td></tr>
</table>

<h3>4. AUQUEL / DUQUEL — contractions</h3>
<table class="vocab-table">
<tr><th>Préposition + lequel</th><th>Contraction</th><th>Exemple</th></tr>
<tr><td>à + lequel</td><td><strong>auquel</strong></td><td>Le projet <strong>auquel</strong> je participe est ambitieux.</td></tr>
<tr><td>de + lequel</td><td><strong>duquel</strong></td><td>Le pont <strong>au-dessous duquel</strong> nous sommes passés.</td></tr>
<tr><td>à + lesquels</td><td><strong>auxquels</strong></td><td>Les sujets <strong>auxquels</strong> il s\'intéresse sont variés.</td></tr>
</table>`,
    content_en:`<h2>🔗 Advanced Relative Pronouns</h2>
<p>Beyond "qui" and "que", French has more complex relative pronouns that allow elegant constructions.</p>
<table class="vocab-table">
<tr><th>Pronoun</th><th>Use</th><th>Example</th></tr>
<tr><td><strong>dont</strong></td><td>replaces "de + noun"</td><td>Le livre dont je parle. (The book I\'m talking about.)</td></tr>
<tr><td><strong>où</strong></td><td>place or time</td><td>Le café où nous nous sommes rencontrés. (The café where we met.)</td></tr>
<tr><td><strong>lequel/laquelle</strong></td><td>after preposition (masc/fem)</td><td>Le stylo avec lequel j\'écris. (The pen I write with.)</td></tr>
<tr><td><strong>auquel</strong></td><td>à + lequel</td><td>Le projet auquel je participe. (The project I\'m involved in.)</td></tr>
<tr><td><strong>duquel</strong></td><td>de + lequel</td><td>Le pont au-dessous duquel… (The bridge below which…)</td></tr>
</table>`,
    quiz:[
      {q:'Complétez : "C\'est le livre ___ je t\'ai parlé."', q_en:'Complete: “C\'est le livre ___ je t\'ai parlé.”',opts:['que','qui','dont','lequel'],ans:2,exp:'Parler de → dont. "Je t\'ai parlé DE ce livre" → "le livre DONT je t\'ai parlé".',exp_en:'Parler de → dont. "Je t\'ai parlé DE ce livre" → "le livre DONT je t\'ai parlé".', exp_zh:'Parler de → dont。« Je t\'ai parlé DE ce livre » → « le livre DONT je t\'ai parlé »。'},
      {q:'Complétez : "La raison ___ j\'ai refusé est personnelle."', q_en:'Complete: “La raison ___ j\'ai refusé est personnelle.”',opts:['dont','pour laquelle','auquel','que'],ans:1,exp:'Après "raison", on utilise "pour laquelle" (refuser POUR une raison).',exp_en:'After "raison", use "pour laquelle" (to refuse FOR a reason).', exp_zh:'« raison » 之后用 « pour laquelle »（出于某个理由而拒绝）。'},
      {q:'Complétez : "Le projet ___ je participe est ambitieux."', q_en:'Complete: “Le projet ___ je participe est ambitieux.”',opts:['dont','que','auquel','lequel'],ans:2,exp:'Participer À → auquel (à + lequel, masculin singulier).',exp_en:'Participer À → auquel (à + lequel, masculine singular).', exp_zh:'Participer À → auquel（à + lequel，阳性单数）。'},
      {q:'"Où" peut remplacer un complément de :', q_en:'“Où” can replace a complement of:',opts:['Temps seulement','Lieu seulement','Lieu et temps','Manière'],ans:2,exp:'"Où" s\'utilise pour le lieu ET le temps : "l\'année où je suis né".',exp_en:'"Où" is used for both place AND time: "l\'année où je suis né" (the year I was born).', exp_zh:'« Où » 既表示地点，也表示时间：« l\'année où je suis né »（我出生的那一年）。'},
      {q:'Quelle est la contraction de "à + lesquels" ?', q_en:'What is the contraction of “à + lesquels”?',opts:['auxquelles','ausquels','auxquels','àlesquels'],ans:2,exp:'À + lesquels = auxquels. À + lesquelles = auxquelles.',exp_en:'À + lesquels = auxquels. À + lesquelles = auxquelles.', exp_zh:'À + lesquels = auxquels。À + lesquelles = auxquelles。'},
    ]
  },
  {
    id:80, level:'advanced',
    title:'Le subjonctif présent', title_en:'The Present Subjunctive',
    desc:'Exprimer le doute, la volonté et l\'émotion avec le subjonctif.', desc_en:'Express doubt, will and emotion with the subjunctive.',
    tip:'Le subjonctif s\'utilise dans la subordonnée après "que" quand le sujet de la principale exprime volonté, doute ou émotion.',
    tip_en:'The subjunctive is used in subordinate clauses after "que" when the main clause expresses will, doubt or emotion.',
    example:'"Il faut que tu viennes." — Il faut + subjonctif',
    example_en:'"Il faut que tu viennes." — Il faut + subjunctive',
    culture:'Le subjonctif est souvent mal utilisé, même par les Français. Son usage correct est un signe de maîtrise de la langue et impressionne dans les contextes formels.',
    culture_en:'The subjunctive is often misused, even by French people. Using it correctly is a sign of language mastery and is impressive in formal contexts.',
    content:`<h2>🎭 Le subjonctif présent</h2>
<p>Le subjonctif exprime ce qui est souhaité, craint, douteux ou exigé — par opposition à ce qui est certain.</p>

<h3>1. Formation</h3>
<p>Radical de la 3e personne du pluriel (ils) + terminaisons :</p>
<table class="vocab-table">
<tr><th>Pronom</th><th>Terminaison</th><th>parler (qu\'ils parlent)</th><th>finir (qu\'ils finissent)</th></tr>
<tr><td>que je</td><td>-e</td><td>parle</td><td>finisse</td></tr>
<tr><td>que tu</td><td>-es</td><td>parles</td><td>finisses</td></tr>
<tr><td>qu\'il/elle</td><td>-e</td><td>parle</td><td>finisse</td></tr>
<tr><td>que nous</td><td>-ions</td><td>parlions</td><td>finissions</td></tr>
<tr><td>que vous</td><td>-iez</td><td>parliez</td><td>finissiez</td></tr>
<tr><td>qu\'ils/elles</td><td>-ent</td><td>parlent</td><td>finissent</td></tr>
</table>

<h3>2. Verbes irréguliers essentiels</h3>
<table class="vocab-table">
<tr><th>Infinitif</th><th>Subjonctif (que je…)</th></tr>
<tr><td>être</td><td>que je <strong>sois</strong>, que tu <strong>sois</strong>, qu\'il <strong>soit</strong></td></tr>
<tr><td>avoir</td><td>que j\'<strong>aie</strong>, que tu <strong>aies</strong>, qu\'il <strong>ait</strong></td></tr>
<tr><td>aller</td><td>que j\'<strong>aille</strong>, que tu <strong>ailles</strong></td></tr>
<tr><td>faire</td><td>que je <strong>fasse</strong>, que tu <strong>fasses</strong></td></tr>
<tr><td>pouvoir</td><td>que je <strong>puisse</strong>, que tu <strong>puisses</strong></td></tr>
<tr><td>savoir</td><td>que je <strong>sache</strong>, que tu <strong>saches</strong></td></tr>
<tr><td>vouloir</td><td>que je <strong>veuille</strong>, que tu <strong>veuilles</strong></td></tr>
</table>

<h3>3. Quand utiliser le subjonctif ?</h3>
<table class="vocab-table">
<tr><th>Déclencheur</th><th>Exemple</th></tr>
<tr><td><strong>Volonté</strong> : vouloir que, exiger que</td><td>Je veux que tu <strong>viennes</strong>.</td></tr>
<tr><td><strong>Nécessité</strong> : il faut que, il est nécessaire que</td><td>Il faut que vous <strong>soyez</strong> là à 8h.</td></tr>
<tr><td><strong>Émotion</strong> : être content que, avoir peur que</td><td>Je suis content que tu <strong>aies</strong> réussi.</td></tr>
<tr><td><strong>Doute</strong> : douter que, ne pas croire que</td><td>Je doute qu\'il <strong>sache</strong> la vérité.</td></tr>
<tr><td><strong>Conjonctions</strong> : bien que, pour que, avant que</td><td>Bien qu\'il <strong>fasse</strong> froid, on sort.</td></tr>
</table>`,
    content_en:`<h2>🎭 The Present Subjunctive</h2>
<p>The subjunctive expresses what is wished, feared, doubted or required — as opposed to what is certain.</p>
<h3>Formation</h3>
<p>Take the stem from ils/elles form + endings: -e, -es, -e, -ions, -iez, -ent</p>
<h3>Key triggers for the subjunctive:</h3>
<table class="vocab-table">
<tr><th>Trigger type</th><th>Examples</th></tr>
<tr><td>Will/desire</td><td>vouloir que, désirer que, exiger que</td></tr>
<tr><td>Necessity</td><td>il faut que, il est nécessaire que</td></tr>
<tr><td>Emotion</td><td>être content que, avoir peur que, regretter que</td></tr>
<tr><td>Doubt</td><td>douter que, ne pas croire que, ne pas penser que</td></tr>
<tr><td>Conjunctions</td><td>bien que, pour que, avant que, à moins que</td></tr>
</table>`,
    quiz:[
      {q:'Conjuguez "être" au subjonctif : "Il faut qu\'il ___ là."', q_en:'Conjugate “être” in the subjunctive: “Il faut qu\'il ___ là.”',opts:['est','soit','sera','étant'],ans:1,exp:'"Être" au subjonctif : que je sois, tu sois, il SOIT, nous soyons…',exp_en:'"Être" in subjunctive: que je sois, tu sois, il SOIT, nous soyons…', exp_zh:'« Être » 的虚拟式：que je sois, tu sois, il SOIT, nous soyons…'},
      {q:'Quel déclencheur nécessite le subjonctif ?', q_en:'Which trigger requires the subjunctive?',opts:['Je pense que…','Je sais que…','Je veux que…','Je vois que…'],ans:2,exp:'"Vouloir que" déclenche le subjonctif. Les verbes de certitude (penser, savoir, voir) prennent l\'indicatif.',exp_en:'"Vouloir que" triggers the subjunctive. Verbs of certainty (think, know, see) take the indicative.', exp_zh:'« Vouloir que » 要求虚拟式。表示确信的动词（想、知道、看见）后面用直陈式。'},
      {q:'Complétez : "Bien qu\'il ___ froid, nous sortons."', q_en:'Complete: “Bien qu\'il ___ froid, nous sortons.”',opts:['fait','fasse','fera','ferait'],ans:1,exp:'"Bien que" déclenche toujours le subjonctif. Faire → que je fasse, tu fasses, il fasse.',exp_en:'"Bien que" always triggers the subjunctive. Faire → que je fasse, tu fasses, il fasse.', exp_zh:'« Bien que » 永远要求虚拟式。Faire → que je fasse, tu fasses, il fasse。'},
      {q:'Conjuguez "avoir" au subjonctif (il) : "Je suis content qu\'il ___ réussi."', q_en:'Conjugate “avoir” in the subjunctive (il): “Je suis content qu\'il ___ réussi.”',opts:['a','avait','ait','aura'],ans:2,exp:'"Avoir" au subjonctif : que j\'aie, tu aies, il AIT, nous ayons…',exp_en:'"Avoir" in subjunctive: que j\'aie, tu aies, il AIT, nous ayons…', exp_zh:'« Avoir » 的虚拟式：que j\'aie, tu aies, il AIT, nous ayons…'},
      {q:'Dans quelle phrase le subjonctif est-il INCORRECT ?', q_en:'In which sentence is the subjunctive INCORRECT?',opts:['Il faut que tu viennes.','Je doute qu\'il sache.','Je pense qu\'il soit là.','Bien qu\'elle fasse froid.'],ans:2,exp:'"Je pense que" exprime une certitude → indicatif : "Je pense qu\'il EST là."',exp_en:'"Je pense que" expresses certainty → indicative: "Je pense qu\'il EST là."', exp_zh:'« Je pense que » 表示确信 → 用直陈式：« Je pense qu\'il EST là. »'},
    ]
  },
  /* ─── 81 ─── */
  {
    id:81, level:'tcf',
    title:'Expression écrite — Tâche 1 : le message', title_en:'Writing — Task 1: the message',
    desc:'Structure, formules et exemple corrigé (60–120 mots).', desc_en:'Structure, set phrases and a worked example (60–120 words).',
    tip:'Soulignez chaque point de la consigne avant d\'écrire : en oublier un coûte plus cher qu\'une faute de grammaire.',
    tip_en:'Underline every point of the prompt before writing: missing one costs more than a grammar mistake.',
    example:'Je t\'écris pour… • Que dirais-tu de… ? • À bientôt !',
    example_en:'Je t\'écris pour… • Que dirais-tu de… ? • À bientôt !',
    content:`<h2>✉️ Expression écrite — Tâche 1 : le message</h2>
<p>La tâche 1 est la plus courte et la plus accessible des trois. Vous écrivez un message à une ou plusieurs personnes que vous connaissez : un mail, une note, un mot. <strong>60 à 120 mots</strong>, environ <strong>15 minutes</strong> sur les 60 de l'épreuve.</p>

<h3>1. Ce que l'examinateur attend</h3>
<table class="vocab-table">
<tr><th>Critère</th><th>Ce que ça veut dire concrètement</th></tr>
<tr><td>Respect de la consigne</td><td>Vous répondez à TOUS les points demandés, sans en oublier un seul</td></tr>
<tr><td>Destinataire</td><td>Vous vous adressez à la bonne personne, avec le bon niveau de langue</td></tr>
<tr><td>Cohérence</td><td>Vos phrases s'enchaînent, on comprend du premier coup</td></tr>
<tr><td>Correction de la langue</td><td>Grammaire, accords, conjugaison, orthographe</td></tr>
</table>
<div class="tip-box"><strong>💡 Le réflexe qui sauve :</strong> avant d'écrire, soulignez chaque élément de la consigne. Si on vous demande d'inviter, d'expliquer et de proposer une date, ce sont trois points. Oublier un seul point coûte plus cher qu'une faute de grammaire.</div>

<h3>2. La structure en quatre blocs</h3>
<table class="vocab-table">
<tr><th>Bloc</th><th>Contenu</th><th>Longueur</th></tr>
<tr><td>Salutation</td><td>Bonjour + prénom, ou Cher / Chère</td><td>1 ligne</td></tr>
<tr><td>Raison du message</td><td>Pourquoi vous écrivez</td><td>1 à 2 phrases</td></tr>
<tr><td>Développement</td><td>Les points demandés par la consigne</td><td>3 à 5 phrases</td></tr>
<tr><td>Clôture</td><td>Formule finale + prénom</td><td>1 à 2 lignes</td></tr>
</table>

<h3>3. Formules à connaître par cœur</h3>
<table class="vocab-table">
<tr><th>Fonction</th><th>Formule</th></tr>
<tr><td>Ouvrir (informel)</td><td>Salut Marc, j'espère que tu vas bien.</td></tr>
<tr><td>Ouvrir (formel)</td><td>Bonjour Madame Dubois, j'espère que vous allez bien.</td></tr>
<tr><td>Annoncer la raison</td><td>Je t'écris pour… / Je vous écris au sujet de…</td></tr>
<tr><td>Inviter</td><td>Ça te dirait de… ? / Je serais ravi(e) de vous compter parmi nous.</td></tr>
<tr><td>Proposer</td><td>Que dirais-tu de… ? / Je te propose de…</td></tr>
<tr><td>S'excuser</td><td>Je suis vraiment désolé(e) de… / Je te prie de m'excuser pour…</td></tr>
<tr><td>Demander une réponse</td><td>Dis-moi ce que tu en penses. / Merci de me tenir informé(e).</td></tr>
<tr><td>Clore (informel)</td><td>À bientôt ! / Bises,</td></tr>
<tr><td>Clore (formel)</td><td>Cordialement, / Bien à vous,</td></tr>
</table>

<h3>4. Exemple corrigé (98 mots)</h3>
<p><em>Consigne : vous ne pouvez pas assister à l'anniversaire de votre ami Karim. Écrivez-lui pour vous excuser, expliquer pourquoi, et proposer de le voir un autre jour.</em></p>
<div class="tip-box">Salut Karim,<br><br>
Je suis vraiment désolé, mais je ne pourrai pas venir à ton anniversaire samedi. Mon frère arrive de Montréal ce week-end et je dois aller le chercher à l'aéroport en fin d'après-midi. Je m'en veux beaucoup, parce que j'attendais cette soirée depuis des semaines.<br><br>
Est-ce qu'on pourrait se voir le week-end suivant ? Je t'invite au restaurant, c'est moi qui offre. Dis-moi quel jour t'arrange.<br><br>
Encore désolé, et passe une excellente soirée !<br><br>
À très vite,<br>Thomas</div>
<p>Remarquez : les trois points de la consigne sont traités, dans l'ordre, et chacun occupe son paragraphe.</p>

<h3>5. Les erreurs qui coûtent le plus cher</h3>
<table class="vocab-table">
<tr><th>Erreur</th><th>Conséquence</th></tr>
<tr><td>Oublier un point de la consigne</td><td>La plus grave : la tâche est considérée comme incomplète</td></tr>
<tr><td>Écrire moins de 60 mots</td><td>Pénalité automatique</td></tr>
<tr><td>Mélanger tu et vous</td><td>Incohérence sanctionnée</td></tr>
<tr><td>Copier la consigne dans le texte</td><td>Ces mots ne comptent pas et font perdre du temps</td></tr>
<tr><td>Écrire 200 mots</td><td>Pénalité, et plus de fautes mécaniquement</td></tr>
</table>
<div class="tip-box"><strong>💡 Gestion du temps :</strong> 2 minutes pour lire et souligner, 10 pour écrire, 3 pour relire. Pendant la relecture, cherchez uniquement trois choses : les accords sujet-verbe, les accords au féminin et au pluriel, et les temps du passé.</div>`,
    quiz:[
      {q:'Combien de mots faut-il écrire pour la tâche 1 du TCF Canada ?', q_en:'How many words should you write for TCF Canada writing task 1?', opts:['30 à 60 mots','60 à 120 mots','120 à 150 mots','150 à 200 mots'], opts_zh:['30 到 60 词','60 到 120 词','120 到 150 词','150 到 200 词'], ans:1, exp:'La tâche 1 demande entre 60 et 120 mots. En dessous de 60, la pénalité est automatique.', exp_en:'Task 1 asks for 60 to 120 words. Below 60, the penalty is automatic.', exp_zh:'任务一要求 60 到 120 词。低于 60 词自动扣分。'},
      {q:'Quelle erreur coûte le plus cher dans la tâche 1 ?', q_en:'Which mistake costs you the most in task 1?', opts:['Une faute d\'orthographe','Oublier un point de la consigne','Une phrase un peu longue','Utiliser un mot familier'], opts_zh:['一个拼写错误','漏掉题目的一个要点','一句话稍微长了点','用了一个口语词'], ans:1, exp:'Oublier un point rend la tâche incomplète. C\'est plus grave qu\'une faute de langue isolée.', exp_en:'Missing a point makes the task incomplete. That is worse than an isolated language error.', exp_zh:'漏掉一个要点会让任务被判为未完成，比单个语言错误严重得多。'},
      {q:'Vous écrivez à un ami proche. Quelle clôture est adaptée ?', q_en:'You are writing to a close friend. Which sign-off fits?', opts:['Veuillez agréer mes salutations distinguées','À bientôt !','Dans l\'attente de votre réponse','Je vous prie de croire en mon respect'], opts_zh:['Veuillez agréer mes salutations distinguées','À bientôt !','Dans l\'attente de votre réponse','Je vous prie de croire en mon respect'], ans:1, exp:'Entre amis, on reste simple : À bientôt, Bises, Je t\'embrasse. Les formules longues sont réservées aux courriers formels.', exp_en:'Between friends, keep it simple: À bientôt, Bises, Je t\'embrasse. Long formulas are for formal letters.', exp_zh:'朋友之间保持简单：À bientôt、Bises、Je t\'embrasse。冗长的套语只用于正式信函。'},
      {q:'Combien de temps consacrer à la tâche 1 sur les 60 minutes ?', q_en:'How long should task 1 take out of the 60 minutes?', opts:['Environ 5 minutes','Environ 15 minutes','Environ 30 minutes','Environ 40 minutes'], opts_zh:['大约 5 分钟','大约 15 分钟','大约 30 分钟','大约 40 分钟'], ans:1, exp:'Environ 15 minutes : 2 pour lire, 10 pour écrire, 3 pour relire. Gardez 25 minutes pour la tâche 3.', exp_en:'About 15 minutes: 2 to read, 10 to write, 3 to check. Save 25 minutes for task 3.', exp_zh:'约 15 分钟：2 分钟读题、10 分钟写作、3 分钟检查。要给任务三留出 25 分钟。'},
      {q:'Compléter : « Je vous écris ___ sujet de votre annonce. »', q_en:'Complete: « Je vous écris ___ sujet de votre annonce. »', opts:['au','du','en','pour'], opts_zh:['au','du','en','pour'], ans:0, exp:'« Au sujet de » est une locution figée : Je vous écris au sujet de votre annonce.', exp_en:'« Au sujet de » is a fixed phrase: Je vous écris au sujet de votre annonce.', exp_zh:'« Au sujet de » 是固定搭配：Je vous écris au sujet de votre annonce.'}
    ]
  },
  /* ─── 82 ─── */
  {
    id:82, level:'tcf',
    title:'Expression écrite — Tâche 2 : l\'article', title_en:'Writing — Task 2: the article',
    desc:'Raconter et commenter pour un public (120–150 mots).', desc_en:'Narrate and comment for an audience (120–150 words).',
    tip:'C\'est la tâche où l\'équilibre passé composé / imparfait est le plus surveillé.',
    tip_en:'This is the task where the passé composé / imparfait balance is watched most closely.',
    example:'D\'abord… Ensuite… En revanche… En somme…',
    example_en:'D\'abord… Ensuite… En revanche… En somme…',
    content:`<h2>📝 Expression écrite — Tâche 2 : l'article ou le témoignage</h2>
<p>Ici vous ne parlez plus à un ami, mais à un public : lecteurs d'un blog, d'un journal associatif, d'un forum. Vous racontez une expérience et vous donnez votre avis. <strong>120 à 150 mots</strong>, environ <strong>20 minutes</strong>.</p>

<h3>1. La différence avec la tâche 1</h3>
<table class="vocab-table">
<tr><th></th><th>Tâche 1</th><th>Tâche 2</th></tr>
<tr><td>Destinataire</td><td>Une personne connue</td><td>Un public large</td></tr>
<tr><td>Registre</td><td>Souvent informel</td><td>Courant, jamais familier</td></tr>
<tr><td>But</td><td>Informer, inviter, s'excuser</td><td>Raconter et commenter</td></tr>
<tr><td>Longueur</td><td>60–120 mots</td><td>120–150 mots</td></tr>
</table>
<div class="tip-box"><strong>💡 Piège classique :</strong> écrire « Salut les amis ! » dans un article de blog. On attend un ton courant : « Bonjour à tous » ou une entrée directe dans le sujet.</div>

<h3>2. La structure en trois temps</h3>
<table class="vocab-table">
<tr><th>Partie</th><th>Rôle</th><th>Mots</th></tr>
<tr><td>Titre + accroche</td><td>Situer le sujet, donner envie de lire</td><td>15–25</td></tr>
<tr><td>Le récit</td><td>Ce qui s'est passé : où, quand, avec qui, quoi</td><td>60–80</td></tr>
<tr><td>Le commentaire</td><td>Ce que vous en avez pensé, ce que vous en retenez</td><td>40–50</td></tr>
</table>

<h3>3. Les temps du passé, le vrai enjeu</h3>
<p>C'est la tâche où le mélange passé composé / imparfait est le plus surveillé.</p>
<table class="vocab-table">
<tr><th>Temps</th><th>Emploi</th><th>Exemple</th></tr>
<tr><td>Passé composé</td><td>Les actions, ce qui fait avancer le récit</td><td>Je suis arrivé, j'ai visité, nous avons décidé</td></tr>
<tr><td>Imparfait</td><td>Le décor, les habitudes, les états</td><td>Il faisait beau, les gens souriaient, j'étais fatigué</td></tr>
<tr><td>Plus-que-parfait</td><td>Un fait antérieur au récit</td><td>Je n'avais jamais vu une telle foule</td></tr>
</table>

<h3>4. Connecteurs indispensables</h3>
<table class="vocab-table">
<tr><th>Fonction</th><th>Connecteurs</th></tr>
<tr><td>Ordonner</td><td>D'abord, ensuite, puis, enfin</td></tr>
<tr><td>Ajouter</td><td>De plus, par ailleurs, en outre</td></tr>
<tr><td>Opposer</td><td>Cependant, en revanche, pourtant</td></tr>
<tr><td>Expliquer</td><td>En effet, car, c'est pourquoi</td></tr>
<tr><td>Conclure</td><td>En somme, pour conclure, au final</td></tr>
</table>

<h3>5. Exemple corrigé (141 mots)</h3>
<p><em>Consigne : racontez sur le blog de votre association une sortie récente et donnez votre avis.</em></p>
<div class="tip-box"><strong>Une journée au marché de Jean-Talon</strong><br><br>
Samedi dernier, notre association a organisé une visite du marché Jean-Talon, à Montréal. Nous étions une quinzaine et il faisait un temps magnifique.<br><br>
D'abord, un producteur nous a expliqué comment il cultivait ses légumes sans pesticides. Ensuite, nous avons goûté des fromages québécois que je ne connaissais pas du tout. Enfin, nous avons partagé un repas préparé avec ce que chacun avait acheté.<br><br>
Ce qui m'a le plus marqué, c'est la générosité des commerçants : ils prenaient le temps de répondre, même quand le marché était plein. En revanche, les prix restent élevés pour un budget étudiant.<br><br>
En somme, une excellente journée. Je recommande vivement cette sortie à ceux qui veulent découvrir la ville autrement.</div>

<h3>6. Relecture ciblée</h3>
<div class="tip-box"><strong>💡 En 4 minutes, vérifiez dans cet ordre :</strong> 1) les participes passés avec <em>être</em> s'accordent-ils ? 2) chaque « que » est-il suivi du bon mode ? 3) les adjectifs s'accordent-ils avec leur nom ? 4) avez-vous au moins quatre connecteurs différents ?</div>`,
    quiz:[
      {q:'Quelle longueur est attendue pour la tâche 2 ?', q_en:'What length is expected for task 2?', opts:['60 à 120 mots','120 à 150 mots','150 à 250 mots','80 à 100 mots'], opts_zh:['60 到 120 词','120 到 150 词','150 到 250 词','80 到 100 词'], ans:1, exp:'La tâche 2 demande 120 à 150 mots, soit un peu plus que la tâche 1.', exp_en:'Task 2 asks for 120 to 150 words, slightly more than task 1.', exp_zh:'任务二要求 120 到 150 词，比任务一略多。'},
      {q:'Dans un récit au passé, quel temps utilise-t-on pour décrire le décor ?', q_en:'In a past narrative, which tense describes the background?', opts:['Le passé composé','L\'imparfait','Le futur simple','Le conditionnel'], opts_zh:['复合过去时','未完成过去时','简单将来时','条件式'], ans:1, exp:'L\'imparfait pose le décor, les habitudes et les états : il faisait beau, les gens souriaient.', exp_en:'The imparfait sets the scene, habits and states: il faisait beau, les gens souriaient.', exp_zh:'未完成过去时用于描写背景、习惯和状态：il faisait beau, les gens souriaient。'},
      {q:'Quel connecteur exprime une opposition ?', q_en:'Which connector expresses contrast?', opts:['De plus','En effet','En revanche','D\'abord'], opts_zh:['De plus','En effet','En revanche','D\'abord'], ans:2, exp:'En revanche marque l\'opposition, comme cependant ou pourtant. De plus ajoute, en effet explique, d\'abord ordonne.', exp_en:'En revanche marks contrast, like cependant or pourtant. De plus adds, en effet explains, d\'abord sequences.', exp_zh:'En revanche 表示对比，类似 cependant、pourtant。De plus 是补充，en effet 是解释，d\'abord 是排序。'},
      {q:'Quel ton convient à un article de blog associatif ?', q_en:'What tone suits a community blog article?', opts:['Familier, comme entre amis','Courant, sans familiarité','Très soutenu et littéraire','Administratif'], opts_zh:['随意，像朋友之间','中性，不用俚语','非常文雅、文学化','公文式'], ans:1, exp:'On vise le registre courant : ni « Salut les amis », ni des tournures littéraires. Vous écrivez pour un public que vous ne connaissez pas.', exp_en:'Aim for the neutral register: neither « Salut les amis » nor literary turns of phrase. You are writing for readers you do not know.', exp_zh:'使用中性语体：既不写 « Salut les amis »，也不用文学化表达。你面对的是不认识的读者。'},
      {q:'Compléter : « Je n\'___ jamais vu une telle foule. »', q_en:'Complete: « Je n\'___ jamais vu une telle foule. »', opts:['ai','avais','aurai','aurais'], opts_zh:['ai','avais','aurai','aurais'], ans:1, exp:'Le plus-que-parfait (avais vu) exprime un fait antérieur au moment du récit, lui-même au passé.', exp_en:'The pluperfect (avais vu) expresses something earlier than the moment of the narrative, itself in the past.', exp_zh:'愈过去时（avais vu）表示比叙述时刻更早发生的事，而叙述本身已是过去。'}
    ]
  },
  /* ─── 83 ─── */
  {
    id:83, level:'tcf',
    title:'Expression écrite — Tâche 3 : argumenter', title_en:'Writing — Task 3: build an argument',
    desc:'Synthèse neutre puis opinion argumentée (120–180 mots).', desc_en:'Neutral summary then a reasoned opinion (120–180 words).',
    tip:'La concession — « Certes… mais » — est ce qui fait vraiment monter la note.',
    tip_en:'The concession — « Certes… mais » — is what really raises your score.',
    example:'Le premier document soutient que… • Pour ma part… • Certes… mais…',
    example_en:'Le premier document soutient que… • Pour ma part… • Certes… mais…',
    content:`<h2>⚖️ Expression écrite — Tâche 3 : comparer et argumenter</h2>
<p>C'est la tâche qui départage les candidats. On vous donne deux documents courts qui défendent des positions différentes sur un sujet de société. Vous devez d'abord les résumer sans prendre parti, puis donner votre propre avis. <strong>120 à 180 mots</strong>, environ <strong>25 minutes</strong>.</p>

<h3>1. Deux parties, deux longueurs</h3>
<table class="vocab-table">
<tr><th>Partie</th><th>Contenu</th><th>Mots</th></tr>
<tr><td>Partie 1 — la synthèse</td><td>Les deux points de vue, présentés objectivement</td><td>40 à 60</td></tr>
<tr><td>Partie 2 — votre opinion</td><td>Votre position, appuyée sur des arguments et des exemples</td><td>80 à 120</td></tr>
</table>
<div class="tip-box"><strong>💡 L'erreur n°1 :</strong> donner son avis dès la partie 1. Tant que vous résumez, vous êtes invisible : aucun « je pense », aucun adjectif de jugement. Votre voix n'apparaît qu'en partie 2.</div>

<h3>2. Partie 1 : les tournures qui effacent votre avis</h3>
<table class="vocab-table">
<tr><th>Fonction</th><th>Formulation</th></tr>
<tr><td>Introduire le sujet</td><td>Les deux documents abordent la question de…</td></tr>
<tr><td>Présenter le premier</td><td>Le premier document défend l'idée que… / soutient que…</td></tr>
<tr><td>Présenter le second</td><td>Le second, au contraire, estime que… / met en avant…</td></tr>
<tr><td>Marquer l'opposition</td><td>Alors que… / tandis que… / à l'inverse…</td></tr>
</table>

<h3>3. Partie 2 : la structure argumentative</h3>
<table class="vocab-table">
<tr><th>Étape</th><th>Rôle</th><th>Exemple d'amorce</th></tr>
<tr><td>Position</td><td>Annoncer clairement votre camp</td><td>Pour ma part, je partage l'avis du second document.</td></tr>
<tr><td>Argument 1</td><td>La raison principale</td><td>Tout d'abord, il me semble que…</td></tr>
<tr><td>Exemple</td><td>Un fait concret, vécu ou observé</td><td>Par exemple, dans ma ville…</td></tr>
<tr><td>Argument 2</td><td>Une raison complémentaire</td><td>De plus, on ne peut ignorer que…</td></tr>
<tr><td>Concession</td><td>Reconnaître l'autre camp, puis revenir</td><td>Certes… mais / Il est vrai que… néanmoins</td></tr>
<tr><td>Conclusion</td><td>Une phrase, sans répéter</td><td>C'est pourquoi je reste convaincu que…</td></tr>
</table>
<div class="tip-box"><strong>💡 La concession est ce qui fait monter la note.</strong> Un candidat B2 reconnaît la validité partielle de l'avis adverse avant de le dépasser. « Certes, cela coûte cher, mais le coût de l'inaction serait bien supérieur. »</div>

<h3>4. Exemple corrigé (166 mots)</h3>
<p><em>Sujet : faut-il rendre les transports en commun gratuits ?</em></p>
<div class="tip-box"><strong>Partie 1</strong><br>
Les deux documents s'interrogent sur la gratuité des transports en commun. Le premier la défend au nom de l'écologie et de la justice sociale, estimant qu'elle réduirait la circulation automobile. Le second, à l'inverse, met en avant son coût pour les finances publiques et le risque d'une dégradation du service.<br><br>
<strong>Partie 2</strong><br>
Pour ma part, je partage plutôt la position du second document. Tout d'abord, un réseau gratuit mais saturé et mal entretenu ne convaincra personne d'abandonner sa voiture : c'est la qualité, non le prix, qui décide. Par exemple, dans ma ville, la fréquentation a augmenté quand les bus sont passés à toutes les dix minutes, pas quand les tarifs ont baissé. De plus, l'argent des billets finance directement l'entretien du matériel.<br><br>
Certes, la gratuité aiderait réellement les ménages les plus modestes. Mais un tarif social ciblé atteindrait le même objectif sans priver le réseau de ses ressources. C'est pourquoi je préfère un service payant, fiable et accessible.</div>

<h3>5. Gestion du temps sur 25 minutes</h3>
<table class="vocab-table">
<tr><th>Durée</th><th>Ce que vous faites</th></tr>
<tr><td>4 min</td><td>Lire les deux documents, noter l'idée principale de chacun en 5 mots</td></tr>
<tr><td>3 min</td><td>Choisir votre camp et lister deux arguments + un exemple</td></tr>
<tr><td>14 min</td><td>Rédiger les deux parties</td></tr>
<tr><td>4 min</td><td>Relire : accords, modes après « que », compter les mots</td></tr>
</table>`,
    quiz:[
      {q:'Dans la partie 1 de la tâche 3, que devez-vous faire ?', q_en:'In part 1 of task 3, what must you do?', opts:['Donner votre opinion','Résumer les deux points de vue sans prendre parti','Critiquer le document le plus faible','Recopier les deux documents'], opts_zh:['表达你的观点','客观概括两种观点，不表态','批评较弱的那篇材料','抄写两篇材料'], ans:1, exp:'La partie 1 est une synthèse neutre. Aucun « je pense », aucun adjectif de jugement. Votre avis n\'apparaît qu\'en partie 2.', exp_en:'Part 1 is a neutral summary. No « je pense », no judgement adjectives. Your view appears only in part 2.', exp_zh:'第一部分是中立概括。不能出现 « je pense »，不能用评价性形容词。观点只在第二部分出现。'},
      {q:'Combien de mots pour la partie 1 ?', q_en:'How many words for part 1?', opts:['20 à 30 mots','40 à 60 mots','80 à 120 mots','120 à 180 mots'], opts_zh:['20 到 30 词','40 到 60 词','80 到 120 词','120 到 180 词'], ans:1, exp:'La partie 1 fait 40 à 60 mots, la partie 2 en fait 80 à 120. Total : 120 à 180 mots.', exp_en:'Part 1 is 40–60 words, part 2 is 80–120. Total: 120–180 words.', exp_zh:'第一部分 40–60 词，第二部分 80–120 词，合计 120–180 词。'},
      {q:'Quelle tournure exprime une concession ?', q_en:'Which phrase expresses a concession?', opts:['Par exemple','Certes… mais','Tout d\'abord','En effet'], opts_zh:['Par exemple','Certes… mais','Tout d\'abord','En effet'], ans:1, exp:'Certes… mais reconnaît la validité partielle de l\'avis adverse avant de le dépasser. C\'est la marque d\'un niveau B2.', exp_en:'Certes… mais acknowledges the opposing view is partly valid before moving beyond it. It is a B2 marker.', exp_zh:'Certes… mais 先承认对方观点部分合理，再超越它，这是 B2 水平的标志。'},
      {q:'Combien de temps consacrer à la tâche 3 ?', q_en:'How much time should task 3 take?', opts:['Environ 10 minutes','Environ 15 minutes','Environ 25 minutes','Environ 40 minutes'], opts_zh:['约 10 分钟','约 15 分钟','约 25 分钟','约 40 分钟'], ans:2, exp:'Environ 25 minutes sur les 60 : c\'est la tâche la plus longue et la plus exigeante des trois.', exp_en:'About 25 minutes out of 60: it is the longest and most demanding of the three tasks.', exp_zh:'在 60 分钟中约占 25 分钟：这是三个任务中最长、要求最高的一个。'},
      {q:'Compléter : « Pour ma part, je ___ l\'avis du second document. »', q_en:'Complete: « Pour ma part, je ___ l\'avis du second document. »', opts:['partage','partager','partagé','partagerais'], opts_zh:['partage','partager','partagé','partagerais'], ans:0, exp:'Présent de l\'indicatif, 1re personne : je partage. On annonce sa position au présent, de façon assumée.', exp_en:'Present indicative, first person: je partage. You state your position in the present, plainly.', exp_zh:'直陈式现在时第一人称：je partage。表明立场要用现在时，明确直接。'}
    ]
  },
  /* ─── 84 ─── */
  {
    id:84, level:'tcf',
    title:'Expression orale — les 3 tâches', title_en:'Speaking — the 3 tasks',
    desc:'Entretien, interaction et point de vue : 12 minutes décortiquées.', desc_en:'Interview, interaction and point of view: 12 minutes broken down.',
    tip:'Le silence est votre seul vrai ennemi : contournez le mot qui manque au lieu de vous bloquer.',
    tip_en:'Silence is your only real enemy: work around the missing word instead of freezing.',
    example:'Pourriez-vous me dire… ? • Selon moi… • En définitive…',
    example_en:'Pourriez-vous me dire… ? • Selon moi… • En définitive…',
    content:`<h2>🎤 Expression orale — les trois tâches en détail</h2>
<p>L'épreuve dure <strong>12 minutes</strong> en face-à-face avec un examinateur. Trois tâches, trois compétences très différentes. Beaucoup de candidats perdent des points simplement parce qu'ils ne savent pas ce qu'on attend d'eux à chaque étape.</p>

<h3>1. Vue d'ensemble</h3>
<table class="vocab-table">
<tr><th>Tâche</th><th>Durée</th><th>Préparation</th><th>Ce qu'on évalue</th></tr>
<tr><td>1 — Entretien dirigé</td><td>2 min</td><td>Aucune</td><td>Échanger avec un inconnu</td></tr>
<tr><td>2 — Exercice en interaction</td><td>5 min 30</td><td>2 min</td><td>Obtenir des informations</td></tr>
<tr><td>3 — Point de vue</td><td>4 min 30</td><td>Aucune</td><td>Parler de façon continue et convaincante</td></tr>
</table>

<h3>2. Tâche 1 — l'entretien dirigé</h3>
<p>L'examinateur vous pose des questions simples sur vous : votre travail, vos études, votre ville, vos loisirs. Il n'y a pas de préparation, et c'est voulu : on teste votre spontanéité.</p>
<table class="vocab-table">
<tr><th>À faire</th><th>À éviter</th></tr>
<tr><td>Développer chaque réponse en 2 ou 3 phrases</td><td>Répondre « Oui » ou « J'aime bien »</td></tr>
<tr><td>Donner un détail concret</td><td>Réciter une présentation apprise par cœur</td></tr>
<tr><td>Relancer : « Et vous, vous connaissez ? »</td><td>Attendre passivement la question suivante</td></tr>
</table>
<div class="tip-box"><strong>💡 La règle des trois phrases :</strong> à « Que faites-vous dans la vie ? », ne répondez pas « Je suis infirmier ». Dites : « Je suis infirmier dans un hôpital public depuis quatre ans. Je travaille surtout de nuit, aux urgences. C'est fatigant, mais je ne me vois pas faire autre chose. »</div>

<h3>3. Tâche 2 — l'exercice en interaction</h3>
<p>On vous donne une situation : vous voulez vous inscrire à un cours, louer un appartement, organiser un voyage. Vous avez 2 minutes pour préparer, puis vous devez <strong>poser des questions</strong> à l'examinateur pour obtenir les informations qui vous manquent.</p>
<table class="vocab-table">
<tr><th>Type de question</th><th>Formulation</th></tr>
<tr><td>Ouverte</td><td>Pourriez-vous me dire comment… ?</td></tr>
<tr><td>Sur le prix</td><td>Quel est le tarif ? Y a-t-il des frais supplémentaires ?</td></tr>
<tr><td>Sur les conditions</td><td>Quelles sont les démarches à suivre ?</td></tr>
<tr><td>Vérifier</td><td>Si je comprends bien, il faut… ?</td></tr>
<tr><td>Relancer</td><td>D'accord. Et en ce qui concerne… ?</td></tr>
</table>
<div class="tip-box"><strong>💡 Pendant les 2 minutes de préparation, écrivez cinq questions.</strong> C'est le seul moment de l'épreuve où vous pouvez noter quelque chose. Un candidat qui pose cinq questions précises obtient une bien meilleure note qu'un candidat qui en pose deux et se tait.</div>

<h3>4. Tâche 3 — l'expression d'un point de vue</h3>
<p>On vous donne un sujet de société et vous parlez seul, sans préparation, pendant environ 4 minutes 30. C'est la tâche la plus redoutée, et c'est aussi celle qui se travaille le mieux, parce que le plan est toujours le même.</p>
<table class="vocab-table">
<tr><th>Étape</th><th>Durée</th><th>Amorce</th></tr>
<tr><td>Reformuler le sujet</td><td>20 s</td><td>Le sujet nous invite à réfléchir à…</td></tr>
<tr><td>Annoncer votre position</td><td>15 s</td><td>Selon moi, … et je vais expliquer pourquoi.</td></tr>
<tr><td>Argument 1 + exemple</td><td>1 min 15</td><td>Premièrement, … Je pense notamment à…</td></tr>
<tr><td>Argument 2 + exemple</td><td>1 min 15</td><td>Deuxièmement, … Prenons le cas de…</td></tr>
<tr><td>Concession</td><td>45 s</td><td>Bien sûr, on pourrait objecter que… Cependant…</td></tr>
<tr><td>Conclusion</td><td>30 s</td><td>En définitive, je dirais que…</td></tr>
</table>

<h3>5. Ce qui fait vraiment gagner des points</h3>
<table class="vocab-table">
<tr><th>Comportement</th><th>Effet</th></tr>
<tr><td>Parler lentement et articuler</td><td>Meilleure impression que parler vite avec des erreurs</td></tr>
<tr><td>Se reprendre calmement</td><td>« Pardon, je voulais dire… » est valorisé, pas pénalisé</td></tr>
<tr><td>Utiliser des connecteurs à l'oral</td><td>Structure audible : d'une part, en revanche, en définitive</td></tr>
<tr><td>Occuper tout le temps imparti</td><td>S'arrêter à 2 minutes sur 4 min 30 plafonne la note</td></tr>
</table>
<div class="tip-box"><strong>💡 Le silence est votre seul vrai ennemi.</strong> Si un mot vous manque, contournez-le au lieu de vous bloquer : « je ne trouve pas le mot exact, mais c'est l'endroit où l'on va pour… ». Cette capacité à reformuler est une compétence évaluée, pas un aveu de faiblesse.</div>`,
    quiz:[
      {q:'Combien de temps dure l\'épreuve d\'expression orale du TCF Canada ?', q_en:'How long is the TCF Canada speaking test?', opts:['6 minutes','12 minutes','20 minutes','30 minutes'], opts_zh:['6 分钟','12 分钟','20 分钟','30 分钟'], ans:1, exp:'12 minutes au total : 2 minutes pour la tâche 1, 5 min 30 pour la tâche 2, 4 min 30 pour la tâche 3.', exp_en:'12 minutes in total: 2 minutes for task 1, 5:30 for task 2, 4:30 for task 3.', exp_zh:'共 12 分钟：任务一 2 分钟，任务二 5 分 30 秒，任务三 4 分 30 秒。'},
      {q:'Quelle tâche vous donne 2 minutes de préparation ?', q_en:'Which task gives you 2 minutes of preparation?', opts:['La tâche 1','La tâche 2','La tâche 3','Les trois'], opts_zh:['任务一','任务二','任务三','三个都有'], ans:1, exp:'Seule la tâche 2 offre 2 minutes de préparation. Les tâches 1 et 3 se font sans préparation.', exp_en:'Only task 2 gives 2 minutes of preparation. Tasks 1 and 3 have none.', exp_zh:'只有任务二有 2 分钟准备时间。任务一和任务三都没有准备时间。'},
      {q:'Dans la tâche 2, votre rôle principal est de…', q_en:'In task 2, your main role is to…', opts:['Répondre aux questions de l\'examinateur','Poser des questions pour obtenir des informations','Raconter votre vie','Lire un texte à voix haute'], opts_zh:['回答考官的问题','提问以获取信息','讲述你的生活','朗读一段文字'], ans:1, exp:'La tâche 2 évalue votre capacité à obtenir des informations. C\'est vous qui menez l\'échange en posant des questions.', exp_en:'Task 2 assesses your ability to obtain information. You lead the exchange by asking questions.', exp_zh:'任务二考查你获取信息的能力。由你主导对话，负责提问。'},
      {q:'Que faire si un mot vous manque pendant l\'épreuve ?', q_en:'What should you do if a word escapes you during the test?', opts:['Rester silencieux jusqu\'à le retrouver','Le dire dans votre langue','Le contourner en le décrivant autrement','Changer complètement de sujet'], opts_zh:['保持沉默直到想起来','用母语说出来','换一种说法绕过去','彻底换个话题'], ans:2, exp:'Reformuler est une compétence évaluée : « c\'est l\'endroit où l\'on va pour… ». Le silence, lui, est toujours pénalisant.', exp_en:'Rephrasing is an assessed skill: « c\'est l\'endroit où l\'on va pour… ». Silence is always penalised.', exp_zh:'换一种说法本身就是考查项：« c\'est l\'endroit où l\'on va pour… »。沉默才总是失分。'},
      {q:'Compléter : « En ___, je dirais que le télétravail présente plus d\'avantages. »', q_en:'Complete: « En ___, je dirais que le télétravail présente plus d\'avantages. »', opts:['définitive','définitif','définition','définir'], opts_zh:['définitive','définitif','définition','définir'], ans:0, exp:'« En définitive » est une locution figée qui introduit la conclusion, comme « en somme » ou « finalement ».', exp_en:'« En définitive » is a fixed phrase introducing a conclusion, like « en somme » or « finalement ».', exp_zh:'« En définitive » 是引出结论的固定短语，类似 « en somme »、« finalement »。'}
    ]
  },
  {
    id:85, level:'tcf', examMin:45,
    title:'Simulation blanche — Compréhension écrite',
    title_en:'Mock Test — Reading Comprehension',
    desc:'30 questions, 45 minutes, 7 documents. En temps réel.',
    desc_en:'30 questions, 45 minutes, 7 documents. Against the clock.',
    content:`<h2>⏱️ Simulation blanche — Compréhension écrite</h2>
<p><b>30 questions · 45 minutes · 7 documents</b></p>
<p>Cette épreuve blanche reprend le rythme réel du TCF Canada : l'examen officiel compte
39 questions en 60 minutes, soit environ 92 secondes par question. Ici, 30 questions en
45 minutes vous laissent 90 secondes. Le rythme est le même, la durée est plus courte.</p>
<table><tr><th>Règle</th><th>Pourquoi</th></tr>
<tr><td>Le chronomètre est global</td><td>Comme à l'examen : vous répartissez votre temps comme vous voulez</td></tr>
<tr><td>Aucune correction avant la fin</td><td>Vous ne saurez pas si vous avez juste — c'est le cas le jour J</td></tr>
<tr><td>Les documents sont en français</td><td>Les questions aussi : traduire l'épreuve la rendrait plus facile que l'examen</td></tr>
<tr><td>Les textes vont du plus simple au plus complexe</td><td>C'est la progression réelle de l'épreuve</td></tr></table>
<h3>Avant de commencer</h3>
<table><tr><th>Conseil</th><th>Détail</th></tr>
<tr><td>Lisez la question avant le texte</td><td>Vous saurez quoi chercher au lieu de tout lire</td></tr>
<tr><td>Ne restez jamais bloqué</td><td>Une question difficile vaut autant qu'une facile. Répondez et avancez.</td></tr>
<tr><td>Méfiez-vous des mots identiques</td><td>Une option qui reprend un mot du texte est souvent un piège</td></tr>
<tr><td>Faites l'épreuve d'une traite</td><td>45 minutes sans interruption, sinon l'entraînement ne sert à rien</td></tr></table>
<p><b>À la fin</b>, vous verrez votre score et la correction détaillée de chaque question.
Un score de 24/30 ou plus vous situe dans la zone attendue pour NCLC 7 en compréhension écrite.</p>`,
    quiz:[
      {p:'ce1', q:'Que comprend le loyer de 545 € ?', opts:['Les charges','Le dépôt de garantie','L\'assurance habitation','L\'électricité'], ans:0, exp:'« 545 € charges comprises » : le loyer inclut les charges. Le dépôt de garantie est demandé en plus.', exp_en:'« 545 € charges comprises » means the rent includes the charges. The deposit is asked on top of it.', exp_zh:'« 545 € charges comprises » 表示房租已含杂费。押金是另外收取的。'},
      {p:'ce1', q:'Quand peut-on visiter le logement ?', opts:['Le samedi matin, sur rendez-vous','Tous les jours','Le dimanche après-midi','À partir du 1er octobre seulement'], ans:0, exp:'« Visites uniquement le samedi matin, sur rendez-vous ». Le 1er octobre est la date d\'emménagement, pas de visite.', exp_en:'« Visites uniquement le samedi matin » — Saturday mornings only, by appointment. 1 October is the move-in date, not a viewing date.', exp_zh:'« Visites uniquement le samedi matin »：只在周六上午，需预约。10 月 1 日是入住日期，不是看房日期。'},
      {p:'ce1', q:'Quelle information est exacte ?', opts:['Les animaux ne sont pas acceptés','Il y a un ascenseur','La cuisine n\'est pas équipée','Aucun garant n\'est demandé'], ans:0, exp:'« Pas d\'animaux » figure à la fin. L\'annonce précise « sans ascenseur », « cuisine équipée » et « dossier avec garant exigé ».', exp_en:'« Pas d\'animaux » appears at the end. The ad states « sans ascenseur » (no lift), an equipped kitchen, and that a guarantor is required.', exp_zh:'结尾写着 « Pas d\'animaux »（不接受宠物）。广告还写明无电梯、厨房已配齐、需要担保人。'},
      {p:'ce2', q:'Que doivent faire les résidents avant le dimanche 5 octobre au soir ?', opts:['Déplacer leur véhicule','Payer les travaux','Prévenir le syndic','Libérer leur logement'], ans:0, exp:'« Les véhicules devront être déplacés avant le dimanche 5 octobre au soir. » C\'est la seule action demandée.', exp_en:'« Les véhicules devront être déplacés » — vehicles must be moved. It is the only action required.', exp_zh:'« Les véhicules devront être déplacés »：车辆必须挪走。这是唯一要求residents做的事。'},
      {p:'ce2', q:'Que se passe-t-il si un véhicule n\'est pas déplacé à temps ?', opts:['Il est enlevé aux frais du propriétaire','Il est déplacé gratuitement','Une amende de 100 € est appliquée','Rien n\'est prévu'], ans:0, exp:'« Passé ce délai, ils seront enlevés aux frais de leur propriétaire » : c\'est le propriétaire qui paie l\'enlèvement.', exp_en:'« enlevés aux frais de leur propriétaire » — towed at the owner\'s expense. The owner pays.', exp_zh:'« enlevés aux frais de leur propriétaire »：将被拖走，费用由车主承担。'},
      {p:'ce2', q:'Quand le chantier sera-t-il silencieux ?', opts:['Le samedi et le dimanche','Tous les jours après 17 h','Pendant trois semaines','Le lundi matin'], ans:0, exp:'« Aucun travail ne sera effectué le week-end. » Attention au piège : après 17 h il n\'y a pas de travaux non plus, mais la note ne parle que des nuisances de 8 h à 17 h en semaine ; la seule information explicite d\'arrêt total concerne le week-end.', exp_en:'« Aucun travail ne sera effectué le week-end » — no work at the weekend. That is the only explicit statement of a full stop.', exp_zh:'« Aucun travail ne sera effectué le week-end »：周末不施工。这是文中唯一明确说明完全停工的时间。'},
      {p:'ce3', q:'Pourquoi la candidate n\'obtient-elle pas le poste visé ?', opts:['Il a été pourvu en interne','Son profil ne convenait pas','Elle a répondu trop tard','Le poste a été supprimé'], ans:0, exp:'« Le poste que vous visiez a été pourvu en interne la semaine dernière. » Le refus ne porte pas sur son profil, qui « a retenu notre attention ».', exp_en:'« pourvu en interne » — the post was filled internally. The refusal is not about her profile, which « a retenu notre attention ».', exp_zh:'« pourvu en interne »：职位已由内部人员填补。拒绝与她的履历无关，信中说她的履历「引起了我们的注意」。'},
      {p:'ce3', q:'Que propose l\'entreprise ?', opts:['Un entretien pour un autre poste','Un stage à Rennes','Une formation en novembre','Un contrat à durée déterminée'], ans:0, exp:'« Nous nous permettons néanmoins de vous proposer un entretien pour un poste similaire. » Il s\'agit d\'un CDI, pas d\'un CDD ni d\'un stage.', exp_en:'The company offers an interview for a similar post. It is a permanent contract (CDI), not a fixed-term one or an internship.', exp_zh:'公司提议为一个类似职位安排面试。是无固定期限合同（CDI），不是定期合同，也不是实习。'},
      {p:'ce3', q:'Que doit faire la candidate si la proposition l\'intéresse ?', opts:['Répondre avant le 20 septembre avec ses disponibilités','Se présenter à l\'agence de Rennes','Envoyer une nouvelle candidature','Attendre le mois de novembre'], ans:0, exp:'« Merci de nous le faire savoir avant le 20 septembre, en nous indiquant vos disponibilités. » Deux éléments sont demandés : la réponse et les disponibilités.', exp_en:'She must reply before 20 September and give her availability. Two things are asked: the answer and the availability.', exp_zh:'她须在 9 月 20 日前回复，并说明可面试的时间。信中要求两件事：答复和时间。'},
      {p:'ce3', q:'Le ton de ce courriel est :', opts:['Formel','Familier','Ironique','Agressif'], ans:0, exp:'« Veuillez agréer, Madame, l\'expression de nos salutations distinguées » et « Nous nous permettons » sont des formules du registre formel. Repérer la formule de politesse finale suffit souvent à identifier le registre.', exp_en:'The closing formula and « Nous nous permettons » belong to the formal register. Spotting the closing formula is usually enough to identify the register.', exp_zh:'结尾的礼貌套语和 « Nous nous permettons » 都属于正式语体。看结尾套语通常就足以判断语体。'},
      {p:'ce4', q:'Quelle est l\'idée principale du texte ?', opts:['L\'usage de la voiture baisse en ville mais reste indispensable ailleurs','La voiture va bientôt disparaître en France','Les transports collectifs sont partout insuffisants','Les villes devraient interdire la voiture'], ans:0, exp:'Le texte oppose deux situations : les grandes villes, où la voiture recule, et les communes rurales, où elle reste une nécessité. Le titre le résume : « La voiture recule, mais pas partout ».', exp_en:'The text contrasts two situations: big cities, where car use is falling, and rural areas, where it remains a necessity. The title says it: « mais pas partout ».', exp_zh:'文章对比两种情况：大城市汽车使用下降，农村地区汽车仍是必需品。标题已点明：« mais pas partout »（但并非到处如此）。'},
      {p:'ce4', q:'Dans les communes rurales, la voiture est présentée comme :', opts:['Une nécessité','Un luxe','Un choix écologique','Une habitude ancienne'], ans:0, exp:'« Il ne s\'agit pas d\'un choix mais d\'une nécessité. » La formulation « ne… pas X mais Y » est la clé : elle écarte explicitement l\'idée de choix.', exp_en:'« Il ne s\'agit pas d\'un choix mais d\'une nécessité. » The structure « ne…pas X mais Y » explicitly rules out the idea of choice.', exp_zh:'« Il ne s\'agit pas d\'un choix mais d\'une nécessité »。« ne…pas X mais Y » 这一结构明确排除了「选择」的说法。'},
      {p:'ce4', q:'Qu\'est-ce qui a modifié les habitudes dans les grandes villes ?', opts:['Les tramways et les pistes cyclables','Le prix du carburant','Le télétravail','Les zones à faibles émissions'], ans:0, exp:'« L\'ouverture de nouvelles lignes de tramway et la multiplication des pistes cyclables ont profondément modifié les habitudes. » Les zones à faibles émissions sont citées plus loin, comme mesure de contrainte, pas comme cause du changement.', exp_en:'New tram lines and cycle lanes changed habits. Low-emission zones are mentioned later as a restrictive measure, not as the cause of the change.', exp_zh:'新增有轨电车线路和自行车道改变了出行习惯。低排放区在后文出现，是限制性措施，而非改变的原因。'},
      {p:'ce4', q:'Selon les spécialistes, que manque-t-il dans les territoires peu denses ?', opts:['Une alternative à la voiture','Des contraintes plus fortes','Des routes en meilleur état','Des campagnes d\'information'], ans:0, exp:'« Ce qui manque dans les territoires peu denses n\'est pas la contrainte, c\'est l\'alternative. » Encore une structure d\'opposition à repérer.', exp_en:'« Ce qui manque… n\'est pas la contrainte, c\'est l\'alternative. » Another contrast structure to spot.', exp_zh:'« Ce qui manque… n\'est pas la contrainte, c\'est l\'alternative. » 又是一个需要识别的对比结构。'},
      {p:'ce4', q:'Que signifie « contre-productives » dans le dernier paragraphe ?', opts:['Qui produisent l\'effet inverse de celui recherché','Qui coûtent très cher','Qui sont difficiles à appliquer','Qui sont impopulaires'], ans:0, exp:'Le préfixe « contre- » indique l\'opposition : une mesure contre-productive obtient le résultat contraire à son objectif. Le texte va plus loin que « inefficaces », d\'où « voire ».', exp_en:'The prefix « contre- » marks opposition: a counter-productive measure achieves the opposite of its aim. « voire » signals a step beyond « inefficaces ».', exp_zh:'前缀 « contre- » 表示相反：适得其反的措施产生与目标相反的结果。« voire » 表示比「无效」更进一步。'},
      {p:'ce5', q:'Quel format de télétravail s\'est imposé ?', opts:['Un format hybride de deux à trois jours à domicile','Cinq jours à domicile','Un retour complet au bureau','Un jour à domicile par mois'], ans:0, exp:'« Le travail à distance s\'est stabilisé autour d\'un format hybride : deux à trois jours par semaine à domicile. »', exp_en:'« un format hybride : deux à trois jours par semaine à domicile » — a hybrid pattern, two to three days at home.', exp_zh:'« un format hybride : deux à trois jours par semaine à domicile »：混合模式，每周在家两到三天。'},
      {p:'ce5', q:'Selon le texte, le télétravail concerne surtout :', opts:['Les cadres et les professions intellectuelles','L\'industrie','Les métiers du soin','Le commerce'], ans:0, exp:'« Il reste très largement réservé aux cadres et aux professions intellectuelles ; il est pratiquement inexistant dans l\'industrie, le commerce et les métiers du soin. »', exp_en:'It remains largely limited to managers and intellectual professions, and is almost non-existent in industry, retail and care work.', exp_zh:'远程办公主要限于管理人员和脑力职业，在工业、商业和护理行业几乎不存在。'},
      {p:'ce5', q:'Quel problème le texte signale-t-il pour les salariés recrutés à distance ?', opts:['Ils s\'intègrent plus lentement et partent plus tôt','Ils sont moins bien payés','Ils travaillent plus longtemps','Ils sont plus souvent malades'], ans:0, exp:'« Les salariés recrutés à distance mettent plus de temps à se sentir intégrés et quittent leur poste plus tôt. » Deux conséquences, toutes deux dans la bonne réponse.', exp_en:'Remotely hired employees take longer to feel integrated and leave sooner. Both consequences appear in the correct answer.', exp_zh:'远程招聘的员工需要更长时间才有归属感，离职也更早。两个后果都在正确答案里。'},
      {p:'ce5', q:'Que désigne « l\'apprentissage informel » dans le texte ?', opts:['Ce qu\'on apprend en observant ses collègues au quotidien','Une formation en ligne non diplômante','L\'autoformation à domicile','Les cours du soir'], ans:0, exp:'Le texte le définit lui-même : « celui qui se fait en écoutant un collègue au téléphone, en posant une question par-dessus un bureau ». Quand un mot difficile est suivi d\'un tiret ou d\'une virgule explicative, la définition est souvent juste à côté.', exp_en:'The text defines it: what you pick up by overhearing a colleague or asking a question across a desk. When a difficult term is followed by a dash, the definition is usually right there.', exp_zh:'文中自己给出了定义：听同事打电话、隔着桌子提问时学到的东西。难词后面跟破折号时，定义通常就在旁边。'},
      {p:'ce5', q:'Quelle est la position de l\'auteur sur un retour au bureau à plein temps ?', opts:['Il le juge improbable','Il le souhaite','Il le prévoit pour bientôt','Il ne se prononce pas'], ans:0, exp:'« Le retour en arrière paraît improbable. Les entreprises qui ont tenté d\'imposer cinq jours de présence ont, pour la plupart, reculé devant les départs. » L\'auteur ne dit pas s\'il le souhaite : il constate.', exp_en:'« Le retour en arrière paraît improbable » — the author judges it unlikely. He does not say whether he wants it; he observes.', exp_zh:'« Le retour en arrière paraît improbable »：作者认为不太可能。他没有表达是否希望，只是陈述观察。'},
      {p:'ce6', q:'Quelle est la thèse défendue par l\'auteur ?', opts:['La responsabilité vient d\'abord de la conception des objets, pas du consommateur','Les consommateurs sont trop dépensiers','La réparation est toujours moins chère que le neuf','Les aides financières sont inutiles'], ans:0, exp:'« Il serait injuste de faire porter la responsabilité au seul consommateur », puis tout le deuxième paragraphe sur la conception. La thèse est là.', exp_en:'« Il serait injuste de faire porter la responsabilité au seul consommateur », followed by a whole paragraph on product design. That is the thesis.', exp_zh:'« Il serait injuste de faire porter la responsabilité au seul consommateur »，随后整段谈产品设计。这就是论点。'},
      {p:'ce6', q:'Que reproche l\'auteur à la conception des appareils ?', opts:['Elle empêche matériellement la réparation','Elle utilise des matériaux polluants','Elle rend les appareils trop lourds','Elle privilégie le design sur la performance'], ans:0, exp:'« Pièces collées plutôt que vissées, composants indissociables, documentation réservée aux réseaux agréés. » Ce sont des obstacles matériels, pas esthétiques ni écologiques.', exp_en:'Glued rather than screwed parts, inseparable components, restricted documentation: physical obstacles to repair, not aesthetic or ecological ones.', exp_zh:'粘合而非螺丝固定、部件不可拆分、技术资料仅限授权网点：这些是物理上的维修障碍，与美观或环保无关。'},
      {p:'ce6', q:'Comment l\'auteur juge-t-il les mesures récentes ?', opts:['Bonnes mais insuffisantes','Totalement inutiles','Excessives','Parfaitement adaptées'], ans:0, exp:'« Elles vont dans la bonne direction. Elles restent insuffisantes. » Les deux phrases doivent être lues ensemble : c\'est un jugement nuancé, ni rejet ni approbation.', exp_en:'« vont dans la bonne direction » but « restent insuffisantes ». Both sentences must be read together: a qualified judgement, neither rejection nor approval.', exp_zh:'「方向正确」但「仍然不够」。两句要一起读：这是有保留的评价，既非否定也非全然赞同。'},
      {p:'ce6', q:'Selon l\'auteur, quelle condition empêche les mesures d\'être efficaces ?', opts:['Le prix trop bas des appareils neufs','Le manque de réparateurs','L\'ignorance des consommateurs','La lenteur des livraisons de pièces'], ans:0, exp:'« Elles restent insuffisantes tant que le neuf demeure aussi bon marché. » La locution « tant que » introduit précisément la condition.', exp_en:'« tant que le neuf demeure aussi bon marché » — the conjunction « tant que » introduces exactly this condition.', exp_zh:'« tant que le neuf demeure aussi bon marché »：连词 « tant que »（只要……就）正是引出这个条件。'},
      {p:'ce6', q:'Quel est le rôle de l\'exemple chiffré à la fin du texte ?', opts:['Rendre concret l\'écart de prix qui décourage la réparation','Donner le prix moyen d\'un lave-linge en France','Comparer deux marques','Montrer que la réparation est rentable'], ans:0, exp:'L\'auteur oppose 300 € (neuf) à 180 € (réparation) pour montrer que l\'écart est trop faible pour convaincre. L\'exemple illustre l\'argument, il n\'apporte pas une statistique.', exp_en:'The author contrasts €300 for a new machine with €180 for a repair to show the gap is too small to persuade. The figure illustrates the argument; it is not a statistic.', exp_zh:'作者用新机 300 欧元与维修 180 欧元作对比，说明差价太小不足以说服人。这个例子是用来支撑论点，而不是提供统计数据。'},
      {p:'ce7', q:'Sur quel point Camille et Julien sont-ils d\'accord ?', opts:['L\'intérêt des séances de vérification en classe','La nécessité d\'interdire l\'outil','L\'inutilité de l\'écriture personnelle','Le niveau des élèves de seconde'], ans:0, exp:'Julien écrit : « Je ne conteste pas l\'intérêt de ces séances, et je les pratique moi-même. » C\'est l\'accord explicite. Repérer les concessions est la clé de ce type de question.', exp_en:'Julien writes that he does not dispute the value of those sessions and runs them himself. Spotting concessions is the key to this type of question.', exp_zh:'Julien 写道他不否认这类课程的价值，自己也在上。识别让步语句是这类题目的关键。'},
      {p:'ce7', q:'Quelle est l\'inquiétude principale de Julien ?', opts:['Que les élèves n\'acquièrent pas la compétence que l\'outil remplace','Que les élèves trichent aux examens','Que les professeurs soient remplacés','Que les copies soient trop courtes'], ans:0, exp:'« Je demande qu\'on n\'introduise pas l\'outil avant que la compétence qu\'il remplace ne soit solidement acquise. » Il ne parle jamais de tricherie.', exp_en:'He asks that the tool not be introduced before the skill it replaces is firmly acquired. He never mentions cheating.', exp_zh:'他要求：在被替代的能力牢固掌握之前，不要引入这个工具。他从未提到作弊。'},
      {p:'ce7', q:'Que reproche Camille à l\'interdiction ?', opts:['Elle est inefficace car les élèves utilisent déjà l\'outil','Elle coûte trop cher à mettre en place','Elle est contraire à la loi','Elle défavorise les élèves les plus faibles'], ans:0, exp:'« Interdire ces outils à l\'école est une bataille perdue d\'avance : les élèves les utilisent déjà. » Le deux-points introduit la justification.', exp_en:'« une bataille perdue d\'avance : les élèves les utilisent déjà » — the colon introduces the justification.', exp_zh:'« une bataille perdue d\'avance : les élèves les utilisent déjà »：冒号后面就是理由。'},
      {p:'ce7', q:'Que signifie « en amont » dans le texte de Julien ?', opts:['À une étape antérieure','En dehors de l\'école','Au niveau supérieur','De façon théorique'], ans:0, exp:'« Ce qui m\'inquiète se situe en amont » : avant les séances de vérification, à un stade antérieur du parcours. L\'image vient du cours d\'une rivière.', exp_en:'« en amont » = upstream, at an earlier stage — before those verification sessions. The image comes from a river.', exp_zh:'« en amont » = 上游，指更早的阶段——在那些核查课之前。这个说法来自河流的比喻。'},
      {p:'ce7', q:'Quelle affirmation résume le mieux la différence entre les deux positions ?', opts:['Ils divergent sur le moment d\'introduire l\'outil, pas sur son usage','L\'un veut l\'interdire, l\'autre l\'autoriser','Ils s\'opposent sur le rôle du professeur','L\'un enseigne les lettres, l\'autre l\'histoire'], ans:0, exp:'Aucun des deux ne demande l\'interdiction, et tous deux pratiquent l\'exercice. Le désaccord porte sur le moment : Julien veut attendre que la compétence soit acquise. Dans une comparaison de textes, cherchez toujours ce qui est partagé avant ce qui oppose.', exp_en:'Neither asks for a ban, and both run the exercise. The disagreement is about timing: Julien wants to wait until the skill is acquired. In a text comparison, always look for what is shared before what divides.', exp_zh:'两人都不要求禁止，也都在开展这项练习。分歧在于时机：Julien 希望等能力掌握之后再引入。做文本对比题时，先找共识，再找分歧。'},
    ]
  },
];
