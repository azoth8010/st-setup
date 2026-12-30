// ============================================================
// 赛博武侠 · 建档预制可选池（全部取自世界书，含势力/城市/区域一句话简介）
// ============================================================

export const 剪影文件 = {
  male: 'silhouette-male.webp',
  female: 'silhouette-female.webp',
};

export const 势力列表 = [
  { name: '散人', desc: '不隶属任何宗门或巨企，来去自由，靠身手与信誉在十城立足。' },
  { name: '断流剑宗', desc: '驻铁锋城的纯武剑派，拒斥一切义体改造，以剑气锋芒闻达天下。' },
  { name: '玄铁门', desc: '武学与重工业结合的锻造门派，擅重型兵刃与内甲硬功。' },
  { name: '青冥阁', desc: '专精轻功、暗器与情报交易的江湖宗门，行事隐秘灵活。' },
  { name: '焰心宗', desc: '驻霓渊市郊的火系宗派，内功炽烈，亦精炼丹与火铸兵器。' },
  { name: '寒霜殿', desc: '常驻极北霜剑关的冰系苦修门派，以严寒淬炼体魄与剑意。' },
  { name: '雷音寺', desc: '碎星渡佛门宗派，修金刚护体与心神定力，济世而不避战。' },
  { name: '影杀楼', desc: '半公开运营的跨城暗杀组织，擅长隐匿、用毒与一击必杀。' },
  { name: '天枢院', desc: '铬尖塔市改革派门派，倡导武道内力与义体芯片协同融合。' },
  { name: '天工集团', desc: '全球最大义体与兵器巨企，盘踞霓渊市，财雄势大。' },
  { name: '星脉科技', desc: '专注能源武器与个人护盾防御系统的科技企业，官方供货商。' },
  { name: '幻视数据', desc: '掌控 AI、骨干网络与信息平台的双总部数据巨头。' },
  { name: '灵枢生技', desc: '隐藏在虚核地下的生物科技企业，研发生物植入体与基因强化。' },
  { name: '黑医联盟', desc: '地下义体诊所与外伤急救行会，讲究医者底线与交易规矩。' },
  { name: '玄霄司', desc: '玄霄都内政执法机构，掌管治安巡查、重案与权限监管。' },
  { name: '关防军', desc: '常驻霜剑关等边境要塞的正规国防武装，军纪严明。' },
  { name: '碎星商会', desc: '主导三河中立港贸易与跨城商路的大商会，信奉和气生财。' },
  { name: '荒原猎手', desc: '活跃在荒原镇与边境废土的狩猎与护航行会，熟知变异兽习性。' },
  { name: '锈骨帮', desc: '盘踞锈钉城废墟的底层帮派，鱼龙混杂但重街头义气。' },
  { name: '赤练会', desc: '青鸾市地下走私与黑市网络，控有多条海港隐秘航线。' },
  { name: '蛛网', desc: '无固定总部的地下情报网，以隐秘消息交易闻名江湖。' },
  { name: '夜枭佣兵团', desc: '跨城接单的职业战术佣兵团，武技与军装并重。' },
];

