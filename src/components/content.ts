import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "what",
    title: { en: "What Is Positioning?", zh: "定位是什么？" },
    sub: { en: "Not what you do to a product — what you do to a mind", zh: "不是你对产品做了什么，而是你对心智做了什么" },
    body: {
      en: "Positioning is the original idea of marketing, but it was always larger than marketing. Al Ries and Jack Trout put it plainly in 1972: positioning is not what you do to a product — it is what you do to the mind of the prospect. You do not win by being better. You win by occupying a clear, defensible location in someone else's head. Seen this way, the same logic runs under brands, religions, nations, ideologies, AI systems, and selves. Reality reaches us only as a map, and every map has scarce, contested coordinates.",
      zh: "定位是营销最初的观念，但它从一开始就远不止于营销。1972 年，阿尔·里斯与杰克·特劳特把话说得很直白：定位不是你对产品做了什么——而是你对潜在顾客的心智做了什么。你并非靠「更好」取胜，而是靠在别人脑海中占据一个清晰、可防御的位置取胜。这样看，同一套逻辑贯穿于品牌、宗教、国家、意识形态、人工智能系统，乃至自我。现实抵达我们时，只是一张地图——而每张地图，都有稀缺而争夺激烈的坐标。",
    },
  },
  {
    num: "02", id: "mind",
    title: { en: "The Mind as a Positioning Machine", zh: "作为定位机器的心智" },
    sub: { en: "Why a finite brain ranks an infinite world", zh: "为何有限的大脑，要给无限的世界排座次" },
    body: {
      en: "The mind cannot process infinite complexity, so it does the only thing it can: it compresses. It sorts the world into categories, and inside each category it keeps a short, ranked ladder — usually no more than a handful of rungs. The brand, idea, or person on the top rung owns the category; everyone else is measured against it. First impressions stick because rewriting a position costs energy the brain would rather not spend. This is not a flaw. It is the survival logic of a 20-watt organ in an over-communicated world.",
      zh: "心智无法处理无限的复杂，于是它做了唯一能做的事：压缩。它把世界分门别类，在每一个品类里只留一架短短的、排好序的梯子——通常不过寥寥几级。占据最高一级的品牌、观念或人，便拥有了这个品类；其余所有，都以它为尺度被衡量。第一印象之所以牢固，是因为重写一个位置，要耗掉大脑宁愿省下的能量。这并非缺陷，而是一个 20 瓦的器官，在一个信息过载的世界里的生存逻辑。",
    },
  },
  {
    num: "03", id: "laws",
    title: { en: "The Laws of Positioning", zh: "定位的法则" },
    sub: { en: "How a position is won, defended, and lost", zh: "一个位置如何被赢得、防御与失去" },
    body: {
      en: "Positioning has a strategy, and it is counter-intuitive. Being first into the mind beats being better. The strongest positions own a single word. You do not defeat the leader by imitating it — you become its opposite, or you invent a new category where you are first by definition. You make room not by changing yourself but by repositioning the competitor. And the surest way to destroy a position is to stretch it across everything until it means nothing. These laws were written for products. They describe nations, faiths, and people just as well.",
      zh: "定位有它的策略，而且反直觉。率先进入心智，胜过做得更好。最强的位置，只占据一个词。你击败领导者，不是靠模仿它——而是成为它的对立面，或干脆发明一个你天然第一的新品类。你腾出空间，不是靠改变自己，而是靠重新定位对手。而摧毁一个位置最稳妥的办法，是把它无限延伸，直到它什么都不再意味。这些法则为产品而写，却同样精准地描述着国家、信仰与人。",
    },
  },
  {
    num: "04", id: "brands",
    title: { en: "Brands as Modern Gods", zh: "品牌即现代诸神" },
    sub: { en: "They do not sell products. They sell identities.", zh: "它们不卖产品，它们卖身份。" },
    body: {
      en: "A great brand is no longer a promise about a product; it is a small religion you can buy into. It offers a story, a tribe, a set of values, and a way to signal who you are without speaking. Apple sells defiance and taste, not aluminium. Nike sells victory, not rubber. Rolex sells time you do not need to keep. On the perceptual map below, every brand is fighting for a coordinate — and the most valuable coordinates are emotional, not functional. Where would yours sit?",
      zh: "一个伟大的品牌，早已不是关于产品的承诺；它是一座你可以买票进入的小型宗教。它提供一个故事、一个部落、一套价值观，以及一种不必开口就能宣告「我是谁」的方式。苹果卖的是叛逆与品味，而非铝合金。耐克卖的是胜利，而非橡胶。劳力士卖的是你根本不需要去看的时间。在下面这张感知地图上，每个品牌都在争夺一个坐标——而最值钱的坐标，是情感的，而非功能的。你的，会落在哪里？",
    },
  },
  {
    num: "05", id: "politics",
    title: { en: "Positioning & Power", zh: "定位与权力" },
    sub: { en: "Nations and ideologies competing for the same minds", zh: "国家与意识形态，争夺着同一批心智" },
    body: {
      en: "Politics is positioning with the highest stakes. A nation is a story a population agrees to tell about itself; an ideology is a position in the space of human values. The contest is not over facts but over frames — the words that decide what a fact even means. Whoever sets the frame has half-won before the argument begins. Repetition hardens it, an enemy sharpens it, and a simple story always beats a true but complicated one. The simulation below shows minds being pulled between competing claims — the quiet physics of every information war.",
      zh: "政治，是赌注最高的定位。一个国家，是一群人同意讲述的关于自己的故事；一种意识形态，是人类价值空间中的一个位置。较量的，不是事实，而是框架——那些决定「一个事实究竟意味着什么」的词。谁设定了框架，谁就在争论开始之前已胜了一半。重复使它变硬，一个敌人使它变利，而一个简单的故事，永远胜过一个真实却复杂的故事。下面的模拟展示了心智在相互竞争的主张之间被拉扯——那是每一场信息战安静的物理学。",
    },
  },
  {
    num: "06", id: "ai",
    title: { en: "AI & Positioning", zh: "人工智能与定位" },
    sub: { en: "Six labs, one mind to occupy: which word do they own?", zh: "六家实验室，一片要占领的心智：它们各自拥有哪个词？" },
    body: {
      en: "Artificial intelligence is the most fiercely positioned market in history, because the product is invisible and the real battle is for trust. The models are converging in capability; what differs is the word each lab plants in the public mind. OpenAI owns 'the frontier' and made 'ChatGPT' the name of the category itself. Anthropic owns 'safety'. xAI owns 'truth, unfiltered'. Meta owns 'open'. Google owns 'everywhere'. The map below plots where each has staked its claim — and where the open coordinates still are.",
      zh: "人工智能，是历史上定位最为激烈的市场，因为产品是无形的，而真正的战争，是为了信任。各家模型在能力上正趋于收敛；真正不同的，是每家实验室种进公众心智的那个词。OpenAI 占据「前沿」，并让「ChatGPT」成了整个品类的名字。Anthropic 占据「安全」。xAI 占据「未经审查的真相」。Meta 占据「开放」。谷歌占据「无处不在」。下面这张地图，标出了每一家把旗插在了哪里——以及哪些坐标，仍然空着。",
    },
  },
  {
    num: "07", id: "self",
    title: { en: "The Positioning of the Self", zh: "自我的定位" },
    sub: { en: "You are also a brand competing for a place in others' minds", zh: "你，也是一个争夺他人心智的品牌" },
    body: {
      en: "Long before marketing, humans positioned themselves: the storyteller, the warrior, the healer, the trickster. The profile picture, the bio, the curated feed are only the newest tools of an ancient instinct — to occupy a clear and memorable place in other minds. A strong personal position is narrow, consistent, and emotionally legible: people can say in one phrase what you are 'about'. A weak one is a line extension of everything, and so it is remembered as nothing. Map yourself below.",
      zh: "远在营销出现之前，人类就在为自己定位：讲故事的人、战士、医者、捣蛋者。头像、简介、精心编排的动态，不过是一种古老本能最新的工具——去在他人的心智中，占据一个清晰而难忘的位置。一个强大的个人定位，是狭窄的、一致的、情感上可读的：人们能用一句话说出你「是关于什么的」。而一个虚弱的定位，是对一切的延伸，于是被记住为「什么都不是」。在下面，为你自己定位。",
    },
  },
  {
    num: "08", id: "attention",
    title: { en: "Attention, the Final Scarcity", zh: "注意力，终极的稀缺" },
    sub: { en: "Every position is paid for in the only currency that is truly finite", zh: "每一个位置，都用唯一真正有限的货币买单" },
    body: {
      en: "Information is infinite; the attention to receive it is not. A human life is roughly six hundred thousand waking hours, and every brand, feed, faith, and friend is bidding for a slice of it. This is why attention behaves like territory and information behaves like gravity — the more a position already holds, the more it attracts. To occupy a mind is to win moments that can never be re-spent. The battlefield below is zero-sum: feed one claim and you starve another. That is the entire economy of the attention age, in one image.",
      zh: "信息是无限的；接收它的注意力，却不是。一个人的一生，约有六十万个清醒的小时，而每一个品牌、每一条信息流、每一种信仰、每一位朋友，都在竞标其中的一片。正因如此，注意力的行为像领土，而信息的行为像引力——一个位置已经占有得越多，它吸引的就越多。占据一片心智，就是赢得那些永不能重花的时刻。下面这片战场是零和的：喂饱一个主张，就饿死另一个。这，就是注意力时代的全部经济学，浓缩为一幅图。",
    },
  },
  {
    num: "09", id: "future",
    title: { en: "The Future of Positioning", zh: "定位的未来" },
    sub: { en: "From the printed page to neural advertising and synthetic faiths", zh: "从印刷的书页，到神经广告与合成的信仰" },
    body: {
      en: "Positioning has a trajectory, and it points inward — toward the source of perception itself. The book gave way to the broadcast, the broadcast to the feed, the feed to the algorithm that positions reality for each of us in private. What comes next moves the contest closer to the wiring: personalized realities, AI personas that earn loyalty, narratives that evolve like organisms, and one day perhaps positions written directly into a nervous system. None of this is destined; none of it is forbidden. The timeline below is a map of where the battle for the mind is heading.",
      zh: "定位有它的轨迹，而它指向内部——指向感知本身的源头。书籍让位于广播，广播让位于信息流，信息流又让位于那个为我们每个人私下里定位现实的算法。接下来发生的，将把这场较量推近到「线路」本身：个性化的现实、能赢得忠诚的 AI 人格、像生物一样演化的叙事，以及有朝一日，也许是直接写入神经系统的位置。这一切都非注定，也都不为禁止。下面的时间轴，是一张关于「心智之战将往何处去」的地图。",
    },
  },
  {
    num: "10", id: "universe",
    title: { en: "The Positioning Universe", zh: "定位宇宙" },
    sub: { en: "One map of everything competing for cognitive space", zh: "一张地图，容纳一切争夺认知空间之物" },
    body: {
      en: "Step back far enough and brands, religions, nations, technologies, ideologies, celebrities, memes, and AI systems stop looking like different things. They are all the same kind of object: a pattern fighting to occupy and hold a region of collective attention, linked to its neighbours by influence, conflict, imitation, and shared emotion. This is the positioning universe — a single living graph of everything that wants a place in your head. Drag it, and feel the gravity.",
      zh: "退得足够远，品牌、宗教、国家、技术、意识形态、名人、模因与人工智能系统，便不再像是不同的东西。它们都是同一种对象：一个奋力去占据并守住一片集体注意力的模式，被影响、冲突、模仿与共享的情感，与它的邻居相连。这，就是定位宇宙——一张容纳了「一切想在你脑海中占有一席之地之物」的、活着的图。拖动它，去感受那份引力。",
    },
  },
];

