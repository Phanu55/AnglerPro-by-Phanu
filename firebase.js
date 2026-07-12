// ==========================================================================
// Firebase Configuration & Firestore + Auth Integration
// AnglerPro - Connected to Firebase Firestore & Authentication
// ==========================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyClcIXAfEgtD-nwz2Guqm14EBTm8fi2Uc4",
    authDomain: "anglerpro-cf31d.firebaseapp.com",
    projectId: "anglerpro-cf31d",
    storageBucket: "anglerpro-cf31d.firebasestorage.app",
    messagingSenderId: "498191679874",
    appId: "1:498191679874:web:405406b55166f5fc9e8f9b",
    measurementId: "G-SSR0RNJGXS"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================================================================
// Default Products - 36 รายการ (คันเบ็ด | รอก | เหยื่อปลอม | อาหารตกปลา)
// ==========================================================================
const defaultProducts = [
    // ===== คันเบ็ด (ROD) x9 =====
    {
        id: 1, title: "คันเบ็ดคาร์บอนพรีเมียม Pro-Series", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 3200, discountedPrice: 2590, discountPct: 19, isNew: true, rating: 4.9,
        emoji: "🎣", gradient: "linear-gradient(135deg, #1a3a5c 0%, #0d5c8a 100%)",
        image: "https://images.unsplash.com/photo-1544552866-d3ed42594ebd?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดไฮคาร์บอนน้ำหนักเบาพิเศษ ผลิตจากวัสดุคาร์บอนไฟเบอร์ความหนาแน่นสูง นำเข้าจากประเทศญี่ปุ่น มีความเหนียวและสปริงตัวดีเยี่ยม",
        specs: ["วัสดุ: High-Modulus Carbon Fiber 100%", "ความยาว: 6.6 ฟุต (2 ท่อน)", "เวทสาย: 8-17 lb", "เวทเหยื่อ: 7-21 กรัม", "ด้ามจับ: ไม้ก๊อกธรรมชาติ", "ไกด์: Fuji O-Ring"]
    },
    {
        id: 2, title: "คันเบ็ดไฟเบอร์กลาส Ultra-Light UL", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 1800, discountedPrice: 1290, discountPct: 28, rating: 4.7,
        emoji: "🎣", gradient: "linear-gradient(135deg, #0f3d5c 0%, #1a7a9a 100%)",
        image: "https://images.unsplash.com/photo-1530836369250-59df47427152?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดน้ำหนักเบาสุดๆ สำหรับตกปลาเล็กในลำธารหรือบึงน้ำนิ่ง วัสดุไฟเบอร์กลาสคุณภาพสูง",
        specs: ["วัสดุ: Fiberglass Composite HM", "ความยาว: 5.6 ฟุต (1 ท่อน)", "เวทสาย: 2-6 lb", "เวทเหยื่อ: 1/32-1/4 oz", "น้ำหนัก: 78 กรัม", "เหมาะสำหรับ: ปลาเล็ก-กลาง"]
    },
    {
        id: 3, title: "คันเบ็ดทะเลสแตนเลส Heavy-Duty Jigging", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 5500, discountedPrice: 4290, discountPct: 22, isHot: true, rating: 4.8,
        emoji: "🎣", gradient: "linear-gradient(135deg, #1c3a6e 0%, #1e5799 100%)",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดสำหรับตกทะเลน้ำลึก ออกแบบมาเพื่อรับมือกับปลาขนาดใหญ่ มีความแข็งแกร่งสูง ทนการกัดกร่อนของน้ำเค็ม",
        specs: ["วัสดุ: Nano Carbon X-Weave", "ความยาว: 6 ฟุต", "เวทสาย: PE 2-4", "เวทเหยื่อ: 100-200 กรัม", "ด้ามจับ: EVA Grip กันลื่น", "ทน: น้ำเค็ม/น้ำจืด"]
    },
    {
        id: 4, title: "คันเบ็ดเทเลสโคปพกพา Travel Rod", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 950, discountedPrice: 690, discountPct: 27, rating: 4.5,
        emoji: "🎣", gradient: "linear-gradient(135deg, #2d5986 0%, #1e3f66 100%)",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดพับเก็บได้ขนาดกระทัดรัด พกพาง่าย เหมาะสำหรับนักตกปลาที่ชอบเดินทาง ยืดออกได้ 6 ท่อน",
        specs: ["พับได้: 6 ท่อน", "ความยาวเต็ม: 6 ฟุต", "ความยาวพับ: 43 ซม.", "วัสดุ: Carbon+Glass Mixed", "น้ำหนัก: 185 กรัม", "กระเป๋าใส่: รวมอยู่ในชุด"]
    },
    {
        id: 5, title: "คันเบ็ดคาสติ้ง Baitcaster Pro X7", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 4200, discountedPrice: 3490, discountPct: 17, rating: 4.8,
        emoji: "🎣", gradient: "linear-gradient(135deg, #163a5f 0%, #1a6491 100%)",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดสำหรับรอกเบทคาสติ้งโดยเฉพาะ แรงและสปริงตัวสูง เหมาะสำหรับตกปลาช่อน ปลากะพง",
        specs: ["แอ็กชัน: Fast-Extra Fast", "พาวเวอร์: Medium-Heavy", "ความยาว: 7 ฟุต", "เวทเหยื่อ: 14-42 กรัม", "ไกด์: SiC Ceramic Ring", "วัสดุด้าม: Winn Grip Pro"]
    },
    {
        id: 21, title: "คันเบ็ดโยนไกล Surf Casting 12ft", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 3800, discountedPrice: 2990, discountPct: 21, rating: 4.6,
        emoji: "🌊", gradient: "linear-gradient(135deg, #01579b 0%, #0288d1 100%)",
        image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดยาวพิเศษสำหรับตกปลาชายหาด โยนเหยื่อได้ไกลมาก เหมาะกับปลาทะเลชายฝั่ง",
        specs: ["ความยาว: 12 ฟุต", "เวทเหยื่อ: 80-150 กรัม", "แอ็กชัน: Medium-Fast", "วัสดุ: IM7 Carbon", "ไกด์: Alconite Ring", "ใช้งาน: ชายหาด/ทะเล"]
    },
    {
        id: 22, title: "คันเบ็ด Fly Fishing 4wt Classic", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 6500, discountedPrice: 5290, discountPct: 19, isNew: true, rating: 4.9,
        emoji: "🪶", gradient: "linear-gradient(135deg, #33691e 0%, #689f38 100%)",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ด Fly Fishing สไตล์คลาสสิก น้ำหนักเบา สปริงตัวนุ่มนวล เหมาะสำหรับลำธารและทะเลสาบ",
        specs: ["เวท: 4wt", "ความยาว: 8.6 ฟุต", "ท่อน: 4 ท่อน", "วัสดุ: Graphite Premium", "แอ็กชัน: Medium", "กระเป๋า: Cordura Case"]
    },
    {
        id: 23, title: "คันเบ็ด Ice Fishing แข็งแรงพิเศษ", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 1200, discountedPrice: 890, discountPct: 26, rating: 4.4,
        emoji: "❄️", gradient: "linear-gradient(135deg, #0277bd 0%, #4fc3f7 100%)",
        image: "https://images.unsplash.com/photo-1484318571209-661cf29a69c3?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดสั้นพิเศษสำหรับตกปลาใต้น้ำแข็ง ทนต่ออุณหภูมิต่ำ ด้ามจับ EVA กันลื่น",
        specs: ["ความยาว: 60 ซม.", "เวทสาย: 2-8 lb", "วัสดุ: Solid Fiberglass", "ด้าม: EVA Anti-Freeze", "น้ำหนัก: 95 กรัม", "ใช้งาน: ตกปลาน้ำแข็ง"]
    },
    {
        id: 24, title: "คันเบ็ด Boat Rod ตกปลาเรือ 7ft", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 4800, discountedPrice: 3890, discountPct: 19, rating: 4.7,
        emoji: "⛵", gradient: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
        image: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=600&h=600&fit=crop&q=80",
        description: "คันเบ็ดสำหรับตกปลาจากเรือ แข็งแรงรับน้ำหนักได้มาก เหมาะกับปลากะพงทะเลและปลาชนิดใหญ่",
        specs: ["ความยาว: 7 ฟุต", "พาวเวอร์: Heavy", "เวทสาย: PE 3-5", "ด้าม: Cork Premium", "ไกด์: Fuji KW", "ใช้งาน: ตกจากเรือ"]
    },

    // ===== รอกตกปลา (REEL) x9 =====
    {
        id: 6, title: "รอกสปินนิ่งโลหะผสม All-Alloy 3000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 1890, discountedPrice: 1450, discountPct: 23, isHot: true, rating: 4.8,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
        image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&h=600&fit=crop&q=80",
        description: "รอกสปินนิ่งระดับพรีเมียม ตัวเรือนอลูมิเนียมอัลลอยด์ ลูกปืน 9+1 ระบบเบรกคาร์บอนไฟเบอร์",
        specs: ["ลูกปืน: 9+1 Stainless Steel BB", "อัตราทด: 5.2:1", "เบรกสูงสุด: 8 กก.", "ความจุสาย: PE 2.0/150m", "น้ำหนัก: 245 กรัม", "ตัวเรือน: Full Aluminum"]
    },
    {
        id: 7, title: "รอกสปินนิ่งจิ๊กกิ้ง Jigging King 5000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 3500, discountedPrice: 2790, discountPct: 20, rating: 4.9,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #1a252f 0%, #2980b9 100%)",
        image: "https://images.unsplash.com/photo-1516738901171-8eb4ec13b3cf?w=600&h=600&fit=crop&q=80",
        description: "รอกสปินนิ่งขนาดใหญ่สำหรับตกปลาทะเล รับน้ำหนักสายได้มาก เบรกแรงสูงสุด 15 กก.",
        specs: ["ลูกปืน: 11+1 BB", "อัตราทด: 4.7:1", "เบรกสูงสุด: 15 กก.", "ความจุสาย: PE 3.0/300m", "น้ำหนัก: 390 กรัม", "IPX5: กันน้ำ"]
    },
    {
        id: 8, title: "รอกเบทคาสติ้ง Baitcast Elite XR", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 2800, discountedPrice: 2190, discountPct: 22, rating: 4.7,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #263238 0%, #37474f 100%)",
        image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=600&fit=crop&q=80",
        description: "รอกเบทคาสติ้งระดับมืออาชีพ ระบบแบรกแม่เหล็กปรับได้ 12 ระดับ โยนเหยื่อได้ไกลและแม่นยำ",
        specs: ["ลูกปืน: 11 BB + 1 RB", "อัตราทด: 7.3:1", "เบรกแม่เหล็ก: 12 ระดับ", "สปูล: อลูมิเนียม CNC", "น้ำหนัก: 178 กรัม", "ความจุสาย: 12lb/100y"]
    },
    {
        id: 9, title: "รอกไฟฟ้าทะเลลึก Electric Reel 3000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 12000, discountedPrice: 9490, discountPct: 21, isNew: true, rating: 5.0,
        emoji: "🔋", gradient: "linear-gradient(135deg, #0d2137 0%, #1a4a7a 100%)",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80",
        description: "รอกไฟฟ้าสำหรับตกปลาน้ำลึก มีมอเตอร์พลังสูง ดึงสายอัตโนมัติจากความลึกได้ถึง 300 เมตร",
        specs: ["พลังมอเตอร์: 180W", "ความลึกสูงสุด: 300 เมตร", "ความเร็วดึง: 100m/min", "จอ LCD: แสดงความลึก", "แบตเตอรี่: 12V DC", "น้ำหนัก: 1.8 กก."]
    },
    {
        id: 10, title: "รอกน้ำจืด Freshwater Light 1000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 680, discountedPrice: 490, discountPct: 28, rating: 4.5,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #1a3a5c 0%, #2e86de 100%)",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=600&fit=crop&q=80",
        description: "รอกสปินนิ่งขนาดเล็กน้ำหนักเบา เหมาะสำหรับตกปลาน้ำจืดและปลาเล็ก คุณภาพเกินราคา",
        specs: ["ลูกปืน: 5+1 BB", "อัตราทด: 5.1:1", "เบรก: 3 กก.", "ความจุสาย: 4lb/150m", "น้ำหนัก: 195 กรัม", "เหมาะ: ปลาน้ำจืดทุกชนิด"]
    },
    {
        id: 25, title: "รอกสปินนิ่ง Saltwater Pro 8000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 5200, discountedPrice: 4190, discountPct: 19, isHot: true, rating: 4.8,
        emoji: "🌊", gradient: "linear-gradient(135deg, #006064 0%, #00838f 100%)",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be8d?w=600&h=600&fit=crop&q=80",
        description: "รอกสปินนิ่งทนทานน้ำเค็ม ตัวเรือนกันเกลือ ลูกปืน sealed ป้องกันน้ำทะเล",
        specs: ["ลูกปืน: 12+1 Sealed BB", "อัตราทด: 4.9:1", "เบรก: 18 กก.", "ความจุ: PE 4.0/400m", "กันเกลือ: Corrosion Shield", "น้ำหนัก: 450 กรัม"]
    },
    {
        id: 26, title: "รอก Fly Reel Large Arbor 5/6", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 4500, discountedPrice: 3690, discountPct: 18, rating: 4.7,
        emoji: "🪶", gradient: "linear-gradient(135deg, #37474f 0%, #607d8b 100%)",
        image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=600&h=600&fit=crop&q=80",
        description: "รอก Fly Fishing ดีไซน์ Large Arbor ดึงสายเร็ว ตัวเรือนอลูมิเนียม CNC แข็งแรง",
        specs: ["ขนาด: 5/6 wt", "วัสดุ: CNC Aluminum", "เบรก: Disc Drag System", "Arbor: Large 3.5\"", "น้ำหนัก: 165 กรัม", "สี: Matte Black"]
    },
    {
        id: 27, title: "รอกมัลติplier Multiplier 20lb", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 3200, discountedPrice: 2590, discountPct: 19, rating: 4.6,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #212121 0%, #424242 100%)",
        image: "https://images.unsplash.com/photo-1583212292454-1fe6220013f7?w=600&h=600&fit=crop&q=80",
        description: "รอกมัลติplier สำหรับตกปลาทะเลลึก อัตราทดสูง ดึงปลาใหญ่ได้อย่างมีประสิทธิภาพ",
        specs: ["อัตราทด: 6.2:1", "เบรก: Star Drag 12 กก.", "ความจุ: 20lb/350y", "ลูกปืน: 4+1 BB", "สปูล: Aluminum", "ใช้งาน: ทะเลลึก"]
    },
    {
        id: 28, title: "รอกสปินนิ่ง Beginner Set 2000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 890, discountedPrice: 590, discountPct: 34, rating: 4.4,
        emoji: "🎁", gradient: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
        image: "https://images.unsplash.com/photo-1520975916090-3105856dac48?w=600&h=600&fit=crop&q=80",
        description: "รอกสปินนิ่งสำหรับผู้เริ่มต้น ใช้งานง่าย ราคาประหยัด มาพร้อมสาย PE 150 เมตร",
        specs: ["ลูกปืน: 4+1 BB", "อัตราทด: 5.0:1", "เบรก: 4 กก.", "รวมสาย: PE 1.5/150m", "น้ำหนัก: 210 กรัม", "เหมาะ: มือใหม่"]
    },

    // ===== เหยื่อปลอม (LURE) x9 =====
    {
        id: 11, title: "เหยื่อปลอม Crankbait 3D Mirror", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 350, discountedPrice: 280, discountPct: 20, isHot: true, rating: 4.8,
        emoji: "🐟", gradient: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อปลอม Crankbait ลายเกล็ดปลา 3D สะท้อนแสงได้ดีเยี่ยม แอ็กชันส่ายหางพริ้วไหว",
        specs: ["ประเภท: Crankbait ดำลึก 1.5-2.5m", "ความยาว: 7.5 ซม.", "น้ำหนัก: 12 กรัม", "วัสดุ: ABS แข็งพิเศษ", "เบ็ด: สามทาง เบอร์ 6", "เอฟเฟกต์: เสียงลูกปืน"]
    },
    {
        id: 12, title: "เหยื่อยาง Soft Plastic Swimbait Pro", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 290, discountedPrice: 220, discountPct: 24, rating: 4.7,
        emoji: "🐟", gradient: "linear-gradient(135deg, #006064 0%, #00acc1 100%)",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อยางนุ่มเคลื่อนไหวเสมือนจริง หางแบนส่ายได้เอง แม้ดึงช้า มีกลิ่นล่อปลาพิเศษ",
        specs: ["วัสดุ: Soft PVC + สารล่อ", "ขนาด: 4 นิ้ว / 6 นิ้ว", "น้ำหนัก: 8/15 กรัม", "สี: 6 สีให้เลือก", "หาง: Paddle Tail", "กลิ่น: Shrimp+Garlic"]
    },
    {
        id: 13, title: "เหยื่อช้อน Spoon Lure Silver Flash", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 180, discountedPrice: 129, discountPct: 28, rating: 4.6,
        emoji: "🥄", gradient: "linear-gradient(135deg, #37474f 0%, #78909c 100%)",
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อช้อนโลหะสแตนเลสสะท้อนแสงจ้า เคลื่อนไหวแบบสั่นสะเทือนในน้ำ เหมาะสำหรับตกปลาช่อน",
        specs: ["วัสดุ: Stainless Steel 304", "ขนาด: 5 / 7 / 10 กรัม", "ผิว: Chrome Plated Mirror", "เบ็ด: Single Hook แหลมคม", "ใช้งาน: น้ำจืด-น้ำเค็ม", "สี: เงิน / ทอง / ทองแดง"]
    },
    {
        id: 14, title: "เหยื่อกบยาง Frog Lure Hollow Body", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 320, discountedPrice: 249, discountPct: 22, rating: 4.8,
        emoji: "🐸", gradient: "linear-gradient(135deg, #1b5e20 0%, #43a047 100%)",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อกบยางตัวนิ่ม ลอยน้ำได้ทนทาน เหมาะสำหรับตกปลาในพื้นที่มีผักตบชวาและสาหร่าย",
        specs: ["ตัวเหยื่อ: Hollow Body Frog", "วัสดุ: TPR Rubber นิ่ม", "น้ำหนัก: 14 กรัม", "ความยาว: 6.5 ซม.", "เบ็ด: Double Hook Weedless", "ใช้งาน: พื้นที่รก / ผักตบ"]
    },
    {
        id: 15, title: "เหยื่อปลาหมึกแต็คเกิล Jig Squid 100g", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 450, discountedPrice: 360, discountPct: 20, isNew: true, rating: 4.9,
        emoji: "🦑", gradient: "linear-gradient(135deg, #4a0072 0%, #9c27b0 100%)",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อปลาหมึกสำหรับตกปลาทะเล ลายฟลูออเรสเซนต์เรืองแสงในน้ำลึก ดึงดูดปลาทูน่า",
        specs: ["น้ำหนัก: 100 กรัม", "ความยาว: 18 ซม.", "สี: เรืองแสง UV", "เบ็ด: Treble Hook 3x", "ความลึก: 50-200 เมตร", "ใช้งาน: ทะเลน้ำลึก"]
    },
    {
        id: 16, title: "เหยื่อปลอมกุ้ง Shrimp Lure Egi Style", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 380, discountedPrice: 299, discountPct: 21, rating: 4.7,
        emoji: "🦐", gradient: "linear-gradient(135deg, #b71c1c 0%, #e57373 100%)",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อปลอมรูปกุ้งสไตล์ Egi สำหรับตกหมึกกล้วยและปลาหมึก เคลื่อนไหวเสมือนกุ้งจริง",
        specs: ["น้ำหนัก: 20 กรัม", "ความยาว: 10 ซม.", "ผิว: ผ้าตาข่ายพิเศษ", "เบ็ด: ปลายแหลมคู่", "เป้าหมาย: หมึก / ปลาหมึก", "สี: 8 สีให้เลือก"]
    },
    {
        id: 29, title: "เหยื่อปลอม Topwater Popper 90mm", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 420, discountedPrice: 329, discountPct: 22, rating: 4.8,
        emoji: "💦", gradient: "linear-gradient(135deg, #0277bd 0%, #29b6f6 100%)",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อ Popper ลอยผิวน้ำ สร้างเสียงดังดึงดูดปลาช่อนและปลากะพง เหมาะตอนเช้า-เย็น",
        specs: ["ประเภท: Topwater Popper", "ความยาว: 90 มม.", "น้ำหนัก: 16 กรัม", "วัสดุ: ABS Hard Body", "เบ็ด: Treble #4", "ใช้งาน: ผิวน้ำ"]
    },
    {
        id: 30, title: "เหยื่อปลอม Jerkbait Suspending 110", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 390, discountedPrice: 310, discountPct: 21, rating: 4.7,
        emoji: "🐠", gradient: "linear-gradient(135deg, #004d40 0%, #00897b 100%)",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อ Jerkbait แบบ Suspending กระตุกแล้วลอยกลางน้ำ แอ็กชันสมจริง ล่อปลากะพงได้ดี",
        specs: ["ประเภท: Suspending Jerkbait", "ความยาว: 110 มม.", "น้ำหนัก: 14 กรัม", "ดำลึก: 1-2 เมตร", "เบ็ด: Treble #6", "สี: 10 สี"]
    },
    {
        id: 31, title: "ชุดเหยื่อปลอม Mix Set 12 ชิ้น", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 890, discountedPrice: 690, discountPct: 22, isHot: true, rating: 4.9,
        emoji: "🎁", gradient: "linear-gradient(135deg, #e65100 0%, #ff9800 100%)",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop&q=80",
        description: "ชุดเหยื่อปลอมครบเซ็ต 12 ชิ้น หลากหลายประเภท เหมาะสำหรับมือใหม่และมืออาชีพ",
        specs: ["จำนวน: 12 ชิ้น", "ประเภท: Crank/Spoon/Soft/Jig", "กล่อง: Tackle Box พร้อม", "น้ำหนักรวม: 280 กรัม", "ใช้งาน: น้ำจืด-เค็ม", "ประหยัด: 25% จากซื้อแยก"]
    },

    // ===== อาหารตกปลา (BAIT) x9 =====
    {
        id: 17, title: "เหยื่อป่นคริลไฮเกรด Arctic Krill Mix", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 180, discountedPrice: 120, discountPct: 33, isHot: true, rating: 4.8,
        emoji: "🎯", gradient: "linear-gradient(135deg, #e65100 0%, #ff8f00 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อป่นสูตรเข้มข้น ผสมคริลแดงอาร์กติก 30% แตกตัวในน้ำสร้างหมอกล่อปลา",
        specs: ["น้ำหนัก: 800 กรัม", "คริล: 30%", "แตกตัว: 3-5 นาที", "ผสม: น้ำ 1:1", "อายุ: 12 เดือน", "เป้าหมาย: ปลาเกล็ดทุกชนิด"]
    },
    {
        id: 18, title: "เหยื่อหนอนตกปลา Worm Bait Premium", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 95, discountedPrice: 69, discountPct: 27, rating: 4.6,
        emoji: "🪱", gradient: "linear-gradient(135deg, #4e342e 0%, #795548 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "หนอนเหยื่อพรีเมียมขนาดใหญ่ เลี้ยงด้วยมูลวัวอินทรีย์ กลิ่นดึงดูดปลาทุกชนิด 100 ตัว",
        specs: ["จำนวน: 100 ตัว/กล่อง", "ขนาด: 6-8 ซม.", "เลี้ยงด้วย: มูลวัวอินทรีย์", "ใช้ได้กับ: ปลาทุกชนิด", "เก็บรักษา: ที่มืดและเย็น", "อายุ: 2 สัปดาห์"]
    },
    {
        id: 19, title: "เม็ดอาหารปลาน้ำหนัก Pellet Feeder 1kg", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 220, discountedPrice: 165, discountPct: 25, rating: 4.7,
        emoji: "🌾", gradient: "linear-gradient(135deg, #f57f17 0%, #ffa000 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "เม็ดอาหารปลาสูตรพิเศษเสริมโปรตีน 40% มีสารล่อปลา Betaine ช่วยกระตุ้นการกินอาหาร",
        specs: ["โปรตีน: 40%", "ขนาดเม็ด: 4 / 6 / 8 มม.", "สารล่อ: Betaine + Amino", "น้ำหนัก: 1 กิโลกรัม", "ความชื้น: ต่ำกว่า 12%", "ใช้งาน: ล่อปลาในบ่อ"]
    },
    {
        id: 20, title: "ข้าวโพดหมักล่อปลา Corn Bait Fermented", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 75, discountedPrice: 55, discountPct: 27, rating: 4.5,
        emoji: "🌽", gradient: "linear-gradient(135deg, #f9a825 0%, #f57f17 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "ข้าวโพดหมักสูตรพิเศษ กลิ่นหอมล่อปลาได้ดีเยี่ยม นิยมใช้ตกปลาตะเพียนและปลาไน",
        specs: ["น้ำหนัก: 500 กรัม", "กลิ่น: หมักข้าวโพด-วานิลลา", "ใช้กับ: ปลาตะเพียน / ปลาไน", "บรรจุ: ถุงสุญญากาศ", "เก็บรักษา: แช่เย็น", "อายุ: 1 เดือน (แช่เย็น)"]
    },
    {
        id: 32, title: "เหยื่อป่นสูตรปลาช่อน Snakehead Mix", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 250, discountedPrice: 185, discountPct: 26, isNew: true, rating: 4.8,
        emoji: "🐍", gradient: "linear-gradient(135deg, #33691e 0%, #558b2f 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "เหยื่อป่นสูตรเฉพาะสำหรับตกปลาช่อน กลิ่นเข้มข้น ผสมน้ำมันปลาและสารกระตุ้น",
        specs: ["น้ำหนัก: 1 กิโลกรัม", "กลิ่น: Fish Oil + Garlic", "แตกตัว: ช้า 10-15 นาที", "เป้าหมาย: ปลาช่อน", "ผสม: น้ำ 1:0.8", "อายุ: 18 เดือน"]
    },
    {
        id: 33, title: "ไข่ปลาแห้งคัดเกรด Premium Roe", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 320, discountedPrice: 249, discountPct: 22, rating: 4.7,
        emoji: "🥚", gradient: "linear-gradient(135deg, #ff6f00 0%, #ffca28 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "ไข่ปลาแห้งคัดเกรดพรีเมียม ใช้เป็นเหยื่อหรือผสมเหยื่อป่น กลิ่นหอมล่อปลาได้ดี",
        specs: ["น้ำหนัก: 200 กรัม", "แหล่งที่มา: ปลาแซลมอน", "รูปแบบ: เม็ดแห้ง", "ใช้กับ: ปลาทุกชนิด", "เก็บ: แช่เย็น", "อายุ: 6 เดือน"]
    },
    {
        id: 34, title: "น้ำมันล่อปลา Attractant Oil 100ml", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 150, discountedPrice: 99, discountPct: 34, rating: 4.6,
        emoji: "💧", gradient: "linear-gradient(135deg, #bf360c 0%, #ff5722 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "น้ำมันล่อปลาสูตรเข้มข้น หยดลงเหยื่อหรือผสมเหยื่อป่น กระจายกลิ่นในน้ำได้กว้าง",
        specs: ["ปริมาตร: 100 มล.", "กลิ่น: Shrimp + Anise", "ใช้: 2-3 หยด/เหยื่อ", "ผสมได้: กับเหยื่อทุกชนิด", "บรรจุ: ขวดหยด", "อายุ: 24 เดือน"]
    },
    {
        id: 35, title: "ขนมปังป่น Groundbait Bread Mix", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 65, discountedPrice: 45, discountPct: 31, rating: 4.4,
        emoji: "🍞", gradient: "linear-gradient(135deg, #795548 0%, #a1887f 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "ขนมปังป่นคุณภาพสูง ใช้ผสมเหยื่อป่นหรือทำเป็นลูกเหยื่อ แตกตัวในน้ำได้ดี",
        specs: ["น้ำหนัก: 500 กรัม", "ผสม: น้ำ 1:1", "แตกตัว: 2-4 นาที", "ใช้กับ: ปลาเกล็ด", "เก็บ: ที่แห้ง", "อายุ: 6 เดือน"]
    },
    {
        id: 36, title: "ชุดเหยื่อตกปลาครบเซ็ต Starter Kit", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 590, discountedPrice: 449, discountPct: 24, isHot: true, rating: 4.9,
        emoji: "🎁", gradient: "linear-gradient(135deg, #4527a0 0%, #7e57c2 100%)",
        image: "https://images.unsplash.com/photo-1572055108216-aa17f4a98b98?w=600&h=600&fit=crop&q=80",
        description: "ชุดเหยื่อตกปลาครบเซ็ตสำหรับมือใหม่ ประกอบด้วยเหยื่อป่น หนอน ข้าวโพด และน้ำมันล่อปลา",
        specs: ["เหยื่อป่น: 800g", "หนอน: 50 ตัว", "ข้าวโพดหมัก: 500g", "น้ำมันล่อ: 50ml", "กล่อง: Tackle Box", "ประหยัด: 30%"]
    }
];

