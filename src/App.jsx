import { useEffect, useState, useRef } from "react";
import Confetti from "react-confetti";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import { motion, AnimatePresence } from "framer-motion";
import Dictionary from "./components/Dictionary";

const BrainPanel = ({ accuracy, wordsMastered, streak }) => {
  return (
    <div style={{
      width: "100%",
      minHeight: "236px",
      padding: "20px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      boxSizing: "border-box",
    }}>
      <h4 style={{ marginBottom: "10px" }}>🧠 Brain Engine</h4>

      <div>
        <h2 style={{ fontSize: "28px", fontWeight: "bold" }}>
          {accuracy}%
        </h2>
        <p style={{ opacity: 0.6, marginBottom: "15px" }}>
          Accuracy
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ fontSize: "14px", opacity: 0.8 }}>
          📚 Words: {wordsMastered.size}
        </div>
        <div style={{ fontSize: "14px", opacity: 0.8 }}>
          🔥 Streak: {streak} days
        </div>
      </div>
    </div>
  );
};
const MainButtons = ({ setPage, buttonStyle }) => {
  return (
    <div style={{
      padding: "24px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.1)",
      backdropFilter: "blur(10px)",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
      alignItems: "center"
    }}>
      <button
        style={buttonStyle}
        onClick={() => setPage("chapters")}
      >
        Start Learning
      </button>

      <button
        style={buttonStyle}
        onClick={() => setPage("dictionary")}
      >
        Dictionary
      </button>

      <button
        style={buttonStyle}
        onClick={() => setPage("flashcards")}
      >
        Continue
      </button>
    </div>
  );
};
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ProgressPanel = ({ data }) => {
  const latestEntry = data[data.length - 1];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "236px",
        padding: "20px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <h4 style={{ marginBottom: "15px" }}> Weekly Progress</h4>
      <div style={{ marginBottom: "16px" }}>
        <div style={{ fontSize: "13px", opacity: 0.65 }}>Latest quiz score</div>
        <div style={{ fontSize: "28px", fontWeight: 800 }}>
          {latestEntry ? `${latestEntry.score} / 10` : "0 / 10"}
        </div>
      </div>

      <div style={{ width: "100%", height: 160 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis
              dataKey="session"
              tickFormatter={(value) => String(value).split("-")[0]}
              stroke="#aaa"
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              labelFormatter={(value) => String(value).split("-")[0]}
              formatter={(value) => [`${value}`, "Score"]}
              contentStyle={{
                background: "#111827",
                border: "none",
                borderRadius: "10px",
                color: "white",
              }}
            />
            <Line
              type="linear"
              dataKey="score"
              stroke="#7dd3fc"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ff8a00" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
            </defs>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const books = [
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
          { hanzi: "预报", pinyin: "yùbào", english: "to forecast" },
          { hanzi: "度", pinyin: "dù", english: "degree (temperature)" },
          { hanzi: "怎么", pinyin: "zěnme", english: "how" },
          { hanzi: "好像", pinyin: "hǎoxiàng", english: "seem, appear" },
          { hanzi: "要……了", pinyin: "yào...le", english: "be going to, will" },
          { hanzi: "了", pinyin: "le", english: "particle indicating change" },
          { hanzi: "准", pinyin: "zhǔn", english: "accurate, exact" },
          { hanzi: "一会儿", pinyin: "yíhuìr", english: "a while" },
          { hanzi: "哎呀", pinyin: "āiyā", english: "ah, oh" },
          { hanzi: "外面", pinyin: "wàimiàn", english: "outside" },
          { hanzi: "糟糕", pinyin: "zāogāo", english: "terrible" },
          { hanzi: "带", pinyin: "dài", english: "to bring, to take" },
          { hanzi: "伞", pinyin: "sǎn", english: "umbrella" },
          { hanzi: "就", pinyin: "jiù", english: "just, right away" },
          { hanzi: "快", pinyin: "kuài", english: "soon, quickly" }
        ],
      },

      {
        title: "Chapter 2 · Health",
        words: [
          { hanzi: "头", pinyin: "tóu", english: "head" },
          { hanzi: "眼睛", pinyin: "yǎnjīng", english: "eye" },
          { hanzi: "鼻子", pinyin: "bízi", english: "nose" },
          { hanzi: "耳朵", pinyin: "ěrduo", english: "ear" },
          { hanzi: "牙", pinyin: "yá", english: "tooth" },
          { hanzi: "嗓子", pinyin: "sǎngzi", english: "throat" },
          { hanzi: "肚子", pinyin: "dùzi", english: "belly" },
          { hanzi: "胳膊", pinyin: "gēbo", english: "arm" },
          { hanzi: "腿", pinyin: "tuǐ", english: "leg" },
          { hanzi: "脚", pinyin: "jiǎo", english: "foot" },
          { hanzi: "手", pinyin: "shǒu", english: "hand" },
          { hanzi: "身体", pinyin: "shēntǐ", english: "body" },
          { hanzi: "咳嗽", pinyin: "késou", english: "to cough" },
          { hanzi: "发烧", pinyin: "fā shāo", english: "to have a fever" },
          { hanzi: "打喷嚏", pinyin: "dǎ pēntì", english: "to sneeze" },
          { hanzi: "流鼻涕", pinyin: "liú bítì", english: "to have a runny nose" },
          { hanzi: "疼", pinyin: "téng", english: "painful" },
          { hanzi: "感冒", pinyin: "gǎnmào", english: "to catch a cold" },
          { hanzi: "着凉", pinyin: "zháo liáng", english: "to catch a cold (due to cold exposure)" },

          // Medical actions & places
          { hanzi: "看病", pinyin: "kàn bìng", english: "to see a doctor" },
          { hanzi: "医生", pinyin: "yīshēng", english: "doctor" },
          { hanzi: "挂号", pinyin: "guà hào", english: "to register (at hospital)" },
          { hanzi: "开药", pinyin: "kāi yào", english: "to prescribe medicine" },
          { hanzi: "药", pinyin: "yào", english: "medicine" },
          { hanzi: "药房", pinyin: "yàofáng", english: "pharmacy" },
          { hanzi: "中药", pinyin: "zhōngyào", english: "traditional Chinese medicine" },
          { hanzi: "西药", pinyin: "xīyào", english: "Western medicine" },
          { hanzi: "内科", pinyin: "nèikē", english: "internal medicine" },
          { hanzi: "外科", pinyin: "wàikē", english: "surgery" },

          // General actions / grammar / useful
          { hanzi: "开始", pinyin: "kāishǐ", english: "to begin" },
          { hanzi: "厉害", pinyin: "lìhai", english: "serious, severe" },
          { hanzi: "陪", pinyin: "péi", english: "to accompany" },
          { hanzi: "可是", pinyin: "kěshì", english: "but" },
          { hanzi: "明白", pinyin: "míngbai", english: "to understand; clear" },
          { hanzi: "次", pinyin: "cì", english: "time, occurrence (measure word)" },
          { hanzi: "片", pinyin: "piàn", english: "measure word for tablets" },
          { hanzi: "按时", pinyin: "ànshí", english: "on time, on schedule" },
          { hanzi: "休息", pinyin: "xiūxi", english: "to rest" },
          { hanzi: "病", pinyin: "bìng", english: "illness; to fall ill" },
          { hanzi: "舒服", pinyin: "shūfu", english: "comfortable" }
        ],
      },

      {
        title: "Chapter 3 · Study",
        words: [
          // Education system
          { hanzi: "幼儿园", pinyin: "yòu'éryuán", english: "kindergarten" },
          { hanzi: "小学", pinyin: "xiǎoxué", english: "primary school" },
          { hanzi: "初中", pinyin: "chūzhōng", english: "junior middle school" },
          { hanzi: "高中", pinyin: "gāozhōng", english: "senior middle school" },
          { hanzi: "大学", pinyin: "dàxué", english: "university, college" },

          // Academic structure
          { hanzi: "学院", pinyin: "xuéyuàn", english: "college, institute" },
          { hanzi: "系", pinyin: "xì", english: "department" },
          { hanzi: "年级", pinyin: "niánjí", english: "grade, year" },
          { hanzi: "班", pinyin: "bān", english: "class" },
          { hanzi: "专业", pinyin: "zhuānyè", english: "major, specialty" },

          // Subjects
          { hanzi: "语言", pinyin: "yǔyán", english: "language" },
          { hanzi: "汉语", pinyin: "Hànyǔ", english: "Chinese language" },
          { hanzi: "英语", pinyin: "Yīngyǔ", english: "English language" },
          { hanzi: "西班牙语", pinyin: "Xībānyáyǔ", english: "Spanish language" },

          { hanzi: "法律", pinyin: "fǎlǜ", english: "law" },
          { hanzi: "国际贸易", pinyin: "guójì màoyì", english: "international trade" },
          { hanzi: "新闻", pinyin: "xīnwén", english: "journalism" },
          { hanzi: "医学", pinyin: "yīxué", english: "medical science" },
          { hanzi: "计算机", pinyin: "jìsuànjī", english: "computer science" },
          { hanzi: "历史", pinyin: "lìshǐ", english: "history" },
          { hanzi: "音乐", pinyin: "yīnyuè", english: "music" },
          { hanzi: "设计", pinyin: "shèjì", english: "design" },
          { hanzi: "经济管理", pinyin: "jīngjì guǎnlǐ", english: "economic management" },

          // Study activities
          { hanzi: "上课", pinyin: "shàng kè", english: "to attend class" },
          { hanzi: "下课", pinyin: "xià kè", english: "to finish class" },
          { hanzi: "作业", pinyin: "zuòyè", english: "homework" },
          { hanzi: "复习", pinyin: "fùxí", english: "to review" },
          { hanzi: "预习", pinyin: "yùxí", english: "to preview" },
          { hanzi: "练习", pinyin: "liànxí", english: "to practice; exercise" },
          { hanzi: "听写", pinyin: "tīngxiě", english: "to dictate" },

          // Language skills
          { hanzi: "听力", pinyin: "tīnglì", english: "listening (course)" },
          { hanzi: "口语", pinyin: "kǒuyǔ", english: "speaking (course)" },
          { hanzi: "阅读", pinyin: "yuèdú", english: "reading (course)" },
          { hanzi: "写作", pinyin: "xiězuò", english: "writing (course)" },
          { hanzi: "翻译", pinyin: "fānyì", english: "translation" },

          // Basic verbs
          { hanzi: "听", pinyin: "tīng", english: "to listen" },
          { hanzi: "说", pinyin: "shuō", english: "to speak" },
          { hanzi: "读", pinyin: "dú", english: "to read" },
          { hanzi: "写", pinyin: "xiě", english: "to write" },
          { hanzi: "译", pinyin: "yì", english: "to translate" },

          // Exams
          { hanzi: "考试", pinyin: "kǎoshì", english: "exam; to take an exam" },
          { hanzi: "口试", pinyin: "kǒushì", english: "oral exam" },
          { hanzi: "笔试", pinyin: "bǐshì", english: "written exam" },
          { hanzi: "面试", pinyin: "miànshì", english: "interview" },

          // Extra useful vocab
          { hanzi: "文章", pinyin: "wénzhāng", english: "article, essay" },
          { hanzi: "周末", pinyin: "zhōumò", english: "weekend" },
          { hanzi: "常常", pinyin: "chángcháng", english: "often" },
          { hanzi: "有时候", pinyin: "yǒu shíhou", english: "sometimes" },
          { hanzi: "流利", pinyin: "liúlì", english: "fluent" },
          { hanzi: "比", pinyin: "bǐ", english: "than (comparison)" },
          { hanzi: "毕业", pinyin: "bìyè", english: "to graduate" },
          { hanzi: "才", pinyin: "cái", english: "only then; just" },
          { hanzi: "看来", pinyin: "kànlái", english: "it seems" },
          { hanzi: "电话", pinyin: "diànhuà", english: "phone" },
          { hanzi: "打电话", pinyin: "dǎ diànhuà", english: "to make a call" },
          { hanzi: "努力", pinyin: "nǔlì", english: "hardworking; to strive" },
          { hanzi: "还", pinyin: "hái", english: "still; also" }
        ],
      },

      {
        title: "Chapter 4 · Asking for Directions",
        words: [
          // Directions
          { hanzi: "左", pinyin: "zuǒ", english: "left" },
          { hanzi: "右", pinyin: "yòu", english: "right" },
          { hanzi: "东", pinyin: "dōng", english: "east" },
          { hanzi: "西", pinyin: "xī", english: "west" },
          { hanzi: "南", pinyin: "nán", english: "south" },
          { hanzi: "北", pinyin: "běi", english: "north" },

          // Movement & position
          { hanzi: "往", pinyin: "wǎng", english: "towards" },
          { hanzi: "前", pinyin: "qián", english: "front" },
          { hanzi: "一直", pinyin: "yìzhí", english: "straight" },
          { hanzi: "近", pinyin: "jìn", english: "near" },
          { hanzi: "远", pinyin: "yuǎn", english: "far" },

          // Actions
          { hanzi: "问路", pinyin: "wèn lù", english: "to ask for directions" },
          { hanzi: "找", pinyin: "zhǎo", english: "to look for" },
          { hanzi: "找到", pinyin: "zhǎodào", english: "to find" },
          { hanzi: "走", pinyin: "zǒu", english: "to walk" },
          { hanzi: "走路", pinyin: "zǒu lù", english: "to walk (on foot)" },
          { hanzi: "拐", pinyin: "guǎi", english: "to turn" },
          { hanzi: "调头", pinyin: "diào tóu", english: "to turn around" },
          { hanzi: "离", pinyin: "lí", english: "away from" },

          // Places
          { hanzi: "路", pinyin: "lù", english: "road" },
          { hanzi: "十字路口", pinyin: "shízì lùkǒu", english: "crossroad" },
          { hanzi: "丁字路口", pinyin: "dīngzì lùkǒu", english: "T-junction" },
          { hanzi: "门口", pinyin: "ménkǒu", english: "entrance, doorway" },
          { hanzi: "门", pinyin: "mén", english: "door, gate" },

          // Buildings & locations
          { hanzi: "学校", pinyin: "xuéxiào", english: "school" },
          { hanzi: "银行", pinyin: "yínháng", english: "bank" },
          { hanzi: "邮局", pinyin: "yóujú", english: "post office" },
          { hanzi: "超市", pinyin: "chāoshì", english: "supermarket" },
          { hanzi: "书店", pinyin: "shūdiàn", english: "bookstore" },
          { hanzi: "医院", pinyin: "yīyuàn", english: "hospital" },
          { hanzi: "咖啡厅", pinyin: "kāfēitīng", english: "café" },
          { hanzi: "饭馆", pinyin: "fànguǎn", english: "restaurant" },
          { hanzi: "酒吧", pinyin: "jiǔbā", english: "bar" },
          { hanzi: "体育馆", pinyin: "tǐyùguǎn", english: "gymnasium" },
          { hanzi: "大使馆", pinyin: "dàshǐguǎn", english: "embassy" },

          // Transport places
          { hanzi: "地铁站", pinyin: "dìtiězhàn", english: "metro station" },
          { hanzi: "火车站", pinyin: "huǒchēzhàn", english: "railway station" },
          { hanzi: "飞机场", pinyin: "fēijīchǎng", english: "airport" },

          // Vehicles
          { hanzi: "地铁", pinyin: "dìtiě", english: "subway" },
          { hanzi: "公共汽车", pinyin: "gōnggòng qìchē", english: "bus" },
          { hanzi: "自行车", pinyin: "zìxíngchē", english: "bicycle" },
          { hanzi: "出租车", pinyin: "chūzūchē", english: "taxi" },
          { hanzi: "私家车", pinyin: "sījiāchē", english: "private car" },
          { hanzi: "火车", pinyin: "huǒchē", english: "train" },
          { hanzi: "飞机", pinyin: "fēijī", english: "airplane" },
          { hanzi: "轮船", pinyin: "lúnchuán", english: "ship" },

          // Misc useful
          { hanzi: "红绿灯", pinyin: "hónglǜdēng", english: "traffic light" },
          { hanzi: "半天", pinyin: "bàntiān", english: "a long time" },
          { hanzi: "不用", pinyin: "búyòng", english: "need not" },
          { hanzi: "还是", pinyin: "háishi", english: "had better; or" },
          { hanzi: "自己", pinyin: "zìjǐ", english: "oneself" },
          { hanzi: "第", pinyin: "dì", english: "ordinal number marker" },
          { hanzi: "那", pinyin: "nà", english: "then; in that case" },
          { hanzi: "怎么办", pinyin: "zěnme bàn", english: "what to do" }
        ],
      },

      {
        title: "Chapter 5 · Watching a Sports Game",
        words: [
          // Sports
          { hanzi: "羽毛球", pinyin: "yǔmáoqiú", english: "badminton" },
          { hanzi: "排球", pinyin: "páiqiú", english: "volleyball" },
          { hanzi: "网球", pinyin: "wǎngqiú", english: "tennis" },
          { hanzi: "篮球", pinyin: "lánqiú", english: "basketball" },
          { hanzi: "乒乓球", pinyin: "pīngpāngqiú", english: "table tennis" },
          { hanzi: "足球", pinyin: "zúqiú", english: "football (soccer)" },
          { hanzi: "棒球", pinyin: "bàngqiú", english: "baseball" },
          { hanzi: "橄榄球", pinyin: "gǎnlǎnqiú", english: "rugby; American football" },

          // Events
          { hanzi: "奥运会", pinyin: "Àoyùnhuì", english: "Olympic Games" },
          { hanzi: "世界杯", pinyin: "Shìjièbēi", english: "World Cup" },
          { hanzi: "比赛", pinyin: "bǐsài", english: "match; competition" },

          // Match context
          { hanzi: "队", pinyin: "duì", english: "team" },
          { hanzi: "对", pinyin: "duì", english: "versus" },
          { hanzi: "比分", pinyin: "bǐfēn", english: "score" },
          { hanzi: "赢", pinyin: "yíng", english: "to win" },
          { hanzi: "输", pinyin: "shū", english: "to lose" },
          { hanzi: "进球", pinyin: "jìn qiú", english: "to score (a goal)" },
          { hanzi: "点球", pinyin: "diǎnqiú", english: "penalty kick" },

          // People
          { hanzi: "队员", pinyin: "duìyuán", english: "team member" },
          { hanzi: "球星", pinyin: "qiúxīng", english: "sports star" },
          { hanzi: "教练", pinyin: "jiàoliàn", english: "coach" },
          { hanzi: "裁判", pinyin: "cáipàn", english: "referee" },
          { hanzi: "观众", pinyin: "guānzhòng", english: "audience" },
          { hanzi: "拉拉队", pinyin: "lālāduì", english: "cheering squad" },

          // Actions & reactions
          { hanzi: "欢呼", pinyin: "huānhū", english: "to cheer" },
          { hanzi: "加油", pinyin: "jiā yóu", english: "to cheer on; to encourage" },

          // Descriptions
          { hanzi: "精彩", pinyin: "jīngcǎi", english: "wonderful, exciting" },
          { hanzi: "激烈", pinyin: "jīliè", english: "intense, fierce" },
          { hanzi: "紧张", pinyin: "jǐnzhāng", english: "tense, nervous" },

          // Media
          { hanzi: "直播", pinyin: "zhíbō", english: "live broadcast" },
          { hanzi: "重播", pinyin: "chóngbō", english: "replay; rebroadcast" },

          // Extra vocab
          { hanzi: "别提了", pinyin: "bié tí le", english: "don’t mention it" },
          { hanzi: "别", pinyin: "bié", english: "don’t; not" },
          { hanzi: "一边……一边……", pinyin: "yìbiān... yìbiān...", english: "while... at the same time..." },
          { hanzi: "啤酒", pinyin: "píjiǔ", english: "beer" },
          { hanzi: "醉", pinyin: "zuì", english: "drunk" },
          { hanzi: "进", pinyin: "jìn", english: "to enter; to score" },
          { hanzi: "球", pinyin: "qiú", english: "ball" },
          { hanzi: "可惜", pinyin: "kěxī", english: "what a pity" },
          { hanzi: "只", pinyin: "zhǐ", english: "only; merely" },
          { hanzi: "对了", pinyin: "duì le", english: "by the way" },
          { hanzi: "等", pinyin: "děng", english: "to wait" },
          { hanzi: "完", pinyin: "wán", english: "to finish" }
        ],
      },

      {
        title: "Chapter 6 · Travel",
        words: [
          // Core verbs
          { hanzi: "旅游", pinyin: "lǚyóu", english: "to travel" },
          { hanzi: "旅行", pinyin: "lǚxíng", english: "to travel; to go on a trip" },

          // Travel logistics
          { hanzi: "导游", pinyin: "dǎoyóu", english: "tour guide" },
          { hanzi: "旅行社", pinyin: "lǚxíngshè", english: "travel agency" },
          { hanzi: "护照", pinyin: "hùzhào", english: "passport" },
          { hanzi: "票", pinyin: "piào", english: "ticket" },

          // Places & experiences
          { hanzi: "名胜古迹", pinyin: "míngshèng gǔjì", english: "scenic spots; historical sites" },
          { hanzi: "地方", pinyin: "dìfang", english: "place" },
          { hanzi: "特色", pinyin: "tèsè", english: "characteristic; special feature" },

          // Local culture / products
          { hanzi: "特产", pinyin: "tèchǎn", english: "local specialty product" },
          { hanzi: "小吃", pinyin: "xiǎochī", english: "snack; street food" },
          { hanzi: "丝绸", pinyin: "sīchóu", english: "silk" },
          { hanzi: "茶叶", pinyin: "cháyè", english: "tea leaves" },
          { hanzi: "玉", pinyin: "yù", english: "jade" },
          { hanzi: "面人儿", pinyin: "miànrénr", english: "dough figurine" },

          // Descriptions / usefulness
          { hanzi: "好玩儿", pinyin: "hǎowánr", english: "fun; interesting" },
          { hanzi: "机会", pinyin: "jīhuì", english: "opportunity" },

          // Grammar / function words
          { hanzi: "等于", pinyin: "děngyú", english: "to equal; to be equivalent to" },
          { hanzi: "请", pinyin: "qǐng", english: "to invite; please" },
          { hanzi: "当", pinyin: "dāng", english: "to serve as; to act as" },
          { hanzi: "过", pinyin: "guo", english: "(experience particle)" },
          { hanzi: "除了……(以外)", pinyin: "chúle...(yǐwài)", english: "except; besides" },

          // Cities & regions
          { hanzi: "北京", pinyin: "Běijīng", english: "Beijing" },
          { hanzi: "西安", pinyin: "Xī'ān", english: "Xi'an" },
          { hanzi: "上海", pinyin: "Shànghǎi", english: "Shanghai" },
          { hanzi: "杭州", pinyin: "Hángzhōu", english: "Hangzhou" },
          { hanzi: "新疆", pinyin: "Xīnjiāng", english: "Xinjiang" },
          { hanzi: "西藏", pinyin: "Xīzàng", english: "Tibet" },
          { hanzi: "内蒙古", pinyin: "Nèiměnggǔ", english: "Inner Mongolia" },
          { hanzi: "云南", pinyin: "Yúnnán", english: "Yunnan" },
          { hanzi: "河南", pinyin: "Hénán", english: "Henan" },

          // Famous places (deduplicated)
          { hanzi: "天安门", pinyin: "Tiān'ānmén", english: "Tiananmen Square" },
          { hanzi: "长城", pinyin: "Chángchéng", english: "Great Wall" },
          { hanzi: "故宫", pinyin: "Gùgōng", english: "Forbidden City" },
          { hanzi: "鸟巢", pinyin: "Niǎocháo", english: "Bird’s Nest Stadium" },
          { hanzi: "兵马俑", pinyin: "Bīngmǎyǒng", english: "Terracotta Warriors" },
          { hanzi: "华清池", pinyin: "Huáqīngchí", english: "Huaqing Pool" },
          { hanzi: "大雁塔", pinyin: "Dàyàntǎ", english: "Wild Goose Pagoda" },
          { hanzi: "古城墙", pinyin: "Gǔ Chéngqiáng", english: "Ancient City Wall" },
          { hanzi: "西湖", pinyin: "Xīhú", english: "West Lake" },
          { hanzi: "葡萄沟", pinyin: "Pútáogōu", english: "Grape Valley" },
          { hanzi: "布达拉宫", pinyin: "Bùdálāgōng", english: "Potala Palace" },
          { hanzi: "草原", pinyin: "cǎoyuán", english: "grassland" },
          { hanzi: "石林", pinyin: "Shílín", english: "Stone Forest" },
          { hanzi: "少林寺", pinyin: "Shàolínsì", english: "Shaolin Temple" }
        ],
      },

      {
        title: "Chapter 7 · Transportation",
        words: [
          // Transport types
          { hanzi: "飞机", pinyin: "fēijī", english: "airplane" },
          { hanzi: "火车", pinyin: "huǒchē", english: "train" },
          { hanzi: "船", pinyin: "chuán", english: "ship; boat" },
          { hanzi: "出租车", pinyin: "chūzūchē", english: "taxi" },
          { hanzi: "公共汽车", pinyin: "gōnggòng qìchē", english: "bus" },
          { hanzi: "长途汽车", pinyin: "chángtú qìchē", english: "coach; long-distance bus" },
          { hanzi: "地铁", pinyin: "dìtiě", english: "subway; metro" },
          { hanzi: "自行车", pinyin: "zìxíngchē", english: "bicycle" },
          { hanzi: "私家车", pinyin: "sījiāchē", english: "private car" },
          { hanzi: "摩托车", pinyin: "mótuōchē", english: "motorcycle" },

          // Locations
          { hanzi: "机场", pinyin: "jīchǎng", english: "airport" },
          { hanzi: "火车站", pinyin: "huǒchē zhàn", english: "train station" },
          { hanzi: "地铁站", pinyin: "dìtiě zhàn", english: "metro station" },
          { hanzi: "公共汽车站", pinyin: "gōnggòng qìchē zhàn", english: "bus stop" },
          { hanzi: "站", pinyin: "zhàn", english: "station" },

          // Tickets & travel
          { hanzi: "机票", pinyin: "jīpiào", english: "plane ticket" },
          { hanzi: "火车票", pinyin: "huǒchē piào", english: "train ticket" },
          { hanzi: "车票", pinyin: "chēpiào", english: "ticket (general)" },
          { hanzi: "登机牌", pinyin: "dēngjī pái", english: "boarding pass" },
          { hanzi: "航班", pinyin: "hángbān", english: "flight number" },

          // Travel process
          { hanzi: "登机", pinyin: "dēngjī", english: "to board a plane" },
          { hanzi: "托运行李", pinyin: "tuōyùn xíngli", english: "to check luggage" },
          { hanzi: "乘客", pinyin: "chéngkè", english: "passenger" },

          // Route & movement
          { hanzi: "路", pinyin: "lù", english: "road; route" },
          { hanzi: "线", pinyin: "xiàn", english: "line (transport line)" },
          { hanzi: "换乘", pinyin: "huànchéng", english: "to transfer (transport)" },
          { hanzi: "调头", pinyin: "diào tóu", english: "to turn around" },
          { hanzi: "停", pinyin: "tíng", english: "to stop" },
          { hanzi: "下车", pinyin: "xià chē", english: "to get off (vehicle)" },

          // Traffic & road
          { hanzi: "堵车", pinyin: "dǔchē", english: "traffic jam" },
          { hanzi: "红绿灯", pinyin: "hónglǜdēng", english: "traffic light" },
          { hanzi: "路牌", pinyin: "lùpái", english: "road sign" },

          // Trip types
          { hanzi: "往返", pinyin: "wǎngfǎn", english: "round trip" },
          { hanzi: "单程", pinyin: "dānchéng", english: "one-way" },

          // Places & people
          { hanzi: "宾馆", pinyin: "bīnguǎn", english: "hotel" },
          { hanzi: "师傅", pinyin: "shīfu", english: "driver; master" },

          // Useful verbs
          { hanzi: "订", pinyin: "dìng", english: "to book; reserve" },
          { hanzi: "打算", pinyin: "dǎsuàn", english: "to plan" },
          { hanzi: "估计", pinyin: "gūjì", english: "to estimate" },

          // Modal / structure
          { hanzi: "得", pinyin: "děi", english: "must; have to" },
          { hanzi: "应该", pinyin: "yīnggāi", english: "should" },
          { hanzi: "了", pinyin: "le", english: "(particle for change/completion)" },

          // Descriptions
          { hanzi: "方便", pinyin: "fāngbiàn", english: "convenient" },
          { hanzi: "早", pinyin: "zǎo", english: "early" },

          // Social / conversational
          { hanzi: "不好意思", pinyin: "bù hǎoyìsi", english: "sorry; excuse me" },
          { hanzi: "麻烦", pinyin: "máfan", english: "trouble; to bother" },

          // Misc useful
          { hanzi: "至少", pinyin: "zhìshǎo", english: "at least" },
          { hanzi: "给", pinyin: "gěi", english: "for; to give" },
          { hanzi: "一下儿", pinyin: "yíxiàr", english: "a little; briefly" },
          { hanzi: "厕所", pinyin: "cèsuǒ", english: "toilet" },
          { hanzi: "玩儿", pinyin: "wánr", english: "to play" }
        ],
      },

      {
        title: "Chapter 8 · Checking in to a Hotel",
        words: [
          // Core
          { hanzi: "酒店", pinyin: "jiǔdiàn", english: "hotel" },
          { hanzi: "前台", pinyin: "qiántái", english: "front desk; reception" },

          // Room types
          { hanzi: "房间", pinyin: "fángjiān", english: "room" },
          { hanzi: "单人间", pinyin: "dān rén jiān", english: "single room" },
          { hanzi: "双人间", pinyin: "shuāng rén jiān", english: "double room" },

          // Check-in / out
          { hanzi: "入住", pinyin: "rùzhù", english: "to check in" },
          { hanzi: "退房", pinyin: "tuì fáng", english: "to check out" },
          { hanzi: "预订", pinyin: "yùdìng", english: "to reserve; book in advance" },

          // Facilities & items
          { hanzi: "空调", pinyin: "kōngtiáo", english: "air conditioner" },
          { hanzi: "电视", pinyin: "diànshì", english: "television" },
          { hanzi: "被子", pinyin: "bèizi", english: "quilt" },
          { hanzi: "枕头", pinyin: "zhěntou", english: "pillow" },
          { hanzi: "拖鞋", pinyin: "tuōxié", english: "slippers" },
          { hanzi: "牙具", pinyin: "yájù", english: "toiletries (tooth set)" },
          { hanzi: "洗发水", pinyin: "xǐfàshuǐ", english: "shampoo" },
          { hanzi: "浴液", pinyin: "yùyè", english: "shower gel" },
          { hanzi: "吹风机", pinyin: "chuīfēngjī", english: "hair dryer" },
          { hanzi: "卫生纸", pinyin: "wèishēngzhǐ", english: "toilet paper" },

          // Room / hotel related
          { hanzi: "房卡", pinyin: "fángkǎ", english: "room card" },
          { hanzi: "柜子", pinyin: "guìzi", english: "cabinet" },
          { hanzi: "网线", pinyin: "wǎngxiàn", english: "network cable" },
          { hanzi: "层", pinyin: "céng", english: "floor" },

          // Services
          { hanzi: "客房服务", pinyin: "kèfáng fúwù", english: "room service" },
          { hanzi: "送餐", pinyin: "sòng cān", english: "food delivery" },
          { hanzi: "叫早", pinyin: "jiào zǎo", english: "wake-up call" },
          { hanzi: "洗衣服", pinyin: "xǐ yīfu", english: "laundry" },
          { hanzi: "打扫房间", pinyin: "dǎsǎo fángjiān", english: "room cleaning" },
          { hanzi: "请勿打扰", pinyin: "qǐng wù dǎrǎo", english: "do not disturb" },

          // Other places
          { hanzi: "餐厅", pinyin: "cāntīng", english: "restaurant" },

          // Payment
          { hanzi: "现金", pinyin: "xiànjīn", english: "cash" },
          { hanzi: "信用卡", pinyin: "xìnyòngkǎ", english: "credit card" },

          // Actions / process
          { hanzi: "办理", pinyin: "bànlǐ", english: "to handle; to process" },
          { hanzi: "填", pinyin: "tián", english: "to fill (a form)" },
          { hanzi: "查", pinyin: "chá", english: "to check" },
          { hanzi: "登记卡", pinyin: "dēngjì kǎ", english: "registration card" },
          { hanzi: "手续", pinyin: "shǒuxù", english: "procedure; formalities" },

          // Useful words
          { hanzi: "可以", pinyin: "kěyǐ", english: "can; may" },
          { hanzi: "放", pinyin: "fàng", english: "to put" },
          { hanzi: "祝", pinyin: "zhù", english: "to wish" },
          { hanzi: "愉快", pinyin: "yúkuài", english: "pleasant; happy" },
          { hanzi: "把", pinyin: "bǎ", english: "(object-marking particle)" },
          { hanzi: "成", pinyin: "chéng", english: "to become; to turn into" }
        ],
      },

      {
        title: "Chapter 9 · Cooking Chinese Food",
        words: [
          // Core
          { hanzi: "做菜", pinyin: "zuò cài", english: "to cook (dishes)" },

          // Cooking methods
          { hanzi: "炒", pinyin: "chǎo", english: "to stir-fry" },
          { hanzi: "煎", pinyin: "jiān", english: "to fry" },
          { hanzi: "炸", pinyin: "zhá", english: "to deep-fry" },
          { hanzi: "煮", pinyin: "zhǔ", english: "to boil" },
          { hanzi: "蒸", pinyin: "zhēng", english: "to steam" },
          { hanzi: "炖", pinyin: "dùn", english: "to stew" },
          { hanzi: "烤", pinyin: "kǎo", english: "to roast" },

          // Ingredients
          { hanzi: "鸡蛋", pinyin: "jīdàn", english: "egg" },
          { hanzi: "鱼", pinyin: "yú", english: "fish" },
          { hanzi: "虾", pinyin: "xiā", english: "shrimp" },
          { hanzi: "鸡", pinyin: "jī", english: "chicken" },
          { hanzi: "牛肉", pinyin: "niúròu", english: "beef" },
          { hanzi: "猪肉", pinyin: "zhūròu", english: "pork" },

          // Seasonings
          { hanzi: "酱油", pinyin: "jiàngyóu", english: "soy sauce" },
          { hanzi: "醋", pinyin: "cù", english: "vinegar" },
          { hanzi: "盐", pinyin: "yán", english: "salt" },
          { hanzi: "糖", pinyin: "táng", english: "sugar" },
          { hanzi: "辣椒", pinyin: "làjiāo", english: "chili; hot pepper" },
          { hanzi: "胡椒粉", pinyin: "hújiāo fěn", english: "pepper powder" },
          { hanzi: "油", pinyin: "yóu", english: "oil" },
          { hanzi: "沙拉酱", pinyin: "shālā jiàng", english: "salad dressing" },
          { hanzi: "芥末", pinyin: "jièmò", english: "mustard" },
          { hanzi: "咖喱", pinyin: "gālí", english: "curry" },

          // Other ingredients
          { hanzi: "奶酪", pinyin: "nǎilào", english: "cheese" },
          { hanzi: "葱", pinyin: "cōng", english: "green onion" },
          { hanzi: "姜", pinyin: "jiāng", english: "ginger" },
          { hanzi: "蒜", pinyin: "suàn", english: "garlic" },
          { hanzi: "白菜", pinyin: "báicài", english: "Chinese cabbage" },
          { hanzi: "香肠", pinyin: "xiāngcháng", english: "sausage" },

          // Utensils
          { hanzi: "锅", pinyin: "guō", english: "pot" },
          { hanzi: "碗", pinyin: "wǎn", english: "bowl" },
          { hanzi: "盘子", pinyin: "pánzi", english: "plate" },
          { hanzi: "刀", pinyin: "dāo", english: "knife" },
          { hanzi: "勺子", pinyin: "sháozi", english: "spoon" },
          { hanzi: "筷子", pinyin: "kuàizi", english: "chopsticks" },
          { hanzi: "微波炉", pinyin: "wēibōlú", english: "microwave" },
          { hanzi: "烤箱", pinyin: "kǎoxiāng", english: "oven" },
          { hanzi: "菜板", pinyin: "càibǎn", english: "cutting board" },

          // Cooking actions
          { hanzi: "拌", pinyin: "bàn", english: "to mix" },
          { hanzi: "切", pinyin: "qiē", english: "to cut; slice" },
          { hanzi: "倒", pinyin: "dào", english: "to pour" },
          { hanzi: "加热", pinyin: "jiārè", english: "to heat" },
          { hanzi: "准备", pinyin: "zhǔnbèi", english: "to prepare" },
          { hanzi: "帮", pinyin: "bāng", english: "to help" },

          // Useful verbs
          { hanzi: "拿", pinyin: "ná", english: "to take; hold" },
          { hanzi: "端", pinyin: "duān", english: "to carry (with hands)" },
          { hanzi: "盛", pinyin: "chéng", english: "to serve; ladle" },

          // Directional complements (VERY useful)
          { hanzi: "上来", pinyin: "shànglái", english: "to come up" },
          { hanzi: "上去", pinyin: "shàngqù", english: "to go up" },
          { hanzi: "下来", pinyin: "xiàlái", english: "to come down" },
          { hanzi: "下去", pinyin: "xiàqù", english: "to go down" },
          { hanzi: "出来", pinyin: "chūlái", english: "to come out" },
          { hanzi: "出去", pinyin: "chūqù", english: "to go out" },
          { hanzi: "进来", pinyin: "jìnlái", english: "to come in" },
          { hanzi: "进去", pinyin: "jìnqù", english: "to go in" },
          { hanzi: "回来", pinyin: "huílái", english: "to come back" },
          { hanzi: "回去", pinyin: "huíqù", english: "to go back" },

          // Extra useful
          { hanzi: "问题", pinyin: "wèntí", english: "question; problem" },
          { hanzi: "行", pinyin: "xíng", english: "okay; capable" },
          { hanzi: "步", pinyin: "bù", english: "step" }
        ],
      },

      {
        title: "Chapter 10 · Making an Appointment",
        words: [
          // Core
          { hanzi: "约会", pinyin: "yuēhuì", english: "date; appointment" },
          { hanzi: "见面", pinyin: "jiàn miàn", english: "to meet" },
          { hanzi: "约定", pinyin: "yuēdìng", english: "appointment; to arrange" },

          // Actions
          { hanzi: "穿", pinyin: "chuān", english: "to wear (clothes)" },
          { hanzi: "戴", pinyin: "dài", english: "to wear (accessories)" },
          { hanzi: "系", pinyin: "jì", english: "to tie" },
          { hanzi: "站", pinyin: "zhàn", english: "to stand" },
          { hanzi: "靠", pinyin: "kào", english: "to lean on" },
          { hanzi: "握", pinyin: "wò", english: "to hold" },
          { hanzi: "捧", pinyin: "pěng", english: "to hold with both hands" },
          { hanzi: "拿", pinyin: "ná", english: "to take; hold" },
          { hanzi: "举", pinyin: "jǔ", english: "to raise" },
          { hanzi: "播放", pinyin: "bōfàng", english: "to play (music/video)" },
          { hanzi: "聊", pinyin: "liáo", english: "to chat" },

          // Clothing
          { hanzi: "衣服", pinyin: "yīfu", english: "clothes" },
          { hanzi: "裤子", pinyin: "kùzi", english: "trousers" },
          { hanzi: "裙子", pinyin: "qúnzi", english: "skirt" },
          { hanzi: "鞋", pinyin: "xié", english: "shoes" },
          { hanzi: "衬衫", pinyin: "chènshān", english: "shirt" },
          { hanzi: "T恤", pinyin: "T xù", english: "T-shirt" },
          { hanzi: "牛仔裤", pinyin: "niúzǎikù", english: "jeans" },

          // Accessories
          { hanzi: "帽子", pinyin: "màozi", english: "hat" },
          { hanzi: "围巾", pinyin: "wéijīn", english: "scarf" },
          { hanzi: "领带", pinyin: "lǐngdài", english: "tie" },
          { hanzi: "项链", pinyin: "xiàngliàn", english: "necklace" },
          { hanzi: "耳环", pinyin: "ěrhuán", english: "earrings" },
          { hanzi: "戒指", pinyin: "jièzhi", english: "ring" },

          // Places / scenes
          { hanzi: "公园", pinyin: "gōngyuán", english: "park" },
          { hanzi: "咖啡厅", pinyin: "kāfēitīng", english: "cafe" },
          { hanzi: "路边", pinyin: "lù biān", english: "roadside" },

          // Weather
          { hanzi: "雨", pinyin: "yǔ", english: "rain" },
          { hanzi: "雪", pinyin: "xuě", english: "snow" },
          { hanzi: "风", pinyin: "fēng", english: "wind" },
          { hanzi: "雷", pinyin: "léi", english: "thunder" },

          // Other useful nouns
          { hanzi: "玫瑰", pinyin: "méiguī", english: "rose" },
          { hanzi: "杂志", pinyin: "zázhì", english: "magazine" },
          { hanzi: "网友", pinyin: "wǎngyǒu", english: "online friend" },
          { hanzi: "方式", pinyin: "fāngshì", english: "way; method" },
          { hanzi: "地图", pinyin: "dìtú", english: "map" },
          { hanzi: "包", pinyin: "bāo", english: "bag" },
          { hanzi: "钱包", pinyin: "qiánbāo", english: "wallet" },
          { hanzi: "汽车", pinyin: "qìchē", english: "car" },

          // Structure / grammar
          { hanzi: "着", pinyin: "zhe", english: "(indicates ongoing action)" },
          { hanzi: "会……的", pinyin: "huì...de", english: "will (emphasis)" },
          { hanzi: "按照", pinyin: "ànzhào", english: "according to" },
          { hanzi: "中", pinyin: "zhōng", english: "middle; in" },
          { hanzi: "原来", pinyin: "yuánlái", english: "originally" }
        ],
      },
    ],
  },

  {
    title: "Book 3",
    chapters: [
      {
        title: "Chapter 1",
        words: [
          { hanzi: "性格", pinyin: "xìnggé", english: "personality, character" },
          { hanzi: "身材", pinyin: "shēncái", english: "figure" },
          { hanzi: "皮肤", pinyin: "pífū", english: "skin" },
          { hanzi: "（颜）色", pinyin: "(yán) sè", english: "color" },
          { hanzi: "光头", pinyin: "guāngtóu", english: "baldness" },
          { hanzi: "胡子", pinyin: "húzi", english: "beard, moustache" },
          { hanzi: "眼镜", pinyin: "yǎnjìng", english: "glasses" },
          { hanzi: "副", pinyin: "fù", english: "a measure word for glasses" },
          { hanzi: "直", pinyin: "zhí", english: "straight" },
          { hanzi: "卷", pinyin: "juǎn", english: "curly" },
          { hanzi: "文静", pinyin: "wénjìng", english: "gentle and quiet" },
          { hanzi: "活泼", pinyin: "huópō", english: "lively" },
          { hanzi: "腼腆", pinyin: "miǎntiǎn", english: "shy, bashful" },
          { hanzi: "热情", pinyin: "rèqíng", english: "enthusiastic" },
          { hanzi: "开朗", pinyin: "kāilǎng", english: "cheerful" },
          { hanzi: "英俊", pinyin: "yīngjùn", english: "handsome" },
          { hanzi: "细", pinyin: "xì", english: "thin, slim" },
          { hanzi: "苗条", pinyin: "miáotiao", english: "slim, slender" },
          { hanzi: "棕", pinyin: "zōng", english: "brown" },
          { hanzi: "金", pinyin: "jīn", english: "golden" },
          { hanzi: "交", pinyin: "jiāo", english: "to make (friends)" },
          { hanzi: "消息", pinyin: "xiāoxi", english: "news, information" },
          { hanzi: "灵通", pinyin: "língtōng", english: "having quick access to information" },
          { hanzi: "比较", pinyin: "bǐjiào", english: "comparatively, relatively" },
          { hanzi: "印象", pinyin: "yìnxiàng", english: "impression" },
          { hanzi: "既……又……", pinyin: "jì... yòu...", english: "both...and..." },
          { hanzi: "总之", pinyin: "zǒngzhī", english: "in short" },
          { hanzi: "看上去", pinyin: "kàn shàngqu", english: "It seems that..." },
          { hanzi: "神秘", pinyin: "shénmì", english: "mysterious" },
          { hanzi: "完全", pinyin: "wánquán", english: "absolutely, completely" },
          { hanzi: "这样", pinyin: "zhèyàng", english: "like this, so, such" },
          { hanzi: "笑口常开", pinyin: "xiào kǒu cháng kāi", english: "grinning all the time" }
        ]
      },
  
      {
        title: "Chapter 2",
        words: [
          { hanzi: "家乡", pinyin: "jiāxiāng", english: "hometown, native place" },
          { hanzi: "城市", pinyin: "chéngshì", english: "city" },
          { hanzi: "都市", pinyin: "dūshì", english: "city, metropolis" },
          { hanzi: "郊区", pinyin: "jiāoqū", english: "suburb" },
          { hanzi: "农村", pinyin: "nóngcūn", english: "countryside" },
          { hanzi: "镇", pinyin: "zhèn", english: "town" },
          { hanzi: "商业", pinyin: "shāngyè", english: "commerce" },
          { hanzi: "中心", pinyin: "zhōngxīn", english: "center" },
          { hanzi: "大厦", pinyin: "dàshà", english: "mansion" },
          { hanzi: "胡同", pinyin: "hútòng", english: "bystreet, lane" },
          { hanzi: "寺庙", pinyin: "sìmiào", english: "temple" },
          { hanzi: "一半", pinyin: "yíbàn", english: "half" },
          { hanzi: "照片", pinyin: "zhàopiàn", english: "photo, picture" },
          { hanzi: "张", pinyin: "zhāng", english: "a measure word for something flat, such as a photo, map, card" },
          { hanzi: "照", pinyin: "zhào", english: "to take (a photo)" },
          { hanzi: "里（面）", pinyin: "lǐ (miàn)", english: "in, inside" },
          { hanzi: "故事", pinyin: "gùshi", english: "story" },
          { hanzi: "俗话", pinyin: "súhuà", english: "saying" },
          { hanzi: "古老", pinyin: "gǔlǎo", english: "old, age-old" },
          { hanzi: "现代", pinyin: "xiàndài", english: "modern (time)" },
          { hanzi: "～化", pinyin: "~huà", english: "(a suffix) -ize, -ify" },
          { hanzi: "窄", pinyin: "zhǎi", english: "narrow" },
          { hanzi: "宽", pinyin: "kuān", english: "wide" },
          { hanzi: "已经", pinyin: "yǐjīng", english: "already, yet" },
          { hanzi: "可", pinyin: "kě", english: "very" },
          { hanzi: "呀", pinyin: "ya", english: "ah, oh" },
          { hanzi: "够……的", pinyin: "gòu...de", english: "very" },
          { hanzi: "……之一", pinyin: "...zhī yī", english: "one of" },
          { hanzi: "像……一样", pinyin: "xiàng...yíyàng", english: "to look like" },
          { hanzi: "远亲不如近邻", pinyin: "yuǎnqīn bùrú jìnlín", english: "A far-off relative is not as helpful as a neighbor." },
          { hanzi: "市区", pinyin: "shìqū", english: "downtown" },
          { hanzi: "小镇", pinyin: "xiǎozhèn", english: "small town" },
          { hanzi: "热闹", pinyin: "rènao", english: "lively, bustling with noise and excitement" },
          { hanzi: "安静", pinyin: "ānjìng", english: "quiet" },
          { hanzi: "宗教", pinyin: "zōngjiào", english: "religion" },
          { hanzi: "佛教", pinyin: "Fójiào", english: "Buddhism" },
          { hanzi: "道教", pinyin: "Dàojiào", english: "Taoism" },
          { hanzi: "道观", pinyin: "dàoguàn", english: "Taoist temple" },
          { hanzi: "伊斯兰教", pinyin: "Yīsīlánjiào", english: "Islam" },
          { hanzi: "礼拜寺", pinyin: "lǐbàisì", english: "bethel" },
          { hanzi: "基督教", pinyin: "Jīdūjiào", english: "Christianity" },
          { hanzi: "教堂", pinyin: "jiàotáng", english: "church" },
          { hanzi: "天主教", pinyin: "Tiānzhǔjiào", english: "Catholicism" },
          { hanzi: "四合院", pinyin: "sìhéyuàn", english: "courtyard house" },
          { hanzi: "高楼", pinyin: "gāolóu", english: "high building, tower" },
          { hanzi: "高速公路", pinyin: "gāosù gōnglù", english: "expressway" },
          { hanzi: "商业中心", pinyin: "shāngyè zhōngxīn", english: "business center" }
        ]
      },
  
      {
        title: "Chapter 3",
        words: [
          { hanzi: "生活", pinyin: "shēnghuó", english: "life; to live" },
          { hanzi: "习惯", pinyin: "xíguàn", english: "habit; to be used to" },
          { hanzi: "规律", pinyin: "guīlǜ", english: "regulation" },
          { hanzi: "作息", pinyin: "zuòxī", english: "to work and rest" },
          { hanzi: "实话", pinyin: "shíhuà", english: "truth" },
          { hanzi: "客户", pinyin: "kèhù", english: "client" },
          { hanzi: "夜猫子", pinyin: "yèmāozi", english: "people who go to bed late" },
          { hanzi: "选择", pinyin: "xuǎnzé", english: "to choose, to select" },
          { hanzi: "改变", pinyin: "gǎibiàn", english: "to change, to alter" },
          { hanzi: "加班", pinyin: "jiābān", english: "to overwork" },
          { hanzi: "成为", pinyin: "chéngwéi", english: "to become" },
          { hanzi: "回", pinyin: "huí", english: "to come back" },
          { hanzi: "能够", pinyin: "nénggòu", english: "can, to be able to" },
          { hanzi: "健康", pinyin: "jiànkāng", english: "healthy" },
          { hanzi: "重要", pinyin: "zhòngyào", english: "important, significant" },
          { hanzi: "简单", pinyin: "jiǎndān", english: "simple" },
          { hanzi: "典型", pinyin: "diǎnxíng", english: "typical; model" },
          { hanzi: "简直", pinyin: "jiǎnzhí", english: "simply, just" },
          { hanzi: "并", pinyin: "bìng", english: "actually, definitely (used before a negative for emphasis with a tinge of refutation)" },
          { hanzi: "一般", pinyin: "yìbān", english: "general" },
          { hanzi: "才", pinyin: "cái", english: "just" },
          { hanzi: "经常", pinyin: "jīngcháng", english: "often" },
          { hanzi: "只好", pinyin: "zhǐhǎo", english: "to have to, to be forced to" },
          { hanzi: "因为", pinyin: "yīnwèi", english: "because" },
          { hanzi: "所以", pinyin: "suǒyǐ", english: "so" },
          { hanzi: "为了", pinyin: "wèile", english: "for, in order to" },
          { hanzi: "慢慢", pinyin: "mànmàn", english: "slow, gradual" },
          { hanzi: "地", pinyin: "de", english: "used after an adverbial adjunct" },
          { hanzi: "对……来说", pinyin: "duì...lái shuō", english: "for (somebody/something), to (somebody/something)" },
          { hanzi: "拿……来说", pinyin: "ná...lái shuō", english: "to take...as an example" },
          { hanzi: "一日三餐", pinyin: "yí rì sān cān", english: "three meals a day" },
          { hanzi: "有时候", pinyin: "yǒu shíhou", english: "sometimes" },
          { hanzi: "爱上", pinyin: "ài shàng", english: "to like, to love" },
          { hanzi: "没想到", pinyin: "méi xiǎngdào", english: "unexpectedly" },
          { hanzi: "生活习惯", pinyin: "shēnghuó xíguàn", english: "lifestyle" },
          { hanzi: "作息时间", pinyin: "zuòxī shíjiān", english: "daily schedule" },
          { hanzi: "早睡早起", pinyin: "zǎo shuì zǎo qǐ", english: "early to bed and early to rise" },
          { hanzi: "熬夜", pinyin: "áo yè", english: "to stay up late" },
          { hanzi: "饮食习惯", pinyin: "yǐnshí xíguàn", english: "eating habits" },
          { hanzi: "喝茶/咖啡", pinyin: "hē chá / kāfēi", english: "tea/coffee" },
          { hanzi: "八成饱", pinyin: "bāchéng bǎo", english: "80% full" },
          { hanzi: "口味清淡", pinyin: "kǒuwèi qīngdàn", english: "light taste" },
          { hanzi: "口味重", pinyin: "kǒuwèi zhòng", english: "heavy taste" },
          { hanzi: "素食主义", pinyin: "sùshí zhǔyì", english: "vegetarianism" },
          { hanzi: "工作习惯", pinyin: "gōngzuò xíguàn", english: "work habits" },
          { hanzi: "陪客户", pinyin: "péi kèhù", english: "with clients" },
          { hanzi: "学习习惯", pinyin: "xuéxí xíguàn", english: "study habits" },
          { hanzi: "复习", pinyin: "fùxí", english: "to review" },
          { hanzi: "预习", pinyin: "yùxí", english: "to preview" },
          { hanzi: "按时", pinyin: "ànshí", english: "on time" },
          { hanzi: "上课", pinyin: "shàng kè", english: "to attend class" },
          { hanzi: "做作业", pinyin: "zuò zuòyè", english: "to do one's homework" }
        ]
      },
  
      {
        title: "Chapter 4",
        words: [
          { hanzi: "房（子）", pinyin: "fáng (zi)", english: "house" },
          { hanzi: "楼", pinyin: "lóu", english: "(storied) building" },
          { hanzi: "小区", pinyin: "xiǎoqū", english: "community" },
          { hanzi: "单元", pinyin: "dānyuán", english: "unit" },
          { hanzi: "留学生", pinyin: "liúxuéshēng", english: "international student" },
          { hanzi: "宿舍", pinyin: "sùshè", english: "dormitory" },
          { hanzi: "客厅", pinyin: "kètīng", english: "living room" },
          { hanzi: "卧室", pinyin: "wòshì", english: "bedroom" },
          { hanzi: "书房", pinyin: "shūfáng", english: "study" },
          { hanzi: "厨房", pinyin: "chúfáng", english: "kitchen" },
          { hanzi: "卫生间", pinyin: "wèishēngjiān", english: "bathroom, toilet" },
          { hanzi: "家具", pinyin: "jiājù", english: "furniture" },
          { hanzi: "家电", pinyin: "jiādiàn", english: "household electrical appliances" },
          { hanzi: "沙发", pinyin: "shāfā", english: "sofa" },
          { hanzi: "床", pinyin: "chuáng", english: "bed" },
          { hanzi: "冰箱", pinyin: "bīngxiāng", english: "refrigerator" },
          { hanzi: "洗衣机", pinyin: "xǐyījī", english: "washing machine" },
          { hanzi: "电话", pinyin: "diànhuà", english: "telephone" },
          { hanzi: "房租", pinyin: "fángzū", english: "rent (for a house, flat, etc.)" },
          { hanzi: "旁边", pinyin: "pángbiān", english: "beside" },
          { hanzi: "地址", pinyin: "dìzhǐ", english: "address" },
          { hanzi: "套", pinyin: "tào", english: "set, suit" },
          { hanzi: "位", pinyin: "wèi", english: "a measure word for persons" },
          { hanzi: "住", pinyin: "zhù", english: "to live" },
          { hanzi: "出租", pinyin: "chūzū", english: "to rent, to lease" },
          { hanzi: "问", pinyin: "wèn", english: "to ask, to inquire" },
          { hanzi: "告诉", pinyin: "gàosu", english: "to tell" },
          { hanzi: "记", pinyin: "jì", english: "to write down, to keep a record of" },
          { hanzi: "喂", pinyin: "wèi", english: "hello (interjection)" },
          { hanzi: "类型", pinyin: "lèixíng", english: "type" },
          { hanzi: "房子", pinyin: "fángzi", english: "house" },
          { hanzi: "公寓", pinyin: "gōngyù", english: "apartment" },
          { hanzi: "别墅", pinyin: "biéshù", english: "villa" },
          { hanzi: "省", pinyin: "shěng", english: "province" },
          { hanzi: "市", pinyin: "shì", english: "city" },
          { hanzi: "区", pinyin: "qū", english: "district" },
          { hanzi: "路", pinyin: "lù", english: "road" },
          { hanzi: "街", pinyin: "jiē", english: "street" },
          { hanzi: "房间", pinyin: "fángjiān", english: "room" },
          { hanzi: "餐厅", pinyin: "cāntīng", english: "dining room" },
          { hanzi: "层", pinyin: "céng", english: "floor" },
          { hanzi: "电视", pinyin: "diànshì", english: "TV" },
          { hanzi: "电脑", pinyin: "diànnǎo", english: "computer" },
          { hanzi: "微波炉", pinyin: "wēibōlú", english: "microwave oven" },
          { hanzi: "烤箱", pinyin: "kǎoxiāng", english: "roaster" },
          { hanzi: "空调", pinyin: "kōngtiáo", english: "air conditioner" },
          { hanzi: "桌子", pinyin: "zhuōzi", english: "desk" },
          { hanzi: "椅子", pinyin: "yǐzi", english: "chair" },
          { hanzi: "书柜", pinyin: "shūguì", english: "bookcase" },
          { hanzi: "衣柜", pinyin: "yīguì", english: "wardrobe" },
          { hanzi: "鞋柜", pinyin: "xiéguì", english: "shoe cabinet" },
          { hanzi: "优点", pinyin: "yōudiǎn", english: "advantage" },
          { hanzi: "交通", pinyin: "jiāotōng", english: "traffic" },
          { hanzi: "环境", pinyin: "huánjìng", english: "environment" },
          { hanzi: "设施", pinyin: "shèshī", english: "facilities" },
          { hanzi: "便利", pinyin: "biànlì", english: "convenient" },
          { hanzi: "优美", pinyin: "yōuměi", english: "beautiful" },
          { hanzi: "齐全", pinyin: "qíquán", english: "complete" }
        ]
      },
  
      {
        title: "Chapter 5",
        words: [
          { hanzi: "数学", pinyin: "shùxué", english: "mathematics" },
          { hanzi: "化学", pinyin: "huàxué", english: "chemistry" },
          { hanzi: "物理", pinyin: "wùlǐ", english: "physics" },
          { hanzi: "外语", pinyin: "wàiyǔ", english: "foreign language" },
          { hanzi: "体育", pinyin: "tǐyù", english: "P.E., sports" },
          { hanzi: "翻译", pinyin: "fānyì", english: "to translate; translation" },
          { hanzi: "成绩", pinyin: "chéngjì", english: "test result" },
          { hanzi: "报纸", pinyin: "bàozhǐ", english: "newspaper" },
          { hanzi: "倍", pinyin: "bèi", english: "times, number equal to the original" },
          { hanzi: "办法", pinyin: "bànfǎ", english: "method, means" },
          { hanzi: "人数", pinyin: "rénshù", english: "number of people" },
          { hanzi: "脸色", pinyin: "liǎnsè", english: "look, complexion" },
          { hanzi: "害怕", pinyin: "hàipà", english: "to be afraid of" },
          { hanzi: "担心", pinyin: "dānxīn", english: "to be worried" },
          { hanzi: "紧张", pinyin: "jǐnzhāng", english: "nervous" },
          { hanzi: "有把握", pinyin: "yǒu bǎwò", english: "confident" },
          { hanzi: "难", pinyin: "nán", english: "difficult" },
          { hanzi: "容易", pinyin: "róngyì", english: "easy" },
          { hanzi: "复习", pinyin: "fùxí", english: "to review" },
          { hanzi: "参加", pinyin: "cānjiā", english: "to take, to sit in" },
          { hanzi: "考", pinyin: "kǎo", english: "to examine, to test" },
          { hanzi: "熬夜", pinyin: "áoyè", english: "to stay up late" },
          { hanzi: "行", pinyin: "xíng", english: "That's OK." },
          { hanzi: "倒", pinyin: "dào", english: "on the contrary (indicating that something is not what one expects)" },
          { hanzi: "哪怕", pinyin: "nǎpà", english: "even if" },
          { hanzi: "不过", pinyin: "búguò", english: "only, but" },
          { hanzi: "自己", pinyin: "zìjǐ", english: "oneself" },
          { hanzi: "连……都……", pinyin: "lián...dōu...", english: "even...all..." },
          { hanzi: "越来越", pinyin: "yuè lái yuè", english: "more and more" },
          { hanzi: "可不", pinyin: "kěbù", english: "exactly" },
          { hanzi: "劳逸结合", pinyin: "láoyì jiéhé", english: "to strike a proper balance between work and leisure" },
          { hanzi: "学科", pinyin: "xuékē", english: "subject" },
          { hanzi: "考试", pinyin: "kǎoshì", english: "examination" },
          { hanzi: "心情", pinyin: "xīnqíng", english: "mood" },
          { hanzi: "会计", pinyin: "kuàijì", english: "accounting" },
          { hanzi: "优秀", pinyin: "yōuxiù", english: "excellent" },
          { hanzi: "良好", pinyin: "liánghǎo", english: "good" },
          { hanzi: "及格", pinyin: "jígé", english: "to pass (an exam)" },
          { hanzi: "不及格", pinyin: "bù jígé", english: "to fail (an exam)" },
          { hanzi: "差", pinyin: "chà", english: "bad" }
        ]
      },
  
      {
        title: "Chapter 6",
        words: [
          { hanzi: "东西", pinyin: "dōngxi", english: "thing, stuff" },
          { hanzi: "商场", pinyin: "shāngchǎng", english: "department store" },
          { hanzi: "市场", pinyin: "shìchǎng", english: "market" },
          { hanzi: "服装", pinyin: "fúzhuāng", english: "clothing" },
          { hanzi: "电子", pinyin: "diànzǐ", english: "electronics" },
          { hanzi: "水果", pinyin: "shuǐguǒ", english: "fruit" },
          { hanzi: "蔬菜", pinyin: "shūcài", english: "vegetables" },
          { hanzi: "用品", pinyin: "yòngpǐn", english: "articles for use" },
          { hanzi: "款式", pinyin: "kuǎnshì", english: "model, style" },
          { hanzi: "价格", pinyin: "jiàgé", english: "price (written)" },
          { hanzi: "价钱", pinyin: "jiàqian", english: "price (spoken)" },
          { hanzi: "牌子", pinyin: "páizi", english: "brand" },
          { hanzi: "名牌", pinyin: "míngpái", english: "famous brand" },
          { hanzi: "顾客", pinyin: "gùkè", english: "customer" },
          { hanzi: "空", pinyin: "kòng", english: "free time, spare time" },
          { hanzi: "网站", pinyin: "wǎngzhàn", english: "website" },
          { hanzi: "购物", pinyin: "gòuwù", english: "to go shopping" },
          { hanzi: "逛", pinyin: "guàng", english: "to stroll" },
          { hanzi: "台", pinyin: "tái", english: "a measure word for electronics" },
          { hanzi: "可靠", pinyin: "kěkào", english: "reliable, trustworthy" },
          { hanzi: "新颖", pinyin: "xīnyǐng", english: "new and original" },
          { hanzi: "划算", pinyin: "huásuàn", english: "cost-effective" },
          { hanzi: "干净", pinyin: "gānjìng", english: "clean" },
          { hanzi: "可能", pinyin: "kěnéng", english: "probably, maybe" },
          { hanzi: "不如", pinyin: "bùrú", english: "not equal to, not as good as" },
          { hanzi: "虽然", pinyin: "suīrán", english: "although" },
          { hanzi: "但是", pinyin: "dànshì", english: "but, however" },
          { hanzi: "什么的", pinyin: "shénmede", english: "and so on, and so forth" },
          { hanzi: "最好", pinyin: "zuìhǎo", english: "it would be best, had better" },
          { hanzi: "上当", pinyin: "shàngdàng", english: "to be taken in, to be fooled" },
          { hanzi: "场所", pinyin: "chǎngsuǒ", english: "site, place" },
          { hanzi: "服装市场", pinyin: "fúzhuāng shìchǎng", english: "garment market" },
          { hanzi: "电子市场", pinyin: "diànzǐ shìchǎng", english: "electronic market" },
          { hanzi: "水果市场", pinyin: "shuǐguǒ shìchǎng", english: "fruit market" },
          { hanzi: "菜市场", pinyin: "càishìchǎng", english: "vegetable market" },
          { hanzi: "花卉市场", pinyin: "huāhuì shìchǎng", english: "flower market" },
          { hanzi: "建材市场", pinyin: "jiàncái shìchǎng", english: "market of building materials" },
          { hanzi: "农贸市场", pinyin: "nóngmào shìchǎng", english: "market of agricultural products" },
          { hanzi: "古玩市场", pinyin: "gǔwán shìchǎng", english: "antique market" },
          { hanzi: "超市", pinyin: "chāoshì", english: "supermarket" },
          { hanzi: "购物中心", pinyin: "gòuwù zhōngxīn", english: "shopping center" },
          { hanzi: "小卖部", pinyin: "xiǎomàibù", english: "corner store" },
          { hanzi: "早市", pinyin: "zǎoshì", english: "morning market" },
          { hanzi: "夜市", pinyin: "yèshì", english: "night market" },
          { hanzi: "～摊", pinyin: "~tān", english: "booth" },
          { hanzi: "～店", pinyin: "~diàn", english: "shop, store" },
          { hanzi: "纽约第五大道", pinyin: "Niǔyuē Dìwǔ Dàdào", english: "Fifth Avenue in New York" },
          { hanzi: "巴黎香榭丽舍大街", pinyin: "Bālí Xiāngxièlìshè Dàjiē", english: "Avenue des Champs-Élysées in Paris" },
          { hanzi: "东京银座", pinyin: "Dōngjīng Yínzuò", english: "Ginza in Tokyo" },
          { hanzi: "香港海港城", pinyin: "Xiānggǎng Hǎigǎngchéng", english: "Harbor City in Hong Kong" },
          { hanzi: "迪拜购物中心", pinyin: "Díbài Gòuwù Zhōngxīn", english: "Dubai Mall" },
          { hanzi: "商品", pinyin: "shāngpǐn", english: "goods, product" },
          { hanzi: "种类", pinyin: "zhǒnglèi", english: "type, kind" },
          { hanzi: "生活用品（日用品）", pinyin: "shēnghuó yòngpǐn (rìyòngpǐn)", english: "articles for daily use" },
          { hanzi: "学习用品", pinyin: "xuéxí yòngpǐn", english: "stationery" },
          { hanzi: "体育用品", pinyin: "tǐyù yòngpǐn", english: "sports goods" },
          { hanzi: "床上用品", pinyin: "chuángshàng yòngpǐn", english: "bedding" },
          { hanzi: "家用电器（家电）", pinyin: "jiāyòng diànqì (jiādiàn)", english: "household electrical appliance" },
          { hanzi: "食品", pinyin: "shípǐn", english: "food" },
          { hanzi: "特点", pinyin: "tèdiǎn", english: "characteristic" },
          { hanzi: "质量", pinyin: "zhìliàng", english: "quality" },
          { hanzi: "优惠", pinyin: "yōuhuì", english: "discounted" },
          { hanzi: "用料（料子）", pinyin: "yòngliào (liàozi)", english: "material used" },
          { hanzi: "讲究", pinyin: "jiǎngjiu", english: "exquisite" },
          { hanzi: "做工", pinyin: "zuògōng", english: "workmanship" },
          { hanzi: "精细", pinyin: "jīngxì", english: "meticulous" }
        ]
      },
  
      {
        title: "Chapter 7",
        words: [
          { hanzi: "假期", pinyin: "jiàqī", english: "holiday, vacation" },
          { hanzi: "女人", pinyin: "nǚrén", english: "woman" },
          { hanzi: "男人", pinyin: "nánrén", english: "man" },
          { hanzi: "老人", pinyin: "lǎorén", english: "elder" },
          { hanzi: "瑜伽", pinyin: "yújiā", english: "yoga" },
          { hanzi: "游戏", pinyin: "yóuxì", english: "game" },
          { hanzi: "心情", pinyin: "xīnqíng", english: "mood" },
          { hanzi: "聚会", pinyin: "jùhuì", english: "to have a party, to get together; get-together" },
          { hanzi: "逛街", pinyin: "guàng jiē", english: "to go shopping" },
          { hanzi: "登山", pinyin: "dēng shān", english: "to climb a mountain" },
          { hanzi: "聊天儿", pinyin: "liáo tiānr", english: "to chat" },
          { hanzi: "睡懒觉", pinyin: "shuì lǎn jiào", english: "to sleep in, to sleep late" },
          { hanzi: "锻炼", pinyin: "duànliàn", english: "to do physical exercise" },
          { hanzi: "过", pinyin: "guò", english: "to pass the time" },
          { hanzi: "明白", pinyin: "míngbai", english: "to get to know, to understand" },
          { hanzi: "选", pinyin: "xuǎn", english: "to select, to choose" },
          { hanzi: "感受", pinyin: "gǎnshòu", english: "to feel, to experience" },
          { hanzi: "无聊", pinyin: "wúliáo", english: "boring" },
          { hanzi: "快乐", pinyin: "kuàilè", english: "happy" },
          { hanzi: "难忘", pinyin: "nánwàng", english: "unforgettable" },
          { hanzi: "有意思", pinyin: "yǒu yìsi", english: "interesting" },
          { hanzi: "有意义", pinyin: "yǒu yìyì", english: "meaningful" },
          { hanzi: "这么", pinyin: "zhème", english: "so, such" },
          { hanzi: "白", pinyin: "bái", english: "in vain" },
          { hanzi: "偶尔", pinyin: "ǒu'ěr", english: "occasionally" },
          { hanzi: "从不", pinyin: "cóngbù", english: "never" },
          { hanzi: "不但", pinyin: "búdàn", english: "not only" },
          { hanzi: "来着", pinyin: "láizhe", english: "an auxiliary word indicating something that happened before" },
          { hanzi: "那还用说", pinyin: "nà hái yòng shuō", english: "of course" },
          { hanzi: "走不动", pinyin: "zǒu bu dòng", english: "cannot walk any farther because of tiredness or weakness" },
          { hanzi: "挺……的", pinyin: "tǐng...de", english: "quite" },
          { hanzi: "哪儿啊", pinyin: "nǎr a", english: "not at all" },
          { hanzi: "周末", pinyin: "zhōumò", english: "weekend" },
          { hanzi: "玩儿游戏", pinyin: "wánr yóuxì", english: "to play games" },
          { hanzi: "健身", pinyin: "jiànshēn", english: "to exercise" },
          { hanzi: "练瑜伽", pinyin: "liàn yújiā", english: "to practice yoga" },
          { hanzi: "唱卡拉OK", pinyin: "chàng kǎlā OK", english: "to sing karaoke" },
          { hanzi: "经常", pinyin: "jīngcháng", english: "often" },
          { hanzi: "有时候", pinyin: "yǒu shíhou", english: "sometimes" },
          { hanzi: "不常", pinyin: "bù cháng", english: "not often" },
          { hanzi: "可……了", pinyin: "kě...le", english: "very" },
          { hanzi: "特别", pinyin: "tèbié", english: "specially" },
          { hanzi: "十分", pinyin: "shífēn", english: "extremely" },
          { hanzi: "相当", pinyin: "xiāngdāng", english: "quite" },
          { hanzi: "够……的", pinyin: "gòu...de", english: "quite, rather, really" },
          { hanzi: "难受", pinyin: "nánshòu", english: "uncomfortable" },
          { hanzi: "倒霉", pinyin: "dǎoméi", english: "unlucky" },
          { hanzi: "充实", pinyin: "chōngshí", english: "rich, full" },
          { hanzi: "平淡", pinyin: "píngdàn", english: "dull" },
          { hanzi: "开心", pinyin: "kāixīn", english: "happy, joyful, delighted" },
          { hanzi: "愉快", pinyin: "yúkuài", english: "happy" }
        ]
      },
  
      {
        title: "Chapter 8",
        words: [
          { hanzi: "攀岩", pinyin: "pānyán", english: "to climb rock" },
          { hanzi: "跆拳道", pinyin: "táiquándào", english: "taekwondo" },
          { hanzi: "博客", pinyin: "bókè", english: "blog" },
          { hanzi: "酷爱", pinyin: "kù'ài", english: "to have a keen interest in (something)" },
          { hanzi: "户外", pinyin: "hùwài", english: "outdoor" },
          { hanzi: "器械", pinyin: "qìxiè", english: "equipment" },
          { hanzi: "宅", pinyin: "zhái", english: "house, residence" },
          { hanzi: "麦霸", pinyin: "màibà", english: "karaoke master" },
          { hanzi: "达人", pinyin: "dárén", english: "expert" },
          { hanzi: "郊外", pinyin: "jiāowài", english: "outskirts, suburb" },
          { hanzi: "附近", pinyin: "fùjìn", english: "near" },
          { hanzi: "网店", pinyin: "wǎngdiàn", english: "online store" },
          { hanzi: "外卖", pinyin: "wàimài", english: "take-out; to provide takeaway/take-out service" },
          { hanzi: "样", pinyin: "yàng", english: "kind, type, sort" },
          { hanzi: "顿", pinyin: "dùn", english: "a measure word for meals" },
          { hanzi: "遍", pinyin: "biàn", english: "a measure word for actions; once through" },
          { hanzi: "拿手", pinyin: "náshǒu", english: "good at, skilled in" },
          { hanzi: "新", pinyin: "xīn", english: "new" },
          { hanzi: "外向", pinyin: "wàixiàng", english: "extroverted" },
          { hanzi: "内向", pinyin: "nèixiàng", english: "introverted" },
          { hanzi: "比如", pinyin: "bǐrú", english: "to take...as an example" },
          { hanzi: "几乎", pinyin: "jīhū", english: "almost" },
          { hanzi: "刚", pinyin: "gāng", english: "just, very recently" },
          { hanzi: "却", pinyin: "què", english: "but, yet, however" },
          { hanzi: "被", pinyin: "bèi", english: "used in the passive voice to indicate the recipient of an action" },
          { hanzi: "嘛", pinyin: "ma", english: "a sentence-final particle indicating that something is obvious" },
          { hanzi: "不同", pinyin: "bùtóng", english: "different" },
          { hanzi: "恰恰相反", pinyin: "qiàqià xiāngfǎn", english: "just the opposite, exactly the reverse" },
          { hanzi: "整天", pinyin: "zhěngtiān", english: "all day long, day and night" },
          { hanzi: "恨不得", pinyin: "hènbude", english: "how one wishes one could" },
          { hanzi: "称为", pinyin: "chēngwéi", english: "to be called" },
          { hanzi: "种", pinyin: "zhǒng", english: "kind, type" },
          { hanzi: "了如指掌", pinyin: "liǎorúzhǐzhǎng", english: "to know something perfectly well" },
          { hanzi: "萝卜青菜，各有所爱", pinyin: "luóbo qīngcài, gè yǒu suǒ ài", english: "everybody has his own preferences" },
          { hanzi: "爱好", pinyin: "àihào", english: "hobbies" },
          { hanzi: "登山", pinyin: "dēng shān", english: "to climb a mountain" },
          { hanzi: "野营", pinyin: "yěyíng", english: "to go camping" },
          { hanzi: "潜水", pinyin: "qiánshuǐ", english: "to dive" },
          { hanzi: "跑酷", pinyin: "pǎokù", english: "parkour" },
          { hanzi: "健身房", pinyin: "jiànshēnfáng", english: "fitness center" },
          { hanzi: "瑜伽", pinyin: "yújiā", english: "to practice yoga" },
          { hanzi: "健美操", pinyin: "jiànměicāo", english: "to do aerobics" },
          { hanzi: "健身器械", pinyin: "jiànshēn qìxiè", english: "fitness equipment" },
          { hanzi: "运动达人", pinyin: "yùndòng dárén", english: "athletic expert" },
          { hanzi: "KTV", pinyin: "KTV", english: "karaoke" },
          { hanzi: "唱歌", pinyin: "chàng gē", english: "to sing" },
          { hanzi: "家里", pinyin: "jiālǐ", english: "at home" },
          { hanzi: "上网（聊天儿）", pinyin: "shàng wǎng (liáo tiānr)", english: "to chat online" },
          { hanzi: "写博客", pinyin: "xiě bókè", english: "to write a blog" },
          { hanzi: "发微博", pinyin: "fā wēibó", english: "to post a microblog" },
          { hanzi: "玩儿游戏", pinyin: "wánr yóuxì", english: "to play a game" },
          { hanzi: "看小说", pinyin: "kàn xiǎoshuō", english: "to read a novel" },
          { hanzi: "宅女", pinyin: "zháinǚ", english: "indoor woman" },
          { hanzi: "宅男", pinyin: "zháinán", english: "indoor man" }
        ]
      },
  
      {
        title: "Chapter 9",
        words: [
          { hanzi: "职业", pinyin: "zhíyè", english: "job, occupation" },
          { hanzi: "理想", pinyin: "lǐxiǎng", english: "ideal" },
          { hanzi: "空乘", pinyin: "kōngchéng", english: "stewardess" },
          { hanzi: "厨师", pinyin: "chúshī", english: "cook, chef" },
          { hanzi: "司机", pinyin: "sījī", english: "driver" },
          { hanzi: "护士", pinyin: "hùshi", english: "nurse" },
          { hanzi: "外交官", pinyin: "wàijiāoguān", english: "diplomat" },
          { hanzi: "教师", pinyin: "jiàoshī", english: "teacher" },
          { hanzi: "保姆", pinyin: "bǎomǔ", english: "baby-sitter, nanny" },
          { hanzi: "乘客", pinyin: "chéngkè", english: "passenger" },
          { hanzi: "餐厅", pinyin: "cāntīng", english: "restaurant" },
          { hanzi: "游客", pinyin: "yóukè", english: "tourist" },
          { hanzi: "关系", pinyin: "guānxi", english: "relation" },
          { hanzi: "工资", pinyin: "gōngzī", english: "salary" },
          { hanzi: "经验", pinyin: "jīngyàn", english: "experience" },
          { hanzi: "名", pinyin: "míng", english: "a measure word for persons with some kind of identity" },
          { hanzi: "适合", pinyin: "shìhé", english: "to fit, to suit" },
          { hanzi: "服务", pinyin: "fúwù", english: "to serve" },
          { hanzi: "照顾", pinyin: "zhàogù", english: "to take care of" },
          { hanzi: "游览", pinyin: "yóulǎn", english: "to visit (a place)" },
          { hanzi: "了解", pinyin: "liǎojiě", english: "to understand" },
          { hanzi: "打工", pinyin: "dǎ gōng", english: "to take a part-time job" },
          { hanzi: "制作", pinyin: "zhìzuò", english: "to make" },
          { hanzi: "希望", pinyin: "xīwàng", english: "to hope; hope" },
          { hanzi: "留", pinyin: "liú", english: "to stay" },
          { hanzi: "赚", pinyin: "zhuàn", english: "to earn" },
          { hanzi: "攒", pinyin: "zǎn", english: "to save (money)" },
          { hanzi: "地道", pinyin: "dìdao", english: "authentic, real" },
          { hanzi: "兼职", pinyin: "jiānzhí", english: "to hold a concurrent post; part-time job" },
          { hanzi: "各", pinyin: "gè", english: "each" },
          { hanzi: "为", pinyin: "wèi", english: "for" },
          { hanzi: "跟", pinyin: "gēn", english: "with" },
          { hanzi: "工作名称", pinyin: "gōngzuò míngchēng", english: "job titles" },
          { hanzi: "收银员", pinyin: "shōuyínyuán", english: "cashier" },
          { hanzi: "秘书", pinyin: "mìshū", english: "secretary" },
          { hanzi: "文员", pinyin: "wényuán", english: "clerk" },
          { hanzi: "快递员", pinyin: "kuàidìyuán", english: "courier" },
          { hanzi: "导购", pinyin: "dǎogòu", english: "shop assistant" },
          { hanzi: "导游", pinyin: "dǎoyóu", english: "tour guide" },
          { hanzi: "教练", pinyin: "jiàoliàn", english: "coach" },
          { hanzi: "工作内容", pinyin: "gōngzuò nèiróng", english: "work content" },
          { hanzi: "娱乐", pinyin: "yúlè", english: "entertainment" },
          { hanzi: "公共服务", pinyin: "gōnggòng fúwù", english: "public service" },
          { hanzi: "义务服务", pinyin: "yìwù fúwù", english: "volunteer service" },
          { hanzi: "咨询", pinyin: "zīxún", english: "to consult" },
          { hanzi: "治疗", pinyin: "zhìliáo", english: "to cure" },
          { hanzi: "工作地点", pinyin: "gōngzuò dìdiǎn", english: "work place" },
          { hanzi: "医院", pinyin: "yīyuàn", english: "hospital" },
          { hanzi: "银行", pinyin: "yínháng", english: "bank" },
          { hanzi: "政府机关", pinyin: "zhèngfǔ jīguān", english: "government" },
          { hanzi: "大使馆", pinyin: "dàshǐguǎn", english: "embassy" },
          { hanzi: "商场", pinyin: "shāngchǎng", english: "shopping mall" },
          { hanzi: "公司", pinyin: "gōngsī", english: "company" },
          { hanzi: "饭店", pinyin: "fàndiàn", english: "restaurant" },
          { hanzi: "工作特点", pinyin: "gōngzuò tèdiǎn", english: "characteristics of jobs" },
          { hanzi: "辛苦", pinyin: "xīnkǔ", english: "laborious" },
          { hanzi: "有趣", pinyin: "yǒuqù", english: "interesting" },
          { hanzi: "有挑战性", pinyin: "yǒu tiǎozhànxìng", english: "challenging" },
          { hanzi: "有意义", pinyin: "yǒu yìyì", english: "meaningful" },
          { hanzi: "赚钱多", pinyin: "zhuàn qián duō", english: "handsomely-paid" },
          { hanzi: "枯燥", pinyin: "kūzào", english: "boring" }
        ]
      },
  
      {
        title: "Chapter 10",
        words: [
          { hanzi: "线路", pinyin: "xiànlù", english: "route, line" },
          { hanzi: "暑假", pinyin: "shǔjià", english: "summer vacation" },
          { hanzi: "要求", pinyin: "yāoqiú", english: "requirement" },
          { hanzi: "风景", pinyin: "fēngjǐng", english: "scenery" },
          { hanzi: "景点", pinyin: "jǐngdiǎn", english: "scenic spot" },
          { hanzi: "外国", pinyin: "wàiguó", english: "foreign (country)" },
          { hanzi: "历史", pinyin: "lìshǐ", english: "history" },
          { hanzi: "文化", pinyin: "wénhuà", english: "culture" },
          { hanzi: "行程", pinyin: "xíngchéng", english: "the route or distance of travel, journey" },
          { hanzi: "些", pinyin: "xiē", english: "some, a few" },
          { hanzi: "帮", pinyin: "bāng", english: "to help" },
          { hanzi: "推荐", pinyin: "tuījiàn", english: "to recommend" },
          { hanzi: "认为", pinyin: "rènwéi", english: "to think, to believe" },
          { hanzi: "开", pinyin: "kāi", english: "to open up" },
          { hanzi: "出发", pinyin: "chūfā", english: "to set out, to start off" },
          { hanzi: "飞", pinyin: "fēi", english: "to fly" },
          { hanzi: "订", pinyin: "dìng", english: "to book, to order" },
          { hanzi: "具体", pinyin: "jùtǐ", english: "concrete, specific" },
          { hanzi: "名", pinyin: "míng", english: "famous, well-known" },
          { hanzi: "优美", pinyin: "yōuměi", english: "beautiful" },
          { hanzi: "不错", pinyin: "búcuò", english: "good" },
          { hanzi: "要是", pinyin: "yàoshi", english: "if, in case" },
          { hanzi: "的话", pinyin: "dehuà", english: "in case that..., if" },
          { hanzi: "等", pinyin: "děng", english: "and so on" },
          { hanzi: "或者", pinyin: "huòzhě", english: "or, either...or..." },
          { hanzi: "感兴趣", pinyin: "gǎn xìngqù", english: "to be interested in" },
          { hanzi: "……城", pinyin: "...chéng", english: "city" },
          { hanzi: "……游", pinyin: "...yóu", english: "a tour of" },
          { hanzi: "旅行", pinyin: "lǚxíng", english: "travel" },
          { hanzi: "假期", pinyin: "jiàqī", english: "vacations" },
          { hanzi: "寒假", pinyin: "hánjià", english: "winter vacation" },
          { hanzi: "年假", pinyin: "niánjià", english: "annual leave" },
          { hanzi: "旅行社", pinyin: "lǚxíngshè", english: "travel agency" },
          { hanzi: "旅行团", pinyin: "lǚxíngtuán", english: "travel group" },
          { hanzi: "导游", pinyin: "dǎoyóu", english: "tour guide" },
          { hanzi: "自由行", pinyin: "zìyóuxíng", english: "self-guided tour" },
          { hanzi: "旅行线路", pinyin: "lǚxíng xiànlù", english: "travel line" },
          { hanzi: "费用", pinyin: "fèiyòng", english: "cost" },
          { hanzi: "坐飞机", pinyin: "zuò fēijī", english: "to take a plane" },
          { hanzi: "坐火车", pinyin: "zuò huǒchē", english: "to take a train" },
          { hanzi: "订机票/火车票", pinyin: "dìng jīpiào / huǒchēpiào", english: "to book a plane/train ticket" },
          { hanzi: "往返机票", pinyin: "wǎngfǎn jīpiào", english: "round-trip ticket" },
          { hanzi: "单程机票", pinyin: "dānchéng jīpiào", english: "one-way ticket" },
          { hanzi: "行李箱", pinyin: "xínglǐxiāng", english: "suitcase" },
          { hanzi: "托运", pinyin: "tuōyùn", english: "to consign" },
          { hanzi: "订酒店", pinyin: "dìng jiǔdiàn", english: "to book a hotel" }
        ]
      }
    ]
  },
];