/* ============================================================
   SECTION 1 — THE EIGHT DIMENSIONS OF POSITIONING
   ============================================================ */
export type Dimension = { key: string; field: Bi; thesis: Bi; insight: Bi; accent: string };
export const DIMENSIONS: Dimension[] = [
  { key: "mkt", field: { en: "Marketing", zh: "营销" }, thesis: { en: "A place in the mind, not a feature on the product", zh: "心智中的一个位置，而非产品上的一项功能" }, insight: { en: "Ries & Trout: you cannot win the market without first winning a coordinate in the prospect's head.", zh: "里斯与特劳特：不先在潜在顾客的脑海中赢得一个坐标，就无法赢得市场。" }, accent: "#ff2d75" },
  { key: "neuro", field: { en: "Neuroscience", zh: "神经科学" }, thesis: { en: "A category cell that fires before you think", zh: "一个在你思考之前就放电的「品类细胞」" }, insight: { en: "The brain stores concepts as sparse, ranked activations — recognition is faster than reasoning.", zh: "大脑把概念存为稀疏、排序的激活——识别，快于推理。" }, accent: "#22d3ee" },
  { key: "evo", field: { en: "Evolution", zh: "演化" }, thesis: { en: "Snap-judgement was a survival edge", zh: "瞬间判断，曾是一种生存优势" }, insight: { en: "Friend or threat, kin or stranger — fast categorisation kept ancestors alive long enough to reproduce.", zh: "朋友或威胁、亲族或陌生人——快速归类，让祖先活得够久，得以繁衍。" }, accent: "#9b5cff" },
  { key: "info", field: { en: "Information theory", zh: "信息论" }, thesis: { en: "A position is a short address in a vast space", zh: "一个位置，是浩瀚空间中的一个短地址" }, insight: { en: "A strong brand is maximal compression: one word that retrieves a whole world of meaning.", zh: "一个强大的品牌，是极致的压缩：一个词，调取出一整个意义的世界。" }, accent: "#ff5c93" },
  { key: "sem", field: { en: "Semiotics", zh: "符号学" }, thesis: { en: "Meaning is difference, not substance", zh: "意义在于差异，而非实体" }, insight: { en: "A sign means what its rivals do not. To position is to mark a contrast against everything nearby.", zh: "一个符号的意义，在于它的对手所「不是」之物。定位，就是标出与近旁一切的反差。" }, accent: "#5ce4f5" },
  { key: "phil", field: { en: "Philosophy", zh: "哲学" }, thesis: { en: "The map is not the territory", zh: "地图不是疆域" }, insight: { en: "We never touch reality directly — only our model of it. Positioning edits the model, and so edits the world we act in.", zh: "我们从未直接触及现实——只触及我们对它的模型。定位编辑模型，于是也编辑了我们行动其中的世界。" }, accent: "#b98cff" },
  { key: "ai", field: { en: "AI systems", zh: "人工智能" }, thesis: { en: "Everything becomes a vector with coordinates", zh: "万物都成为一个有坐标的向量" }, insight: { en: "Embeddings literally position concepts in space; recommenders rank them. Machines now do positioning at planetary scale.", zh: "嵌入，字面意义上把概念安置于空间之中；推荐系统为它们排序。机器，如今以行星的规模做着定位。" }, accent: "#22d3ee" },
  { key: "soc", field: { en: "Social competition", zh: "社会竞争" }, thesis: { en: "The mind ranks people too", zh: "心智，也给人排座次" }, insight: { en: "Status is positioning applied to persons — a ladder of prestige every culture builds and every individual climbs.", zh: "地位，是施于个人的定位——一架声望的梯子，每种文化都在搭建，每个人都在攀爬。" }, accent: "#ff8fb5" },
  { key: "mem", field: { en: "Memetics", zh: "模因学" }, thesis: { en: "Ideas evolve to be memorable, not true", zh: "观念演化为「易被记住」，而非「为真」" }, insight: { en: "An idea that is sticky, repeatable, and emotionally charged out-reproduces a correct but forgettable one.", zh: "一个黏人、可复述、带着情感的观念，繁殖得过一个正确却易忘的观念。" }, accent: "#9b5cff" },
];

