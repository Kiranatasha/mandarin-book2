import { useState } from "react";
const rawBooks = [
{
    title: "Book 1",
    chapters: [
      {
        title: "Chapter 1 · Greetings",
        words: [
          { hanzi: "你", pinyin: "nǐ", english: "you (singular)" },
          { hanzi: "您", pinyin: "nín", english: "you (respectful)" },
          { hanzi: "你们", pinyin: "nǐmen", english: "you (plural)" },
          { hanzi: "我", pinyin: "wǒ", english: "I, me" },
          { hanzi: "我们", pinyin: "wǒmen", english: "we, us" },
          { hanzi: "他", pinyin: "tā", english: "he, him" },
          { hanzi: "他们", pinyin: "tāmen", english: "they (male/mixed)" },
          { hanzi: "她", pinyin: "tā", english: "she, her" },
          { hanzi: "她们", pinyin: "tāmen", english: "they (female)" },
          { hanzi: "好", pinyin: "hǎo", english: "good" },
          { hanzi: "叫", pinyin: "jiào", english: "to call" },
          { hanzi: "什么", pinyin: "shénme", english: "what" },
          { hanzi: "名字", pinyin: "míngzi", english: "name" },
          { hanzi: "贵姓", pinyin: "guìxìng", english: "surname (polite)" },
          { hanzi: "姓", pinyin: "xìng", english: "surname" },
          { hanzi: "是", pinyin: "shì", english: "to be" },
          { hanzi: "吗", pinyin: "ma", english: "question particle" },
          { hanzi: "认识", pinyin: "rènshi", english: "to know (someone)" },
          { hanzi: "很", pinyin: "hěn", english: "very" },
          { hanzi: "高兴", pinyin: "gāoxìng", english: "happy" },
          { hanzi: "漂亮", pinyin: "piàoliang", english: "beautiful" },
          { hanzi: "帅", pinyin: "shuài", english: "handsome" },
          { hanzi: "也", pinyin: "yě", english: "also" },
          { hanzi: "都", pinyin: "dōu", english: "all" },
          { hanzi: "老师", pinyin: "lǎoshī", english: "teacher" },
          { hanzi: "大家", pinyin: "dàjiā", english: "everyone" },
          { hanzi: "谢谢", pinyin: "xièxie", english: "thank you" },
          { hanzi: "和", pinyin: "hé", english: "and" }
        ],
      },

      {
        title: "Chapter 2 · Ages & Animal Signs",
        words: [
          { hanzi: "这", pinyin: "zhè", english: "this" },
          { hanzi: "那", pinyin: "nà", english: "that" },
          { hanzi: "妈", pinyin: "mā", english: "mother" },
          { hanzi: "爸", pinyin: "bà", english: "father" },
          { hanzi: "阿姨", pinyin: "āyí", english: "aunt" },
          { hanzi: "真", pinyin: "zhēn", english: "really" },
          { hanzi: "不", pinyin: "bù", english: "no, not" },
          { hanzi: "年轻", pinyin: "niánqīng", english: "young" },
          { hanzi: "多大", pinyin: "duō dà", english: "how old" },
          { hanzi: "多", pinyin: "duō", english: "how" },
          { hanzi: "大", pinyin: "dà", english: "age / big" },
          { hanzi: "岁", pinyin: "suì", english: "years (age measure)" },
          { hanzi: "年", pinyin: "nián", english: "year" },
          { hanzi: "出生", pinyin: "chūshēng", english: "to be born" },
          { hanzi: "属", pinyin: "shǔ", english: "to belong to (zodiac)" },
          { hanzi: "年纪", pinyin: "niánjì", english: "age" },
          { hanzi: "猜", pinyin: "cāi", english: "to guess" },
          { hanzi: "觉得", pinyin: "juéde", english: "to feel / think" },
          { hanzi: "左右", pinyin: "zuǒyòu", english: "about / approx." },
          { hanzi: "对", pinyin: "duì", english: "correct / yes" },
          { hanzi: "的", pinyin: "de", english: "of (particle)" },
          { hanzi: "多少", pinyin: "duōshao", english: "how many / how much" },
          { hanzi: "哪", pinyin: "nǎ", english: "which" },
          { hanzi: "一", pinyin: "yī", english: "one" },
          { hanzi: "二", pinyin: "èr", english: "two" },
          { hanzi: "三", pinyin: "sān", english: "three" },
          { hanzi: "四", pinyin: "sì", english: "four" },
          { hanzi: "五", pinyin: "wǔ", english: "five" },
          { hanzi: "六", pinyin: "liù", english: "six" },
          { hanzi: "七", pinyin: "qī", english: "seven" },
          { hanzi: "八", pinyin: "bā", english: "eight" },
          { hanzi: "九", pinyin: "jiǔ", english: "nine" },
          { hanzi: "十", pinyin: "shí", english: "ten" },
          { hanzi: "零", pinyin: "líng", english: "zero" },
          { hanzi: "百", pinyin: "bǎi", english: "hundred" },
          { hanzi: "千", pinyin: "qiān", english: "thousand" },
          { hanzi: "万", pinyin: "wàn", english: "ten thousand" },
          { hanzi: "几", pinyin: "jǐ", english: "how many (<10)" },
          { hanzi: "鼠", pinyin: "shǔ", english: "rat" },
          { hanzi: "牛", pinyin: "niú", english: "ox" },
          { hanzi: "虎", pinyin: "hǔ", english: "tiger" },
          { hanzi: "兔", pinyin: "tù", english: "rabbit" },
          { hanzi: "龙", pinyin: "lóng", english: "dragon" },
          { hanzi: "蛇", pinyin: "shé", english: "snake" },
          { hanzi: "马", pinyin: "mǎ", english: "horse" },
          { hanzi: "羊", pinyin: "yáng", english: "sheep" },
          { hanzi: "猴", pinyin: "hóu", english: "monkey" },
          { hanzi: "鸡", pinyin: "jī", english: "rooster" },
          { hanzi: "狗", pinyin: "gǒu", english: "dog" },
          { hanzi: "猪", pinyin: "zhū", english: "pig" }
        ],
      },

      {
        title: "Chapter 3 · Nationality & Hometown",
        words: [
          { hanzi: "国", pinyin: "guó", english: "country" },
          { hanzi: "国家", pinyin: "guójiā", english: "country / nation" },
          { hanzi: "人", pinyin: "rén", english: "person / people" },
          { hanzi: "呢", pinyin: "ne", english: "question particle" },
          { hanzi: "真的", pinyin: "zhēn de", english: "really" },
          { hanzi: "以为", pinyin: "yǐwéi", english: "to think (mistakenly)" },
          { hanzi: "哪儿", pinyin: "nǎr", english: "where" },
          { hanzi: "太…了", pinyin: "tài...le", english: "too..." },
          { hanzi: "邻居", pinyin: "línjū", english: "neighbor" },
          { hanzi: "城市", pinyin: "chéngshì", english: "city" },
          { hanzi: "谁", pinyin: "shéi", english: "who" },
          { hanzi: "来自", pinyin: "láizì", english: "to come from" },
          { hanzi: "家乡", pinyin: "jiāxiāng", english: "hometown" },
          { hanzi: "在", pinyin: "zài", english: "at / in / on" },
          { hanzi: "同乡", pinyin: "tóngxiāng", english: "person from same hometown" },
          { hanzi: "说", pinyin: "shuō", english: "to speak" },
          { hanzi: "语言", pinyin: "yǔyán", english: "language" },
          { hanzi: "中国", pinyin: "Zhōngguó", english: "China" },
          { hanzi: "韩国", pinyin: "Hánguó", english: "Korea" },
          { hanzi: "日本", pinyin: "Rìběn", english: "Japan" },
          { hanzi: "泰国", pinyin: "Tàiguó", english: "Thailand" },
          { hanzi: "美国", pinyin: "Měiguó", english: "USA" },
          { hanzi: "加拿大", pinyin: "Jiānádà", english: "Canada" },
          { hanzi: "墨西哥", pinyin: "Mòxīgē", english: "Mexico" },
          { hanzi: "巴西", pinyin: "Bāxī", english: "Brazil" },
          { hanzi: "英国", pinyin: "Yīngguó", english: "UK" },
          { hanzi: "法国", pinyin: "Fǎguó", english: "France" },
          { hanzi: "德国", pinyin: "Déguó", english: "Germany" },
          { hanzi: "西班牙", pinyin: "Xībānyá", english: "Spain" },
          { hanzi: "俄罗斯", pinyin: "Éluósī", english: "Russia" },
          { hanzi: "意大利", pinyin: "Yìdàlì", english: "Italy" },
          { hanzi: "埃及", pinyin: "Āijí", english: "Egypt" },
          { hanzi: "澳大利亚", pinyin: "Àodàlìyà", english: "Australia" },
          { hanzi: "北京", pinyin: "Běijīng", english: "Beijing" },
          { hanzi: "首尔", pinyin: "Shǒu'ěr", english: "Seoul" },
          { hanzi: "东京", pinyin: "Dōngjīng", english: "Tokyo" },
          { hanzi: "曼谷", pinyin: "Màngǔ", english: "Bangkok" },
          { hanzi: "华盛顿", pinyin: "Huáshèngdùn", english: "Washington" },
          { hanzi: "纽约", pinyin: "Niǔyuē", english: "New York" },
          { hanzi: "堪培拉", pinyin: "Kānpéilā", english: "Canberra" },
          { hanzi: "墨西哥城", pinyin: "Mòxīgē chéng", english: "Mexico City" },
          { hanzi: "里约热内卢", pinyin: "Lǐyuèrènèlú", english: "Rio de Janeiro" },
          { hanzi: "伦敦", pinyin: "Lúndūn", english: "London" },
          { hanzi: "巴黎", pinyin: "Bālí", english: "Paris" },
          { hanzi: "柏林", pinyin: "Bólín", english: "Berlin" },
          { hanzi: "马德里", pinyin: "Mǎdélǐ", english: "Madrid" },
          { hanzi: "莫斯科", pinyin: "Mòsīkē", english: "Moscow" },
          { hanzi: "罗马", pinyin: "Luómǎ", english: "Rome" },
          { hanzi: "开罗", pinyin: "Kāiluó", english: "Cairo" },
          { hanzi: "悉尼", pinyin: "Xīní", english: "Sydney" },
          { hanzi: "亚洲", pinyin: "Yàzhōu", english: "Asia" },
          { hanzi: "欧洲", pinyin: "Oūzhōu", english: "Europe" },
          { hanzi: "美洲", pinyin: "Měizhōu", english: "America" }
        ],
      },

      {
        title: "Chapter 4 · Person (Appearance & Personality)",
        words: [
          { hanzi: "个子", pinyin: "gèzi", english: "height" },
          { hanzi: "头发", pinyin: "tóufa", english: "hair" },
          { hanzi: "眼睛", pinyin: "yǎnjing", english: "eyes" },
          { hanzi: "鼻子", pinyin: "bízi", english: "nose" },
          { hanzi: "耳朵", pinyin: "ěrduo", english: "ears" },
          { hanzi: "嘴", pinyin: "zuǐ", english: "mouth" },
          { hanzi: "脸", pinyin: "liǎn", english: "face" },
          { hanzi: "长", pinyin: "cháng", english: "long" },
          { hanzi: "短", pinyin: "duǎn", english: "short" },
          { hanzi: "小", pinyin: "xiǎo", english: "small / little" },
          { hanzi: "聪明", pinyin: "cōngming", english: "clever" },
          { hanzi: "笨", pinyin: "bèn", english: "foolish" },
          { hanzi: "可爱", pinyin: "kě'ài", english: "cute / lovely" },
          { hanzi: "幽默", pinyin: "yōumò", english: "humorous" },
          { hanzi: "错", pinyin: "cuò", english: "wrong" },
          { hanzi: "朋友", pinyin: "péngyou", english: "friend" },
          { hanzi: "姐姐", pinyin: "jiějie", english: "elder sister" },
          { hanzi: "女朋友", pinyin: "nǚpéngyou", english: "girlfriend" },
          { hanzi: "男朋友", pinyin: "nánpéngyou", english: "boyfriend" },
          { hanzi: "有", pinyin: "yǒu", english: "to have" },
          { hanzi: "没", pinyin: "méi", english: "not have" },
          { hanzi: "怎么样", pinyin: "zěnmeyàng", english: "how about" },
          { hanzi: "又…又…", pinyin: "yòu...yòu...", english: "both...and..." },
          { hanzi: "吧", pinyin: "ba", english: "modal particle" },
          { hanzi: "哈哈", pinyin: "hāhā", english: "haha / laughter" },
          { hanzi: "孔子", pinyin: "Kǒngzǐ", english: "Confucius" }
        ],
      },

      {
        title: "Chapter 5 · Family",
        words: [
          { hanzi: "家", pinyin: "jiā", english: "home / family" },
          { hanzi: "家庭", pinyin: "jiātíng", english: "family" },
          { hanzi: "孩子", pinyin: "háizi", english: "child" },
          { hanzi: "兄弟", pinyin: "xiōngdì", english: "brothers" },
          { hanzi: "姐妹", pinyin: "jiěmèi", english: "sisters" },
          { hanzi: "哥哥", pinyin: "gēge", english: "elder brother" },
          { hanzi: "弟弟", pinyin: "dìdi", english: "younger brother" },
          { hanzi: "妹妹", pinyin: "mèimei", english: "younger sister" },
          { hanzi: "爱人", pinyin: "àiren", english: "spouse" },
          { hanzi: "学习", pinyin: "xuéxí", english: "to study" },
          { hanzi: "做", pinyin: "zuò", english: "to do" },
          { hanzi: "工作", pinyin: "gōngzuò", english: "work / job" },
          { hanzi: "大夫", pinyin: "dàifu", english: "doctor" },
          { hanzi: "经理", pinyin: "jīnglǐ", english: "manager" },
          { hanzi: "服务员", pinyin: "fúwùyuán", english: "waiter / waitress" },
          { hanzi: "工程师", pinyin: "gōngchéngshī", english: "engineer" },
          { hanzi: "警察", pinyin: "jǐngchá", english: "police" },
          { hanzi: "老板", pinyin: "lǎobǎn", english: "boss" },
          { hanzi: "律师", pinyin: "lǜshī", english: "lawyer" },
          { hanzi: "演员", pinyin: "yǎnyuán", english: "actor / actress" },
          { hanzi: "护士", pinyin: "hùshi", english: "nurse" },
          { hanzi: "职员", pinyin: "zhíyuán", english: "office worker" },
          { hanzi: "营业员", pinyin: "yíngyèyuán", english: "shop assistant" },
          { hanzi: "主妇", pinyin: "zhǔfù", english: "housewife" },
          { hanzi: "医院", pinyin: "yīyuàn", english: "hospital" },
          { hanzi: "大学", pinyin: "dàxué", english: "university" },
          { hanzi: "公司", pinyin: "gōngsī", english: "company" },
          { hanzi: "饭店", pinyin: "fàndiàn", english: "restaurant / hotel" },
          { hanzi: "超市", pinyin: "chāoshì", english: "supermarket" },
          { hanzi: "商店", pinyin: "shāngdiàn", english: "shop / store" },
          { hanzi: "商场", pinyin: "shāngchǎng", english: "department store" },
          { hanzi: "银行", pinyin: "yínháng", english: "bank" },
          { hanzi: "公园", pinyin: "gōngyuán", english: "park" },
          { hanzi: "宾馆", pinyin: "bīnguǎn", english: "hotel" },
          { hanzi: "学校", pinyin: "xuéxiào", english: "school" },
          { hanzi: "一定", pinyin: "yídìng", english: "must / definitely" },
          { hanzi: "当然", pinyin: "dāngrán", english: "of course" },
          { hanzi: "非常", pinyin: "fēicháng", english: "very" }
        ],
      },

      {
        title: "Chapter 6 · Time",
        words: [
          { hanzi: "现在", pinyin: "xiànzài", english: "now" },
          { hanzi: "时间", pinyin: "shíjiān", english: "time" },
          { hanzi: "点", pinyin: "diǎn", english: "o'clock" },
          { hanzi: "分", pinyin: "fēn", english: "minute" },
          { hanzi: "刻", pinyin: "kè", english: "quarter" },
          { hanzi: "半", pinyin: "bàn", english: "half" },
          { hanzi: "差", pinyin: "chà", english: "to be short of" },
          { hanzi: "小时", pinyin: "xiǎoshí", english: "hour" },
          { hanzi: "分钟", pinyin: "fēnzhōng", english: "minute (duration)" },
          { hanzi: "大概", pinyin: "dàgài", english: "about / approx." },
          { hanzi: "早上", pinyin: "zǎoshang", english: "morning" },
          { hanzi: "上午", pinyin: "shàngwǔ", english: "morning (formal)" },
          { hanzi: "中午", pinyin: "zhōngwǔ", english: "noon" },
          { hanzi: "下午", pinyin: "xiàwǔ", english: "afternoon" },
          { hanzi: "晚上", pinyin: "wǎnshang", english: "evening" },
          { hanzi: "夜里", pinyin: "yèlǐ", english: "night" },
          { hanzi: "起床", pinyin: "qǐ chuáng", english: "to get up" },
          { hanzi: "睡觉", pinyin: "shuì jiào", english: "to sleep" },
          { hanzi: "吃", pinyin: "chī", english: "to eat" },
          { hanzi: "早饭", pinyin: "zǎofàn", english: "breakfast" },
          { hanzi: "午饭", pinyin: "wǔfàn", english: "lunch" },
          { hanzi: "晚饭", pinyin: "wǎnfàn", english: "dinner" },
          { hanzi: "打扫", pinyin: "dǎsǎo", english: "to clean" },
          { hanzi: "洗", pinyin: "xǐ", english: "to wash" },
          { hanzi: "房间", pinyin: "fángjiān", english: "room" },
          { hanzi: "衣服", pinyin: "yīfu", english: "clothes" },
          { hanzi: "坐", pinyin: "zuò", english: "to take (transport)" },
          { hanzi: "飞机", pinyin: "fēijī", english: "airplane" },
          { hanzi: "火车", pinyin: "huǒchē", english: "train" },
          { hanzi: "机场", pinyin: "jīchǎng", english: "airport" },
          { hanzi: "从", pinyin: "cóng", english: "from" },
          { hanzi: "到", pinyin: "dào", english: "to / arrive" },
          { hanzi: "走", pinyin: "zǒu", english: "to walk / go" },
          { hanzi: "要", pinyin: "yào", english: "to need / will" },
          { hanzi: "想", pinyin: "xiǎng", english: "to want / think" },
          { hanzi: "先", pinyin: "xiān", english: "first" },
          { hanzi: "然后", pinyin: "ránhòu", english: "then" },
          { hanzi: "接", pinyin: "jiē", english: "to pick up" },
          { hanzi: "以前", pinyin: "yǐqián", english: "before" },
          { hanzi: "以后", pinyin: "yǐhòu", english: "after" }
        ],
      },

      {
        title: "Chapter 7 · Schedules & Events",
        words: [
          { hanzi: "月", pinyin: "yuè", english: "month" },
          { hanzi: "日", pinyin: "rì", english: "day (date)" },
          { hanzi: "号", pinyin: "hào", english: "day (spoken date)" },
          { hanzi: "星期", pinyin: "xīngqī", english: "week" },
          { hanzi: "星期一", pinyin: "xīngqī yī", english: "Monday" },
          { hanzi: "星期二", pinyin: "xīngqī èr", english: "Tuesday" },
          { hanzi: "星期三", pinyin: "xīngqī sān", english: "Wednesday" },
          { hanzi: "星期四", pinyin: "xīngqī sì", english: "Thursday" },
          { hanzi: "星期五", pinyin: "xīngqī wǔ", english: "Friday" },
          { hanzi: "星期六", pinyin: "xīngqī liù", english: "Saturday" },
          { hanzi: "星期天", pinyin: "xīngqī tiān", english: "Sunday" },
          { hanzi: "周末", pinyin: "zhōumò", english: "weekend" },
          { hanzi: "上个星期", pinyin: "shàng ge xīngqī", english: "last week" },
          { hanzi: "这个星期", pinyin: "zhè ge xīngqī", english: "this week" },
          { hanzi: "下个星期", pinyin: "xià ge xīngqī", english: "next week" },
          { hanzi: "上个月", pinyin: "shàng ge yuè", english: "last month" },
          { hanzi: "这个月", pinyin: "zhè ge yuè", english: "this month" },
          { hanzi: "下个月", pinyin: "xià ge yuè", english: "next month" },
          { hanzi: "前天", pinyin: "qiántiān", english: "day before yesterday" },
          { hanzi: "后天", pinyin: "hòutiān", english: "day after tomorrow" },
          { hanzi: "生日", pinyin: "shēngrì", english: "birthday" },
          { hanzi: "晚会", pinyin: "wǎnhuì", english: "party / evening event" },
          { hanzi: "圣诞节", pinyin: "Shèngdàn Jié", english: "Christmas" },
          { hanzi: "婚礼", pinyin: "hūnlǐ", english: "wedding" },
          { hanzi: "参加", pinyin: "cānjiā", english: "to attend" },
          { hanzi: "送", pinyin: "sòng", english: "to give / send" },
          { hanzi: "结婚", pinyin: "jié hūn", english: "to marry" },
          { hanzi: "蛋糕", pinyin: "dàngāo", english: "cake" },
          { hanzi: "礼物", pinyin: "lǐwù", english: "gift" },
          { hanzi: "红包", pinyin: "hóngbāo", english: "red envelope" },
          { hanzi: "时候", pinyin: "shíhou", english: "time / moment" },
          { hanzi: "事", pinyin: "shì", english: "matter / thing" },
          { hanzi: "问题", pinyin: "wèntí", english: "problem / question" }
        ],
      },

      {
        title: "Chapter 8 · Food",
        words: [
          { hanzi: "菜单", pinyin: "càidān", english: "menu" },
          { hanzi: "凉菜", pinyin: "liángcài", english: "cold dish" },
          { hanzi: "热菜", pinyin: "rècài", english: "hot dish" },
          { hanzi: "汤", pinyin: "tāng", english: "soup" },
          { hanzi: "主食", pinyin: "zhǔshí", english: "staple food" },
          { hanzi: "饮料", pinyin: "yǐnliào", english: "drink / beverage" },
          { hanzi: "米饭", pinyin: "mǐfàn", english: "rice" },
          { hanzi: "面条", pinyin: "miàntiáo", english: "noodles" },
          { hanzi: "饺子", pinyin: "jiǎozi", english: "dumplings" },
          { hanzi: "水", pinyin: "shuǐ", english: "water" },
          { hanzi: "茶", pinyin: "chá", english: "tea" },
          { hanzi: "可乐", pinyin: "kělè", english: "cola" },
          { hanzi: "点", pinyin: "diǎn", english: "to order (food)" },
          { hanzi: "来", pinyin: "lái", english: "to order / bring" },
          { hanzi: "喝", pinyin: "hē", english: "to drink" },
          { hanzi: "再", pinyin: "zài", english: "again / more" },
          { hanzi: "还是", pinyin: "háishi", english: "or" },
          { hanzi: "一点儿", pinyin: "yì diǎnr", english: "a little" },
          { hanzi: "别", pinyin: "bié", english: "don't / no" },
          { hanzi: "杯", pinyin: "bēi", english: "cup (measure word)" },
          { hanzi: "碗", pinyin: "wǎn", english: "bowl" },
          { hanzi: "盘", pinyin: "pán", english: "plate" },
          { hanzi: "瓶", pinyin: "píng", english: "bottle" },
          { hanzi: "只", pinyin: "zhī", english: "measure word (animals)" },
          { hanzi: "酸", pinyin: "suān", english: "sour" },
          { hanzi: "甜", pinyin: "tián", english: "sweet" },
          { hanzi: "苦", pinyin: "kǔ", english: "bitter" },
          { hanzi: "辣", pinyin: "là", english: "spicy" },
          { hanzi: "咸", pinyin: "xián", english: "salty" },
          { hanzi: "西红柿炒鸡蛋", pinyin: "xīhóngshì chǎo jīdàn", english: "tomato scrambled eggs" },
          { hanzi: "北京烤鸭", pinyin: "Běijīng kǎoyā", english: "Peking duck" },
          { hanzi: "拌黄瓜", pinyin: "bàn huánggua", english: "cucumber salad" },
          { hanzi: "酸辣汤", pinyin: "suānlà tāng", english: "hot & sour soup" },
          { hanzi: "宫保鸡丁", pinyin: "gōngbǎo jīdīng", english: "kung pao chicken" },
          { hanzi: "麻婆豆腐", pinyin: "mápó dòufu", english: "mapo tofu" }
        ],
      },

      {
        title: "Chapter 9 · Shopping",
        words: [
          { hanzi: "衬衣", pinyin: "chènyī", english: "shirt" },
          { hanzi: "西服", pinyin: "xīfú", english: "suit" },
          { hanzi: "T恤", pinyin: "T xù", english: "T-shirt" },
          { hanzi: "毛衣", pinyin: "máoyī", english: "sweater" },
          { hanzi: "大衣", pinyin: "dàyī", english: "coat" },
          { hanzi: "羽绒服", pinyin: "yǔróngfú", english: "down jacket" },
          { hanzi: "裤子", pinyin: "kùzi", english: "pants" },
          { hanzi: "裙子", pinyin: "qúnzi", english: "skirt" },
          { hanzi: "连衣裙", pinyin: "liányīqún", english: "dress" },
          { hanzi: "旗袍", pinyin: "qípáo", english: "cheongsam" },
          { hanzi: "试衣间", pinyin: "shìyījiān", english: "fitting room" },
          { hanzi: "钱", pinyin: "qián", english: "money" },
          { hanzi: "块", pinyin: "kuài", english: "yuan (colloquial)" },
          { hanzi: "元", pinyin: "yuán", english: "yuan (formal)" },
          { hanzi: "毛", pinyin: "máo", english: "0.1 yuan" },
          { hanzi: "角", pinyin: "jiǎo", english: "0.1 yuan (formal)" },
          { hanzi: "分", pinyin: "fēn", english: "0.01 yuan" },
          { hanzi: "件", pinyin: "jiàn", english: "measure word (clothes)" },
          { hanzi: "双", pinyin: "shuāng", english: "pair (shoes)" },
          { hanzi: "条", pinyin: "tiáo", english: "measure word (long items)" },
          { hanzi: "贵", pinyin: "guì", english: "expensive" },
          { hanzi: "便宜", pinyin: "piányi", english: "cheap" },
          { hanzi: "合适", pinyin: "héshì", english: "suitable / fit" },
          { hanzi: "质量", pinyin: "zhìliàng", english: "quality" },
          { hanzi: "样子", pinyin: "yàngzi", english: "style / appearance" },
          { hanzi: "低", pinyin: "dī", english: "low" },
          { hanzi: "有点儿", pinyin: "yǒudiǎnr", english: "a little / slightly" },
          { hanzi: "买", pinyin: "mǎi", english: "to buy" },
          { hanzi: "试", pinyin: "shì", english: "to try (on)" },
          { hanzi: "刷卡", pinyin: "shuā kǎ", english: "to pay by card" },
          { hanzi: "能", pinyin: "néng", english: "can / able to" },
          { hanzi: "一下", pinyin: "yíxià", english: "a bit / briefly" }
        ],
      },

      {
        title: "Chapter 10 · Hobbies & Sports",
        words: [
          { hanzi: "爱好", pinyin: "àihào", english: "hobby" },
          { hanzi: "唱歌", pinyin: "chàng gē", english: "to sing" },
          { hanzi: "跳舞", pinyin: "tiào wǔ", english: "to dance" },
          { hanzi: "摄影", pinyin: "shèyǐng", english: "photography" },
          { hanzi: "画画", pinyin: "huà huà", english: "to draw" },
          { hanzi: "钢琴", pinyin: "gāngqín", english: "piano" },
          { hanzi: "吉他", pinyin: "jítā", english: "guitar" },
          { hanzi: "音乐", pinyin: "yīnyuè", english: "music" },
          { hanzi: "听", pinyin: "tīng", english: "to listen" },
          { hanzi: "跑步", pinyin: "pǎo bù", english: "to run" },
          { hanzi: "游泳", pinyin: "yóuyǒng", english: "to swim" },
          { hanzi: "健身", pinyin: "jiànshēn", english: "to work out" },
          { hanzi: "踢", pinyin: "tī", english: "to play (football)" },
          { hanzi: "打", pinyin: "dǎ", english: "to play (sports)" },
          { hanzi: "爬", pinyin: "pá", english: "to climb" },
          { hanzi: "足球", pinyin: "zúqiú", english: "football" },
          { hanzi: "篮球", pinyin: "lánqiú", english: "basketball" },
          { hanzi: "网球", pinyin: "wǎngqiú", english: "tennis" },
          { hanzi: "乒乓球", pinyin: "pīngpāngqiú", english: "table tennis" },
          { hanzi: "羽毛球", pinyin: "yǔmáoqiú", english: "badminton" },
          { hanzi: "棒球", pinyin: "bàngqiú", english: "baseball" },
          { hanzi: "操场", pinyin: "cāochǎng", english: "sports field" },
          { hanzi: "足球场", pinyin: "zúqiúchǎng", english: "football field" },
          { hanzi: "篮球场", pinyin: "lánqiúchǎng", english: "basketball court" },
          { hanzi: "游泳馆", pinyin: "yóuyǒngguǎn", english: "swimming pool" },
          { hanzi: "健身房", pinyin: "jiànshēnfáng", english: "gym" },
          { hanzi: "山", pinyin: "shān", english: "mountain" },
          { hanzi: "冰", pinyin: "bīng", english: "ice" },
          { hanzi: "雪", pinyin: "xuě", english: "snow" },
          { hanzi: "运动员", pinyin: "yùndòngyuán", english: "athlete" },
          { hanzi: "明星", pinyin: "míngxīng", english: "celebrity" },
          { hanzi: "一起", pinyin: "yìqǐ", english: "together" },
          { hanzi: "正在", pinyin: "zhèngzài", english: "in progress" },
          { hanzi: "特别", pinyin: "tèbié", english: "especially" },
          { hanzi: "更", pinyin: "gèng", english: "more" },
          { hanzi: "得", pinyin: "de", english: "(complement particle)" }
        ],
      },
    ],
  },

  {
    title: "Book 2",
    chapters: [
      {
        title: "Chapter 1 · Weather & Seasons",
        words: [
          { hanzi: "天气", pinyin: "tiānqì", english: "weather" },
          { hanzi: "晴", pinyin: "qíng", english: "sunny" },
          { hanzi: "阴", pinyin: "yīn", english: "overcast" },
          { hanzi: "多云", pinyin: "duōyún", english: "cloudy" },
          { hanzi: "刮", pinyin: "guā", english: "(of wind) to blow" },
          { hanzi: "风", pinyin: "fēng", english: "wind" },
          { hanzi: "下", pinyin: "xià", english: "(of rain/snow) to fall" },
          { hanzi: "雪", pinyin: "xuě", english: "snow" },
          { hanzi: "雨", pinyin: "yǔ", english: "rain" },
          { hanzi: "季节", pinyin: "jìjié", english: "season" },
          { hanzi: "春天", pinyin: "chūntiān", english: "spring" },
          { hanzi: "夏天", pinyin: "xiàtiān", english: "summer" },
          { hanzi: "秋天", pinyin: "qiūtiān", english: "autumn" },
          { hanzi: "冬天", pinyin: "dōngtiān", english: "winter" },
          { hanzi: "冷", pinyin: "lěng", english: "cold" },
          { hanzi: "热", pinyin: "rè", english: "hot" },
          { hanzi: "暖和", pinyin: "nuǎnhuo", english: "warm" },
          { hanzi: "凉快", pinyin: "liángkuai", english: "cool" },
          { hanzi: "预报", pinyin: "yùbào", meaning: "to forecast" },
          { hanzi: "度", pinyin: "dù", meaning: "degree (temperature)" },
          { hanzi: "怎么", pinyin: "zěnme", meaning: "how" },
          { hanzi: "好像", pinyin: "hǎoxiàng", meaning: "seem, appear" },
          { hanzi: "要……了", pinyin: "yào...le", meaning: "be going to, will" },
          { hanzi: "了", pinyin: "le", meaning: "particle indicating change" },
          { hanzi: "准", pinyin: "zhǔn", meaning: "accurate, exact" },
          { hanzi: "一会儿", pinyin: "yíhuìr", meaning: "a while" },
          { hanzi: "哎呀", pinyin: "āiyā", meaning: "ah, oh" },
          { hanzi: "外面", pinyin: "wàimiàn", meaning: "outside" },
          { hanzi: "糟糕", pinyin: "zāogāo", meaning: "terrible" },
          { hanzi: "带", pinyin: "dài", meaning: "to bring, to take" },
          { hanzi: "伞", pinyin: "sǎn", meaning: "umbrella" },
          { hanzi: "就", pinyin: "jiù", meaning: "just, right away" },
          { hanzi: "快", pinyin: "kuài", meaning: "soon, quickly" }
        ],
      },

      {
        title: "Chapter 2 · Health",
        words: [
          { hanzi: "头", pinyin: "tóu", meaning: "head" },
          { hanzi: "眼睛", pinyin: "yǎnjīng", meaning: "eye" },
          { hanzi: "鼻子", pinyin: "bízi", meaning: "nose" },
          { hanzi: "耳朵", pinyin: "ěrduo", meaning: "ear" },
          { hanzi: "牙", pinyin: "yá", meaning: "tooth" },
          { hanzi: "嗓子", pinyin: "sǎngzi", meaning: "throat" },
          { hanzi: "肚子", pinyin: "dùzi", meaning: "belly" },
          { hanzi: "胳膊", pinyin: "gēbo", meaning: "arm" },
          { hanzi: "腿", pinyin: "tuǐ", meaning: "leg" },
          { hanzi: "脚", pinyin: "jiǎo", meaning: "foot" },
          { hanzi: "手", pinyin: "shǒu", meaning: "hand" },
          { hanzi: "身体", pinyin: "shēntǐ", meaning: "body" },
          { hanzi: "咳嗽", pinyin: "késou", meaning: "to cough" },
          { hanzi: "发烧", pinyin: "fā shāo", meaning: "to have a fever" },
          { hanzi: "打喷嚏", pinyin: "dǎ pēntì", meaning: "to sneeze" },
          { hanzi: "流鼻涕", pinyin: "liú bítì", meaning: "to have a runny nose" },
          { hanzi: "疼", pinyin: "téng", meaning: "painful" },
          { hanzi: "感冒", pinyin: "gǎnmào", meaning: "to catch a cold" },
          { hanzi: "着凉", pinyin: "zháo liáng", meaning: "to catch a cold (due to cold exposure)" },

          // Medical actions & places
          { hanzi: "看病", pinyin: "kàn bìng", meaning: "to see a doctor" },
          { hanzi: "医生", pinyin: "yīshēng", meaning: "doctor" },
          { hanzi: "挂号", pinyin: "guà hào", meaning: "to register (at hospital)" },
          { hanzi: "开药", pinyin: "kāi yào", meaning: "to prescribe medicine" },
          { hanzi: "药", pinyin: "yào", meaning: "medicine" },
          { hanzi: "药房", pinyin: "yàofáng", meaning: "pharmacy" },
          { hanzi: "中药", pinyin: "zhōngyào", meaning: "traditional Chinese medicine" },
          { hanzi: "西药", pinyin: "xīyào", meaning: "Western medicine" },
          { hanzi: "内科", pinyin: "nèikē", meaning: "internal medicine" },
          { hanzi: "外科", pinyin: "wàikē", meaning: "surgery" },

          // General actions / grammar / useful
          { hanzi: "开始", pinyin: "kāishǐ", meaning: "to begin" },
          { hanzi: "厉害", pinyin: "lìhai", meaning: "serious, severe" },
          { hanzi: "陪", pinyin: "péi", meaning: "to accompany" },
          { hanzi: "可是", pinyin: "kěshì", meaning: "but" },
          { hanzi: "明白", pinyin: "míngbai", meaning: "to understand; clear" },
          { hanzi: "次", pinyin: "cì", meaning: "time, occurrence (measure word)" },
          { hanzi: "片", pinyin: "piàn", meaning: "measure word for tablets" },
          { hanzi: "按时", pinyin: "ànshí", meaning: "on time, on schedule" },
          { hanzi: "休息", pinyin: "xiūxi", meaning: "to rest" },
          { hanzi: "病", pinyin: "bìng", meaning: "illness; to fall ill" },
          { hanzi: "舒服", pinyin: "shūfu", meaning: "comfortable" }
        ],
      },

      {
        title: "Chapter 3 · Study",
        words: [
          // Education system
          { hanzi: "幼儿园", pinyin: "yòu'éryuán", meaning: "kindergarten" },
          { hanzi: "小学", pinyin: "xiǎoxué", meaning: "primary school" },
          { hanzi: "初中", pinyin: "chūzhōng", meaning: "junior middle school" },
          { hanzi: "高中", pinyin: "gāozhōng", meaning: "senior middle school" },
          { hanzi: "大学", pinyin: "dàxué", meaning: "university, college" },

          // Academic structure
          { hanzi: "学院", pinyin: "xuéyuàn", meaning: "college, institute" },
          { hanzi: "系", pinyin: "xì", meaning: "department" },
          { hanzi: "年级", pinyin: "niánjí", meaning: "grade, year" },
          { hanzi: "班", pinyin: "bān", meaning: "class" },
          { hanzi: "专业", pinyin: "zhuānyè", meaning: "major, specialty" },

          // Subjects
          { hanzi: "语言", pinyin: "yǔyán", meaning: "language" },
          { hanzi: "汉语", pinyin: "Hànyǔ", meaning: "Chinese language" },
          { hanzi: "英语", pinyin: "Yīngyǔ", meaning: "English language" },
          { hanzi: "西班牙语", pinyin: "Xībānyáyǔ", meaning: "Spanish language" },

          { hanzi: "法律", pinyin: "fǎlǜ", meaning: "law" },
          { hanzi: "国际贸易", pinyin: "guójì màoyì", meaning: "international trade" },
          { hanzi: "新闻", pinyin: "xīnwén", meaning: "journalism" },
          { hanzi: "医学", pinyin: "yīxué", meaning: "medical science" },
          { hanzi: "计算机", pinyin: "jìsuànjī", meaning: "computer science" },
          { hanzi: "历史", pinyin: "lìshǐ", meaning: "history" },
          { hanzi: "音乐", pinyin: "yīnyuè", meaning: "music" },
          { hanzi: "设计", pinyin: "shèjì", meaning: "design" },
          { hanzi: "经济管理", pinyin: "jīngjì guǎnlǐ", meaning: "economic management" },

          // Study activities
          { hanzi: "上课", pinyin: "shàng kè", meaning: "to attend class" },
          { hanzi: "下课", pinyin: "xià kè", meaning: "to finish class" },
          { hanzi: "作业", pinyin: "zuòyè", meaning: "homework" },
          { hanzi: "复习", pinyin: "fùxí", meaning: "to review" },
          { hanzi: "预习", pinyin: "yùxí", meaning: "to preview" },
          { hanzi: "练习", pinyin: "liànxí", meaning: "to practice; exercise" },
          { hanzi: "听写", pinyin: "tīngxiě", meaning: "to dictate" },

          // Language skills
          { hanzi: "听力", pinyin: "tīnglì", meaning: "listening (course)" },
          { hanzi: "口语", pinyin: "kǒuyǔ", meaning: "speaking (course)" },
          { hanzi: "阅读", pinyin: "yuèdú", meaning: "reading (course)" },
          { hanzi: "写作", pinyin: "xiězuò", meaning: "writing (course)" },
          { hanzi: "翻译", pinyin: "fānyì", meaning: "translation" },

          // Basic verbs
          { hanzi: "听", pinyin: "tīng", meaning: "to listen" },
          { hanzi: "说", pinyin: "shuō", meaning: "to speak" },
          { hanzi: "读", pinyin: "dú", meaning: "to read" },
          { hanzi: "写", pinyin: "xiě", meaning: "to write" },
          { hanzi: "译", pinyin: "yì", meaning: "to translate" },

          // Exams
          { hanzi: "考试", pinyin: "kǎoshì", meaning: "exam; to take an exam" },
          { hanzi: "口试", pinyin: "kǒushì", meaning: "oral exam" },
          { hanzi: "笔试", pinyin: "bǐshì", meaning: "written exam" },
          { hanzi: "面试", pinyin: "miànshì", meaning: "interview" },

          // Extra useful vocab
          { hanzi: "文章", pinyin: "wénzhāng", meaning: "article, essay" },
          { hanzi: "周末", pinyin: "zhōumò", meaning: "weekend" },
          { hanzi: "常常", pinyin: "chángcháng", meaning: "often" },
          { hanzi: "有时候", pinyin: "yǒu shíhou", meaning: "sometimes" },
          { hanzi: "流利", pinyin: "liúlì", meaning: "fluent" },
          { hanzi: "比", pinyin: "bǐ", meaning: "than (comparison)" },
          { hanzi: "毕业", pinyin: "bìyè", meaning: "to graduate" },
          { hanzi: "才", pinyin: "cái", meaning: "only then; just" },
          { hanzi: "看来", pinyin: "kànlái", meaning: "it seems" },
          { hanzi: "电话", pinyin: "diànhuà", meaning: "phone" },
          { hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "to make a call" },
          { hanzi: "努力", pinyin: "nǔlì", meaning: "hardworking; to strive" },
          { hanzi: "还", pinyin: "hái", meaning: "still; also" }
        ],
      },

      {
        title: "Chapter 4 · Asking for Directions",
        words: [
          // Directions
          { hanzi: "左", pinyin: "zuǒ", meaning: "left" },
          { hanzi: "右", pinyin: "yòu", meaning: "right" },
          { hanzi: "东", pinyin: "dōng", meaning: "east" },
          { hanzi: "西", pinyin: "xī", meaning: "west" },
          { hanzi: "南", pinyin: "nán", meaning: "south" },
          { hanzi: "北", pinyin: "běi", meaning: "north" },

          // Movement & position
          { hanzi: "往", pinyin: "wǎng", meaning: "towards" },
          { hanzi: "前", pinyin: "qián", meaning: "front" },
          { hanzi: "一直", pinyin: "yìzhí", meaning: "straight" },
          { hanzi: "近", pinyin: "jìn", meaning: "near" },
          { hanzi: "远", pinyin: "yuǎn", meaning: "far" },

          // Actions
          { hanzi: "问路", pinyin: "wèn lù", meaning: "to ask for directions" },
          { hanzi: "找", pinyin: "zhǎo", meaning: "to look for" },
          { hanzi: "找到", pinyin: "zhǎodào", meaning: "to find" },
          { hanzi: "走", pinyin: "zǒu", meaning: "to walk" },
          { hanzi: "走路", pinyin: "zǒu lù", meaning: "to walk (on foot)" },
          { hanzi: "拐", pinyin: "guǎi", meaning: "to turn" },
          { hanzi: "调头", pinyin: "diào tóu", meaning: "to turn around" },
          { hanzi: "离", pinyin: "lí", meaning: "away from" },

          // Places
          { hanzi: "路", pinyin: "lù", meaning: "road" },
          { hanzi: "十字路口", pinyin: "shízì lùkǒu", meaning: "crossroad" },
          { hanzi: "丁字路口", pinyin: "dīngzì lùkǒu", meaning: "T-junction" },
          { hanzi: "门口", pinyin: "ménkǒu", meaning: "entrance, doorway" },
          { hanzi: "门", pinyin: "mén", meaning: "door, gate" },

          // Buildings & locations
          { hanzi: "学校", pinyin: "xuéxiào", meaning: "school" },
          { hanzi: "银行", pinyin: "yínháng", meaning: "bank" },
          { hanzi: "邮局", pinyin: "yóujú", meaning: "post office" },
          { hanzi: "超市", pinyin: "chāoshì", meaning: "supermarket" },
          { hanzi: "书店", pinyin: "shūdiàn", meaning: "bookstore" },
          { hanzi: "医院", pinyin: "yīyuàn", meaning: "hospital" },
          { hanzi: "咖啡厅", pinyin: "kāfēitīng", meaning: "café" },
          { hanzi: "饭馆", pinyin: "fànguǎn", meaning: "restaurant" },
          { hanzi: "酒吧", pinyin: "jiǔbā", meaning: "bar" },
          { hanzi: "体育馆", pinyin: "tǐyùguǎn", meaning: "gymnasium" },
          { hanzi: "大使馆", pinyin: "dàshǐguǎn", meaning: "embassy" },

          // Transport places
          { hanzi: "地铁站", pinyin: "dìtiězhàn", meaning: "metro station" },
          { hanzi: "火车站", pinyin: "huǒchēzhàn", meaning: "railway station" },
          { hanzi: "飞机场", pinyin: "fēijīchǎng", meaning: "airport" },

          // Vehicles
          { hanzi: "地铁", pinyin: "dìtiě", meaning: "subway" },
          { hanzi: "公共汽车", pinyin: "gōnggòng qìchē", meaning: "bus" },
          { hanzi: "自行车", pinyin: "zìxíngchē", meaning: "bicycle" },
          { hanzi: "出租车", pinyin: "chūzūchē", meaning: "taxi" },
          { hanzi: "私家车", pinyin: "sījiāchē", meaning: "private car" },
          { hanzi: "火车", pinyin: "huǒchē", meaning: "train" },
          { hanzi: "飞机", pinyin: "fēijī", meaning: "airplane" },
          { hanzi: "轮船", pinyin: "lúnchuán", meaning: "ship" },

          // Misc useful
          { hanzi: "红绿灯", pinyin: "hónglǜdēng", meaning: "traffic light" },
          { hanzi: "半天", pinyin: "bàntiān", meaning: "a long time" },
          { hanzi: "不用", pinyin: "búyòng", meaning: "need not" },
          { hanzi: "还是", pinyin: "háishi", meaning: "had better; or" },
          { hanzi: "自己", pinyin: "zìjǐ", meaning: "oneself" },
          { hanzi: "第", pinyin: "dì", meaning: "ordinal number marker" },
          { hanzi: "那", pinyin: "nà", meaning: "then; in that case" },
          { hanzi: "怎么办", pinyin: "zěnme bàn", meaning: "what to do" }
        ],
      },

      {
        title: "Chapter 5 · Watching a Sports Game",
        words: [
          // Sports
          { hanzi: "羽毛球", pinyin: "yǔmáoqiú", meaning: "badminton" },
          { hanzi: "排球", pinyin: "páiqiú", meaning: "volleyball" },
          { hanzi: "网球", pinyin: "wǎngqiú", meaning: "tennis" },
          { hanzi: "篮球", pinyin: "lánqiú", meaning: "basketball" },
          { hanzi: "乒乓球", pinyin: "pīngpāngqiú", meaning: "table tennis" },
          { hanzi: "足球", pinyin: "zúqiú", meaning: "football (soccer)" },
          { hanzi: "棒球", pinyin: "bàngqiú", meaning: "baseball" },
          { hanzi: "橄榄球", pinyin: "gǎnlǎnqiú", meaning: "rugby; American football" },

          // Events
          { hanzi: "奥运会", pinyin: "Àoyùnhuì", meaning: "Olympic Games" },
          { hanzi: "世界杯", pinyin: "Shìjièbēi", meaning: "World Cup" },
          { hanzi: "比赛", pinyin: "bǐsài", meaning: "match; competition" },

          // Match context
          { hanzi: "队", pinyin: "duì", meaning: "team" },
          { hanzi: "对", pinyin: "duì", meaning: "versus" },
          { hanzi: "比分", pinyin: "bǐfēn", meaning: "score" },
          { hanzi: "赢", pinyin: "yíng", meaning: "to win" },
          { hanzi: "输", pinyin: "shū", meaning: "to lose" },
          { hanzi: "进球", pinyin: "jìn qiú", meaning: "to score (a goal)" },
          { hanzi: "点球", pinyin: "diǎnqiú", meaning: "penalty kick" },

          // People
          { hanzi: "队员", pinyin: "duìyuán", meaning: "team member" },
          { hanzi: "球星", pinyin: "qiúxīng", meaning: "sports star" },
          { hanzi: "教练", pinyin: "jiàoliàn", meaning: "coach" },
          { hanzi: "裁判", pinyin: "cáipàn", meaning: "referee" },
          { hanzi: "观众", pinyin: "guānzhòng", meaning: "audience" },
          { hanzi: "拉拉队", pinyin: "lālāduì", meaning: "cheering squad" },

          // Actions & reactions
          { hanzi: "欢呼", pinyin: "huānhū", meaning: "to cheer" },
          { hanzi: "加油", pinyin: "jiā yóu", meaning: "to cheer on; to encourage" },

          // Descriptions
          { hanzi: "精彩", pinyin: "jīngcǎi", meaning: "wonderful, exciting" },
          { hanzi: "激烈", pinyin: "jīliè", meaning: "intense, fierce" },
          { hanzi: "紧张", pinyin: "jǐnzhāng", meaning: "tense, nervous" },

          // Media
          { hanzi: "直播", pinyin: "zhíbō", meaning: "live broadcast" },
          { hanzi: "重播", pinyin: "chóngbō", meaning: "replay; rebroadcast" },

          // Extra vocab
          { hanzi: "别提了", pinyin: "bié tí le", meaning: "don’t mention it" },
          { hanzi: "别", pinyin: "bié", meaning: "don’t; not" },
          { hanzi: "一边……一边……", pinyin: "yìbiān... yìbiān...", meaning: "while... at the same time..." },
          { hanzi: "啤酒", pinyin: "píjiǔ", meaning: "beer" },
          { hanzi: "醉", pinyin: "zuì", meaning: "drunk" },
          { hanzi: "进", pinyin: "jìn", meaning: "to enter; to score" },
          { hanzi: "球", pinyin: "qiú", meaning: "ball" },
          { hanzi: "可惜", pinyin: "kěxī", meaning: "what a pity" },
          { hanzi: "只", pinyin: "zhǐ", meaning: "only; merely" },
          { hanzi: "对了", pinyin: "duì le", meaning: "by the way" },
          { hanzi: "等", pinyin: "děng", meaning: "to wait" },
          { hanzi: "完", pinyin: "wán", meaning: "to finish" }
        ],
      },

      {
        title: "Chapter 6 · Travel",
        words: [
          // Core verbs
          { hanzi: "旅游", pinyin: "lǚyóu", meaning: "to travel" },
          { hanzi: "旅行", pinyin: "lǚxíng", meaning: "to travel; to go on a trip" },

          // Travel logistics
          { hanzi: "导游", pinyin: "dǎoyóu", meaning: "tour guide" },
          { hanzi: "旅行社", pinyin: "lǚxíngshè", meaning: "travel agency" },
          { hanzi: "护照", pinyin: "hùzhào", meaning: "passport" },
          { hanzi: "票", pinyin: "piào", meaning: "ticket" },

          // Places & experiences
          { hanzi: "名胜古迹", pinyin: "míngshèng gǔjì", meaning: "scenic spots; historical sites" },
          { hanzi: "地方", pinyin: "dìfang", meaning: "place" },
          { hanzi: "特色", pinyin: "tèsè", meaning: "characteristic; special feature" },

          // Local culture / products
          { hanzi: "特产", pinyin: "tèchǎn", meaning: "local specialty product" },
          { hanzi: "小吃", pinyin: "xiǎochī", meaning: "snack; street food" },
          { hanzi: "丝绸", pinyin: "sīchóu", meaning: "silk" },
          { hanzi: "茶叶", pinyin: "cháyè", meaning: "tea leaves" },
          { hanzi: "玉", pinyin: "yù", meaning: "jade" },
          { hanzi: "面人儿", pinyin: "miànrénr", meaning: "dough figurine" },

          // Descriptions / usefulness
          { hanzi: "好玩儿", pinyin: "hǎowánr", meaning: "fun; interesting" },
          { hanzi: "机会", pinyin: "jīhuì", meaning: "opportunity" },

          // Grammar / function words
          { hanzi: "等于", pinyin: "děngyú", meaning: "to equal; to be equivalent to" },
          { hanzi: "请", pinyin: "qǐng", meaning: "to invite; please" },
          { hanzi: "当", pinyin: "dāng", meaning: "to serve as; to act as" },
          { hanzi: "过", pinyin: "guo", meaning: "(experience particle)" },
          { hanzi: "除了……(以外)", pinyin: "chúle...(yǐwài)", meaning: "except; besides" },

          // Cities & regions
          { hanzi: "北京", pinyin: "Běijīng", meaning: "Beijing" },
          { hanzi: "西安", pinyin: "Xī'ān", meaning: "Xi'an" },
          { hanzi: "上海", pinyin: "Shànghǎi", meaning: "Shanghai" },
          { hanzi: "杭州", pinyin: "Hángzhōu", meaning: "Hangzhou" },
          { hanzi: "新疆", pinyin: "Xīnjiāng", meaning: "Xinjiang" },
          { hanzi: "西藏", pinyin: "Xīzàng", meaning: "Tibet" },
          { hanzi: "内蒙古", pinyin: "Nèiměnggǔ", meaning: "Inner Mongolia" },
          { hanzi: "云南", pinyin: "Yúnnán", meaning: "Yunnan" },
          { hanzi: "河南", pinyin: "Hénán", meaning: "Henan" },

          // Famous places (deduplicated)
          { hanzi: "天安门", pinyin: "Tiān'ānmén", meaning: "Tiananmen Square" },
          { hanzi: "长城", pinyin: "Chángchéng", meaning: "Great Wall" },
          { hanzi: "故宫", pinyin: "Gùgōng", meaning: "Forbidden City" },
          { hanzi: "鸟巢", pinyin: "Niǎocháo", meaning: "Bird’s Nest Stadium" },
          { hanzi: "兵马俑", pinyin: "Bīngmǎyǒng", meaning: "Terracotta Warriors" },
          { hanzi: "华清池", pinyin: "Huáqīngchí", meaning: "Huaqing Pool" },
          { hanzi: "大雁塔", pinyin: "Dàyàntǎ", meaning: "Wild Goose Pagoda" },
          { hanzi: "古城墙", pinyin: "Gǔ Chéngqiáng", meaning: "Ancient City Wall" },
          { hanzi: "西湖", pinyin: "Xīhú", meaning: "West Lake" },
          { hanzi: "葡萄沟", pinyin: "Pútáogōu", meaning: "Grape Valley" },
          { hanzi: "布达拉宫", pinyin: "Bùdálāgōng", meaning: "Potala Palace" },
          { hanzi: "草原", pinyin: "cǎoyuán", meaning: "grassland" },
          { hanzi: "石林", pinyin: "Shílín", meaning: "Stone Forest" },
          { hanzi: "少林寺", pinyin: "Shàolínsì", meaning: "Shaolin Temple" }
        ],
      },

      {
        title: "Chapter 7 · Transportation",
        words: [
          // Transport types
          { hanzi: "飞机", pinyin: "fēijī", meaning: "airplane" },
          { hanzi: "火车", pinyin: "huǒchē", meaning: "train" },
          { hanzi: "船", pinyin: "chuán", meaning: "ship; boat" },
          { hanzi: "出租车", pinyin: "chūzūchē", meaning: "taxi" },
          { hanzi: "公共汽车", pinyin: "gōnggòng qìchē", meaning: "bus" },
          { hanzi: "长途汽车", pinyin: "chángtú qìchē", meaning: "coach; long-distance bus" },
          { hanzi: "地铁", pinyin: "dìtiě", meaning: "subway; metro" },
          { hanzi: "自行车", pinyin: "zìxíngchē", meaning: "bicycle" },
          { hanzi: "私家车", pinyin: "sījiāchē", meaning: "private car" },
          { hanzi: "摩托车", pinyin: "mótuōchē", meaning: "motorcycle" },

          // Locations
          { hanzi: "机场", pinyin: "jīchǎng", meaning: "airport" },
          { hanzi: "火车站", pinyin: "huǒchē zhàn", meaning: "train station" },
          { hanzi: "地铁站", pinyin: "dìtiě zhàn", meaning: "metro station" },
          { hanzi: "公共汽车站", pinyin: "gōnggòng qìchē zhàn", meaning: "bus stop" },
          { hanzi: "站", pinyin: "zhàn", meaning: "station" },

          // Tickets & travel
          { hanzi: "机票", pinyin: "jīpiào", meaning: "plane ticket" },
          { hanzi: "火车票", pinyin: "huǒchē piào", meaning: "train ticket" },
          { hanzi: "车票", pinyin: "chēpiào", meaning: "ticket (general)" },
          { hanzi: "登机牌", pinyin: "dēngjī pái", meaning: "boarding pass" },
          { hanzi: "航班", pinyin: "hángbān", meaning: "flight number" },

          // Travel process
          { hanzi: "登机", pinyin: "dēngjī", meaning: "to board a plane" },
          { hanzi: "托运行李", pinyin: "tuōyùn xíngli", meaning: "to check luggage" },
          { hanzi: "乘客", pinyin: "chéngkè", meaning: "passenger" },

          // Route & movement
          { hanzi: "路", pinyin: "lù", meaning: "road; route" },
          { hanzi: "线", pinyin: "xiàn", meaning: "line (transport line)" },
          { hanzi: "换乘", pinyin: "huànchéng", meaning: "to transfer (transport)" },
          { hanzi: "调头", pinyin: "diào tóu", meaning: "to turn around" },
          { hanzi: "停", pinyin: "tíng", meaning: "to stop" },
          { hanzi: "下车", pinyin: "xià chē", meaning: "to get off (vehicle)" },

          // Traffic & road
          { hanzi: "堵车", pinyin: "dǔchē", meaning: "traffic jam" },
          { hanzi: "红绿灯", pinyin: "hónglǜdēng", meaning: "traffic light" },
          { hanzi: "路牌", pinyin: "lùpái", meaning: "road sign" },

          // Trip types
          { hanzi: "往返", pinyin: "wǎngfǎn", meaning: "round trip" },
          { hanzi: "单程", pinyin: "dānchéng", meaning: "one-way" },

          // Places & people
          { hanzi: "宾馆", pinyin: "bīnguǎn", meaning: "hotel" },
          { hanzi: "师傅", pinyin: "shīfu", meaning: "driver; master" },

          // Useful verbs
          { hanzi: "订", pinyin: "dìng", meaning: "to book; reserve" },
          { hanzi: "打算", pinyin: "dǎsuàn", meaning: "to plan" },
          { hanzi: "估计", pinyin: "gūjì", meaning: "to estimate" },

          // Modal / structure
          { hanzi: "得", pinyin: "děi", meaning: "must; have to" },
          { hanzi: "应该", pinyin: "yīnggāi", meaning: "should" },
          { hanzi: "了", pinyin: "le", meaning: "(particle for change/completion)" },

          // Descriptions
          { hanzi: "方便", pinyin: "fāngbiàn", meaning: "convenient" },
          { hanzi: "早", pinyin: "zǎo", meaning: "early" },

          // Social / conversational
          { hanzi: "不好意思", pinyin: "bù hǎoyìsi", meaning: "sorry; excuse me" },
          { hanzi: "麻烦", pinyin: "máfan", meaning: "trouble; to bother" },

          // Misc useful
          { hanzi: "至少", pinyin: "zhìshǎo", meaning: "at least" },
          { hanzi: "给", pinyin: "gěi", meaning: "for; to give" },
          { hanzi: "一下儿", pinyin: "yíxiàr", meaning: "a little; briefly" },
          { hanzi: "厕所", pinyin: "cèsuǒ", meaning: "toilet" },
          { hanzi: "玩儿", pinyin: "wánr", meaning: "to play" }
        ],
      },

      {
        title: "Chapter 8 · Checking in to a Hotel",
        words: [
          // Core
          { hanzi: "酒店", pinyin: "jiǔdiàn", meaning: "hotel" },
          { hanzi: "前台", pinyin: "qiántái", meaning: "front desk; reception" },

          // Room types
          { hanzi: "房间", pinyin: "fángjiān", meaning: "room" },
          { hanzi: "单人间", pinyin: "dān rén jiān", meaning: "single room" },
          { hanzi: "双人间", pinyin: "shuāng rén jiān", meaning: "double room" },

          // Check-in / out
          { hanzi: "入住", pinyin: "rùzhù", meaning: "to check in" },
          { hanzi: "退房", pinyin: "tuì fáng", meaning: "to check out" },
          { hanzi: "预订", pinyin: "yùdìng", meaning: "to reserve; book in advance" },

          // Facilities & items
          { hanzi: "空调", pinyin: "kōngtiáo", meaning: "air conditioner" },
          { hanzi: "电视", pinyin: "diànshì", meaning: "television" },
          { hanzi: "被子", pinyin: "bèizi", meaning: "quilt" },
          { hanzi: "枕头", pinyin: "zhěntou", meaning: "pillow" },
          { hanzi: "拖鞋", pinyin: "tuōxié", meaning: "slippers" },
          { hanzi: "牙具", pinyin: "yájù", meaning: "toiletries (tooth set)" },
          { hanzi: "洗发水", pinyin: "xǐfàshuǐ", meaning: "shampoo" },
          { hanzi: "浴液", pinyin: "yùyè", meaning: "shower gel" },
          { hanzi: "吹风机", pinyin: "chuīfēngjī", meaning: "hair dryer" },
          { hanzi: "卫生纸", pinyin: "wèishēngzhǐ", meaning: "toilet paper" },

          // Room / hotel related
          { hanzi: "房卡", pinyin: "fángkǎ", meaning: "room card" },
          { hanzi: "柜子", pinyin: "guìzi", meaning: "cabinet" },
          { hanzi: "网线", pinyin: "wǎngxiàn", meaning: "network cable" },
          { hanzi: "层", pinyin: "céng", meaning: "floor" },

          // Services
          { hanzi: "客房服务", pinyin: "kèfáng fúwù", meaning: "room service" },
          { hanzi: "送餐", pinyin: "sòng cān", meaning: "food delivery" },
          { hanzi: "叫早", pinyin: "jiào zǎo", meaning: "wake-up call" },
          { hanzi: "洗衣服", pinyin: "xǐ yīfu", meaning: "laundry" },
          { hanzi: "打扫房间", pinyin: "dǎsǎo fángjiān", meaning: "room cleaning" },
          { hanzi: "请勿打扰", pinyin: "qǐng wù dǎrǎo", meaning: "do not disturb" },

          // Other places
          { hanzi: "餐厅", pinyin: "cāntīng", meaning: "restaurant" },

          // Payment
          { hanzi: "现金", pinyin: "xiànjīn", meaning: "cash" },
          { hanzi: "信用卡", pinyin: "xìnyòngkǎ", meaning: "credit card" },

          // Actions / process
          { hanzi: "办理", pinyin: "bànlǐ", meaning: "to handle; to process" },
          { hanzi: "填", pinyin: "tián", meaning: "to fill (a form)" },
          { hanzi: "查", pinyin: "chá", meaning: "to check" },
          { hanzi: "登记卡", pinyin: "dēngjì kǎ", meaning: "registration card" },
          { hanzi: "手续", pinyin: "shǒuxù", meaning: "procedure; formalities" },

          // Useful words
          { hanzi: "可以", pinyin: "kěyǐ", meaning: "can; may" },
          { hanzi: "放", pinyin: "fàng", meaning: "to put" },
          { hanzi: "祝", pinyin: "zhù", meaning: "to wish" },
          { hanzi: "愉快", pinyin: "yúkuài", meaning: "pleasant; happy" },
          { hanzi: "把", pinyin: "bǎ", meaning: "(object-marking particle)" },
          { hanzi: "成", pinyin: "chéng", meaning: "to become; to turn into" }
        ],
      },

      {
        title: "Chapter 9 · Cooking Chinese Food",
        words: [
          // Core
          { hanzi: "做菜", pinyin: "zuò cài", meaning: "to cook (dishes)" },

          // Cooking methods
          { hanzi: "炒", pinyin: "chǎo", meaning: "to stir-fry" },
          { hanzi: "煎", pinyin: "jiān", meaning: "to fry" },
          { hanzi: "炸", pinyin: "zhá", meaning: "to deep-fry" },
          { hanzi: "煮", pinyin: "zhǔ", meaning: "to boil" },
          { hanzi: "蒸", pinyin: "zhēng", meaning: "to steam" },
          { hanzi: "炖", pinyin: "dùn", meaning: "to stew" },
          { hanzi: "烤", pinyin: "kǎo", meaning: "to roast" },

          // Ingredients
          { hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "egg" },
          { hanzi: "鱼", pinyin: "yú", meaning: "fish" },
          { hanzi: "虾", pinyin: "xiā", meaning: "shrimp" },
          { hanzi: "鸡", pinyin: "jī", meaning: "chicken" },
          { hanzi: "牛肉", pinyin: "niúròu", meaning: "beef" },
          { hanzi: "猪肉", pinyin: "zhūròu", meaning: "pork" },

          // Seasonings
          { hanzi: "酱油", pinyin: "jiàngyóu", meaning: "soy sauce" },
          { hanzi: "醋", pinyin: "cù", meaning: "vinegar" },
          { hanzi: "盐", pinyin: "yán", meaning: "salt" },
          { hanzi: "糖", pinyin: "táng", meaning: "sugar" },
          { hanzi: "辣椒", pinyin: "làjiāo", meaning: "chili; hot pepper" },
          { hanzi: "胡椒粉", pinyin: "hújiāo fěn", meaning: "pepper powder" },
          { hanzi: "油", pinyin: "yóu", meaning: "oil" },
          { hanzi: "沙拉酱", pinyin: "shālā jiàng", meaning: "salad dressing" },
          { hanzi: "芥末", pinyin: "jièmò", meaning: "mustard" },
          { hanzi: "咖喱", pinyin: "gālí", meaning: "curry" },

          // Other ingredients
          { hanzi: "奶酪", pinyin: "nǎilào", meaning: "cheese" },
          { hanzi: "葱", pinyin: "cōng", meaning: "green onion" },
          { hanzi: "姜", pinyin: "jiāng", meaning: "ginger" },
          { hanzi: "蒜", pinyin: "suàn", meaning: "garlic" },
          { hanzi: "白菜", pinyin: "báicài", meaning: "Chinese cabbage" },
          { hanzi: "香肠", pinyin: "xiāngcháng", meaning: "sausage" },

          // Utensils
          { hanzi: "锅", pinyin: "guō", meaning: "pot" },
          { hanzi: "碗", pinyin: "wǎn", meaning: "bowl" },
          { hanzi: "盘子", pinyin: "pánzi", meaning: "plate" },
          { hanzi: "刀", pinyin: "dāo", meaning: "knife" },
          { hanzi: "勺子", pinyin: "sháozi", meaning: "spoon" },
          { hanzi: "筷子", pinyin: "kuàizi", meaning: "chopsticks" },
          { hanzi: "微波炉", pinyin: "wēibōlú", meaning: "microwave" },
          { hanzi: "烤箱", pinyin: "kǎoxiāng", meaning: "oven" },
          { hanzi: "菜板", pinyin: "càibǎn", meaning: "cutting board" },

          // Cooking actions
          { hanzi: "拌", pinyin: "bàn", meaning: "to mix" },
          { hanzi: "切", pinyin: "qiē", meaning: "to cut; slice" },
          { hanzi: "倒", pinyin: "dào", meaning: "to pour" },
          { hanzi: "加热", pinyin: "jiārè", meaning: "to heat" },
          { hanzi: "准备", pinyin: "zhǔnbèi", meaning: "to prepare" },
          { hanzi: "帮", pinyin: "bāng", meaning: "to help" },

          // Useful verbs
          { hanzi: "拿", pinyin: "ná", meaning: "to take; hold" },
          { hanzi: "端", pinyin: "duān", meaning: "to carry (with hands)" },
          { hanzi: "盛", pinyin: "chéng", meaning: "to serve; ladle" },

          // Directional complements (VERY useful)
          { hanzi: "上来", pinyin: "shànglái", meaning: "to come up" },
          { hanzi: "上去", pinyin: "shàngqù", meaning: "to go up" },
          { hanzi: "下来", pinyin: "xiàlái", meaning: "to come down" },
          { hanzi: "下去", pinyin: "xiàqù", meaning: "to go down" },
          { hanzi: "出来", pinyin: "chūlái", meaning: "to come out" },
          { hanzi: "出去", pinyin: "chūqù", meaning: "to go out" },
          { hanzi: "进来", pinyin: "jìnlái", meaning: "to come in" },
          { hanzi: "进去", pinyin: "jìnqù", meaning: "to go in" },
          { hanzi: "回来", pinyin: "huílái", meaning: "to come back" },
          { hanzi: "回去", pinyin: "huíqù", meaning: "to go back" },

          // Extra useful
          { hanzi: "问题", pinyin: "wèntí", meaning: "question; problem" },
          { hanzi: "行", pinyin: "xíng", meaning: "okay; capable" },
          { hanzi: "步", pinyin: "bù", meaning: "step" }
        ],
      },

      {
        title: "Chapter 10 · Making an Appointment",
        words: [
          // Core
          { hanzi: "约会", pinyin: "yuēhuì", meaning: "date; appointment" },
          { hanzi: "见面", pinyin: "jiàn miàn", meaning: "to meet" },
          { hanzi: "约定", pinyin: "yuēdìng", meaning: "appointment; to arrange" },

          // Actions
          { hanzi: "穿", pinyin: "chuān", meaning: "to wear (clothes)" },
          { hanzi: "戴", pinyin: "dài", meaning: "to wear (accessories)" },
          { hanzi: "系", pinyin: "jì", meaning: "to tie" },
          { hanzi: "站", pinyin: "zhàn", meaning: "to stand" },
          { hanzi: "靠", pinyin: "kào", meaning: "to lean on" },
          { hanzi: "握", pinyin: "wò", meaning: "to hold" },
          { hanzi: "捧", pinyin: "pěng", meaning: "to hold with both hands" },
          { hanzi: "拿", pinyin: "ná", meaning: "to take; hold" },
          { hanzi: "举", pinyin: "jǔ", meaning: "to raise" },
          { hanzi: "播放", pinyin: "bōfàng", meaning: "to play (music/video)" },
          { hanzi: "聊", pinyin: "liáo", meaning: "to chat" },

          // Clothing
          { hanzi: "衣服", pinyin: "yīfu", meaning: "clothes" },
          { hanzi: "裤子", pinyin: "kùzi", meaning: "trousers" },
          { hanzi: "裙子", pinyin: "qúnzi", meaning: "skirt" },
          { hanzi: "鞋", pinyin: "xié", meaning: "shoes" },
          { hanzi: "衬衫", pinyin: "chènshān", meaning: "shirt" },
          { hanzi: "T恤", pinyin: "T xù", meaning: "T-shirt" },
          { hanzi: "牛仔裤", pinyin: "niúzǎikù", meaning: "jeans" },

          // Accessories
          { hanzi: "帽子", pinyin: "màozi", meaning: "hat" },
          { hanzi: "围巾", pinyin: "wéijīn", meaning: "scarf" },
          { hanzi: "领带", pinyin: "lǐngdài", meaning: "tie" },
          { hanzi: "项链", pinyin: "xiàngliàn", meaning: "necklace" },
          { hanzi: "耳环", pinyin: "ěrhuán", meaning: "earrings" },
          { hanzi: "戒指", pinyin: "jièzhi", meaning: "ring" },

          // Places / scenes
          { hanzi: "公园", pinyin: "gōngyuán", meaning: "park" },
          { hanzi: "咖啡厅", pinyin: "kāfēitīng", meaning: "cafe" },
          { hanzi: "路边", pinyin: "lù biān", meaning: "roadside" },

          // Weather
          { hanzi: "雨", pinyin: "yǔ", meaning: "rain" },
          { hanzi: "雪", pinyin: "xuě", meaning: "snow" },
          { hanzi: "风", pinyin: "fēng", meaning: "wind" },
          { hanzi: "雷", pinyin: "léi", meaning: "thunder" },

          // Other useful nouns
          { hanzi: "玫瑰", pinyin: "méiguī", meaning: "rose" },
          { hanzi: "杂志", pinyin: "zázhì", meaning: "magazine" },
          { hanzi: "网友", pinyin: "wǎngyǒu", meaning: "online friend" },
          { hanzi: "方式", pinyin: "fāngshì", meaning: "way; method" },
          { hanzi: "地图", pinyin: "dìtú", meaning: "map" },
          { hanzi: "包", pinyin: "bāo", meaning: "bag" },
          { hanzi: "钱包", pinyin: "qiánbāo", meaning: "wallet" },
          { hanzi: "汽车", pinyin: "qìchē", meaning: "car" },

          // Structure / grammar
          { hanzi: "着", pinyin: "zhe", meaning: "(indicates ongoing action)" },
          { hanzi: "会……的", pinyin: "huì...de", meaning: "will (emphasis)" },
          { hanzi: "按照", pinyin: "ànzhào", meaning: "according to" },
          { hanzi: "中", pinyin: "zhōng", meaning: "middle; in" },
          { hanzi: "原来", pinyin: "yuánlái", meaning: "originally" }
        ],
      },
    ],
  },
];
export default function AppClean() {
  return <div>Hello test</div>;
}