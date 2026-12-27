var Tt={战士:{线:"战斗",职能:["前卫"],技能:[["重武器",15],["盾防",10],["耐力",10]],副业:[]},剑客:{线:"战斗",职能:["前卫","输出"],技能:[["剑术",15],["格挡",10],["连击",10]],副业:[]},游侠:{线:"战斗",职能:["情报","前卫"],技能:[["魔物学",15],["追踪",10],["弓术",10]],副业:[]},陷阱师:{线:"战斗",职能:["开路","情报"],技能:[["陷阱拆除与设置",15],["潜行",10],["察觉",10]],副业:[]},忍者:{线:"战斗",职能:["输出","情报"],技能:[["潜行",15],["攀爬",10],["短兵",10]],副业:[]},魔法使:{线:"战斗",职能:["输出","治疗","控制"],技能:[["元素魔法",15],["古代语",10],["魔法理论",10]],副业:[]},咒术师:{线:"战斗",职能:["控制"],技能:[["咒术",15],["降灵",10],["解咒",10]],副业:[]},武僧:{线:"战斗",职能:["前卫"],技能:[["格斗",15],["耐力",10],["抗恐惧",10]],副业:[]},厨师:{线:"生活",职能:["后勤"],技能:[["料理",15],["解剖",10],["辨毒",10]],副业:[["料理",5],["解剖",5],["辨毒",5]]},矿工:{线:"生活",职能:["开路","导航","收益"],技能:[["采矿",15],["工程",10],["方向感",10]],副业:[["采矿",5],["工程",5],["方向感",5]]},医师:{线:"生活",职能:["治疗"],技能:[["急救",15],["药草学",10],["解剖",10]],副业:[["急救",5],["药草学",5],["解剖",5]]},商人:{线:"生活",职能:["交涉","收益"],技能:[["交涉",15],["估价",10],["察觉",10]],副业:[["交涉",5],["估价",5],["察觉",5]]},剥金人:{线:"生活",职能:["情报","收益"],技能:[["估价",15],["脱身",10],["攀爬",10]],副业:[["估价",5],["脱身",5],["攀爬",5]]},迷宫向导:{线:"生活",职能:["导航"],技能:[["地图学",15],["方向感",10],["古代语",10]],副业:[["地图学",5],["方向感",5],["古代语",5]]},尸体回收商:{线:"生活",职能:["后勤","交涉"],技能:[["搬运",15],["交涉",10],["估价",10]],副业:[["搬运",5],["交涉",5],["估价",5]]}};var D={说明:"四项：种族、战斗职业、六项属性、名字。生活职业可以不选。",声明:[{h:"免责声明",p:["本角色卡为<b>基于原作／原角色进行的非官方同人创作</b>，仅供个人兴趣、学习交流、评论赏析之用，不代表原作作者、版权方、出版方或任何官方机构的立场，亦与原作官方无关。本角色卡可能存在个人理解、改编，如与官方设定不一致，以官方作品为准。<b>请支持正版原作。</b>本声明不构成对任何未经授权使用行为的许可，也不替代相关授权。","本卡为虚构角色扮演工具，内容涵盖<b>进食魔物、角色死亡与复活</b>等题材，请自行判断是否适合。游玩中产生的文本由 AI 生成，作者不对生成内容负责；请不要把卡内设定当作现实建议。"]},{h:"原作",p:["世界观、角色与料理出自九井谅子《迷宫饭》（ダンジョン飯／Delicious in Dungeon）。<b>版权归原作者与出版方所有。</b>","本卡不含原作漫画图像，所有文字为二创改写与补充。"]},{h:"二创范围",p:["原作未写明的部分（<b>魔物数值、经济、地理延伸、职业、部分区域名称、部分迷宫</b>）以及<b>各类规则</b>均属推定或原创。","图像由开源项目 <b>ComfyUI</b> 生成。"]},{h:"创作者与授权",p:["角色卡、世界书、前端脚本、正则：<b>zephyr</b>（@zephyr8010）。","骰子脚本原作者：<b>怀雪</b>（@huai_xue）。",'金手指（变量管理器）原作者：<b>络络</b>（@lolodesu_）， <a href="https://discord.com/channels/1134557553011998840/1436643812163453069" target="_blank" rel="noopener" class="lnk">原帖</a>。',"<b>禁止二传二改与商业化。</b>包括但不限于：转载整卡或拆分素材分发、二次修改后发布、上架售卖、以任何形式收费获取、改头换面后署他人名。"]}],起点:[{id:"1",标记:"A",名:"迷宫入口",描述:"你遇见了正要下石阶的莱欧斯、玛露希尔和齐尔查克。",键:"β-A",标签:"β-A 迷宫入口"},{id:"2",标记:"B",名:"第一层",描述:"你独自探索迷宫。",键:"β-B",标签:"β-B 第一层"}],种族修正:{长身人:[0,0,0,0,0,0],半身人:[-12,8,-4,4,0,4],精灵:[-12,0,8,0,0,4],半精灵:[-4,4,4,0,0,-4],矮人:[12,-8,-8,0,8,-4],地精:[-8,-8,8,4,4,0],半兽人:[12,4,-8,0,0,-8],狗头人:[4,0,-4,8,0,-8],食人魔:[12,-8,-4,0,4,-4],兽人:[8,4,-4,4,0,-12]},选项组:[{槽:"race",标签:"种族",说明:"",选项:["长身人","半身人","精灵","矮人","地精","半兽人","狗头人","食人魔","兽人","半精灵"]},{槽:"job",标签:"战斗职业",说明:"核心技能 +15",选项:["战士","剑客","游侠","陷阱师","忍者","魔法使","咒术师","武僧"]},{槽:"life",标签:"生活职业",说明:"主职之一，可选",选项:["不选","厨师","矿工","医师","商人","剥金人","迷宫向导","尸体回收商"]},{槽:"side",标签:"副业",说明:"第二个生活职业 · 不选也行",选项:["不选","厨师","矿工","医师","商人","剥金人","迷宫向导","尸体回收商"]}],属性:{标签:"六项属性",键:["体魄","敏捷","学识","洞察","意志","魅力"],合计上限:300,单项:[30,70]},额外字段:[{标签:"欲念",说明:"最深的渴望 · 建议 20 字内 · 可留空",字段:"欲念",占位:"例：想亲眼看看活着的红龙",最大长度:99}]};D.选项组[0].选项=D.选项组[0].选项.map(t=>{let a=D.种族修正[t]||[],o=D.属性.键.map((n,i)=>a[i]?n+" "+(a[i]>0?"+":"−")+Math.abs(a[i]):null).filter(Boolean).join(" ");return[t,o||"无修正"]});D.技能包=Tt;var Ht=D.属性.键,ft=99,ue=["玩家.身份.种族","玩家.身份.年龄","玩家.身份.战斗职业","玩家.身份.生活职业","玩家.身份.副业","玩家.属性.体魄","玩家.属性.敏捷","玩家.属性.学识","玩家.属性.洞察","玩家.属性.意志","玩家.属性.魅力","玩家.生命.当前HP","玩家.生命.最大HP","玩家.生命.当前MP","玩家.生命.最大MP","玩家.技能","玩家.装备.武器","玩家.装备.防具","玩家.装备.饰品","玩家.背包","玩家.欲念","玩家.金钱","_nextUid"],Y=(t,a)=>Number.isFinite(Number(t))?Number(t):a;function fe(t,a){let o=t.玩家||(t.玩家={}),n=o.属性||(o.属性={}),i=o.生命||(o.生命={}),r=!(a&&a.生命);i.最大HP=Math.max(1,Math.round(20+Y(n.体魄,50)/2)),i.最大MP=Math.max(0,Math.round(Y(n.学识,50)/2+Y(n.意志,50)/4)),i.当前HP=r?i.最大HP:Math.min(Math.max(0,Y(i.当前HP,i.最大HP)),i.最大HP),i.当前MP=r?i.最大MP:Math.min(Math.max(0,Y(i.当前MP,i.最大MP)),i.最大MP);let f=Array.isArray(o.技能)?o.技能:o.技能=[];f.forEach((p,u)=>{p.uid||(p.uid="sk_"+(u+1))}),t._nextUid=f.length+1}function be(t){let a=(o,n,i)=>{Object.entries(o||{}).forEach(([r,f])=>{let p=f?.[n];if(typeof p=="string"&&p.length>ft)throw new Error(`${i} ${r} 的${n} ${p.length} 字，超过 ${ft}`)})};for(let[o,n]of Object.entries(t.人物||{}))["身份","好感","关系","欲念","同行"].forEach(i=>{if(!(i in n))throw new Error(`人物 ${o} 缺 ${i}`)});for(let[o,n]of Object.entries(t.在场||{}))["此刻状态","心声"].forEach(i=>{if(!(i in n))throw new Error(`在场 ${o} 缺 ${i}`)});if(Object.keys(t.在场||{}).length>6)throw new Error("在场超过 6 条");if(Object.keys(t.委托||{}).length>5)throw new Error("委托超过 5 条");a(t.人物,"关系","人物"),a(t.人物,"欲念","人物"),a(t.在场,"此刻状态","在场"),a(t.在场,"心声","在场")}var ge={α:"六个人在迷宫第一层的新手广场收拾行装，讨伐队还没出发；{{user}} 在这个队里。","β-A":"在迷宫入口碰见莱欧斯、玛露希尔和齐尔查克，三个人正要下石阶；{{user}} 还没入队。","β-B":"一个人下到第一层，谁都不认识。"},zt={"β-B":"这一档没有同伴，也不会遇见任何人。"};function ve(t,a,o){let n=a?.身份||{},i=a?.属性||{},r=a?.技能||[],f=a?.装备||{},p=[n.战斗职业?n.战斗职业+"（战斗）":null,n.生活职业?n.生活职业+"（生活）":null,n.副业?n.副业+"（副业）":null].filter(Boolean).join("　")||"（没有职业）";return["[主角档案]","",(t||"无名")+" · "+(n.种族||"长身人")+" · "+(n.年龄||20)+" 岁","职业："+p,"","六项："+Ht.map(u=>u+" "+(i[u]==null?50:i[u])).join(" / "),"技能："+(r.length?r.map(u=>u.name+" +"+u.value).join("、"):"（无）"),"装备："+([f.武器,f.防具,f.饰品].filter(Boolean).join("、")||"（空手）"),"","欲念："+(a?.欲念||"（还没想清楚）"),"开局："+(ge[o]||""),"","注：血量、位置、在场、好感以变量为准，本节只描述这个人是谁。"+(zt[o]?"　"+zt[o]:"")].join(`
`)}var me={α:{时间:"514 年 2 月 23 日 09:00",所见:"我在迷宫第一层的广场上，六个人正在收拾行装。",约束:""},"β-A":{时间:"514 年 3 月 16 日 10:00",所见:"我在迷宫入口碰见了莱欧斯、玛露希尔和齐尔查克，三个人正要下石阶。",约束:""},"β-B":{时间:"514 年 3 月 16 日 10:00",所见:"我一个人下到第一层，回廊里只有我的灯。",约束:`（约束：这一档没有同伴。没有人同行，没有人组队，也不会遇见任何人。
　第一轮只写环境、陷阱、魔物。不写任何角色，不写有人靠近，不写远处传来人声。）`}};function he(t,a,o){let n=me[o];if(!n)throw new Error("未知起点："+o);let i=a?.身份||{},r=a?.属性||{},f=a?.生命||{},p=a?.技能||[],u=(i.战斗职业||"")+(i.生活职业?" / "+i.生活职业:"")+(i.副业?"（副 "+i.副业+"）":""),y=["我是"+(t||"无名")+"，"+(i.种族||"长身人")+"，"+u+"。","（"+Ht.map(d=>d+" "+(r[d]==null?50:r[d])).join(" · ")+"）","（"+(p.length?p.map(d=>d.name+" +"+d.value).join(" · "):"（无）")+"　HP "+(f.当前HP||0)+"/"+(f.最大HP||0)+"　MP "+(f.当前MP||0)+"/"+(f.最大MP||0)+"　金钱 "+(a?.金钱!=null?a.金钱:0)+" G）","","（时间："+n.时间+"）","（所见："+n.所见+"）","（开局物品：按种族与职业，为我分配 1 到 3 件合适的装备与背包物品，写进变量。）"];return n.约束&&y.push(n.约束),y.join(`
`)}var bt={卡名:"迷宫饭",向导:D,玩家段:{骨架:{身份:{年龄:20},装备:{武器:null,防具:null,饰品:null},背包:{},金钱:50},槽字段:{race:"身份.种族",job:"身份.战斗职业",life:"身份.生活职业",side:"身份.副业"},属性字段:"属性",技能字段:"技能"},文本上限:ft,锚点:["α","β-A","β-B"],initvar:{标记:"[initvar]",最小字节:500,白名单:ue,派生:fe,固定键:{节点:{前缀:"E",数量:23,合法:["未触及",!0,!1,"changed"],未触及:"未触及"},里程碑:{前缀:"M",数量:7}},额外验收:be},主角档案:{条目名:"[主角档案]",位置:{constant:!0,position:0,order:9},正文:ve},消息:{正文:he}};var gt="2026-12-09",qt={α:{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:7,世界:{传闻:["听说岛主把讨伐红龙的委托贴出来了，定金付了一半，剥金团在替它找保人","港口的船又晚了，北方大陆来的货压了半个月，说海上出了事，谁知道真假","三层的交易点今早换了价，活捉的魔物比死的高两成，抓活的可不容易","东南那个渔村整村都空了，说夜里听见地底下有响动，人先跑了，地还在"],位置:{大区域:"岛",小区域:"迷宫第一层",小地点:"新手广场"},君主:"无",天气:"地上一层阴冷，地面在下雨",成长度:1,时刻:{年:514,日:23,时间:"09:00",月:2},深度:1,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:"未触及",路径:""},E05:{状态:"未触及",路径:""},E06:{状态:"未触及",路径:""},E07:{状态:"未触及",路径:""},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:"第一层·新手广场·旧营地",账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{莱欧斯:{身份:"战士·队长",好感:25,关系:"队长，话比想得多，刚把队伍凑齐",欲念:"摆脱人的身份与社会的复杂",同行:!0},法琳:{身份:"魔法师·治疗",好感:30,关系:"同队，莱欧斯的妹妹，队里唯一的治疗",欲念:"想知道被人叫作怪物的东西，到底哪里可怕",同行:!0},玛露希尔:{身份:"魔法师",好感:20,关系:"同队，学院出身，客气但留着距离",欲念:"用永恒与禁忌战胜离别",同行:!0},齐尔查克:{身份:"陷阱师·锁匠",好感:30,关系:"同队，谈钱不伤感情",欲念:"在充满风险的世界享受当下",同行:!0},娜玛莉:{身份:"战士",好感:15,关系:"同队，话少，只认活干得漂不漂亮",欲念:"赚钱还债，恢复矮人族的信誉",同行:!0},半本俊朗:{身份:"忍者",好感:15,关系:"同队，跟娜玛莉搭档，信她的判断",欲念:"获得认可，实现自我价值",同行:!0}},在场:{莱欧斯:{此刻状态:"蹲在石阶口摊开地图，用手指压住被风吹起的角",心声:"这次下去，得看看红龙到底长什么样"},法琳:{此刻状态:"把药瓶一只只塞进腰包，塞完又重数一遍",心声:"绷带得多带两卷"},玛露希尔:{此刻状态:"靠在栏杆上检查法杖铜环",心声:"这趟回来，得把迷宫的构造记下来"},齐尔查克:{此刻状态:"把火把一支支往背包侧袋里插",心声:"六个人，火把不够"},娜玛莉:{此刻状态:"坐在石阶上磨斧刃",心声:"这趟的报酬，够还一截债"},半本俊朗:{此刻状态:"低头系护腕的带子，系完试了试手",心声:"做完这一趟，该回去了"}},士气:60,委托:{讨伐红龙:{委托人:"岛主",目标:"红龙",报酬:"定金已付，尾款看战果",期限:"514年3月上旬",状态:"进行中"}},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:55,学识:45,意志:45,敏捷:60,洞察:50,魅力:45},技能:[{uid:"sk_1",name:"陷阱拆除与设置",value:15,source:"陷阱师·主职"},{uid:"sk_2",name:"潜行",value:10,source:"陷阱师·主职"},{uid:"sk_3",name:"察觉",value:10,source:"陷阱师·主职"},{uid:"sk_4",name:"估价",value:15,source:"剥金人·生活"},{uid:"sk_5",name:"脱身",value:10,source:"剥金人·生活"},{uid:"sk_6",name:"攀爬",value:10,source:"剥金人·生活"}],欲念:"想知道迷宫最深处有什么",状态:{体虚:!1,异常:{}},生命:{当前HP:48,当前MP:34,最大HP:48,最大MP:34},背包:{短剑:{type:"装备",qty:1,品质:"普通"},皮甲:{type:"装备",qty:1,品质:"普通"},开锁工具:{type:"工具",qty:1},火把:{type:"消耗品",qty:3},干粮:{type:"食材",qty:2}},装备:{武器:"短剑",防具:"皮甲",饰品:null},身份:{副业:null,年龄:24,战斗职业:"陷阱师",生活职业:"剥金人",种族:"半身人"},金钱:50},饱食度:80},"β-A":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"梅里尼村",小地点:"迷宫入口"},君主:"无",天气:"晴，风从海上过来，石阶还湿着",成长度:3,时刻:{年:514,日:16,时间:"10:00",月:3},深度:0,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:null,账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{莱欧斯:{身份:"战士·队长",好感:5,关系:"刚在入口碰见，还不认识",欲念:"摆脱人的身份与社会的复杂",同行:!1},玛露希尔:{身份:"魔法师",好感:5,关系:"刚在入口碰见，还不认识",欲念:"用永恒与禁忌战胜离别",同行:!1},齐尔查克:{身份:"陷阱师·锁匠",好感:5,关系:"刚在入口碰见，还不认识",欲念:"在充满风险的世界享受当下",同行:!1}},在场:{莱欧斯:{此刻状态:"站在石阶最上面一级，刚说完「那就吃迷宫里的东西」，手还搭在剑柄上",心声:"有什么吃什么，刚好有魔物"},玛露希尔:{此刻状态:"把法杖横在臂弯里，脸偏向一边，耳朵尖泛红",心声:"他说得跟吃饭一样轻松"},齐尔查克:{此刻状态:"蹲着把铜币一枚枚排在石台上，排到一半停手",心声:"吃魔物？先把钱算清再说"}},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:45,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:50},饱食度:80},"β-B":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"迷宫第一层",小地点:"旧墓室回廊"},君主:"无",天气:"地下阴冷，无风，只有水声",成长度:3,时刻:{年:514,日:16,时间:"10:00",月:3},深度:1,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:"第一层·旧墓室",账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{},在场:{},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:45,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:50},饱食度:80}};function Vt(t){let o=["卡名","initvar","主角档案","消息","锚点"].filter(i=>t?.[i]==null);if(o.length)throw new Error("建档配置缺字段："+o.join("、"));let n=t.initvar;if(["白名单","固定键"].forEach(i=>{if(n[i]==null)throw new Error("建档配置缺 initvar."+i)}),["节点","里程碑"].forEach(i=>{if(n.固定键[i]==null)throw new Error("建档配置缺 initvar.固定键."+i)}),["条目名","位置","正文"].forEach(i=>{if(t.主角档案[i]==null)throw new Error("建档配置缺 主角档案."+i)}),typeof t.消息.正文!="function")throw new Error("建档配置 消息.正文 必须是函数");if(!Array.isArray(t.锚点)||!t.锚点.length)throw new Error("建档配置 锚点 必须是非空数组");return t}async function vt(){let t=[];try{((await getLorebookSettings())?.selected_global_lorebooks||[]).forEach(o=>t.push(o))}catch{}try{let a=await getCharLorebooks();a?.primary&&t.push(a.primary),a?.additional&&t.push(...a.additional)}catch(a){throw new Error("读不到角色绑定的世界书："+(a?.message||a))}return[...new Set(t.filter(Boolean))]}async function q(t){let a=await vt(),o=[];for(let n of a){let i=[];try{i=await getLorebookEntries(n)}catch{continue}for(let r of i||[]){let f=String(r?.comment??r?.name??"");t(f,r)&&o.push({书:n,条目:r,名:f})}}return{书们:a,命中:o}}async function J(t,a){await deleteWorldbookEntries(t,o=>String(o?.comment??o?.name??"")===a)}async function It(t,a,o){if(typeof setLorebookEntries!="function")return!1;try{return await setLorebookEntries(t,[{uid:Number(a),comment:o}]),!0}catch(n){return console.warn("[建档] 改条目名失败",n),!1}}var xe=["comment","name","key","keys","keysecondary","constant","type","strategy","enabled","selective","selectiveLogic","order","position","depth","role","probability","useProbability","disable","recursion","excludeRecursion","preventRecursion","delayUntilRecursion","group","groupOverride","groupWeight","scanDepth","caseSensitive","matchWholeWords","useGroupScoring","sticky","cooldown","delay"],ye={0:"before_character_definition",1:"after_character_definition",2:"before_example_messages",3:"after_example_messages",4:"at_depth",5:"before_author_note",6:"after_author_note"},we={0:"system",1:"user",2:"assistant"},ke={0:"and_any",1:"not_all",2:"not_any",3:"and_all"};function Ee(t,a,o,n,i){let r={};xe.forEach(k=>{t&&t[k]!==void 0&&(r[k]=t[k])}),Object.keys(a||{}).forEach(k=>{r[k]===void 0&&(r[k]=a[k])}),Object.assign(r,o||{});let f=t?.comment??t?.name??a?.comment??i,p=r.enabled!==void 0?!!r.enabled:r.disable!==void 0?!r.disable:!0,u;if(r.position&&typeof r.position=="object")u={...r.position},u.order===void 0&&r.order!==void 0&&(u.order=Number(r.order));else{let k=typeof r.position=="string"?r.position:ye[Number(r.position)]||"before_character_definition";u={type:k,order:r.order!==void 0?Number(r.order):100},k==="at_depth"&&(u.depth=r.depth!==void 0?Number(r.depth):4,u.role=typeof r.role=="string"?r.role:we[Number(r.role)]||"system")}let y=o&&(o.constant===!0||o.type==="constant"||o.strategy?.type==="constant"),d=o&&(o.constant===!1||o.type==="selective"||o.strategy?.type==="selective"),v;if(r.strategy&&typeof r.strategy=="object"&&!y&&!d)v={...r.strategy};else{let k=Array.isArray(r.key)?r.key:Array.isArray(r.keys)?r.keys:Array.isArray(r.strategy?.keys)?r.strategy.keys:[],S=Array.isArray(r.keysecondary)?r.keysecondary:Array.isArray(r.strategy?.keys_secondary?.keys)?r.strategy.keys_secondary.keys:[];v={type:(y?!0:d?!1:r.constant===!0||r.type==="constant"||r.strategy?.type==="constant")?"constant":r.type==="vectorized"?"vectorized":"selective",keys:k,keys_secondary:{logic:typeof r.selectiveLogic=="string"?r.selectiveLogic:ke[Number(r.selectiveLogic)]||r.strategy?.keys_secondary?.logic||"and_any",keys:S},scan_depth:r.scanDepth===null||r.scanDepth===void 0?r.strategy?.scan_depth??"same_as_global":Number(r.scanDepth)}}let E=r.excludeRecursion??r.exclude_recursion??r.recursion?.prevent_incoming??!0,j=r.preventRecursion??r.prevent_recursion??r.recursion?.prevent_outgoing??!0,_=r.delayUntilRecursion??r.delay_until_recursion??r.recursion?.delay_until??!1;return{name:f,enabled:p,content:n,strategy:v,position:u,probability:r.probability!==void 0?Number(r.probability):100,recursion:{prevent_incoming:!!E,prevent_outgoing:!!j,delay_until:_?_===!0?1:Number(_):null}}}async function Dt(t,a,o,n={},i="",r={}){let f=Ee(a,n,r,o,i);return await createWorldbookEntries(t,[f],{render:"immediate"}),f.name}async function nt({书:t,旧条目:a,名:o,正文:n,缺省:i,强制:r={}}){let f=a?"旧备份-"+Date.now()+"-"+Math.floor(Math.random()*1e3):null,p=a?await It(t,a.uid,f):!1;try{a&&!p&&await J(t,o),await Dt(t,a,n,i,o,r)}catch(u){try{await J(t,o)}catch{}try{p?await It(t,a.uid,o):a&&await Dt(t,a,a.content||"",i,o,r)}catch{}throw new Error("写入「"+o+"」失败："+(u?.message||u))}if(p)try{await J(t,f)}catch{console.warn("[建档] 旧条目清理失败，可手动删除："+f)}return{书:t,条目名:o,字节数:n.length}}var _e=t=>t+"_initvar备份";function Me(t){return JSON.parse(JSON.stringify(t))}function ht(t,a){return a.split(".").reduce((o,n)=>o?.[n],t)}function Se(t,a,o){let n=a.split("."),i=t;for(let r=0;r<n.length-1;r++)(i[n[r]]==null||typeof i[n[r]]!="object")&&(i[n[r]]={}),i=i[n[r]];i[n[n.length-1]]=o}function P(t,a){if(!t)throw new Error(a)}function je(t,a,o){let n={},i=(r,f)=>{if(r!=null){if(Array.isArray(r)||typeof r!="object"){n[f]=r;return}Object.keys(r).forEach(p=>i(r[p],f?f+"."+p:p))}};i(a,"玩家"),a&&a._nextUid!==void 0&&(n._nextUid=a._nextUid);for(let[r,f]of Object.entries(n))P(o.includes(r),"越权写入："+r),P(ht(t,r)!==void 0,"模板里没有这个路径："+r),Se(t,r,f)}function Ce(t,a){let o=a.initvar.固定键.节点,n=ht(t,o.路径||"世界.节点")||{},i=Array.from({length:o.数量},(y,d)=>o.前缀+String(d+1).padStart(2,"0")),r=Object.keys(n).sort();P(r.length===o.数量&&r.every((y,d)=>y===i[d]),`节点键不符：多 ${r.filter(y=>!i.includes(y)).join(",")||"无"}；缺 ${i.filter(y=>!r.includes(y)).join(",")||"无"}`);for(let[y,d]of Object.entries(n)){let v=d?.状态;P(o.合法.includes(v),`${y} 状态非法：${JSON.stringify(v)}`),o.未触及!==void 0&&v===o.未触及&&P(!d.路径,`${y} 未触及但路径非空`)}let f=a.initvar.固定键.里程碑,p=ht(t,f.路径||"世界.里程碑")||{},u=Array.from({length:f.数量},(y,d)=>f.前缀+String(d+1).padStart(2,"0"));P(u.every(y=>y in p)&&Object.keys(p).length===f.数量,`里程碑键不符，应有 ${f.数量} 个`),Object.entries(p).forEach(([y,d])=>P(typeof d=="boolean",`里程碑 ${y} 不是布尔`))}function ot(t){return t===null||typeof t!="object"}function R(t){return t==null?"null":typeof t=="number"?Number.isFinite(t)?String(t):"null":typeof t=="boolean"?t?"true":"false":'"'+String(t).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")+'"'}function mt(t){let a=String(t);return/[:#\n"'\[\]{},&*!|>@`]|^-|^\s|\s$/.test(a)?R(a):a}function Q(t,a=0){let o="  ".repeat(a);if(Array.isArray(t))return t.length?t.map(function(n){if(n&&typeof n=="object"&&!Array.isArray(n)){let i=Object.keys(n);if(!i.length)return o+"- {}";let r=o+"- "+mt(i[0])+": "+(ot(n[i[0]])?R(n[i[0]]):`
`+Q(n[i[0]],a+2));for(let f=1;f<i.length;f++){let p=i[f];r+=`
`+o+"  "+mt(p)+": "+(ot(n[p])?R(n[p]):`
`+Q(n[p],a+2))}return r}return o+"- "+(ot(n)?R(n):`
`+Q(n,a+1))}).join(`
`):o+"[]";if(t&&typeof t=="object"){let n=Object.keys(t);return n.length?n.map(function(i){return o+mt(i)+": "+(ot(t[i])?R(t[i]):`
`+Q(t[i],a+1))}).join(`
`):o+"{}"}return o+R(t)}async function Ae(t=5e3){let a=()=>{try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.reloadInitVar=="function")return Mvu;if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.Mvu&&typeof window.parent.Mvu.reloadInitVar=="function")return window.parent.Mvu}catch{}return null},o=a();if(o)return o;try{if(typeof waitGlobalInitialized=="function"){await Promise.race([waitGlobalInitialized("Mvu"),new Promise(r=>setTimeout(r,t))]);let i=a();if(i)return i}}catch{}let n=Date.now();for(;Date.now()-n<t;){let i=a();if(i)return i;await new Promise(r=>setTimeout(r,200))}return null}async function Le(t){let a=await Ae(5e3);if(!a)return{跳过:!0,原因:"等了 5 秒仍未检测到 MVU（请检查脚本「迷宫饭·MVU」是否启用或网络是否可达 jsdelivr）"};let o=typeof getLastMessageId=="function"?getLastMessageId():-1,n=o>=0?o:typeof getCurrentMessageId=="function"?getCurrentMessageId():"latest",i=typeof getVariables=="function"?getVariables({type:"message",message_id:n})||{}:{},r=JSON.parse(JSON.stringify(i));if(r.stat_data={},r.display_data={},r.delta_data={},delete r.initialized_lorebooks,delete r.schema,await a.reloadInitVar(r)===!1)return{写入:!0,一致:!1,原因:"Mvu.reloadInitVar 返回 false",实:[],期:t&&t.人物?Object.keys(t.人物).sort():[],楼层:n};if(r.display_data=JSON.parse(JSON.stringify(r.stat_data||{})),typeof replaceVariables=="function"){await replaceVariables(r,{type:"message",message_id:n});try{let v=typeof getVariables=="function"?getVariables({type:"chat"})||{}:{};v&&v.stat_data!==void 0&&await replaceVariables(Object.assign({},v,{stat_data:r.stat_data,display_data:r.display_data,delta_data:r.delta_data,initialized_lorebooks:r.initialized_lorebooks}),{type:"chat"})}catch(v){console.warn("[建档] 同步 chat 变量失败：",v&&v.message)}}try{typeof setChatMessage=="function"&&typeof n=="number"&&n>=0&&await setChatMessage({},n)}catch{}let p=typeof getVariables=="function"?getVariables({type:"message",message_id:n})||{}:{},u=p&&p.stat_data&&p.stat_data.人物?Object.keys(p.stat_data.人物).sort():[],y=t&&t.人物?Object.keys(t.人物).sort():[];return{写入:!0,一致:u.length===y.length&&u.every(function(v,E){return v===y[E]}),实:u,期:y,楼层:n}}async function Bt({模板:t,玩家:a,配置:o}){P(t&&typeof t=="object","没拿到模板");let n=o.initvar,i=(n.标记||"[initvar]").toLowerCase(),{命中:r}=await q(C=>C.toLowerCase().includes(i));P(r.length===1,`世界书里应只有 1 条 initvar，实际 ${r.length} 条：`+r.map(C=>`${C.书}/${C.名}`).join("；"));let{书:f,条目:p,名:u}=r[0],y={书:f,名:u,content:p.content??"",entry:(()=>{let C={...p};return delete C.uid,delete C.id,C})(),时间:Date.now()},d=!1;try{typeof insertOrAssignVariables=="function"&&(await insertOrAssignVariables({[_e(o.卡名)]:y},{type:"chat"}),d=!0)}catch{console.warn("[建档] 备份写入失败，回滚能力不可用")}let v=Me(t);je(v,a||{},n.白名单),typeof n.派生=="function"&&n.派生(v,a||{}),Ce(v,o),typeof n.额外验收=="function"&&n.额外验收(v);let E=`<initvar>
`+Q(v)+`
</initvar>`;P(E.includes("<initvar>")&&E.includes("</initvar>"),"序列化失败"),P(E.length>(n.最小字节??80),"内容过短，疑似模板损坏"),await nt({书:f,旧条目:p,名:u,正文:E,强制:{disable:!0,enabled:!1,constant:!0,type:"constant"}});let j=await q(C=>C.toLowerCase().includes(i));P(j.命中.length===1,"写入后 initvar 条目数异常："+j.命中.length);let _=j.命中[0].条目;P(String(_.comment||"").toLowerCase().includes(i),"写入后条目缺少 comment（MVU 只读 comment，不读 name）");let k=String(_.content||"");P(k.includes("<initvar>"),"写进去的内容不完整：读回里没有 <initvar>");let S;try{S=await Le(v)}catch(C){throw new Error("initvar 已写入，但重载失败："+(C?.message||C))}if(S&&S.跳过)throw console.warn("[%s] 没有重载初始变量：%s",o.卡名,S.原因||""),new Error("initvar 已写入，但 MVU 未就绪："+(S.原因||""));if(S&&S.写入&&S.一致===!1)throw new Error("重载后变量与模板不一致：模板人物 "+((S.期||[]).join("、")||"（空）")+"，实际 "+((S.实||[]).join("、")||"（空）"));return console.log("[%s] initvar 已写入 %s（%d 字节）",o.卡名,u,E.length),{书:f,条目名:u,字节数:E.length,已备份:d,树:v,重载:S}}async function Ut({配置:t}){let a=(t.initvar.标记||"[initvar]").toLowerCase(),{命中:o}=await q(r=>r.toLowerCase().includes(a));if(o.length!==1)return{数量:o.length};let n=String(o[0].条目.content||"").match(/<initvar>([\s\S]*?)<\/initvar>/);if(!n)return{数量:1,错误:"条目里没有 <initvar> 块"};let i=n[1].trim();try{return{数量:1,书:o[0].书,数据:JSON.parse(i)}}catch(r){if(typeof YAML<"u"&&typeof YAML.parse=="function")try{return{数量:1,书:o[0].书,数据:YAML.parse(i)}}catch{}return{数量:1,书:o[0].书,错误:"内容解析失败："+(r?.message||r),原文:i}}}async function Pe(){try{if(typeof getCharLorebooks=="function"){let a=await getCharLorebooks();if(a&&a.primary)return a.primary;if(a&&a.additional&&a.additional.length)return a.additional[0]}}catch{}let t=await vt();try{let a=typeof getLorebookSettings=="function"?await getLorebookSettings():null,o=a&&a.selected_global_lorebooks||[],n=t.filter(function(i){return o.indexOf(i)<0});if(n.length)return n[0]}catch{}return t[0]}async function $t({正文:t,配置:a}){if(!t)throw new Error("档案内容为空");let o=a.主角档案,n=o.条目名,{命中:i}=await q(v=>v===n);if(i.length>1){for(let v of i.slice(1))try{await J(v.书,v.名)}catch{}console.warn("[建档] 发现 %d 条同名主角档案，已清理多余 %d 条",i.length,i.length-1)}let r=i[0],f=await Pe(),p=f||(r?r.书:"");if(!p)throw new Error("没有可写世界书：请先导入角色卡世界书");let u=!!(r&&f&&r.书!==f),y=await nt({书:p,旧条目:r?r.条目:null,名:n,正文:t,缺省:{comment:n,constant:o.位置?.constant??!0,position:o.位置?.position??0,order:o.位置?.order??9,key:[],probability:100}}),d=await q(v=>v===n);if(d.命中.length!==1)throw new Error("写入后主角档案条目数异常："+d.命中.length);if(u)try{await J(r.书,r.名)}catch(v){console.warn("[建档] 旧的全局档案没删掉：",v&&v.message)}return console.log("[%s] 主角档案已写入 %s（%d 字节）",a.卡名,p,t.length),y}async function Jt({配置:t}){let a=t.主角档案.条目名,{命中:o}=await q(n=>n===a);return o.length!==1?{数量:o.length}:{数量:1,书:o[0].书,正文:String(o[0].条目.content||"")}}async function Rt(t){if(!t)throw new Error("消息为空");if(typeof createChatMessages=="function")return await createChatMessages([{role:"user",message:t}]),typeof triggerSlash=="function"&&await triggerSlash("/trigger"),{方式:"create"};let a=document.getElementById("send_textarea");if(a)return a.value=t,a.focus(),a.dispatchEvent(new Event("input",{bubbles:!0})),{方式:"input"};throw new Error("拿不到发送通道：既没有 createChatMessages，也没有输入框")}var Wt=t=>t+"_已发建档消息";function Ft(t){try{return!!((typeof getVariables=="function"?getVariables({type:"chat"}):{})||{})[Wt(t)]}catch{return!1}}async function Gt(t){try{typeof insertOrAssignVariables=="function"&&await insertOrAssignVariables({[Wt(t)]:Date.now()},{type:"chat"})}catch{}}function Kt({配置:t,模板:a,模板版本:o="",远程源:n=[]}){if(Vt(t),!a||typeof a!="object")throw new Error("没给模板");let i=null;async function r(u=3e3){for(let y of n)try{let d=new AbortController,v=setTimeout(()=>d.abort(),u),E=await fetch(y+"?t="+Date.now(),{signal:d.signal,cache:"no-store"});if(clearTimeout(v),!E.ok)continue;let j=await E.text(),_=j.match(/export const 模板 = (\{[\s\S]*?\});\s*$/m);if(!_)continue;return{版本:(j.match(/export const 模板版本 = "([^"]+)"/)||[])[1]||"",模板:JSON.parse(_[1])}}catch{}return null}async function f(){let u=await r();u&&(u.版本&&u.版本<=o||(i=u.模板,console.log("[%s] 模板已更新到 %s",t.卡名,u.版本||"（无版本号）")))}async function p(u){if(!u||!u.玩家段)throw new Error("没有玩家段");if(!t.锚点.includes(u.起点))throw new Error("未知起点："+u.起点);let d=(i||a)[u.起点];if(!d)throw new Error("模板里没有这个起点："+u.起点);let v=await Bt({模板:d,玩家:u.玩家段,配置:t}),E=v.树?.玩家||u.玩家段,j=null;try{j=await $t({正文:t.主角档案.正文(u.名字,E,u.起点),配置:t})}catch(k){console.warn("[%s] 主角档案写入失败：",t.卡名,k),j={错误:k?.message||String(k)}}let _="skipped";if(!Ft(t.卡名)){let k=t.消息.正文(u.名字,E,u.起点);_=(await Rt(k)).方式,_!=="input"&&await Gt(t.卡名)}return{...v,玩家:E,档案:j,发送:_}}return{写入:p,读Initvar:()=>Ut({配置:t}),读主角档案:()=>Jt({配置:t}),尝试更新:f}}var Ne=String.raw`
  :host,:root{
    --paper-base:#f3e8d2; --paper-raised:#f9f1df; --paper-sunken:#e8d9bd; --paper-deep:#dcc9a5;
    --p300:#d8be79; --p400:#ba8e4a; --p500:#8c5a2b; --p700:#743e1d; --p900:#5c250f;
    --n300:#c8c3b1; --n400:#aca391; --n500:#8f8270; --n600:#796a5c; --n700:#625349; --n800:#4c3c35; --n900:#352722;
    --ink3:#756342; --jade:#4a6b3a; --jade-bg:#f8feeb; --jade-line:#abbd8a;
    --danger:#a33a2a; --danger-bg:#fff4eb; --danger-line:#ca754a;
    --mono:ui-monospace,Menlo,Consolas,monospace;
    --serif:"Noto Serif SC","Source Han Serif SC","Songti SC",SimSun,serif;
    --sans:-apple-system,"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  }
  :host([data-theme="dark"]),#root[data-theme="dark"]{
    --paper-base:#172128; --paper-raised:#131b21; --paper-sunken:#0f161b; --paper-deep:#26343e;
    --p300:#9e7726; --p400:#e2a832; --p500:#d6285a; --p700:#a81c45; --p900:#f2ede1;
    --n300:rgba(242,237,225,.24); --n400:#7c8e97; --n500:#90a0a7; --n600:#a9b4b8; --n700:#c7cac4; --n800:#e4dfd3; --n900:#f2ede1;
    --ink3:#9eb0b8; --jade:#62ba83; --jade-bg:rgba(98,186,131,.14); --jade-line:rgba(98,186,131,.45);
    --danger:#ff7b9d; --danger-bg:rgba(214,40,90,.16); --danger-line:rgba(255,123,157,.5);
  }
  :host{display:block;width:100%;font-family:var(--sans);color:var(--n900)}
  *{box-sizing:border-box;margin:0;padding:0}
  body{margin:0;background:#e6dcc8;padding:14px;font-family:var(--sans);color:var(--n900);display:block}
  #root{width:100%;margin:0 auto;font-family:var(--sans);color:var(--n900)}

  /* 预览条（真机不存在） */
  .demo{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px;font:14px var(--mono);color:#7a6a54}
  .demo button{font:14px var(--sans);padding:3px 9px;background:#f3e8d2;border:1px solid #c8c3b1;border-radius:2px;color:#5c4a38;cursor:pointer}
  .demo button[aria-current="true"]{background:#8c5a2b;border-color:#743e1d;color:#f9f1df}

  .card{width:100%!important;background:var(--paper-raised);border:1px solid var(--n300);border-radius:3px;overflow:hidden;
        box-shadow:0 1px 0 rgba(53,39,34,.05),0 14px 30px -20px rgba(53,39,34,.4)}

  /* 顶部 */
  .hd{padding:18px 22px 14px;background:var(--paper-base);border-bottom:1px solid var(--paper-deep);position:relative}
  .hd::after{content:"";position:absolute;left:22px;right:22px;bottom:3px;border-bottom:1px solid rgba(186,142,74,.32)}
  .hd-row{display:flex;align-items:baseline;justify-content:space-between;font:13.5px var(--mono);letter-spacing:.16em;color:var(--ink3)}
  .hd-title{margin-top:8px;font:600 19px/1.3 var(--serif);letter-spacing:.14em;color:var(--p900)}
  .steps{display:flex;gap:0;margin-top:13px}
  .step{flex:1;padding-top:7px;border-top:2px solid var(--paper-deep);font:13.5px var(--sans);letter-spacing:.06em;color:var(--n400);transition:.18s}
  .step[data-on="1"]{border-top-color:var(--p500);color:var(--p700)}
  .step[data-done="1"]{border-top-color:var(--p300);color:var(--n600)}

  /* 页面 */
  .pg{display:none;width:100%;padding:20px 22px 22px}
  @media (max-width:600px){
    body{padding:8px}
    .pg{padding:16px 14px 18px}
  }
  .pg[data-on="1"]{display:block}
  .pg-h{font:600 14px/1.4 var(--serif);letter-spacing:.08em;color:var(--n900);margin-bottom:4px}
  .pg-s{font-size:13.5px;line-height:1.75;color:var(--ink3);margin-bottom:16px}

  /* 声明块 */
  .decl{border:1px solid var(--paper-deep);border-radius:2px;background:var(--paper-base);padding:13px 15px;margin-bottom:10px}
  .decl h4{font:600 12.5px/1.4 var(--sans);letter-spacing:.06em;color:var(--p700);margin-bottom:6px}
  .decl p{font-size:13.5px;line-height:1.85;color:var(--n700)}
  .decl p+p{margin-top:5px}
  .decl b{font-weight:600;color:var(--n900)}
  .gate{display:flex;align-items:flex-start;gap:9px;margin-top:14px;padding:11px 13px;border:1px dashed var(--p300);border-radius:2px;background:var(--paper-sunken);cursor:pointer}
  .gate input{margin-top:2px;accent-color:var(--p500);flex:0 0 auto}
  .gate span{font-size:13.5px;line-height:1.7;color:var(--n800)}

  /* 自检行 */
  .chk{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px dashed var(--paper-deep)}
  .chk:last-of-type{border-bottom:0}
  .mk{flex:0 0 18px;height:18px;border-radius:2px;display:flex;align-items:center;justify-content:center;font:14px/1 var(--mono);margin-top:1px}
  .mk[data-s="ok"]{background:var(--jade-bg);border:1px solid var(--jade-line);color:var(--jade)}
  .mk[data-s="no"]{background:var(--danger-bg);border:1px solid var(--danger-line);color:var(--danger)}
  .mk[data-s="wait"]{background:var(--paper-sunken);border:1px solid var(--n300);color:var(--n500)}
  .chk-t{flex:1;min-width:0}
  .chk-n{font-size:15px;font-weight:600;color:var(--n900)}
  .chk-d{font-size:14.5px;line-height:1.7;color:var(--ink3);margin-top:2px}
  .chk-d code{font:14px var(--mono);background:var(--paper-sunken);padding:0 4px;border-radius:2px}

  /* 档案 */
  .file{border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);padding:14px 16px;margin-bottom:10px}
  .file[data-empty="1"]{border-style:dashed}
  .file-n{font-size:14.5px;font-weight:600;color:var(--n900)}
  .file-d{font-size:14.5px;line-height:1.75;color:var(--ink3);margin-top:4px}
  .file-b{display:flex;gap:8px;margin-top:11px;flex-wrap:wrap}

  /* 按钮 */
  .btn{font:14px var(--sans);padding:8px 16px;border-radius:2px;cursor:pointer;letter-spacing:.05em;
       background:var(--paper-base);border:1px solid var(--n300);color:var(--n800);transition:.15s}
  .btn:hover{border-color:var(--p400);color:var(--p700)}
  .btn[data-v="main"]{background:var(--p500);border-color:var(--p700);color:var(--paper-raised);font-weight:600}
  .btn[data-v="main"]:hover{background:var(--p700);color:#fff}
  :host([data-theme="dark"]) .btn[data-v="main"]{color:#fff8f5}
  :host([data-theme="dark"]) .started-line{color:#a8e5be;background:rgba(98,186,131,.14);border-color:rgba(98,186,131,.45)}
  :host([data-theme="dark"]) .started-line .dot{background:#62ba83}
  :host([data-theme="dark"]) .lnk{color:#e2a832;border-bottom-color:#9e7726}
  :host([data-theme="dark"]) .lnk:hover{color:#ffd575}
  :host([data-theme="dark"]) .ar .adj{color:#e2a832}

  /* ===== 沉浸模式轻量换肤（仅 data-embed="1"，原生 #0 保持原羊皮纸样式） ===== */
  #root[data-embed="1"]{
    --display:"Crimson Pro","Georgia","Palatino Linotype","Noto Serif SC","Source Han Serif SC",serif;
    --paper-base:rgba(244,243,239,0.92); --paper-raised:rgba(248,247,244,0.88);
    --paper-sunken:rgba(232,231,226,0.90); --paper-deep:rgba(29,32,36,0.14);
    --p300:#a26e1c; --p400:#24697d; --p500:#bd1f46; --p700:#931436; --p900:#1d2024;
    --n300:rgba(29,32,36,0.20); --n400:#7a8086; --n500:#5c6166; --n600:#4c5157;
    --n700:#3d4146; --n800:#292d31; --n900:#1d2024;
    --ink3:#5c6166; --jade:#2e6d48; --jade-bg:rgba(46,109,72,.10); --jade-line:rgba(46,109,72,.42);
    --danger:#bd1f46; --danger-bg:rgba(189,31,70,.09); --danger-line:rgba(189,31,70,.42);
    --chip-on-bg:rgba(189,31,70,.09);
    --bar-grad:linear-gradient(90deg,#24697d,#bd1f46);
    --card-sh:0 8px 24px -14px rgba(24,26,28,.22),0 1px 2px rgba(24,26,28,.06);
  }
  #root[data-embed="1"][data-theme="dark"]{
    --paper-base:rgba(20,27,33,0.88); --paper-raised:rgba(15,21,26,0.84);
    --paper-sunken:rgba(12,17,22,0.88); --paper-deep:rgba(242,237,225,0.14);
    --p300:#e2a832; --p400:#35bdf2; --p500:#d6285a; --p700:#a81c45; --p900:#f2ede1;
    --n300:rgba(242,237,225,0.22); --n400:#7c8e97; --n500:#90a0a7; --n600:#a9b4b8;
    --n700:#c7cac4; --n800:#e4dfd3; --n900:#f2ede1;
    --ink3:#9eb0b8; --jade:#62ba83; --jade-bg:rgba(98,186,131,.14); --jade-line:rgba(98,186,131,.45);
    --danger:#ff7b9d; --danger-bg:rgba(214,40,90,.16); --danger-line:rgba(255,123,157,.50);
    --chip-on-bg:rgba(214,40,90,.20);
    --bar-grad:linear-gradient(90deg,#35bdf2,#d6285a);
    --card-sh:0 16px 36px -18px rgba(0,0,0,.72),0 2px 6px rgba(0,0,0,.35);
  }
  #root[data-embed="1"].card{border-radius:0;border-top:2px solid var(--p500);box-shadow:var(--card-sh)}
  #root[data-embed="1"] .hd::after{left:22px;right:22px;bottom:0;border-bottom:1.5px solid transparent;
    background:linear-gradient(90deg,var(--p500) 0%,var(--p300) 32%,transparent 78%) left bottom/100% 1.5px no-repeat}
  #root[data-embed="1"] .hd-row{font-family:var(--display);font-weight:700;letter-spacing:.18em}
  #root[data-embed="1"] .hd-row span:first-child::before{content:"";display:inline-block;width:6px;height:6px;
    background:var(--p500);transform:rotate(45deg);margin-right:8px;vertical-align:1px}
  #root[data-embed="1"] .hd-title{font:900 italic 21px/1.25 var(--display);letter-spacing:.08em}
  #root[data-embed="1"] .step[data-on="1"]{border-top-width:3px;font-weight:700;color:var(--p500)}
  #root[data-embed="1"] .step[data-done="1"]{border-top-color:var(--p400)}
  #root[data-embed="1"] .decl,#root[data-embed="1"] .file,#root[data-embed="1"] .arch,
  #root[data-embed="1"] .opt,#root[data-embed="1"] .attrs,#root[data-embed="1"] .gate,
  #root[data-embed="1"] .txt,#root[data-embed="1"] .chip,#root[data-embed="1"] .btn{border-radius:0}
  #root[data-embed="1"] .decl{border-left:2.5px solid var(--p400)}
  #root[data-embed="1"] .decl h4{color:var(--p400);font-family:var(--display);letter-spacing:.1em}
  #root[data-embed="1"] .chip[aria-pressed="true"]{background:var(--chip-on-bg);border-color:var(--p500);color:var(--p900);font-weight:700}
  #root[data-embed="1"] .bar i{background:var(--bar-grad)}
  #root[data-embed="1"] .opt{border-left:3px solid var(--p500)}
  #root[data-embed="1"] .btn[data-v="main"]{
    border:0;background:var(--p500);color:#fff8f5;padding:9px 20px;font-weight:700;
    clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  }
  #root[data-embed="1"] .btn[data-v="main"]:hover{background:var(--p700);color:#fff}
  #root[data-embed="1"] .btn[data-v="main"]:disabled{clip-path:none}
  #root[data-embed="1"] .lnk{color:var(--p400);border-bottom-color:var(--p400)}
  #root[data-embed="1"] .ar .adj{color:var(--p300)}
  #root[data-embed="1"] .who{border-radius:0;border-left:3px solid var(--jade)}
  #root[data-embed="1"] .pg-h{font:800 15px/1.35 var(--display);letter-spacing:.1em}
  .btn[data-v="danger"]{border-color:var(--danger-line);color:var(--danger);background:var(--danger-bg)}
  .btn:disabled{opacity:.42;cursor:not-allowed}
  .btn:disabled:hover{border-color:var(--n300);color:var(--n800)}
  .foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--paper-deep)}
  .foot .tip{font-size:15px;color:var(--n500)}

  /* 建档 */
  .field{margin-bottom:16px}
  .lb{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px}
  .lb b{font:600 12.5px var(--sans);letter-spacing:.06em;color:var(--n900)}
  .lb i{font:14px var(--mono);font-style:normal;color:var(--n500)}
  .races{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px}
  .race{font:14.5px var(--sans);padding:7px 4px;text-align:center;border:1px solid var(--n300);border-radius:2px;
        background:var(--paper-base);color:var(--n700);cursor:pointer;transition:.14s}
  .race:hover{border-color:var(--p400);color:var(--p700)}
  .race[aria-pressed="true"]{background:var(--paper-sunken);border-color:var(--p500);color:var(--p900);font-weight:600}
  .attrs{border:1px solid var(--paper-deep);border-radius:2px;overflow:hidden}
  .ar{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:8px;padding:7px 11px;border-bottom:1px solid var(--paper-deep);background:var(--paper-base)}
  .ar:last-child{border-bottom:0}
  .ar .adj{font-style:normal;font-size:12.5px;color:#8a6a44;margin-left:2px}
  .ar .fin{font-style:normal;font-size:12.5px;color:var(--p700);margin:0 2px}
  .ar span{font-size:13.5px;color:var(--n700)}
  .bar{height:3px;background:var(--paper-deep);border-radius:2px;overflow:hidden}
  .bar i{display:block;height:100%;background:var(--p400)}
  .num{display:flex;align-items:center;gap:6px;font:13.5px var(--mono);color:var(--n900)}
  .num button{width:20px;height:20px;line-height:1;border:1px solid var(--n300);background:var(--paper-raised);border-radius:2px;cursor:pointer;color:var(--n700);font:13.5px var(--mono)}
  .num button:hover{border-color:var(--p400);color:var(--p700)}
  .pts{margin-top:8px;font:14.5px var(--mono);color:var(--ink3)}
  .pts b{color:var(--p700)}
  .txt{width:100%;padding:8px 10px;border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);font:14.5px var(--serif);color:var(--n900)}
  .txt:focus{outline:2px solid var(--p300);outline-offset:1px}

  /* 开场 */
  .arc{margin-bottom:18px}
  .arc-h{display:flex;align-items:baseline;gap:9px;margin-bottom:3px}
  .arc-k{font:600 13px var(--serif);letter-spacing:.1em;color:var(--p900)}
  .arc-t{font:14px var(--mono);color:var(--n500);letter-spacing:.04em}
  .arc-s{font-size:14.5px;line-height:1.7;color:var(--ink3);margin-bottom:9px}
  .arc[data-lock="1"] .arc-k{color:var(--n500)}
  .locked{display:flex;align-items:center;gap:8px;padding:11px 14px;border:1px dashed var(--n300);border-radius:2px;
          background:var(--paper-sunken);color:var(--n500);font-size:13.5px;letter-spacing:.03em}

  .opt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:13px 15px;margin-bottom:8px;
       background:var(--paper-base);border:1px solid var(--n300);border-left:2px solid var(--p300);border-radius:2px;
       font-family:inherit;color:inherit;cursor:pointer;transition:.16s}
  .opt:hover{background:var(--paper-raised);border-color:var(--p400);border-left-color:var(--p500)}
  .opt:active{transform:translateY(1px)}
  .opt-m{flex:0 0 26px;font:600 17px var(--serif);color:var(--p400);text-align:center;border-right:1px solid var(--paper-deep);height:30px;line-height:30px}
  .opt:hover .opt-m{color:var(--p500)}
  .opt-t{flex:1;min-width:0}
  .opt-n{font:600 14px var(--serif);letter-spacing:.06em;color:var(--n900)}
  .opt-d{font-size:14.5px;line-height:1.6;color:var(--ink3);margin-top:2px}
  .opt-a{font:14px var(--mono);color:var(--n400)}
  .opt:hover .opt-a{color:var(--p500)}

  .note{font-size:15px;line-height:1.7;color:var(--n400);margin-top:10px}
  .lnk{color:#8c5a2b;text-decoration:none;border-bottom:1px solid #d8be79;margin-left:6px;font-size:15px}
  .lnk:hover{color:#743e1d}
  .opt:disabled{opacity:.5;cursor:not-allowed;filter:grayscale(.4)}
  .btn:disabled{opacity:.45;cursor:not-allowed}
  .started-line{display:flex;align-items:center;gap:7px;margin-top:14px;padding:8px 12px;
    border:1px solid #abbd8a;border-radius:2px;background:#f8feeb;font-size:14.5px;color:#3a5a2e}
  .started-line b{font-weight:600}
  .started-line .dot{width:5px;height:5px;border-radius:1px;background:#4a6b3a}
  .toast-wrap{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);
    display:flex;flex-direction:column;align-items:center;gap:8px;
    z-index:99999;pointer-events:none}
  .toast{background:#3a5a2e;color:#f4f8ee;font:14.5px/1.6 var(--sans);padding:10px 18px;border-radius:4px;
    box-shadow:0 14px 40px -18px rgba(0,0,0,.75);opacity:0;transform:translateY(8px) scale(.98);
    transition:opacity .2s ease,transform .2s ease;max-width:none;white-space:nowrap;letter-spacing:.02em}
  .toast[data-in="1"]{opacity:.97;transform:none}
  .toast[data-err="1"]{background:#8a2f22}
  .note b{color:var(--n600);font-weight:600}

  .arch{border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);padding:11px 13px;margin-bottom:9px;display:flex;align-items:center;gap:11px}
  .arch-m{flex:0 0 32px;height:32px;border:1px solid var(--p300);border-radius:2px;background:var(--paper-sunken);
          display:flex;align-items:center;justify-content:center;font:600 14px var(--serif);color:var(--p700)}
  .arch-t{flex:1;min-width:0}
  .arch-n{display:block;font-size:15px;font-weight:600;color:var(--n900)}
  .arch-d{display:block;font-size:15px;line-height:1.6;color:var(--ink3);margin-top:2px}
  .arch-b{display:flex;gap:6px;flex:0 0 auto}
  .mini{font:14px var(--sans);padding:4px 9px;border:1px solid var(--n300);border-radius:2px;background:var(--paper-raised);color:var(--n700);cursor:pointer}
  .mini:hover{border-color:var(--p400);color:var(--p700)}
  .mini[data-v="danger"]{border-color:var(--danger-line);color:var(--danger);background:var(--danger-bg)}
  .empty{border:1px dashed var(--n300);border-radius:2px;background:var(--paper-sunken);padding:16px 14px;text-align:center;font-size:13.5px;color:var(--n500);margin-bottom:9px}
  .chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}
  .chip{font:14.5px var(--sans);padding:7px 4px;text-align:center;border:1px solid var(--n300);border-radius:2px;
        background:var(--paper-base);color:var(--n700);cursor:pointer;transition:.14s}
  .chip:hover{border-color:var(--p400);color:var(--p700)}
  .chip[aria-pressed="true"]{background:var(--paper-sunken);border-color:var(--p500);color:var(--p900);font-weight:600}
  .who{display:flex;align-items:center;gap:6px;margin-bottom:14px;padding:8px 12px;border:1px solid var(--jade-line);
       border-radius:2px;background:var(--jade-bg);font-size:14.5px;color:var(--jade)}
  .who b{font-weight:600}
  .pts[data-over="1"] b{color:var(--danger)}
  .pts[data-over="1"] span:last-child{color:var(--danger)}
  @media (max-width:400px){
    body{padding:4px}
    .hd{padding:14px 12px 11px}
    .hd::after{left:12px;right:12px}
    .hd-row{font-size:12px;letter-spacing:.08em}
    .hd-title{font-size:17px}
    .step{font-size:10px;letter-spacing:0}
    .pg{padding:14px 12px 16px}
    .opt{padding:11px 12px;gap:10px}
    .opt-n{font-size:14.5px}
  }`,Oe=String.raw`

  <div class="demo" data-demo="1">
    预览：
    <button data-go="0" aria-current="true">01 声明</button>
    <button data-go="1">02 环境</button>
    <button data-go="2">03 档案</button>
    <button data-go="3">04 建档</button>
    <button data-go="4">05 开场</button>
  </div>

  <div class="card" id="root" data-step="0">

    <div class="hd">
      <div class="hd-row"><span>冒险者登记</span><span>No. 0007</span></div>
      <div class="hd-title" data-fill="卡名"></div>
      <div class="steps">
        <div class="step" data-i="0" data-on="1">声明</div>
        <div class="step" data-i="1">环境</div>
        <div class="step" data-i="2">档案</div>
        <div class="step" data-i="3">建档</div>
        <div class="step" data-i="4">开场</div>
      </div>
    </div>

    <!-- 01 声明 -->
    <section class="pg" data-i="0" data-on="1">
      <div class="pg-h">开始之前</div>

      <div id="decl-box"></div>


      <label class="gate">
        <input type="checkbox" id="agree">
        <span>我已读过上面四段，知道这是二创、知道内容包含死亡与猎奇题材。</span>
      </label>

      <div class="foot">
        <span class="tip">下一步检查运行环境</span>
        <button class="btn" data-v="main" id="btn-next-0" disabled>继续 →</button>
      </div>
    </section>

    <!-- 02 环境 -->
    <section class="pg" data-i="1">
      <div class="pg-h">运行环境</div>

      <div class="chk" data-chk="tavern">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">酒馆助手（JS-Slash-Runner）
            <a class="lnk" href="https://discord.com/channels/1134557553011998840/1296494001406345318" target="_blank" rel="noopener">原帖</a></div>
        </div>
      </div>

      <div class="chk" data-chk="prompt">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">提示词模板（ST-Prompt-Template）
            <a class="lnk" href="https://discord.com/channels/1134557553011998840/1336648321963524127" target="_blank" rel="noopener">原帖</a></div>
        </div>
      </div>

      <div class="chk" data-chk="mvu">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">MVU 变量系统</div>
          <div class="chk-d">卡里自带。如果你装过全局 MVU 脚本，<b>先关掉它</b>，否则两边抢同一个变量表。</div>
        </div>
      </div>

      <div class="chk" data-chk="extra">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">额外模型解析</div>
        </div>
      </div>

      <div class="chk" data-chk="wb">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">世界书已导入</div>
        </div>
      </div>


      <div class="foot">
        <button class="btn" data-back="0">← 上一步</button>
        <button class="btn" data-v="main" data-go="2">知道了，继续 →</button>
      </div>
    </section>

    <!-- 03 档案（多份） -->
    <section class="pg" data-i="2">
      <div class="pg-h">角色档案</div>
      <p class="pg-s">也可以不建，那就用默认人设。</p>

      <div id="arch-list"></div>

      <div class="foot">
        <button class="btn" data-back="1">← 上一步</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn" id="btn-default">用默认人设开始</button>
          <button class="btn" data-v="main" id="btn-new">＋ 新建档案</button>
        </div>
      </div>
    </section>

    <!-- 04 建档 -->
    <section class="pg" data-i="3">
      <div class="pg-h" id="edit-h">新建档案</div>
      <p class="pg-s" id="form-note"></p>
      <p class="pg-s" style="margin-top:2px;color:#8f8270">起点在下一步选。它不影响你的角色，只决定你从哪儿开始。</p>

      <div class="field">
        <div class="lb" id="lb-race"><b></b><i id="race-note"></i></div>
        <div class="chips" id="races"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-job"><b></b><i></i></div>
        <div class="chips" id="jobs"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-life"><b></b><i></i></div>
        <div class="chips" id="lives"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-side"><b>副业</b><i></i></div>
        <div class="chips" id="lives2"></div>
        <div class="pg-s" style="margin-top:4px;color:#8f8270;font-size:15px">
          选了只给这三项技能各 +5，加成有限；职能和主职重复时不会生效。
        </div>
      </div>

      <div class="field">
        <div class="lb" id="lb-attr"><b>属性</b><i></i></div>
        <div class="attrs" id="attrs"></div>
        <div class="pts" id="pts"><span>已分配 <b>0</b> / 300</span><span id="pts-warn"></span></div>
      </div>

      <div class="field">
        <div class="lb"><b>名字</b><i id="name-note">可留空 · 建档后不可改名</i></div>
        <input class="txt" id="name" placeholder="留空的话，队友会先问你叫什么">
      </div>

      <div class="field" id="field-extra" hidden>
        <div class="lb" id="lb-extra"><b></b><i></i></div>
        <input class="txt" id="desire" placeholder="">
      </div>

      <div class="foot">
        <button class="btn" data-back="2">← 上一步</button>
        <button class="btn" data-v="main" id="btn-save">存下档案 →</button>
      </div>
    </section>

    <!-- 05 开场 -->
    <section class="pg" data-i="4">
      <div class="pg-h">选择开场</div>
      <p class="pg-s">两个锚点。α 还没写完，先只开 β。</p>

      <div class="who">当前档案：<b id="who-t">默认人设</b></div>

      <div class="arc" data-lock="1">
        <div class="arc-h"><span class="arc-k">α · 讨伐红龙前</span><span class="arc-t">514 年 2 月 23 日</span></div>
        <p class="arc-s">队伍没散，法琳没被吞。</p>
        <div class="locked"><span>尚未开放</span><span style="opacity:.6">·</span><span>后续版本开放</span></div>
      </div>

      <div class="arc">
        <div class="arc-h"><span class="arc-k">β · 正篇开始</span><span class="arc-t">514 年 3 月 16 日</span></div>
        <p class="arc-s">莱欧斯、玛露希尔和奇尔查克再次进入迷宫，营救法琳。缺食物，莱欧斯计划吃魔物。</p>

        <div id="opt-box"></div>
      </div>


      <div class="foot">
        <button class="btn" data-back="2">← 改档案</button>
        <span class="tip" id="pick-tip">选定后进入正文</span>
      </div>

      <div id="started-box" hidden></div>
    </section>

  </div>`;function Yt(t,a={}){let o=a.配置||{},n=o.向导||{},i=a.写入||null,r=n.技能包||{},f=!!(a.影子根&&typeof t.attachShadow=="function"),p=f?t.shadowRoot||t.attachShadow({mode:"open"}):t,u=a.文档||t.ownerDocument||document,y=!!a.内嵌,d=e=>p.querySelector("#"+e),v={};(n.选项组||[]).forEach(e=>{v[e.槽]=e});let E=e=>v[e]&&v[e].选项||[],j=e=>E(e).map(s=>Array.isArray(s)?s:[s,""]),_=n.属性||{},k=_.标签||"属性",S=_.合计上限==null?300:_.合计上限,C=n.种族修正||{};function X(){return C[g.race]||[0,0,0,0,0,0]}let Z=_.单项||[30,70],A=(n.额外字段||[])[0]||null;if(f&&(p.innerHTML=""),!p.querySelector("#mf-setup-style")){let e=u.createElement("style");e.id="mf-setup-style",e.textContent=Ne,p.appendChild(e)}let it=u.createElement("div");it.className="mf-setup-body",it.innerHTML=Oe,p.appendChild(it);function yt(e){let s=e==="dark"?"dark":"light";try{t.setAttribute("data-theme",s)}catch{}let c=d("root");c&&c.setAttribute("data-theme",s)}if(a.主题&&yt(a.主题),y){try{t.setAttribute("data-embed","1")}catch{}let e=d("root");e&&e.setAttribute("data-embed","1")}p.querySelectorAll("[data-fill]").forEach(e=>{let s=e.getAttribute("data-fill");e.textContent=(s==="卡名"?o.卡名:n[s])||""}),a.预览||p.querySelectorAll("[data-demo]").forEach(e=>{e.style.display="none"}),n.说明&&(d("form-note").textContent=n.说明),["race","job","life","side"].forEach(e=>{let s=v[e],c=d("lb-"+e);if(!s||!c)return;c.querySelector("b").textContent=s.标签||"";let h=c.querySelector("i");h&&(h.textContent=s.说明||"")});{let e=d("lb-attr");if(e){e.querySelector("b").textContent=k;let s=e.querySelector("i");s&&(s.textContent=_.说明||"购点合计 ≤"+S+" · 单项 "+Z[0]+"–"+Z[1]+"（种族修正另算，不计入合计）")}}A&&(d("field-extra").hidden=!1,d("lb-extra").querySelector("b").textContent=A.标签||"",d("lb-extra").querySelector("i").textContent=A.说明||"",d("desire").setAttribute("placeholder",A.占位||""),A.最大长度&&d("desire").setAttribute("maxlength",A.最大长度));let wt=p.querySelector("#opt-box");wt&&(wt.innerHTML=(n.起点||[]).map(e=>{let s=e.禁用?' data-off="1"':"";return'<button class="opt" data-opt="'+e.id+'"'+s+(e.禁用?" disabled":"")+'><span class="opt-m">'+(e.标记||"")+'</span><span class="opt-t"><span class="opt-n">'+(e.名||"")+'</span><span class="opt-d">'+(e.禁用?e.原因||"暂不可选":e.描述||"")+'</span></span><span class="opt-a">'+(e.禁用?"—":"进入 →")+"</span></button>"}).join(""));async function re(){let e=(l,x,w)=>{let L=p.querySelector('[data-chk="'+l+'"]');if(!L)return;let M=L.querySelector(".mk");if(M&&(M.setAttribute("data-s",x),M.textContent=x==="ok"?"√":x==="no"?"×":"…"),w){let T=L.querySelector(".chk-d");T||(T=u.createElement("div"),T.className="chk-d",L.querySelector(".chk-t").appendChild(T)),T.textContent=w}},s=l=>{try{return typeof window[l]<"u"}catch{return!1}};e("tavern",s("TavernHelper")||s("eventOn")||s("getVariables")?"ok":"no",s("TavernHelper")||s("getVariables")?"":"没探到酒馆助手：界面、状态条、向导都靠它挂载。");let c=!1;try{c=typeof getvar=="function"||typeof getChatMessages=="function"}catch{c=!1}e("prompt",c?"ok":"no",c?"":"没探到提示词模板（ST-Prompt-Template）：世界书里的 EJS 控制器不会渲染。");let h=()=>{try{if(typeof window.Mvu<"u"&&window.Mvu)return window.Mvu;if(window.parent&&window.parent!==window&&typeof window.parent.Mvu<"u"&&window.parent.Mvu)return window.parent.Mvu}catch{}return null};h()?e("mvu","ok",""):(e("mvu","…","正在等待 MVU 初始化；若一直未勾上，检查脚本「迷宫饭·MVU」或先关掉全局 MVU 脚本。"),(async()=>{try{typeof waitGlobalInitialized=="function"&&await Promise.race([waitGlobalInitialized("Mvu"),new Promise(l=>setTimeout(l,8e3))])}catch{}for(let l=0;l<20;l++){if(h()){e("mvu","ok","已就绪。");return}await new Promise(x=>setTimeout(x,400))}})().catch(()=>{}));let m=!1,b=[];try{if(typeof getCharLorebooks=="function"){let l=await getCharLorebooks();l&&l.primary&&b.push(l.primary),l&&Array.isArray(l.additional)&&b.push.apply(b,l.additional)}}catch{}if(!b.length)try{typeof getLorebookNames=="function"&&(b=await getLorebookNames()||[])}catch{b=[]}if(!b.length)try{let l=typeof SillyTavern<"u"&&SillyTavern.getContext?SillyTavern.getContext():null,x=l&&l.chatMetadata&&l.chatMetadata.world_info;x&&b.push(x)}catch{}m=b.length>0,e("wb",m?"ok":"…",m?"读到："+b.slice(0,3).join("、"):"没读到角色卡绑定的世界书，在酒馆的角色世界书面板确认一下。"),e("extra","…","这一项脚本探不到：请自行确认「额外模型解析」已开。")}let kt=p.querySelector("#decl-box");kt&&(kt.innerHTML=(n.声明||[]).map(e=>'<div class="decl"><h4>'+e.h+"</h4>"+e.p.map(s=>"<p>"+s+"</p>").join("")+"</div>").join("")),Promise.resolve(re()).catch(function(){});function st(){try{if(window.parent&&window.parent!==window)return window.parent.document}catch{}return document}let W=e=>e&&e.clientWidth||0;function ne(){try{if(window.parent&&window.parent!==window)return window.parent}catch{}return window}function Et(e){if(!e||!e.clientWidth)return 0;try{let s=ne().getComputedStyle(e),c=(parseFloat(s.paddingLeft)||0)+(parseFloat(s.paddingRight)||0);return Math.max(0,e.clientWidth-c)}catch{return e.clientWidth}}function oe(){let e=st();try{let b=window.frameElement,l=b&&b.closest?b.closest(".mes_text"):null,x=Et(l);if(x>0)return x}catch{}let s=e.querySelector("#chat .mes_text")||e.querySelector(".mes_text"),c=Et(s);if(c>0)return c;let h=e.querySelector("#chat .mes")||e.querySelector(".mes");if(h){let b=h.querySelector(".avatar"),l=W(h)-(b?W(b)+8:0);if(l>0)return l}let m=W(e.querySelector("#chat"));if(m>0)return m-32;try{let b=window.frameElement;if(b&&b.getBoundingClientRect){let l=b.getBoundingClientRect().width;if(l>0)return l}}catch{}return W(t.parentElement)||window.innerWidth}function V(){let e=t.querySelector("#root");if(!e)return;let s=st(),c=getComputedStyle(document.body),h=(parseFloat(c.paddingLeft)||0)+(parseFloat(c.paddingRight)||0),m=oe(),b=s.querySelector("#chat"),l=0;b&&(m=Math.min(m,W(b)-8),l=Math.max(0,(b.offsetWidth||0)-(b.clientWidth||0)));let x=m<=360?6:16,w=Math.max(180,Math.min(2e3,Math.floor(m-h-l-x)));e.dataset.w!==String(w)&&(e.dataset.w=String(w),e.style.setProperty("width",w+"px","important"),e.style.setProperty("max-width",w+"px","important"))}let ct=[],B=0,F=null,dt=!1;if(!y){ct=[0,120,500,1200].map(e=>setTimeout(V,e)),window.addEventListener("resize",V);try{window.parent.addEventListener("resize",V)}catch{}try{let e=st();"ResizeObserver"in window&&(F=new ResizeObserver(V),["#chat","#chat .mes_text",".mes"].forEach(s=>{let c=e.querySelector(s);c&&F.observe(c)}))}catch{}B=setInterval(()=>{if(dt||!u.body||!u.body.contains(t)){clearInterval(B),B=0;return}V()},400)}var O=null,G=_.键||[],g={race:"长身人",job:"游侠",life:"不选",side:"不选",name:"",desire:"",attrs:[50,50,50,50,50,50],editing:-1};function ie(e){var s={},c=[];function h(M,T){(M||[]).forEach(function(Nt){var ut=Nt[0],Ot=Nt[1];(!s[ut]||Ot>s[ut].value)&&(s[ut]={value:Ot,source:T})})}var m=e.job?r[e.job]:null,b=e.life?r[e.life]:null,l=e.side?r[e.side]:null;if(m&&h(m.技能,e.job+"·主职"),b&&h(b.技能,e.life+(m?"·生活":"·主职")),l){var x=[].concat(m?m.职能:[],b?b.职能:[]),w=(l.职能||[]).filter(function(M){return x.indexOf(M)>=0});w.length?c.push("副业「"+e.side+"」与主职职能重复（"+w.join("、")+"），已忽略副业技能"):h(l.副业,e.side+"·副业")}!m&&!b&&!l&&c.push("没有选中任何带技能包的槽位：技能为空");var L=Object.keys(s);return{技能:L.map(function(M,T){return{uid:"sk_"+(T+1),name:M,value:s[M].value,source:s[M].source}}),警告:c}}function lt(){let e=o.玩家段||{};return{骨架:e.骨架||{},槽字段:e.槽字段||{},属性字段:e.属性字段||"属性",技能字段:e.技能字段||"技能"}}function tt(e,s,c){if(s){for(var h=s.split("."),m=e,b=0;b<h.length-1;b++)(m[h[b]]==null||typeof m[h[b]]!="object")&&(m[h[b]]={}),m=m[h[b]];m[h[h.length-1]]=c}}function N(e,s){if(s)return s.split(".").reduce(function(c,h){return c?.[h]},e)}function _t(e){var s=lt(),c=JSON.parse(JSON.stringify(s.骨架)),h={race:g.race,job:g.job,life:g.life,side:g.side};Object.keys(s.槽字段).forEach(function(x){var w=h[x];w==="不选"&&(w=""),tt(c,s.槽字段[x],w)});var m={},b=X();G.forEach(function(x,w){m[x]=Math.max(5,Math.min(95,g.attrs[w]+(b[w]||0)))}),tt(c,s.属性字段,m);var l=ie(h);return l.警告.length&&console.warn("[建档] 技能生成警告：",l.警告),tt(c,s.技能字段,l.技能),A&&A.字段&&tt(c,A.字段,e||""),c}function se(e,s){var c=lt();g.race=N(e,c.槽字段.race)||"",g.job=N(e,c.槽字段.job)||"",g.life=N(e,c.槽字段.life)||"不选",g.side=N(e,c.槽字段.side)||"不选";var h=N(e,c.属性字段)||{},m=X();g.attrs=G.map(function(b,l){if(Array.isArray(s)&&s.length===G.length)return s[l];var x=h[b]==null?50:h[b];return Math.max(30,Math.min(70,x-(m[l]||0)))}),g.desire=A&&A.字段&&N(e,A.字段)||""}var H=d("root"),ce=p.querySelectorAll(".pg"),de=p.querySelectorAll(".step"),le=p.querySelectorAll(".demo button");function et(e,s,c,h){e.innerHTML="",s.forEach(function(m){var b=Array.isArray(m)?m[0]:m,l=u.createElement("button");l.type="button",l.className="chip",l.textContent=b,l.setAttribute("aria-pressed",b===c?"true":"false"),l.onclick=function(){h(b)},e.appendChild(l)})}function Mt(e){var s=j("race").filter(function(c){return c[0]===e})[0];d("race-note").textContent=e+" · "+(s?s[1]:"")}function at(){et(d("races"),j("race"),g.race,function(e){g.race=e,g.dirty=1,Mt(e),at()}),Mt(g.race)}function U(){et(d("jobs"),j("job"),g.job,function(e){g.job=e,g.dirty=1,U()}),et(d("lives"),j("life"),g.life,function(e){g.life=e,g.dirty=1,U()}),(function(){var e=j("life").map(function(s){return Array.isArray(s)?s[0]:s}).filter(function(s){return s!=="不选"&&s!==g.life});e.unshift("不选"),g.side!=="不选"&&e.indexOf(g.side)<0&&(g.side="不选"),et(d("lives2"),e,g.side,function(s){g.side=s,g.dirty=1,U()})})()}function St(){return g.attrs.reduce(function(e,s){return e+s},0)}function rt(){var e=d("attrs");e.innerHTML="",g.attrs.forEach(function(m,b){var l=u.createElement("div");l.className="ar";var x=X()[b]||0,w=Math.max(5,Math.min(95,m+x));l.innerHTML="<span>"+G[b]+'</span><span class="bar"><i style="width:'+w+'%"></i></span><span class="num"><button type="button" data-a="'+b+'" data-d="-1">−</button><b>'+m+"</b>"+(x?'<em class="adj" title="种族修正">'+(x>0?"+":"")+x+'</em><i class="fin">→'+w+"</i>":"")+'<button type="button" data-a="'+b+'" data-d="1">+</button></span>',e.appendChild(l)});var s=St(),c=s>S,h=d("pts");h.querySelector("b").textContent=s,h.setAttribute("data-over",c?"1":"0"),d("pts-warn").textContent=c?"超出 "+(s-S)+" 点":"",d("btn-save").disabled=c}function I(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function jt(){var e=d("arch-list");if(e.innerHTML="",!O){e.innerHTML='<div class="empty">还没有档案。建一份，或者直接用默认人设开始。</div>';return}var s=lt(),c=O.玩家段,h=Object.keys(s.槽字段).map(function(L){return N(c,s.槽字段[L])||""}).filter(Boolean).join(" · "),m=N(c,s.属性字段)||{},b=G.map(function(L){return m[L]}).join(" / "),l=N(c,s.技能字段)||[],x=A&&N(c,A.字段)||"",w=u.createElement("div");w.className="arch",w.innerHTML='<span class="arch-m">'+I(O.name.charAt(0))+'</span><span class="arch-t"><span class="arch-n">'+I(O.name)+'</span><span class="arch-d">'+I(h+" · "+b)+'</span><span class="arch-d">技能 '+l.length+" 项"+(x?"　「"+I(x)+"」":"")+'</span></span><span class="arch-b"><button class="mini" data-edit="1">改</button></span>',e.appendChild(w)}function $(e){e=Math.max(0,Math.min(4,e)),H.setAttribute("data-step",e),ce.forEach(function(s){s.setAttribute("data-on",+s.dataset.i===e?"1":"0")}),de.forEach(function(s){var c=+s.dataset.i;s.setAttribute("data-on",c===e?"1":"0"),s.setAttribute("data-done",c<e?"1":"0")}),le.forEach(function(s){s.setAttribute("aria-current",+s.dataset.go===e?"true":"false")}),e===2&&jt()}function Ct(e){d("who-t").textContent=e||"默认人设"}var K=null;function z(e,s){K||(K=u.createElement("div"),K.className="toast-wrap",p.appendChild(K));var c=u.createElement("div");c.className="toast",s==="err"&&c.setAttribute("data-err","1"),c.textContent=e,K.appendChild(c),requestAnimationFrame(function(){c.setAttribute("data-in","1")}),setTimeout(function(){c.removeAttribute("data-in"),setTimeout(function(){c.remove()},200)},2600)}async function pe(e){if(!(H.dataset.started==="1"||H.dataset.busy==="1")){H.dataset.busy="1";var s=(d("who-t").textContent||"").trim()||"默认人设",c=(n.起点||[]).filter(function(M){return String(M.id)===String(e)})[0]||{},h=c.标签||c.名||"",m=O&&!g.dirty?JSON.parse(JSON.stringify(O.玩家段)):_t((d("desire").value||"").trim()),b={名字:s,玩家段:m,起点:c.键||e};t.dispatchEvent(new CustomEvent("setup:payload",{detail:b,bubbles:!0})),console.log("[迷宫饭] 载荷",b);var l=Array.prototype.slice.call(H.querySelectorAll("button, input, select, .chip"));l.forEach(function(M){M.disabled=!0});var x=d("pick-tip");x.textContent="正在写入…";try{var w=null;typeof i=="function"&&(w=await i(b)),H.dataset.started="1",x.textContent="已开始";var L=d("started-box");L.hidden=!1,L.className="started-line",L.innerHTML='<span class="dot"></span>已开始 · <b>'+I(s)+"</b> · "+I(h)+(w&&w.书?'<span style="margin-left:8px;opacity:.6">'+I(w.书)+"</span>":"")+(w?"":'<span style="margin-left:auto;opacity:.6">演示态</span>'),w?(z("迷宫饭 · 变量已写入（"+w.字节数+" 字节）"),setTimeout(function(){z("迷宫饭 · 条目："+w.条目名)},240),setTimeout(function(){w.发送==="input"?z("迷宫饭 · 已填入输入框，请按发送"):w.发送==="skipped"?z("迷宫饭 · 建档消息之前已发过，跳过"):z("迷宫饭 · 建档消息已发送，等第一段")},480)):(z("迷宫饭 · 模拟写入：变量已就位"),setTimeout(function(){z("迷宫饭 · 模拟写入：条目已替换")},240),setTimeout(function(){z("迷宫饭 · 模拟写入：消息已发送")},480))}catch(M){console.error("[迷宫饭] 写入失败",M),x.textContent="写入失败，可重试",z("迷宫饭 · 写入失败："+(M&&M.message||M),"err"),H.dataset.started="",l.forEach(function(T){T.disabled=!1})}finally{H.dataset.busy="0"}}}function At(e){var s;if(s=e.target.closest("[data-go]")){$(+s.dataset.go);return}if(s=e.target.closest("[data-back]")){$(+s.dataset.back);return}if(s=e.target.closest("[data-a]")){var c=+s.dataset.a,h=+s.dataset.d,m=g.attrs[c]+h;if(m<Z[0]||m>Z[1])return;var b=St()+h;if(b>S)return;g.attrs[c]=m,g.dirty=1,rt();return}if(s=e.target.closest("[data-edit]")){var l=O;if(!l)return;se(l.玩家段,l.底值),g.name=l.name,g.desire=A&&N(l.玩家段,A.字段)||"",g.editing=1;var x=d("name");x.value=l.name,x.disabled=!0,d("desire").value=N(l.玩家段,A.字段)||"",d("name-note").textContent="建档后不可改名",d("edit-h").textContent="修改档案 · "+l.name,at(),U(),rt(),$(3);return}(s=e.target.closest(".opt"))&&pe(s.dataset.opt)}p.addEventListener("click",At);var pt=d("agree"),Lt=d("btn-next-0");pt.addEventListener("change",function(){Lt.disabled=!pt.checked,Lt.setAttribute("data-go",pt.checked?"1":"")}),d("btn-new").onclick=function(){g={race:"长身人",job:"游侠",life:"不选",side:"不选",name:"",desire:"",attrs:[50,50,50,50,50,50],editing:-1};var e=d("name");e.value="",e.disabled=!1,d("desire").value="",d("name-note").textContent="可留空 · 建档后不可改名",g.editing=-1,d("edit-h").textContent="新建档案",at(),U(),rt(),$(3)},d("btn-default").onclick=function(){O=null,Ct("默认人设"),g.editing=-1,$(4)},d("btn-save").onclick=function(){var e=(d("desire").value||"").trim(),s=g.editing>=0&&O?O.name:"",c={name:s||(d("name").value||"").trim()||"无名",底值:g.attrs.slice(0),玩家段:_t(e)};O=c,g.dirty=0,g.editing=-1,Ct(c.name),$(4)};function Pt(e){e.target&&e.target.id==="name"&&(g.name=e.target.value)}return p.addEventListener("input",Pt),at(),U(),rt(),jt(),{设定主题:yt,销毁(){if(!dt){if(dt=!0,ct.forEach(e=>clearTimeout(e)),ct=[],B&&(clearInterval(B),B=0),F){try{F.disconnect()}catch{}F=null}if(!y){try{window.removeEventListener("resize",V)}catch{}try{window.parent.removeEventListener("resize",V)}catch{}}try{p.removeEventListener("click",At)}catch{}try{p.removeEventListener("input",Pt)}catch{}p.innerHTML=""}}}}var Zt="mf-setup";function te(){return document.getElementById(Zt)}function xt(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Te(t){t.addEventListener("setup:done",function(){try{if(t.querySelector(".mf-mode-pick"))return;let a=document.createElement("div");a.className="mf-mode-pick",a.style.cssText='margin:10px 0 0;padding:10px 12px;border:1px solid #c9b998;background:#f7f1e3;color:#2f261e;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif';let o=document.createElement("span");o.textContent="建档已完成，选择接下来的阅读界面：",a.appendChild(o);let n=document.createElement("span");n.style.cssText="display:inline-flex;gap:8px;flex-wrap:wrap";let i=document.createElement("button");i.type="button",i.textContent="继续原生界面",i.style.cssText="padding:5px 11px;border:1px solid #9f8d6f;background:transparent;color:#3d3227;font:600 12.5px/1.2 sans-serif;cursor:pointer",i.addEventListener("click",function(){a.parentNode&&a.parentNode.removeChild(a)});let r=document.createElement("button");r.type="button",r.textContent="进入沉浸模式 →",r.style.cssText="padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;font:700 12.5px/1.2 sans-serif;cursor:pointer",r.addEventListener("click",function(){let f=xt();try{f.localStorage.setItem("dmk:mode","immersion")}catch{}try{if(f.__DMK_SHELL__&&typeof f.__DMK_SHELL__.进入沉浸=="function"){f.__DMK_SHELL__.进入沉浸();return}}catch{}o.textContent="已记住沉浸模式偏好；若未自动切换，请点右侧面板顶部的「沉浸」。"}),n.appendChild(i),n.appendChild(r),a.appendChild(n),t.appendChild(a)}catch(a){console.warn("[迷宫饭·向导] 挂载模式衔接条失败",a&&a.message)}})}function ze(t){try{if(!t||t.querySelector(".mf-im-tip"))return;let a=document.createElement("div");a.className="mf-im-tip",a.style.cssText='margin:0 0 10px;padding:9px 12px;border:1px solid #d8be79;background:#f9f1df;color:#352722;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;border-radius:3px';let o=document.createElement("span");o.style.cssText="flex:1 1 220px;min-width:0",o.textContent="本卡支持全屏沉浸模式（随时可点屏幕右侧悬浮锅图标 → 顶部「沉浸」切换）",a.appendChild(o);let n=document.createElement("span");n.style.cssText="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto";let i=document.createElement("button");i.type="button",i.className="mf-im-tip-go",i.textContent="切到沉浸模式 →",i.style.cssText="padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;font:700 12.5px/1.2 sans-serif;cursor:pointer;white-space:nowrap;border-radius:2px",i.addEventListener("click",function(){let f=xt();try{f.localStorage.setItem("dmk:mode","immersion")}catch{}try{if(f.__DMK_SHELL__&&typeof f.__DMK_SHELL__.进入沉浸=="function"){f.__DMK_SHELL__.进入沉浸();return}}catch{}o.textContent="已记住沉浸模式偏好；若未自动切换，请点右侧悬浮锅图标 → 顶部「沉浸」。"});let r=document.createElement("button");r.type="button",r.setAttribute("aria-label","关闭提示"),r.textContent="×",r.style.cssText="width:26px;height:26px;padding:0;border:1px solid #c8c3b1;background:transparent;color:#625349;font:15px/1 sans-serif;cursor:pointer;border-radius:2px",r.addEventListener("click",function(){a.parentNode&&a.parentNode.removeChild(a)}),n.appendChild(i),n.appendChild(r),a.appendChild(n),t.insertBefore(a,t.firstChild||null)}catch(a){console.warn("[迷宫饭·向导] 挂载顶部沉浸提示条失败",a&&a.message)}}function ee(t,a={}){if(!t)return null;a.内嵌||Te(t);let o=Kt({配置:bt,模板:qt,模板版本:gt}),n=Yt(t,{配置:bt,影子根:!!a.影子根,内嵌:!!a.内嵌,主题:a.主题||"",文档:a.文档||t.ownerDocument||document,预览:!!a.预览,写入:async i=>{let r=await o.写入(i);return t.dispatchEvent(new CustomEvent("setup:done",{detail:r,bubbles:!0})),r}});return a.内嵌||ze(t),n}function ae(){try{let t=xt();t.__DMK_SETUP_LOADER__={版本:gt,挂载:ee};try{t.dispatchEvent(new(t.Event||Event)("dmk-setup-ready"))}catch{}}catch{}}function Qt(t){ae(),ee(t,{内嵌:!1})}ae();var Xt=te();if(Xt)Qt(Xt);else{let t=0,a=setInterval(()=>{t+=1;let o=te();o?(clearInterval(a),Qt(o)):t>40&&(clearInterval(a),console.warn("[迷宫饭·向导] 首楼没有 #"+Zt+"，检查首楼正则是否生效"))},250)}export{ee as 挂载迷宫饭向导};