/* ============================================================
   SECTION 2 — THE LADDER IN THE MIND
   ============================================================ */
export type LadderItem = { label: Bi; share: number; word?: Bi };
export type LadderCat = { key: string; cat: Bi; rungs: LadderItem[] };
export const LADDER_CATS: LadderCat[] = [
  {
    key: "cola", cat: { en: "Cola", zh: "可乐" },
    rungs: [
      { label: { en: "Coca-Cola", zh: "可口可乐" }, share: 100, word: { en: "the real thing", zh: "正宗" } },
      { label: { en: "Pepsi", zh: "百事可乐" }, share: 62, word: { en: "the next generation", zh: "新一代" } },
      { label: { en: "RC Cola", zh: "皇冠可乐" }, share: 14 },
    ],
  },
  {
    key: "search", cat: { en: "Search", zh: "搜索" },
    rungs: [
      { label: { en: "Google", zh: "谷歌" }, share: 100, word: { en: "search itself", zh: "搜索本身" } },
      { label: { en: "Bing", zh: "必应" }, share: 28 },
      { label: { en: "DuckDuckGo", zh: "DuckDuckGo" }, share: 9, word: { en: "privacy", zh: "隐私" } },
    ],
  },
  {
    key: "ev", cat: { en: "Electric cars", zh: "电动车" },
    rungs: [
      { label: { en: "Tesla", zh: "特斯拉" }, share: 100, word: { en: "the future", zh: "未来" } },
      { label: { en: "BYD", zh: "比亚迪" }, share: 78, word: { en: "scale & value", zh: "规模与性价比" } },
      { label: { en: "Rivian", zh: "Rivian" }, share: 22 },
    ],
  },
  {
    key: "phone", cat: { en: "Smartphone", zh: "智能手机" },
    rungs: [
      { label: { en: "iPhone", zh: "iPhone" }, share: 100, word: { en: "premium", zh: "高端" } },
      { label: { en: "Samsung", zh: "三星" }, share: 70, word: { en: "everything", zh: "无所不能" } },
      { label: { en: "Xiaomi", zh: "小米" }, share: 44, word: { en: "value", zh: "性价比" } },
    ],
  },
  {
    key: "ai", cat: { en: "AI assistant", zh: "AI 助手" },
    rungs: [
      { label: { en: "ChatGPT", zh: "ChatGPT" }, share: 100, word: { en: "the category name", zh: "品类的名字" } },
      { label: { en: "Gemini", zh: "Gemini" }, share: 55, word: { en: "Google-everywhere", zh: "谷歌无处不在" } },
      { label: { en: "Claude", zh: "Claude" }, share: 48, word: { en: "thoughtful", zh: "审慎" } },
    ],
  },
];