export const 城市列表 = [
  {
    name: '霓渊市',
    desc: '巨型陨石坑里的科技深渊，全息广告与人造黄昏终年不散。',
    weather: '酸雨', period: '黄昏', time: '18:30', security: '黑市活跃',
    factions: ['天工集团', '星脉科技', '焰心宗'],
    areas: [
      { name: '下城九号街角', desc: '雨棚与旧义体铺挤在一起，黑市交易与打听消息最灵通。' },
      { name: '天工塔下商业区', desc: '巨头总部阴影下的繁华街市，安保无人机日夜巡弋。' },
      { name: '霓渊郊外炉坊', desc: '焰心宗外围丹炉与火铸工坊汇聚处，空气里带着硫磺味。' },
    ],
  },
  {
    name: '铁锋城',
    desc: '工业与武道并重的山城，锻炉火光映红夜空，决斗是常见社交。',
    weather: '雾霾', period: '清晨', time: '06:45', security: '常规',
    factions: ['断流剑宗', '玄铁门'],
    areas: [
      { name: '断流剑宗外门试剑台', desc: '青石剑台终年晨雾缭绕，外门弟子每日在此练剑校招。' },
      { name: '玄铁锻造街', desc: '打铁锤声与蒸汽轰鸣不断，可买到精钢兵刃与重型护具。' },
      { name: '外城铁巷茶寮', desc: '往来刀客落脚打尖的老茶馆，消息混杂且不问来历。' },
    ],
  },
  {
    name: '荒原镇',
    desc: '边境废土前哨，由旧集装箱拼成，新客规矩是先请酒。',
    weather: '晴', period: '午后', time: '14:15', security: '常规',
    factions: ['荒原猎手'],
    areas: [
      { name: '铁锈驿站酒肆', desc: '镖师与猎手汇集的边镇酒馆，公告板上常贴着护送悬赏。' },
      { name: '西门出境检查站', desc: '通往废土荒原的唯一主道，来往车队都在此补水验货。' },
      { name: '旧集装箱集市', desc: '出售变异兽素材、废土地图与粗糙改件的露天摊区。' },
    ],
  },
  {
    name: '锈钉城',
    desc: '被遗忘的工业废墟，锈蚀高炉改造为民居与地下擂台。',
    weather: '灰霾', period: '黄昏', time: '17:50', security: '黑市活跃',
    factions: ['锈骨帮'],
    areas: [
      { name: '旧高炉集市', desc: '二手义体零件与废铁改枪的集散地，讨价还价全凭本事。' },
      { name: '铁笼地下擂台', desc: '锈骨帮抽水的街头拳场，赢家拿信用点，输家留零件。' },
    ],
  },
  {
    name: '青鸾市',
    desc: '海贸与情报枢纽，市井信条是“消息比钱值钱”。',
    weather: '微雨', period: '清晨', time: '07:30', security: '常规',
    factions: ['幻视数据', '赤练会', '青冥阁'],
    areas: [
      { name: '码头早茶坊', desc: '晨雾中交换海运情报与小道消息的热闹茶楼。' },
      { name: '旧港走私栈桥', desc: '入夜后赤练会快艇靠岸之地，寻常巡警罕至。' },
    ],
  },
  {
    name: '碎星渡',
    desc: '三河交汇的中立河港，敌对势力同场交易，动武者终身禁入。',
    weather: '多云', period: '上午', time: '10:00', security: '常规',
    factions: ['雷音寺', '碎星商会'],
    areas: [
      { name: '三河中立港', desc: '商船云集的中心码头，挂碎星商会徽记保一方平安。' },
      { name: '雷音渡口禅院', desc: '河岸边香火绵延的古寺，常收容往来受伤行客。' },
    ],
  },
  {
    name: '铬尖塔市',
    desc: '垂直堆叠的数据巨城，能抵达的楼层决定身份与权限。',
    weather: '晴', period: '上午', time: '09:30', security: '常规',
    factions: ['天枢院', '幻视数据'],
    areas: [
      { name: '中层数据广场', desc: '全息光幕林立的公共枢纽，研究员与骇客擦肩而过。' },
      { name: '天枢演武厅', desc: '验证武道与义体融合战技的半开放测试场。' },
    ],
  },
  {
    name: '霜剑关',
    desc: '极北永冬关隘，冰墙横跨冻土峡谷，风雪淬炼强横体魄。',
    weather: '雪', period: '清晨', time: '07:00', security: '戒严',
    factions: ['寒霜殿', '关防军'],
    areas: [
      { name: '北关冰墙外哨', desc: '关防军驻守的边境要冲，凭通行证方能出入关内外。' },
      { name: '寒霜试炼谷', desc: '常年暴雪覆盖的寒气峡谷，寒霜殿弟子在此静修。' },
    ],
  },
  {
    name: '玄霄都',
    desc: '政治权力中枢，电梯权限森严，真正的博弈藏在茶楼雅间。',
    weather: '阴', period: '午后', time: '15:00', security: '戒严',
    factions: ['玄霄司'],
    areas: [
      { name: '内城茶楼雅座', desc: '权贵与探员隔屏密谈之所，表面静谧却暗流汹涌。' },
      { name: '外郭巡查坊', desc: '商旅入京必经的街区，玄霄司哨卡密布。' },
    ],
  },
  {
    name: '虚核',
    desc: '终年潮湿恒暗的地下隐匿之城，隧道如迷宫，黑医与生技盘踞。',
    weather: '恒暗潮湿', period: '深夜', time: '22:15', security: '黑市活跃',
    factions: ['灵枢生技', '黑医联盟'],
    areas: [
      { name: '地下三号诊廊', desc: '黑医联盟坐诊的灯管走廊，敲三下示好，四下是有急诊。' },
      { name: '菌光暗市通道', desc: '兜售未注册药品与生物改件的潮湿隧道。' },
    ],
  },
];