// ==========================================================================
// Firestore Functions
// ==========================================================================

export async function fetchProductsFromFirestore() {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const products = [];
        querySnapshot.forEach((docSnap) => {
            products.push({ firestoreId: docSnap.id, ...docSnap.data() });
        });
        console.log(`✅ โหลดสินค้าจาก Firestore สำเร็จ: ${products.length} รายการ`);
        products.sort((a, b) => (a.id || 0) - (b.id || 0));
        return products;
    } catch (error) {
        console.error("❌ เกิดข้อผิดพลาดในการดึงข้อมูลจาก Firestore:", error);
        throw error;
    }
}

export async function seedProductsToFirestore() {
    try {
        const existingSnapshot = await getDocs(collection(db, "products"));
        const expected = defaultProducts.length;

        if (existingSnapshot.size >= expected) {
            console.log(`ℹ️ Firestore มีสินค้า ${existingSnapshot.size} รายการ - อัปเดตข้อมูลล่าสุด`);
        } else {
            console.log(`🌱 Seed สินค้า ${expected} รายการเข้า Firestore...`);
        }

        for (const product of defaultProducts) {
            await setDoc(doc(db, "products", String(product.id)), product);
        }
        console.log(`✅ Sync สินค้า ${expected} รายการสำเร็จ!`);
    } catch (error) {
        console.error("❌ เกิดข้อผิดพลาดในการ Seed ข้อมูล:", error);
        throw error;
    }
}

export async function saveOrderToFirestore(orderData) {
    try {
        const docRef = await addDoc(collection(db, "orders"), {
            ...orderData,
            createdAt: new Date().toISOString(),
            status: "pending"
        });
        console.log(`✅ บันทึกคำสั่งซื้อเรียบร้อย - Order ID: ${docRef.id}`);
        return docRef.id;
    } catch (error) {
        console.error("❌ เกิดข้อผิดพลาดในการบันทึกคำสั่งซื้อ:", error);
        throw error;
    }
}

export { db };

// ==========================================================================
// Firebase Authentication
// ==========================================================================
const auth = getAuth(app);

export async function registerUser(email, password, displayName) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        displayName,
        email,
        createdAt: new Date().toISOString(),
        role: "customer"
    });
    return userCredential.user;
}

export async function loginUser(email, password) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
}

export async function logoutUser() {
    await signOut(auth);
}

export function onAuthChange(callback) {
    return onAuthStateChanged(auth, callback);
}

export { auth };
