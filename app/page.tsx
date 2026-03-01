import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { ChatFeed, MessageData } from "./components/ChatFeed";
import { ChatInput } from "./components/ChatInput";

const DUMMY_MESSAGES: MessageData[] = [
  {
    id: "1",
    role: "ai",
    content: "Ayubowan! I am your Ayurvedic wellness guide. Based on our previous session, how is your energy flow today?",
  },
  {
    id: "2",
    role: "user",
    content: "I've been feeling quite restless and having trouble staying asleep past 3 AM. My mind feels very active.",
  },
  {
    id: "3",
    role: "ai",
    content: "That sounds like a Vata imbalance, typical of the 'Vata time' (2 AM - 6 AM). I recommend our calming Ashwagandha infusion to ground your energy and soothe your nervous system before rest.",
    product: {
      name: "Nidra Ashwagandha",
      price: "LKR 4,500",
      description: "Ancient Vata-pacifying herbs for deep, restorative sleep cycles.",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsggDOTlK5deK7-zabk0TnMCDAhnh1lMnfS4uS_bz5CNQ1v2iOFucguutNxdsQR7hgBEGYnz94cxgoMBgmRLh9VXfd7zO32NDQwS0bl1Tvs98U3RLgSS_Jdz4Gv4Wy58WSyQ-N7cRsj3JY-o8NJ67KTS75dTrjgFsLowWactDlhUgmflkc-AAQeGPX80ce-L5Njm9Pb8bHF7-5oTO2wDs8PbYz7mjvfwn591UGvWI-r68iV7aLumr_vs6qaVGtuw0xpNsXhS_waJzI"
    }
  }
];

export default function Home() {
  return (
    <Layout>
      <Header />
      <ChatFeed messages={DUMMY_MESSAGES} />
      <ChatInput />
    </Layout>
  );
}