// 开场顺序：01 自定义开场 放首位
export const 开场选项 = [
  {
    id: 'custom',
    swipeId: 0,
    tag: '01',
    title: '自定义开场',
    sub: '自由择城与情境 · AI 首幕',
    desc: '自由选择起始城市、区域与开场情境，写入完整建档后由 AI 为你拉开第一幕。',
    mode: 'free',
  },
  {
    id: 'preset-1',
    swipeId: 1,
    tag: '02',
    title: '霓渊市 · 街头义体客',
    sub: '酸雨霓虹 · 下城九号街角',
    desc: '二手光学义眼刚校准完毕，口袋里躺着冷却剂与止血散，霓渊市的夜正准备吞掉下一个没靠山的人。',
    mode: 'preset',
  },
  {
    id: 'preset-2',
    swipeId: 2,
    tag: '03',
    title: '铁锋城 · 断流剑修',
    sub: '晨雾试剑 · 断流剑宗外门',
    desc: '剑宗外门试剑台上，手里握着玄铁制式长剑，体内已凝起第一缕可修习断流十三式的气机。',
    mode: 'preset',
  },
  {
    id: 'preset-3',
    swipeId: 3,
    tag: '04',
    title: '荒原镇 · 散人镖师',
    sub: '大漠午后 · 铁锈驿站酒肆',
    desc: '一柄百炼横刀、一件旧防弹皮甲与一千二百信用点盘缠，荒原上的风沙总能吹来下一单活计。',
    mode: 'preset',
  },
];

// 三大修行流派（严格对应世界书）
export const 流派模板 = [
  {
    id: '武道',
    label: '武道流（纯武零负荷）',
    desc: '四槽义体全空，负荷 0，免疫 EMP 与骇入，侧重内力与纯武功法。',
    stats: { 力量: 70, 敏捷: 72, 内力: 88, 体质: 74, 精神: 70 },
    cyber: { 神经: null, 躯干: null, 四肢: null, 感官: null },
    equip: { 武器: '玄铁制式长剑（普通）', 防具: '轻质内衬软甲（普通）', 饰品: '护心玉佩（普通）' },
    skills: ['断流十三式', '断水心经'],
    items: { 止血散: 2, 回气丸: 2 },
    load: 0,
  },
  {
    id: '科技',
    label: '科技流（义体改造）',
    desc: '启用基础民用义体并计负荷，偏高频刃/枪械与芯片战技。',
    stats: { 力量: 62, 敏捷: 84, 内力: 45, 体质: 64, 精神: 80 },
    cyber: { 神经: null, 躯干: null, 四肢: '液压强化义臂（民用）', 感官: '二手光学义眼（基础）' },
    equip: { 武器: '高频震动刃（精良）', 防具: '防弹织物风衣（精良）', 饰品: '低频信号干扰器（精良）' },
    skills: ['数据之眼', '高频斩击算法'],
    items: { 散热冷却剂: 2, 神经稳压针: 1, EMP手雷: 1 },
    load: 20,
  },
  {
    id: '混合',
    label: '混合流（武技双修）',
    desc: '轻装单槽义体与武技并行，攻防全面，需留意义体过载红线。',
    stats: { 力量: 72, 敏捷: 76, 内力: 70, 体质: 72, 精神: 72 },
    cyber: { 神经: null, 躯干: null, 四肢: null, 感官: '二手光学义眼（基础）' },
    equip: { 武器: '碳钢短刃（普通）', 防具: '旧防弹皮甲（普通）', 饰品: '假身份芯片（普通）' },
    skills: ['融合战法', '吐纳引气诀'],
    items: { 止血散: 1, 回气丸: 1, 散热冷却剂: 1 },
    load: 10,
  },
];