export type MindFact = { stat: Bi; claim: Bi };
export const MIND_FACTS: MindFact[] = [
  { stat: { en: "7 ± 2", zh: "7 ± 2" }, claim: { en: "Items the mind comfortably holds in a single category before it stops listening.", zh: "在停止倾听之前，心智能在单一品类中从容容纳的条目数。" } },
  { stat: { en: "~0.1 s", zh: "约 0.1 秒" }, claim: { en: "Time to form a first impression — a position set before conscious thought begins.", zh: "形成第一印象所需的时间——一个在意识思考开始之前就设定好的位置。" } },
  { stat: { en: "#1 vs #2", zh: "第一 vs 第二" }, claim: { en: "The top rung typically holds more mind-share than the next two combined.", zh: "最高一级所占的心智份额，通常超过其后两级之和。" } },
  { stat: { en: "∞ → 1", zh: "∞ → 1" }, claim: { en: "An infinite world is filed under a single retrievable word. That word is the position.", zh: "一个无限的世界，被归档于一个可被调取的词之下。那个词，就是位置。" } },
];

/* ============================================================
   SECTION 3 — THE LAWS OF POSITIONING
   ============================================================ */
export type Law = { n: string; name: Bi; law: Bi; gloss: Bi; example: Bi; accent: string };
export const LAWS: Law[] = [
  { n: "I", name: { en: "Be First", zh: "抢先进入" }, accent: "#ff2d75",
    law: { en: "It is better to be first than to be better.", zh: "率先，胜过更好。" },
    gloss: { en: "The first brand into a mind sets the standard all others are judged against. Memory rewards the pioneer, not the improver.", zh: "率先进入心智的品牌，定下了衡量其余一切的标准。记忆奖赏先驱，而非改良者。" },
    example: { en: "Everyone remembers the first person on the Moon. Almost no one remembers the second.", zh: "人人记得第一个登月的人，几乎无人记得第二个。" } },
  { n: "II", name: { en: "Own a Word", zh: "占领一个词" }, accent: "#ff5c93",
    law: { en: "The most powerful position is a single word you own.", zh: "最强的位置，是你独占的一个词。" },
    gloss: { en: "Burn one idea into the mind and defend it. Two words is already a compromise; a paragraph is already forgotten.", zh: "把一个观念烙进心智，并守住它。两个词，已是妥协；一整段，已被遗忘。" },
    example: { en: "Volvo = safety. Google = search. FedEx = overnight. One word, one empire.", zh: "沃尔沃＝安全。谷歌＝搜索。联邦快递＝隔夜送达。一个词，一座帝国。" } },
  { n: "III", name: { en: "Be the Opposite", zh: "成为对立面" }, accent: "#9b5cff",
    law: { en: "Do not out-do the leader — become its opposite.", zh: "不要超越领导者——成为它的对立面。" },
    gloss: { en: "The leader's strength is also its trap. Position against the grain and you claim the ground it can never stand on.", zh: "领导者的强大，也是它的陷阱。逆其纹理而立，你便占据了它永远无法站立之地。" },
    example: { en: "7-Up was nothing until it became 'the Uncola'. Avis won by saying 'We're #2, so we try harder.'", zh: "七喜本无足轻重，直到它成了「非可乐」。安飞士靠一句「我们是第二，所以更努力」而获胜。" } },
  { n: "IV", name: { en: "Narrow the Focus", zh: "收窄焦点" }, accent: "#22d3ee",
    law: { en: "A sharper message cuts deeper.", zh: "更锋利的讯息，刺得更深。" },
    gloss: { en: "The narrower your claim, the harder it is to follow you down — the broad leader cannot abandon its breadth to chase you.", zh: "你的主张越窄，对手就越难跟你下到那里——宽泛的领导者，无法放弃它的宽泛来追你。" },
    example: { en: "A 'restaurant' is forgettable. 'The world's spiciest noodles' is a destination.", zh: "一家「餐厅」易被遗忘。「全世界最辣的面」，则是一个目的地。" } },
  { n: "V", name: { en: "Create a Category", zh: "开创品类" }, accent: "#5ce4f5",
    law: { en: "If you can't be first in a category, make a new one.", zh: "若不能在某品类中第一，就造一个新的。" },
    gloss: { en: "When every rung is taken, do not climb the ladder — build a different ladder and stand on its top rung.", zh: "当每一级都被占满，不要去爬那架梯子——另搭一架梯子，站上它的顶端。" },
    example: { en: "Red Bull did not make a better soda. It invented 'energy drinks' and owned the word.", zh: "红牛没有做一款更好的汽水。它发明了「能量饮料」，并占领了这个词。" } },
  { n: "VI", name: { en: "Reposition the Rival", zh: "重新定位对手" }, accent: "#b98cff",
    law: { en: "Make room by moving the competitor, not yourself.", zh: "腾出空间，靠移动对手，而非自己。" },
    gloss: { en: "You cannot just declare yourself good; you can reframe the leader as old, unsafe, or yesterday — and inherit the gap.", zh: "你无法单凭宣称自己好；但你能把领导者重新框定为陈旧、不安全、属于昨天——并继承那道缝隙。" },
    example: { en: "Tylenol quietly reframed aspirin as harsh on the stomach — and walked into the opening.", zh: "泰诺悄悄把阿司匹林重新框定为「伤胃」——然后走进了那道缺口。" } },
  { n: "VII", name: { en: "Beware Line Extension", zh: "警惕品牌延伸" }, accent: "#ff8fb5",
    law: { en: "A name stretched over everything stands for nothing.", zh: "一个被摊到一切之上的名字，什么都不代表。" },
    gloss: { en: "Each extension blurs the word you own. The mind cannot hold a brand that means coffee and laptops and insurance at once.", zh: "每一次延伸，都模糊了你所占有的那个词。心智无法容纳一个同时意味着咖啡、笔记本与保险的品牌。" },
    example: { en: "When a brand of everything launches, ask not 'is it good?' but 'what word did it just lose?'", zh: "当一个「无所不包」的品牌问世，要问的不是「它好吗」，而是「它刚刚丢掉了哪个词」。" } },
];