export default function App() {
console.log("App is rendering");
  
  const [wordsMastered, setWordsMastered] = useState(new Set());
  const [accuracy, setAccuracy] = useState(0);
  const [accuracyStats, setAccuracyStats] = useState({
    attempts: 0,
    totalPercentage: 0,
  });
  const [streak, setStreak] = useState(0);
  const [page, setPage] = useState("landing");
  const [bookIndex, setBookIndex] = useState(null);
  const [chapterIndex, setChapterIndex] = useState(null);
  const [progressData, setProgressData] = useState([
    { day: "Mon", session: "Mon-1", score: 2 },
    { day: "Tue", session: "Tue-1", score: 4 },
    { day: "Wed", session: "Wed-1", score: 3 },
    { day: "Thu", session: "Thu-1", score: 6 },
    { day: "Fri", session: "Fri-1", score: 8 },
    { day: "Sat", session: "Sat-1", score: 7 },
    { day: "Sun", session: "Sun-1", score: 9 },
  ]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [fromDictionary, setFromDictionary] = useState(false);
  const [direction, setDirection] = useState(1);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const answerLockedRef = useRef(false);
  const playClick = () => new Audio("/click.mp3").play().catch(()=>{});
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizData, setQuizData] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState({
    english: "",
    pinyin: "",
  });
  const [isFooterHovered, setIsFooterHovered] = useState(false);
  const [landingPhase, setLandingPhase] = useState("intro");
  const [isMobile, setIsMobile] = useState(false);

  const goodMessages = [
    "Brain = elite. Mandarin fears you now.",
    "You didn’t study… you conquered.",
    "Honestly? Slight overachievement energy.",
    "You ate that quiz and left no crumbs.",
    "Duolingo owl is taking notes from you.",
    "Fluent vibes detected already.",
    "Not perfect, but dangerously close.",
    "You’re that person people copy homework from.",
    "Main character academic comeback.",
    "This is giving scholarship energy.",
    "Your neurons are doing overtime (respectfully).",
    "Lowkey genius behavior.",
    "You didn’t pass, you dominated.",
    "This score? Suspiciously impressive.",
    "Mandarin just became your side hobby.",
    "You’re one quiz away from being annoying smart.",
    "Casual brilliance, we love to see it.",
    "Your brain said ‘light work’.",
    "You understood the assignment.",
    "Next step: flex this somewhere unnecessary."
  ];

  const badMessages = [
    "Well… at least the button worked.",
    "You showed up. That’s something.",
    "Not your best era, but we move.",
    "The effort was… implied.",
    "Plot twist: studying helps.",
    "It’s okay, we pretend this didn’t happen.",
    "Your brain took a personal day.",
    "Let’s call this a warm-up.",
    "Confidence was there. Answers were not.",
    "You guessed with conviction though.",
    "This was more vibes than knowledge.",
    "It’s giving ‘I’ll do better next time’.",
    "Respectfully… try again.",
    "The quiz won this round.",
    "You vs Mandarin: Mandarin won.",
    "We love a comeback story. This is the start.",
    "At least you clicked something.",
    "That score built character.",
    "You didn’t fail, you experimented.",
    "Redemption arc loading..."
  ];

  const randomMessage =
    score > 5
      ? goodMessages[Math.floor(Math.random() * goodMessages.length)]
      : badMessages[Math.floor(Math.random() * badMessages.length)];

  const currentBook = bookIndex !== null ? books[bookIndex] : null;
  const currentChapter =
    bookIndex !== null && chapterIndex !== null
      ? books[bookIndex].chapters[chapterIndex]
      : null;

  const currentWords = currentChapter?.words || [];
  const card = currentWords[index] || {};

  const nextCard = () => {
    const nextIndex = (index + 1) % currentWords.length;
    markWordAsLearned(bookIndex, chapterIndex, nextIndex);
    setIndex(nextIndex);
    setFlipped(false);
    setSelectedAnswer(null);
  };
  
  const startQuiz = () => {
    const words = currentWords;
    const generated = words
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.min(10, words.length))
      .map((word) => {
        const options = [
          (word.english || word.meaning),
          ...words
            .filter((w) => (w.english || w.meaning) !== (word.english || word.meaning))
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map((w) => (w.english || w.meaning)),
        ].sort(() => 0.5 - Math.random());

        return {
          question: word.hanzi,
          correct: (word.english || word.meaning),
          pinyin: word.pinyin || "",
          options,
        };
      });

    setQuizData(generated);
    setQuizIndex(0);
    scoreRef.current = 0;
    answerLockedRef.current = false;
    setScore(0);
    setSelected(null);
    setQuizFinished(false);
    setPage("quiz");
  };
  const generateOptions = () => {
    if (!card) return [];
    const shuffled = [...currentWords]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(w => (w.english || w.meaning));

    if (!shuffled.includes(card.english || card.meaning)) {
      shuffled[Math.floor(Math.random() * shuffled.length)] = (card.english || card.meaning);
    }

    return shuffled.sort(() => 0.5 - Math.random());
  };

  const options = generateOptions();

  const prevCard = () => {
    const previousIndex = (index - 1 + currentWords.length) % currentWords.length;
    markWordAsLearned(bookIndex, chapterIndex, previousIndex);
    setIndex(previousIndex);
    setFlipped(false);
  };

  const getWordKey = (bookIdx, chapterIdx, wordIdx) =>
    `${bookIdx}-${chapterIdx}-${wordIdx}`;

  const markWordAsLearned = (bookIdx, chapterIdx, wordIdx) => {
    setWordsMastered((prev) => {
      const next = new Set(prev);
      next.add(getWordKey(bookIdx, chapterIdx, wordIdx));
      return next;
    });
  };

  const [lastPlayedDate, setLastPlayedDate] = useState(null);

  const updateProgress = (newScore, total) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayLabel = days[new Date().getDay()];

  setProgressData((prev) => {
    const newData = [...prev];
    newData.shift();
    const sameDayCount = prev.filter((entry) => entry.day === dayLabel).length + 1;
    newData.push({
      day: dayLabel,
      session: `${dayLabel}-${sameDayCount}`,
      score: newScore,
    });
    return newData;
  });

  const safeTotal = Math.max(total, 1);
  const safeScore = Math.max(0, Math.min(newScore, safeTotal));
  const currentQuizAccuracy = Math.round((safeScore / safeTotal) * 100);

  setAccuracyStats((prev) => {
    const nextAttempts = prev.attempts + 1;
    const nextTotalPercentage = prev.totalPercentage + currentQuizAccuracy;
    setAccuracy(Math.round(nextTotalPercentage / nextAttempts));

    return {
      attempts: nextAttempts,
      totalPercentage: nextTotalPercentage,
    };
  });

  const todayStr = new Date().toDateString();
  const yesterdayStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toDateString();
  })();

  if (newScore >= Math.floor(total * 0.6)) {
    setStreak((prev) =>
      lastPlayedDate === yesterdayStr
        ? prev + 1
        : lastPlayedDate === todayStr
        ? prev
        : 1
    );
  } else {
    setStreak(0);
  }
  setLastPlayedDate(todayStr);
};

  const buttonStyle = {
  padding: "12px 26px",
  borderRadius: "999px",
  border: "1px solid rgba(255,255,255,0.15)",
  cursor: "pointer",
  fontWeight: 800,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
  color: "#ffffff",
  boxShadow: "0 4px 15px rgba(168,85,247,0.4)",
  transition: "all 0.25s ease",
};

  const pageAnimation = {
    initial: { opacity: 0, x: 80 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -80 },
    transition: { duration: 0.4, ease: "easeInOut" },
  };

  const landingButtonStyle = {
    width: "180px",
    padding: "14px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.25s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "78px",
    background: "transparent",
    border: "1px solid transparent",
    backgroundImage:
      "linear-gradient(#0b0f1a, #0b0f1a), linear-gradient(90deg, #ff8a00, #7dd3fc)",
    backgroundOrigin: "border-box",
    backgroundClip: "padding-box, border-box",
    color: "#ffffff",
    boxSizing: "border-box",
    textAlign: "center",
  };

  useEffect(() => {
    const updateViewportMode = () => {
      setIsMobile(window.innerWidth < 768);
    };

    updateViewportMode();
    window.addEventListener("resize", updateViewportMode);

    return () => window.removeEventListener("resize", updateViewportMode);
  }, []);

  useEffect(() => {
    if (page !== "landing") return undefined;

    setLandingPhase("intro");
    const timer = setTimeout(() => {
      setLandingPhase("main");
    }, 180);

    return () => clearTimeout(timer);
  }, [page]);


  return (
    <div
      style={{
        background: "#0b0f1a",
        color: "#e5e7eb",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Nunito', sans-serif",
      }}
    >

      <AnimatePresence mode="wait">
        {/* LANDING */}
        {page === "dictionary" && (
          <motion.div
            key="dictionary"
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <Dictionary
              books={books}
              onSelectWord={(bookIdx, chapterIdx, wordIdx) => {
                setBookIndex(bookIdx);
                setChapterIndex(chapterIdx);
                setIndex(wordIdx);
                markWordAsLearned(bookIdx, chapterIdx, wordIdx);
                setFromDictionary(true);
                setDirection(1);
                setPage("flashcards");
              }}
              onBack={() => {
                setDirection(-1);
                setPage("landing");
              }}
            />
          </motion.div>
        )}
        {page === "landing" && (
          <motion.div
            {...pageAnimation}
            style={{
              color: "white",
              width: "100%",
              maxWidth: isMobile ? "420px" : "1180px",
              margin: "0 auto",
              padding: isMobile ? "96px 20px 120px" : "96px 24px 120px",
            }}
          >

            {/* HERO */}
            <motion.div
              style={{ marginBottom: isMobile ? "32px" : "40px" }}
              initial={{ opacity: 0, y: -46, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <h1
                style={{
                  fontSize: isMobile ? "2.3rem" : "3rem",
                  fontWeight: "bold",
                  textAlign: "center",
                  lineHeight: 1.08,
                }}
              >
                Ignite your{" "}
               <span className="animated-gradient-text">
                  Mandarin Knowledge
                </span>
              </h1>
              <motion.p
                style={{
                  color: "#9ca3af",
                  marginTop: "16px",
                  textAlign: "center",
                  maxWidth: "640px",
                  marginLeft: "auto",
                  marginRight: "auto",
                  fontSize: isMobile ? "1rem" : "1.125rem",
                }}
                initial={{ opacity: 0, y: -28, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.88, ease: "easeInOut", delay: 0.08 }}
              >
                Flashcards, quizzes, and progress tracking — all in one integrated system.
              </motion.p>
            </motion.div>

            <div style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "center",
              gap: isMobile ? "20px" : "24px",
              padding: isMobile ? "0 0 28px" : "12px 0 40px",
              alignItems: "stretch"
            }}>
              {/* LEFT */}
              <motion.div
                style={{ width: isMobile ? "100%" : "280px" }}
                initial={{ opacity: 0, x: -100, scale: 0.95 }}
                animate={
                  !isMobile
                    ? landingPhase === "main"
                      ? { opacity: 1, x: 0, scale: 1 }
                      : { opacity: 0, x: -100, scale: 0.95 }
                    : undefined
                }
                whileInView={
                  isMobile ? { opacity: 1, x: 0, scale: 1 } : undefined
                }
                viewport={isMobile ? { once: true, amount: 0.35 } : undefined}
                transition={{ duration: 0.7, ease: "easeInOut", delay: 0.1 }}
              >
                <BrainPanel
                  accuracy={accuracy}
                  wordsMastered={wordsMastered}
                  streak={streak}
                />
              </motion.div>

              {/* RIGHT */}
              <motion.div
                style={{ width: isMobile ? "100%" : "280px" }}
                initial={{ opacity: 0, x: 100, scale: 0.95 }}
                animate={
                  !isMobile
                    ? landingPhase === "main"
                      ? { opacity: 1, x: 0, scale: 1 }
                      : { opacity: 0, x: 100, scale: 0.95 }
                    : undefined
                }
                whileInView={
                  isMobile ? { opacity: 1, x: 0, scale: 1 } : undefined
                }
                viewport={isMobile ? { once: true, amount: 0.35 } : undefined}
                transition={{ duration: 0.7, ease: "easeInOut", delay: 0.18 }}
              >
                <ProgressPanel data={progressData} />
              </motion.div>
            </div>
            
            {/* BOOKS */}
            <motion.div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "center",
                alignItems: "center",
                gap: isMobile ? "16px" : "22px",
                flexWrap: "wrap",
              }}
              initial="hidden"
              animate={!isMobile ? (landingPhase === "main" ? "show" : "hidden") : undefined}
              whileInView={isMobile ? "show" : undefined}
              viewport={isMobile ? { once: true, amount: 0.2 } : undefined}
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.22,
                  },
                },
              }}
            >

              {/* Book 1 */}
              <motion.button
                onClick={() => {
                  setBookIndex(0);
                  setPage("chapters");
                }}
                variants={{
                  hidden: { opacity: 0, y: 80, scale: 0.95 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                initial={false}
                animate={landingPhase === "main" ? "show" : "hidden"}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                style={landingButtonStyle}
              >
                <h3 style={{ fontSize: "19px", fontWeight: "bold" }}>Book 1</h3>
                <p style={{ opacity: 0.6, fontSize: "12px" }}>Foundation</p>
              </motion.button>

              {/* Book 2 */}
              <motion.button
                onClick={() => {
                  setBookIndex(1);
                  setPage("chapters");
                }}
                variants={{
                  hidden: { opacity: 0, y: 80, scale: 0.95 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                initial={false}
                animate={landingPhase === "main" ? "show" : "hidden"}
                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.06 }}
                style={landingButtonStyle}
              >
                <h3 style={{ fontSize: "19px", fontWeight: "bold" }}>Book 2</h3>
                <p style={{ opacity: 0.6, fontSize: "12px" }}>Advanced</p>
              </motion.button>

              {/* Book 3 */}
              <motion.button
                onClick={() => {
                  setBookIndex(2);
                  setPage("chapters");
                }}
                variants={{
                  hidden: { opacity: 0, y: 80, scale: 0.95 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                initial={false}
                animate={landingPhase === "main" ? "show" : "hidden"}
                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.12 }}
                style={landingButtonStyle}
              >
                <h3 style={{ fontSize: "19px", fontWeight: "bold" }}>Book 3</h3>
                <p style={{ opacity: 0.6, fontSize: "12px" }}>Intermediate</p>
              </motion.button>

              {/* Dictionary */}
              <motion.button
                onClick={() => setPage("dictionary")}
                variants={{
                  hidden: { opacity: 0, y: 80, scale: 0.95 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                initial={false}
                animate={landingPhase === "main" ? "show" : "hidden"}
                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.18 }}
                style={{ ...landingButtonStyle, color: "#ff8a00" }}
              >
                <h3 style={{ fontSize: "19px", fontWeight: "bold" }}>
                  Dictionary
                </h3>
              </motion.button>

            </motion.div>
          </motion.div>
        )}

        {/* CHAPTERS */}
        {page === "chapters" && (
          <motion.div
            key="chapters"
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ textAlign: "center" }}
          >
            <h2 style={{ marginBottom: "20px", color: "#22d3ee", fontWeight: 800 }}>
              📘 {currentBook?.title}
            </h2>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              {currentBook?.chapters?.map((chap, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{
                    padding: "14px 20px",
                    borderRadius: "20px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer",
                    minWidth: "140px",
                    background: "rgba(255,255,255,0.06)",
                    color: "#ffffff",
                    boxShadow: "0 0 6px rgba(34,211,238,0.25)",
                    backdropFilter: "blur(6px)",
                    transition: "all 0.25s ease",
                  }}
                  onClick={() => {
                    markWordAsLearned(bookIndex, i, 0);
                    setChapterIndex(i);
                    setIndex(0);

                    setTimeout(() => {
                      setDirection(1);
                      setPage("flashcards");
                    }, 80);
                  }}
                >
                  <div style={{ textAlign: "center", lineHeight: "1.2" }}>
                    <div style={{ fontSize: "12px", opacity: 0.7 }}>
                      Chapter {i + 1}
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: "bold" }}>
                      {chap.title.split("·")[1]?.trim() || chap.title}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <motion.button
             whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ ...buttonStyle, marginTop: "20px" }}
              onClick={() => {
                setDirection(-1);
                setPage("landing");
              }}
            >
              ← Back
            </motion.button>
          </motion.div>
        )}

        {/* FLASHCARDS */}
        {page === "flashcards" && (
          <motion.div
            key="flashcards"
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ textAlign: "center" }}
          >
            <h3 style={{ marginBottom: "15px", opacity: 0.7 }}>
              🧠 {currentBook?.title || ""} · {currentChapter?.title || ""}
            </h3>

            {/* Progress Bar */}
            <div style={{ width: "320px", margin: "0 auto 15px auto", background: "rgba(255,255,255,0.1)", borderRadius: "999px", overflow: "visible" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((index + 1) / currentWords.length) * 100}%` }}
                transition={{ duration: 0.4 }}
                style={{
                  height: "8px",
                  background: "linear-gradient(90deg, #ff8a00, #a855f7)"
                }}
              />
            </div>
            <motion.button
             whileHover={{ scale: 1.05 }}
              whileTap={{ opacity: 0.7 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ ...buttonStyle, marginBottom: "15px" }}
              onClick={startQuiz}
            >
              Start Quiz
            </motion.button>

            {/* FLASHCARD MODE */}
            <div style={{ perspective: "1000px", marginBottom: "20px", overflow: "visible", width: "320px", marginLeft: "auto", marginRight: "auto" }}>
            <motion.div
              key={index} // IMPORTANT: triggers animation when card changes
              onClick={() => setFlipped(!flipped)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, rotateY: flipped ? 180 : 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
                
                style={{
                  width: "320px",
                  height: "190px",
                  position: "relative",
                  transformStyle: "preserve-3d",
                  cursor: "pointer",
                  margin: "0 auto",
                  willChange: "transform"
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    borderRadius: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #1f2937, #111827)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(6px)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(0)", 
                  }}
                >
                  <h2 className="gradient-text" style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
                    {card.hanzi}
                  </h2>
                </div>

                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    borderRadius: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "linear-gradient(145deg, #111827, #1f2937)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(6px)",

                    transform: "rotateY(180deg) translateZ(0)",

                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg) translateZ(0)",
                  }}
                >
                  <div>
                    <p style={{ 
                      color: "#9ca3af", 
                      marginBottom: "10px",
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      {card.pinyin}
                    </p>
                    <p style={{ 
                      color: "#f9fafb", 
                      fontWeight: "bold",
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      {card.english}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>



            {/* NAV */}
            <div>
              <motion.button
               whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={buttonStyle}
                onClick={() => { playClick(); prevCard(); }}
              >
                Previous
              </motion.button>

              <motion.button
               whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ ...buttonStyle, marginLeft: "10px" }}
                onClick={() => { playClick(); nextCard(); }}
              >
                Next
              </motion.button>
            </div>

            <p style={{ marginTop: "10px", opacity: 0.7 }}>
              {index + 1} / {currentWords.length}
            </p>

            <motion.button
             whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ ...buttonStyle, marginTop: "20px" }}
              onClick={() => {
                setDirection(-1);
                if (fromDictionary) {
                  setPage("dictionary");
                  setFromDictionary(false);
                } else {
                  setPage("chapters");
                }
              }}
            >
              ← Back
            </motion.button>
          </motion.div>
        )}

        {page === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ textAlign: "center" }}
          >
            {showAnswer && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%) scale(1.05)",
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "20px",
                  padding: "30px 40px",
                  border: "1px solid rgba(255,255,255,0.4)", // ✨ NEW: white outline
                  boxShadow: "0 0 30px rgba(34,211,238,0.5)", 
                  zIndex: 10,
                  textAlign: "center",
                  animation: "fadeIn 0.3s ease",
                }}
              >
                <p style={{ 
                  marginBottom: "6px", 
                  opacity: 0.7,
                  fontSize: "14px"
                }}>Correct answer</p>
                <h2 style={{ 
                  color: "#22d3ee", 
                  fontWeight: 900,
                  fontSize: "28px"
                }}>
                  {correctAnswer.english}
                </h2>
                <p style={{
                  marginTop: "8px",
                  color: "#e5e7eb",
                  opacity: 0.82,
                  fontSize: "15px"
                }}>
                  {correctAnswer.pinyin}
                </p>
              </div>
            )}
            <h2 style={{ 
              marginBottom: "10px", 
                fontSize: "42px", 
                fontWeight: 800, 
                marginBottom: "10px",
                letterSpacing: "0.5px"
              }}> 
              Quiz Time</h2>

            {quizData.length > 0 && (
              <>
                <motion.h1
                  key={quizData[quizIndex]?.question}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    marginBottom: "20px",
                    color: "#ffffff",
                    fontFamily: "'Nunito', 'Poppins', sans-serif",
                    fontSize: "35px",
                    fontWeight: 800,
                    letterSpacing: "1px"
                  }}
                >
                  {quizData[quizIndex]?.question}
                </motion.h1>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {quizData[quizIndex]?.options.map((opt, i) => (
              <motion.button
                key={i}
                
                style={{
                  ...buttonStyle,
                  boxShadow: "none",
                  padding: "16px",
                    borderRadius: "999px",
                    cursor: "pointer",
                    fontWeight: 700,
                    color: "#fff",
                    position: "relative",
                    zIndex: 1,

                    border: "1px solid transparent",

                    backgroundImage: `
                      linear-gradient(#0b0f1a, #0b0f1a),
                      linear-gradient(270deg, #ff8a00, #a855f7, #7dd3fc, #ff8a00)
                    `,
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",

                    backgroundSize: "100% 100%, 300% 300%",
                    animation: "gradientMove 4s linear infinite",
                    backgroundImage: `
                    linear-gradient(
                      ${
                        selected === opt
                          ? opt === quizData[quizIndex].correct
                            ? "rgba(34,197,94,0.25)"   // green glow
                            : "rgba(239,68,68,0.25)"   // red glow
                          : "#0b0f1a"
                      },
                      ${
                        selected === opt
                          ? opt === quizData[quizIndex].correct
                            ? "green"
                            : "red"
                          : "#0b0f1a"
                      }
                    ),
                    linear-gradient(270deg, #ff8a00, #a855f7, #7dd3fc, #ff8a00)
                  `,
                }}
                onClick={() => {
  if (answerLockedRef.current) return;
  answerLockedRef.current = true;

  const isCorrect = opt === quizData[quizIndex].correct;
  const newScore = isCorrect ? scoreRef.current + 1 : scoreRef.current;
  const nextIndex = quizIndex + 1;
  const isLastQuestion = nextIndex >= quizData.length;

  // Capture everything NOW before any async
  setSelected(opt);

  if (isCorrect) {
    scoreRef.current = newScore;
    setScore(newScore);
  } else {
    setCorrectAnswer({
      english: quizData[quizIndex].correct,
      pinyin: quizData[quizIndex].pinyin,
    });
    setShowAnswer(true);
  }

  setTimeout(() => {
    setShowAnswer(false);
    setSelected(null);
    answerLockedRef.current = false;

    if (isLastQuestion) {
      setQuizFinished(true);
      updateProgress(newScore, quizData.length);
      setScore(newScore);
      setPage("quiz-result");
    } else {
      setQuizIndex(nextIndex);
    }
  }, 1200);
}}
              >
                {opt}
              </motion.button>
                  ))}
                </div>

                <p style={{ marginTop: "10px" }}>
                  {quizData.length > 0 ? quizIndex + 1 : 0} / {quizData.length || 0}
                </p>

                <motion.p
                  key={score}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  🎯 Score: {score}
                </motion.p>
              </>
            )}
          </motion.div>
        )}

        {page === "quiz-result" && (
          <motion.div
            key="quiz-result"
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ textAlign: "center" }}
          >
            <Confetti numberOfPieces={200} recycle={false} />
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "900",
                color: "#ffffff",
                marginBottom: "10px",
                textShadow: "0 0 20px rgba(168,85,247,0.6)"
              }}
            >
              ✨ Quiz Finished ✨
            </h1>
            <h2 style={{
              color: "#ffffff",
              fontFamily: "'Nunito', 'Poppins', sans-serif",
              fontWeight: 900
            }}>
              🏆 Your Score: {score} / {quizData.length}
            </h2>
            <p style={{
              marginTop: "10px",
              opacity: 0.8,
              fontStyle: "italic"
            }}>
              {randomMessage}
            </p>

            <motion.button
             whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ ...buttonStyle, marginTop: "20px" }}
              onClick={() => {
                setDirection(-1);
                setPage("chapters");
              }}
            >
              Back to Chapters
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        style={{
          position: "fixed",
          bottom: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <motion.div
          onMouseEnter={() => setIsFooterHovered(true)}
          onMouseLeave={() => setIsFooterHovered(false)}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: isFooterHovered ? 0.7 : 0.4, y: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut", delay: 0.05 }}
          style={{
            fontSize: "12px",
            fontWeight: 300,
            letterSpacing: "1.6px",
            backgroundImage: "linear-gradient(90deg, #ff8a00, #7dd3fc)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            whiteSpace: "nowrap",
            pointerEvents: "auto",
          }}
        >
          Crafted by Kiranatasha
        </motion.div>
      </div>
    </div>
  );
}