// 补齐全部 6 档境界（对应 0 / 100 / 500 / 1500 / 3500 / 6000）
export const 境界档位 = [
  { id: 'fanku', label: '凡躯境', power: '~68', stats: { 力量: 65, 敏捷: 70, 内力: 65, 体质: 68, 精神: 70 } },
  { id: 'chukui', label: '初窥境', power: '~180', stats: { 力量: 175, 敏捷: 185, 内力: 190, 体质: 175, 精神: 175 } },
  { id: 'guantong', label: '贯通境', power: '~650', stats: { 力量: 640, 敏捷: 660, 内力: 670, 体质: 640, 精神: 640 } },
  { id: 'dacheng', label: '大成境', power: '~1800', stats: { 力量: 1780, 敏捷: 1820, 内力: 1840, 体质: 1780, 精神: 1780 } },
  { id: 'zongshi', label: '宗师境', power: '~4200', stats: { 力量: 4160, 敏捷: 4220, 内力: 4260, 体质: 4180, 精神: 4180 } },
  { id: 'tianji', label: '天极境', power: '~7200', stats: { 力量: 7160, 敏捷: 7220, 内力: 7260, 体质: 7180, 精神: 7180 } },
];

export const 装备池 = {
  武器: [
    '碳钢短刃（普通）',
    '玄铁制式长剑（普通）',
    '百炼横刀（普通）',
    '高频震动刃（精良）',
    '便携粒子手枪（精良）',
    '精钢暗器匣（普通）',
  ],
  防具: [
    '旧防弹皮甲（普通）',
    '轻质内衬软甲（普通）',
    '防弹织物风衣（精良）',
    '合金战术护腕（普通）',
  ],
  饰品: [
    '护心玉佩（普通）',
    '便携解毒匣（普通）',
    '低频信号干扰器（精良）',
    '假身份芯片（普通）',
  ],
};

export const 义体池 = {
  神经: [{ name: '基础反射加速器（民用）', stat: '敏捷', bonus: 60, load: 10 }],
  躯干: [{ name: '基础散热核心（民用）', stat: '体质', bonus: 60, load: 10 }],
  四肢: [{ name: '液压强化义臂（民用）', stat: '力量', bonus: 60, load: 10 }],
  感官: [{ name: '二手光学义眼（基础）', stat: '精神', bonus: 60, load: 10 }],
};

export const 道具池 = [
  { name: '止血散', type: '药品', desc: '处理外伤，恢复约 20%~30% 生命' },
  { name: '回气丸', type: '药品', desc: '温养经脉，恢复约 25%~35% 内力' },
  { name: '续骨膏', type: '药品', desc: '治骨折重创，恢复约 45% 生命并解除重伤' },
  { name: '解毒丹', type: '药品', desc: '清除常规毒素与中毒异常' },
  { name: '散热冷却剂', type: '维护', desc: '压降义体过热，降低义体负荷 25 点' },
  { name: '神经稳压针', type: '维护', desc: '降低义体负荷 40 点并解除神经噪点' },
  { name: '肾上腺激能针', type: '制剂', desc: '当场爆发速度与力量，战后负荷 +10' },
  { name: '烟雾弹', type: '战术', desc: '短时遮蔽视线，便于脱身或先手' },
  { name: 'EMP手雷', type: '战术', desc: '短时瘫痪非屏蔽义体并拉高敌方负荷' },
];