/* ============================================================
   SECTION 4 — PERCEPTUAL MAP OF BRANDS
   axes: x 0..1 = Function -> Emotion ; y 0..1 = Mass -> Elite
   ============================================================ */
export const BRAND_AXES = {
  x: { left: { en: "Function", zh: "功能" }, right: { en: "Emotion", zh: "情感" } },
  y: { left: { en: "Mass", zh: "大众" }, right: { en: "Elite", zh: "精英" } },
};
export type BrandNode = { id: string; name: Bi; word: Bi; x: number; y: number; color: string };
export const BRANDS: BrandNode[] = [
  { id: "apple", name: { en: "Apple", zh: "苹果" }, word: { en: "Think Different", zh: "非同凡想" }, x: 0.72, y: 0.74, color: "#ff5c93" },
  { id: "nike", name: { en: "Nike", zh: "耐克" }, word: { en: "Victory", zh: "胜利" }, x: 0.82, y: 0.5, color: "#ff2d75" },
  { id: "tesla", name: { en: "Tesla", zh: "特斯拉" }, word: { en: "The future", zh: "未来" }, x: 0.7, y: 0.82, color: "#22d3ee" },
  { id: "coke", name: { en: "Coca-Cola", zh: "可口可乐" }, word: { en: "Happiness", zh: "快乐" }, x: 0.66, y: 0.24, color: "#ff8fb5" },
  { id: "mcd", name: { en: "McDonald's", zh: "麦当劳" }, word: { en: "Consistency", zh: "一致" }, x: 0.3, y: 0.12, color: "#ffd166" },
  { id: "rolex", name: { en: "Rolex", zh: "劳力士" }, word: { en: "Status", zh: "地位" }, x: 0.58, y: 0.95, color: "#d4bcff" },
  { id: "openai", name: { en: "OpenAI", zh: "OpenAI" }, word: { en: "Intelligence", zh: "智能" }, x: 0.36, y: 0.7, color: "#5ce4f5" },
  { id: "amazon", name: { en: "Amazon", zh: "亚马逊" }, word: { en: "Everything", zh: "无所不有" }, x: 0.18, y: 0.34, color: "#9b5cff" },
  { id: "patagonia", name: { en: "Patagonia", zh: "巴塔哥尼亚" }, word: { en: "The planet", zh: "地球" }, x: 0.78, y: 0.66, color: "#22d3ee" },
];

/* ============================================================
   SECTION 5 — NARRATIVE WAR
   ============================================================ */
export type Pole = { id: string; name: Bi; claim: Bi; color: string };
export const POLES: Pole[] = [
  { id: "order", name: { en: "Order", zh: "秩序" }, claim: { en: "Safety first — stability is the precondition of everything good.", zh: "安全为先——稳定，是一切美好的前提。" }, color: "#ff2d75" },
  { id: "liberty", name: { en: "Liberty", zh: "自由" }, claim: { en: "Freedom first — a managed life is not a life worth living.", zh: "自由为先——被管控的人生，不值得一过。" }, color: "#22d3ee" },
  { id: "belonging", name: { en: "Belonging", zh: "归属" }, claim: { en: "Us first — a people without a shared story is a crowd.", zh: "我们为先——没有共同故事的人群，只是乌合之众。" }, color: "#9b5cff" },
];
export type Frame = { name: Bi; how: Bi };
export const FRAMES: Frame[] = [
  { name: { en: "Set the frame", zh: "设定框架" }, how: { en: "Define the question and you have half-decided the answer. The frame is the real battleground, not the facts.", zh: "界定问题，便已半决答案。真正的战场是框架，而非事实。" } },
  { name: { en: "Repeat", zh: "重复" }, how: { en: "A claim heard often enough is felt as true. Repetition converts a sentence into a reflex.", zh: "一个听得够多的主张，会被感受为真。重复，把一句话变成一种反射。" } },
  { name: { en: "Name an enemy", zh: "树立敌人" }, how: { en: "Nothing unifies a position like a shared threat. The enemy defines the edges of 'us'.", zh: "没有什么比共同的威胁更能凝聚一个立场。敌人，划定了「我们」的边界。" } },
  { name: { en: "Simplify", zh: "简化" }, how: { en: "A simple story beats a true but complicated one. The mind trades accuracy for clarity, every time.", zh: "一个简单的故事，胜过一个真实却复杂的故事。心智，每一次都以准确换取清晰。" } },
];

/* ============================================================
   SECTION 6 — AI POSITIONING MATRIX
   axes: x 0..1 = Open -> Closed ; y 0..1 = Capability-first -> Safety-first
   ============================================================ */
export const AI_AXES = {
  x: { left: { en: "Open", zh: "开放" }, right: { en: "Closed", zh: "封闭" } },
  y: { left: { en: "Capability-first", zh: "能力优先" }, right: { en: "Safety-first", zh: "安全优先" } },
};
export type AILab = { id: string; name: Bi; word: Bi; note: Bi; x: number; y: number; color: string };
export const AI_LABS: AILab[] = [
  { id: "openai", name: { en: "OpenAI", zh: "OpenAI" }, word: { en: "The frontier", zh: "前沿" }, note: { en: "Made 'ChatGPT' the name of the category — the rare brand that became the noun.", zh: "让「ChatGPT」成为品类的名字——那种罕见的、自己变成了名词的品牌。" }, x: 0.66, y: 0.4, color: "#5ce4f5" },
  { id: "anthropic", name: { en: "Anthropic", zh: "Anthropic" }, word: { en: "Safety & trust", zh: "安全与信任" }, note: { en: "Owns the 'careful, constitutional' position — trust as the product, not a feature.", zh: "占据「审慎、宪法式」的位置——把信任本身作为产品，而非功能。" }, x: 0.62, y: 0.86, color: "#ff8fb5" },
  { id: "google", name: { en: "Google", zh: "谷歌" }, word: { en: "Everywhere", zh: "无处不在" }, note: { en: "Distribution is the position: AI woven into search, Android, and the workday.", zh: "渠道即位置：把 AI 织入搜索、安卓与每一个工作日。" }, x: 0.5, y: 0.55, color: "#ff2d75" },
  { id: "deepmind", name: { en: "DeepMind", zh: "DeepMind" }, word: { en: "Science", zh: "科学" }, note: { en: "Positioned on discovery — AlphaFold, games, Nobel-grade research over chatbots.", zh: "定位于发现——以 AlphaFold、博弈与诺奖级研究，而非聊天机器人。" }, x: 0.56, y: 0.66, color: "#9b5cff" },
  { id: "xai", name: { en: "xAI", zh: "xAI" }, word: { en: "Truth, unfiltered", zh: "未经审查的真相" }, note: { en: "Positioned as the anti-establishment model — the opposite of the cautious leader.", zh: "定位为反建制的模型——审慎领导者的对立面。" }, x: 0.34, y: 0.22, color: "#22d3ee" },
  { id: "meta", name: { en: "Meta AI", zh: "Meta AI" }, word: { en: "Open weights", zh: "开放权重" }, note: { en: "Gave the model away to own the ecosystem — 'open' as a wedge against closed leaders.", zh: "把模型免费送出，以占有整个生态——以「开放」作为撬动封闭领导者的楔子。" }, x: 0.12, y: 0.46, color: "#d4bcff" },
];

/* ============================================================
   SECTION 7 — POSITIONING OF THE SELF
   four axes; each archetype has an ideal point in [0,1]^4
   ============================================================ */
export type SelfAxis = { key: string; label: Bi; left: Bi; right: Bi };
export const SELF_AXES: SelfAxis[] = [
  { key: "vis", label: { en: "Visibility", zh: "可见度" }, left: { en: "Quiet", zh: "安静" }, right: { en: "Loud", zh: "高调" } },
  { key: "conf", label: { en: "Stance", zh: "姿态" }, left: { en: "Mainstream", zh: "主流" }, right: { en: "Contrarian", zh: "逆向" } },
  { key: "mode", label: { en: "Mode", zh: "方式" }, left: { en: "Maker", zh: "创造者" }, right: { en: "Connector", zh: "连接者" } },
  { key: "time", label: { en: "Horizon", zh: "时间向" }, left: { en: "Rooted", zh: "扎根当下" }, right: { en: "Futurist", zh: "面向未来" } },
];
export type Archetype = { id: string; name: Bi; tagline: Bi; ideal: [number, number, number, number]; color: string };
export const ARCHETYPES: Archetype[] = [
  { id: "prophet", name: { en: "The Prophet", zh: "先知" }, tagline: { en: "Loud, contrarian, futurist — sells a vision before it exists.", zh: "高调、逆向、面向未来——在愿景存在之前就把它卖出。" }, ideal: [0.9, 0.85, 0.4, 0.95], color: "#ff2d75" },
  { id: "builder", name: { en: "The Builder", zh: "建造者" }, tagline: { en: "Quiet maker who lets the work do the positioning.", zh: "安静的创造者，让作品替他定位。" }, ideal: [0.25, 0.45, 0.95, 0.6], color: "#22d3ee" },
  { id: "connector", name: { en: "The Connector", zh: "连接者" }, tagline: { en: "The hub everyone passes through — owns the network, not a niche.", zh: "人人都要经过的枢纽——占有的是网络，而非某个利基。" }, ideal: [0.8, 0.4, 0.05, 0.55], color: "#9b5cff" },
  { id: "sage", name: { en: "The Sage", zh: "智者" }, tagline: { en: "Quiet authority — trusted because it never shouts.", zh: "安静的权威——正因从不喧哗而被信任。" }, ideal: [0.2, 0.55, 0.7, 0.35], color: "#5ce4f5" },
  { id: "rebel", name: { en: "The Rebel", zh: "叛逆者" }, tagline: { en: "Loud and against the grain — positioned as the opposite of whoever leads.", zh: "高调而逆纹——定位为「无论谁领先」的对立面。" }, ideal: [0.9, 0.95, 0.5, 0.6], color: "#ff5c93" },
  { id: "curator", name: { en: "The Curator", zh: "策展人" }, tagline: { en: "Owns taste — value is in what they choose to show.", zh: "占有品味——价值在于他们选择展示什么。" }, ideal: [0.6, 0.55, 0.3, 0.45], color: "#d4bcff" },
  { id: "craftsman", name: { en: "The Traditionalist", zh: "守艺人" }, tagline: { en: "Rooted, mainstream maker — depth over reach.", zh: "扎根、主流的创造者——以深度，而非广度。" }, ideal: [0.3, 0.2, 0.85, 0.15], color: "#b98cff" },
  { id: "pioneer", name: { en: "The Pioneer", zh: "拓荒者" }, tagline: { en: "Quietly futurist maker — first into territory no one names yet.", zh: "安静而面向未来的创造者——率先进入无人命名之地。" }, ideal: [0.45, 0.7, 0.8, 0.95], color: "#ff8fb5" },
];

/* ============================================================
   SECTION 8 — ATTENTION BATTLEFIELD
   ============================================================ */