// 与世界书 [系统]各门派功法清单.md 同步（含科技芯片战技与无门派通用功法）
export const 功法池 = [
  { name: '断流十三式', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '断流剑宗纯武剑诀，重剑意与连贯起手' },
  { name: '断水心经', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '内力修炼法门，强化剑气凝聚度' },
  { name: '玄铁锻体功', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '以锻造之术锤炼肉身，抗击打极强' },
  { name: '青冥步', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '极致轻功，身法灵动难测' },
  { name: '百解暗器术', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '操控多种暗器，远近皆宜' },
  { name: '焰心真经', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '火系内力核心功法，刚猛炽烈' },
  { name: '寒霜九式', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '冰系武技，招招带霜寒滞敌' },
  { name: '金刚不坏体', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '佛门护体功法，擅长正面承伤' },
  { name: '影遁术', style: '武道', tier: '初阶', prof: 15, unaffiliated: false, desc: '融入阴影隐匿身形与气息' },
  { name: '吐纳引气诀', style: '武道', tier: '初阶', prof: 15, unaffiliated: true, desc: '江湖广传的基础引气心法，助散人感应内力' },
  { name: '街头野路子格斗', style: '武道', tier: '初阶', prof: 15, unaffiliated: true, desc: '下城搏命练就的近身格斗与地形脱身法' },
  { name: '荒原伏击与弩术', style: '武道', tier: '初阶', prof: 15, unaffiliated: true, desc: '荒原通用的伪装、陷阱与远程弩箭技法' },
  { name: '数据之眼', style: '科技', tier: '初阶', prof: 15, unaffiliated: false, desc: '义体辅助分析对手动作与破绽' },
  { name: '高频斩击算法', style: '科技', tier: '初阶', prof: 15, unaffiliated: false, desc: '义体芯片加载的高频刃轨迹与发力修正程序' },
  { name: '军用战术格斗程序', style: '科技', tier: '初阶', prof: 15, unaffiliated: false, desc: '企业安保与军方制式近身格斗及掩体协同算法' },
  { name: '神经骇入协议', style: '科技', tier: '初阶', prof: 15, unaffiliated: false, desc: '通过神经接口入侵联网义体与安保节点的电子战程序' },
  { name: '电磁压制模块', style: '科技', tier: '初阶', prof: 15, unaffiliated: false, desc: '能源武器与定向电磁脉冲协同压制敌方义体' },
  { name: '融合战法', style: '混合', tier: '初阶', prof: 15, unaffiliated: false, desc: '天枢院核心法门，武道与义体协同作战' },
  { name: '合金内甲术', style: '混合', tier: '初阶', prof: 15, unaffiliated: false, desc: '以内力配合体表合金形成护甲' },
  { name: '丹火合一', style: '混合', tier: '初阶', prof: 15, unaffiliated: false, desc: '将丹药之力融入火系内力招式' },
  { name: '军用格斗杀人技', style: '混合', tier: '初阶', prof: 15, unaffiliated: true, desc: '佣兵与退役军士将军事搏杀与内力爆发融合的实战技' },
  { name: '地下急救点穴术', style: '混合', tier: '初阶', prof: 15, unaffiliated: true, desc: '结合穴位认知与赛博手术手法的急救与阻脉制敌术' },
];