export type Captor = { id: string; name: Bi; color: string; pull: number };
export const CAPTORS: Captor[] = [
  { id: "feeds", name: { en: "Feeds", zh: "信息流" }, color: "#ff2d75", pull: 1.4 },
  { id: "work", name: { en: "Work", zh: "工作" }, color: "#22d3ee", pull: 1.0 },
  { id: "news", name: { en: "News", zh: "新闻" }, color: "#9b5cff", pull: 0.9 },
  { id: "ads", name: { en: "Ads", zh: "广告" }, color: "#ff8fb5", pull: 0.8 },
  { id: "people", name: { en: "Loved ones", zh: "亲友" }, color: "#5ce4f5", pull: 0.7 },
  { id: "self", name: { en: "The self", zh: "自我" }, color: "#d4bcff", pull: 0.5 },
];
export type AttFact = { stat: Bi; claim: Bi };
export const ATTENTION_FACTS: AttFact[] = [
  { stat: { en: "~600,000 hrs", zh: "约 60 万小时" }, claim: { en: "The waking hours in a human life — the entire supply every position bids for.", zh: "一个人一生清醒的小时数——每一个位置竞标的全部供给。" } },
  { stat: { en: "zero-sum", zh: "零和" }, claim: { en: "Attention spent on one claim is permanently unavailable to every other.", zh: "花在一个主张上的注意力，对其余每一个，都永久地不可用。" } },
  { stat: { en: "gravity", zh: "引力" }, claim: { en: "The more attention a position holds, the more it attracts — the rich get richer.", zh: "一个位置占有的注意力越多，它吸引的就越多——富者愈富。" } },
];

/* ============================================================
   SECTION 9 — FUTURE TIMELINE
   ============================================================ */
export type FutureEra = { year: Bi; title: Bi; note: Bi; era: "past" | "now" | "near" | "far" | "deep" };
export const FUTURE_ERAS: FutureEra[] = [
  { year: { en: "1972", zh: "1972" }, title: { en: "Positioning is named", zh: "「定位」被命名" }, note: { en: "Ries & Trout argue the battle is for the mind, not the market. A discipline is born.", zh: "里斯与特劳特提出：战争是为了心智，而非市场。一门学科就此诞生。" }, era: "past" },
  { year: { en: "1995", zh: "1995" }, title: { en: "The infinite shelf", zh: "无限的货架" }, note: { en: "The web removes the limit on supply. Scarcity moves entirely to attention.", zh: "互联网移除了供给的上限。稀缺，彻底转移到了注意力。" }, era: "past" },
  { year: { en: "2007", zh: "2007" }, title: { en: "The always-on mind", zh: "永远在线的心智" }, note: { en: "The smartphone puts a bidding war for attention in every pocket, every waking hour.", zh: "智能手机，把一场注意力竞标战，放进每个口袋、每个清醒的钟点。" }, era: "past" },
  { year: { en: "2016", zh: "2016" }, title: { en: "The algorithm positions for you", zh: "算法替你定位" }, note: { en: "Recommender feeds privately arrange reality for each person. The map becomes personal.", zh: "推荐信息流，私下里为每个人编排现实。地图，变得因人而异。" }, era: "past" },
  { year: { en: "2023", zh: "2023" }, title: { en: "Synthetic narratives at scale", zh: "规模化的合成叙事" }, note: { en: "Generative AI makes persuasive content nearly free. Anyone can flood any position.", zh: "生成式 AI 让有说服力的内容近乎免费。任何人，都能淹没任何位置。" }, era: "now" },
  { year: { en: "~2035", zh: "约 2035" }, title: { en: "Personalized realities", zh: "个性化的现实" }, note: { en: "Each mind receives a custom-tuned world. Two people no longer share the same map.", zh: "每一片心智，都收到一个定制调校的世界。两个人，不再共享同一张地图。" }, era: "near" },
  { year: { en: "~2050", zh: "约 2050" }, title: { en: "Neural advertising", zh: "神经广告" }, note: { en: "Interfaces read attention directly and write positions closer to the source of perception.", zh: "界面直接读取注意力，并把位置，写到更靠近感知源头之处。" }, era: "near" },
  { year: { en: "~2075", zh: "约 2075" }, title: { en: "Synthetic faiths & AI personas", zh: "合成的信仰与 AI 人格" }, note: { en: "Persuasive non-human agents earn real loyalty. Belief detaches from human authorship.", zh: "有说服力的非人智能体，赢得真实的忠诚。信仰，与人类的作者身份脱钩。" }, era: "far" },
  { year: { en: "~2100", zh: "约 2100" }, title: { en: "Self-evolving memes", zh: "自我演化的模因" }, note: { en: "Narratives mutate and select like organisms, optimising themselves to occupy minds.", zh: "叙事像生物一样变异与选择，自我优化，只为占据心智。" }, era: "far" },
  { year: { en: "3000", zh: "3000" }, title: { en: "Post-individual cognition", zh: "后个体的认知" }, note: { en: "If minds merge into shared layers, positioning ceases to be about the individual at all.", zh: "若心智融入共享的层级，定位将彻底不再是关于个体的事。" }, era: "deep" },
];

/* ============================================================
   SECTION 10 — THE POSITIONING UNIVERSE (graph)
   ============================================================ */
export type UniType = "brand" | "ideology" | "religion" | "tech" | "nation" | "person" | "meme" | "ai";
export const UNI_TYPES: { key: UniType; label: Bi; color: string }[] = [
  { key: "brand", label: { en: "Brands", zh: "品牌" }, color: "#ff5c93" },
  { key: "ideology", label: { en: "Ideologies", zh: "意识形态" }, color: "#ff2d75" },
  { key: "religion", label: { en: "Religions", zh: "宗教" }, color: "#ffd166" },
  { key: "tech", label: { en: "Technologies", zh: "技术" }, color: "#22d3ee" },
  { key: "nation", label: { en: "Nations", zh: "国家" }, color: "#5ce4f5" },
  { key: "person", label: { en: "People", zh: "人物" }, color: "#b98cff" },
  { key: "meme", label: { en: "Memes", zh: "模因" }, color: "#9b5cff" },
  { key: "ai", label: { en: "AI systems", zh: "AI 系统" }, color: "#d4bcff" },
];
export type UniNode = { id: string; label: Bi; type: UniType; weight: number };
export const UNI_NODES: UniNode[] = [
  { id: "apple", label: { en: "Apple", zh: "苹果" }, type: "brand", weight: 1 },
  { id: "tesla", label: { en: "Tesla", zh: "特斯拉" }, type: "brand", weight: 0.8 },
  { id: "coke", label: { en: "Coca-Cola", zh: "可口可乐" }, type: "brand", weight: 0.7 },
  { id: "nike", label: { en: "Nike", zh: "耐克" }, type: "brand", weight: 0.7 },
  { id: "capitalism", label: { en: "Capitalism", zh: "资本主义" }, type: "ideology", weight: 1 },
  { id: "freedom", label: { en: "Freedom", zh: "自由" }, type: "ideology", weight: 0.9 },
  { id: "nationalism", label: { en: "Nationalism", zh: "民族主义" }, type: "ideology", weight: 0.8 },
  { id: "christianity", label: { en: "Christianity", zh: "基督教" }, type: "religion", weight: 1 },
  { id: "buddhism", label: { en: "Buddhism", zh: "佛教" }, type: "religion", weight: 0.8 },
  { id: "ai", label: { en: "AI", zh: "人工智能" }, type: "tech", weight: 1 },
  { id: "bitcoin", label: { en: "Bitcoin", zh: "比特币" }, type: "tech", weight: 0.8 },
  { id: "internet", label: { en: "The Internet", zh: "互联网" }, type: "tech", weight: 0.9 },
  { id: "usa", label: { en: "United States", zh: "美国" }, type: "nation", weight: 1 },
  { id: "china", label: { en: "China", zh: "中国" }, type: "nation", weight: 1 },
  { id: "musk", label: { en: "Elon Musk", zh: "马斯克" }, type: "person", weight: 0.9 },
  { id: "jobs", label: { en: "Steve Jobs", zh: "乔布斯" }, type: "person", weight: 0.8 },
  { id: "hustle", label: { en: "Hustle culture", zh: "奋斗文化" }, type: "meme", weight: 0.6 },
  { id: "doom", label: { en: "Doomscroll", zh: "末日刷屏" }, type: "meme", weight: 0.6 },
  { id: "openai", label: { en: "OpenAI", zh: "OpenAI" }, type: "ai", weight: 0.9 },
  { id: "chatgpt", label: { en: "ChatGPT", zh: "ChatGPT" }, type: "ai", weight: 0.9 },
  { id: "democracy", label: { en: "Democracy", zh: "民主" }, type: "ideology", weight: 0.9 },
  { id: "google", label: { en: "Google", zh: "谷歌" }, type: "brand", weight: 0.9 },
  { id: "islam", label: { en: "Islam", zh: "伊斯兰教" }, type: "religion", weight: 0.9 },
  { id: "crypto", label: { en: "Crypto", zh: "加密货币" }, type: "tech", weight: 0.7 },
];
export type UniLink = { s: string; t: string };
export const UNI_LINKS: UniLink[] = [
  { s: "apple", t: "jobs" }, { s: "apple", t: "tesla" }, { s: "apple", t: "google" },
  { s: "tesla", t: "musk" }, { s: "musk", t: "freedom" }, { s: "musk", t: "openai" },
  { s: "openai", t: "chatgpt" }, { s: "openai", t: "ai" }, { s: "google", t: "ai" }, { s: "google", t: "internet" },
  { s: "ai", t: "internet" }, { s: "bitcoin", t: "crypto" }, { s: "crypto", t: "freedom" }, { s: "bitcoin", t: "capitalism" },
  { s: "capitalism", t: "usa" }, { s: "capitalism", t: "freedom" }, { s: "democracy", t: "usa" }, { s: "democracy", t: "freedom" },
  { s: "nationalism", t: "china" }, { s: "nationalism", t: "usa" }, { s: "china", t: "usa" },
  { s: "christianity", t: "usa" }, { s: "islam", t: "nationalism" }, { s: "buddhism", t: "china" },
  { s: "coke", t: "usa" }, { s: "nike", t: "freedom" }, { s: "doom", t: "internet" }, { s: "hustle", t: "capitalism" },
  { s: "chatgpt", t: "internet" }, { s: "hustle", t: "musk" }, { s: "doom", t: "ai" },
];

/* ============================================================
   META-MODEL — THE ANATOMY OF A POSITION
   ============================================================ */
export type PosAxis = { sym: string; name: Bi; gloss: Bi; icon: number; challenger: number; commodity: number };
export const POSITION_AXES: PosAxis[] = [
  { sym: "D", name: { en: "Distinctiveness", zh: "差异化" }, gloss: { en: "How unlike the nearest rival it is.", zh: "与最近的对手有多不同。" }, icon: 95, challenger: 70, commodity: 20 },
  { sym: "W", name: { en: "Word ownership", zh: "词语占领" }, gloss: { en: "Can it be retrieved by one word?", zh: "能否被一个词调取？" }, icon: 96, challenger: 55, commodity: 12 },
  { sym: "E", name: { en: "Emotional charge", zh: "情感强度" }, gloss: { en: "How much feeling it carries.", zh: "它携带了多少情感。" }, icon: 90, challenger: 50, commodity: 18 },
  { sym: "C", name: { en: "Category fit", zh: "品类契合" }, gloss: { en: "How cleanly it fits a known slot.", zh: "它多干净地落入一个已知的槽位。" }, icon: 84, challenger: 72, commodity: 60 },
  { sym: "K", name: { en: "Consistency", zh: "一致性" }, gloss: { en: "Same message, everywhere, for years.", zh: "同一讯息，处处皆然，年复一年。" }, icon: 92, challenger: 48, commodity: 30 },
  { sym: "F", name: { en: "Defensibility", zh: "可防御性" }, gloss: { en: "How hard it is to dislodge once held.", zh: "一旦占据，有多难被撼动。" }, icon: 88, challenger: 40, commodity: 15 },
  { sym: "R", name: { en: "Reach", zh: "触达广度" }, gloss: { en: "How many minds it currently occupies.", zh: "它当前占据了多少心智。" }, icon: 90, challenger: 45, commodity: 35 },
];