export const 在场角色池 = [
  { name: '沈焰', slug: 'shen-yan', gender: '女', faction: '焰心宗', role: '天才弟子', city: '霓渊市', power: 580, relation: '偶遇' },
  { name: '陆行舟', slug: 'lu-xingzhou', gender: '男', faction: '天工集团', role: '安保主管', city: '霓渊市', power: 720, relation: '初识' },
  { name: '顾长渊', slug: 'gu-changyuan', gender: '男', faction: '断流剑宗', role: '首席弟子', city: '铁锋城', power: 680, relation: '同门' },
  { name: '雷铮', slug: 'lei-zheng', gender: '男', faction: '玄铁门', role: '锻造师兼武者', city: '铁锋城', power: 520, relation: '相识' },
  { name: '铁鸢', slug: 'tie-yuan', gender: '女', faction: '荒原猎手', role: '赏金猎人', city: '荒原镇', power: 460, relation: '同行' },
  { name: '拓跋野', slug: 'tuoba-ye', gender: '男', faction: '荒原猎手', role: '会长', city: '荒原镇', power: 1650, relation: '初识' },
  { name: '阿铁', slug: 'a-tie', gender: '女', faction: '锈骨帮', role: '街头斗士', city: '锈钉城', power: 260, relation: '熟面孔' },
  { name: '钱铁生', slug: 'qian-tiesheng', gender: '男', faction: '锈骨帮', role: '帮主', city: '锈钉城', power: 1120, relation: '初识' },
  { name: '叶轻舞', slug: 'ye-qingwu', gender: '女', faction: '青冥阁', role: '新秀弟子', city: '青鸾市', power: 340, relation: '偶遇' },
  { name: '苏月白', slug: 'su-yuebai', gender: '女', faction: '青冥阁', role: '情报主管', city: '青鸾市', power: 620, relation: '联络人' },
  { name: '薛红妆', slug: 'xue-hongzhuang', gender: '女', faction: '赤练会', role: '头目', city: '青鸾市', power: 860, relation: '初识' },
  { name: '明远', slug: 'ming-yuan', gender: '男', faction: '雷音寺', role: '武僧', city: '碎星渡', power: 480, relation: '偶遇' },
  { name: '陆星河', slug: 'lu-xinghe', gender: '男', faction: '碎星商会', role: '会长', city: '碎星渡', power: 920, relation: '主顾' },
  { name: '方砚秋', slug: 'fang-yanqiu', gender: '男', faction: '天枢院', role: '研究员兼武者', city: '铬尖塔市', power: 540, relation: '初识' },
  { name: '顾明轩', slug: 'gu-mingxuan', gender: '男', faction: '幻视数据', role: 'CTO', city: '铬尖塔市', power: 420, relation: '初识' },
  { name: '秦霜华', slug: 'qin-shuanghua', gender: '女', faction: '寒霜殿', role: '苦修武者', city: '霜剑关', power: 780, relation: '偶遇' },
  { name: '孟雪晴', slug: 'meng-xueqing', gender: '女', faction: '关防军', role: '哨长', city: '霜剑关', power: 610, relation: '盘查' },
  { name: '周正', slug: 'zhou-zheng', gender: '男', faction: '玄霄司', role: '探员', city: '玄霄都', power: 640, relation: '偶遇' },
  { name: '白芷', slug: 'bai-zhi', gender: '女', faction: '黑医联盟', role: '首领', city: '虚核', power: 560, relation: '医者' },
  { name: '荆十三', slug: 'jing-shisan', gender: '男', faction: '影杀楼', role: '刺客', city: '跨城', power: 760, relation: '暗影偶遇' },
  { name: '苏小小', slug: 'su-xiaoxiao', gender: '女', faction: '蛛网', role: '首领', city: '跨城', power: 380, relation: '情报线' },
  { name: '霍枭', slug: 'huo-xiao', gender: '男', faction: '夜枭佣兵团', role: '团长', city: '跨城', power: 1380, relation: '雇主/同行' },
];

export const 势力色表 = {
  断流剑宗: '#38bdf8',
  玄铁门: '#f59e0b',
  焰心宗: '#ef4444',
  寒霜殿: '#7dd3fc',
  雷音寺: '#eab308',
  青冥阁: '#2dd4bf',
  影杀楼: '#a855f7',
  天枢院: '#00b7b7',
  天工集团: '#c6ff29',
  星脉科技: '#60a5fa',
  幻视数据: '#22d3ee',
  灵枢生技: '#4ade80',
  黑医联盟: '#34d399',
  玄霄司: '#e5252a',
  关防军: '#fb923c',
  碎星商会: '#fbbf24',
  荒原猎手: '#d97706',
  锈骨帮: '#9ca3af',
  赤练会: '#f43f5e',
  蛛网: '#818cf8',
  夜枭佣兵团: '#e11d48',
};

export const 资产多源前缀 = [
  'https://testingcf.jsdelivr.net/gh/azoth8010/st-assets@main/cards/cyberwuxia/files/',
  'https://gcore.jsdelivr.net/gh/azoth8010/st-assets@main/cards/cyberwuxia/files/',
  'https://cdn.jsdelivr.net/gh/azoth8010/st-assets@main/cards/cyberwuxia/files/',
  '/user/files/cyberwuxia/',
];
