// ==========================================================================
// Firebase Configuration & Firestore + Auth Integration
// AnglerPro - Connected to Firebase Firestore & Authentication
// ==========================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, doc, setDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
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
// Default Products - 12 รายการ (คันเบ็ด | รอก | เหยื่อปลอม | อาหารตกปลา)
// ==========================================================================
const defaultProducts = [
    // ===== คันเบ็ด (ROD) x3 =====
    {
        id: 1, title: "คันเบ็ดคาร์บอนพรีเมียม Pro-Series", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 3200, discountedPrice: 2590, discountPct: 19, isNew: true, rating: 4.9,
        emoji: "🎣", gradient: "linear-gradient(135deg, #1a3a5c 0%, #0d5c8a 100%)",
        image: "images/rod-telescopic-gold.png",
        description: "คันเบ็ดไฮคาร์บอนน้ำหนักเบาพิเศษ ผลิตจากวัสดุคาร์บอนไฟเบอร์ความหนาแน่นสูง นำเข้าจากประเทศญี่ปุ่น มีความเหนียวและสปริงตัวดีเยี่ยม",
        specs: ["วัสดุ: High-Modulus Carbon Fiber 100%", "ความยาว: 6.6 ฟุต (2 ท่อน)", "เวทสาย: 8-17 lb", "เวทเหยื่อ: 7-21 กรัม", "ด้ามจับ: ไม้ก๊อกธรรมชาติ", "ไกด์: Fuji O-Ring"]
    },
    {
        id: 2, title: "คันเบ็ดไฟเบอร์กลาส Ultra-Light UL", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 1800, discountedPrice: 1290, discountPct: 28, rating: 4.7,
        emoji: "🎣", gradient: "linear-gradient(135deg, #0f3d5c 0%, #1a7a9a 100%)",
        image: "images/rod-cork-spinning.png",
        description: "คันเบ็ดน้ำหนักเบาสุดๆ สำหรับตกปลาเล็กในลำธารหรือบึงน้ำนิ่ง วัสดุไฟเบอร์กลาสคุณภาพสูง",
        specs: ["วัสดุ: Fiberglass Composite HM", "ความยาว: 5.6 ฟุต (1 ท่อน)", "เวทสาย: 2-6 lb", "เวทเหยื่อ: 1/32-1/4 oz", "น้ำหนัก: 78 กรัม", "เหมาะสำหรับ: ปลาเล็ก-กลาง"]
    },
    {
        id: 3, title: "คันเบ็ดทะเลสแตนเลส Heavy-Duty Jigging", category: "rod", categoryName: "คันเบ็ด",
        originalPrice: 5500, discountedPrice: 4290, discountPct: 22, isHot: true, rating: 4.8,
        emoji: "🎣", gradient: "linear-gradient(135deg, #1c3a6e 0%, #1e5799 100%)",
        image: "images/rod-baitcast-pro.png",
        description: "คันเบ็ดสำหรับตกทะเลน้ำลึก ออกแบบมาเพื่อรับมือกับปลาขนาดใหญ่ มีความแข็งแกร่งสูง ทนการกัดกร่อนของน้ำเค็ม",
        specs: ["วัสดุ: Nano Carbon X-Weave", "ความยาว: 6 ฟุต", "เวทสาย: PE 2-4", "เวทเหยื่อ: 100-200 กรัม", "ด้ามจับ: EVA Grip กันลื่น", "ทน: น้ำเค็ม/น้ำจืด"]
    },

    // ===== รอกตกปลา (REEL) x3 =====
    {
        id: 6, title: "รอกสปินนิ่งโลหะผสม All-Alloy 3000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 1890, discountedPrice: 1450, discountPct: 23, isHot: true, rating: 4.8,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
        image: "images/reel-baitcast-chrome.png",
        description: "รอกสปินนิ่งระดับพรีเมียม ตัวเรือนอลูมิเนียมอัลลอยด์ ลูกปืน 9+1 ระบบเบรกคาร์บอนไฟเบอร์",
        specs: ["ลูกปืน: 9+1 Stainless Steel BB", "อัตราทด: 5.2:1", "เบรกสูงสุด: 8 กก.", "ความจุสาย: PE 2.0/150m", "น้ำหนัก: 245 กรัม", "ตัวเรือน: Full Aluminum"]
    },
    {
        id: 7, title: "รอกสปินนิ่งจิ๊กกิ้ง Jigging King 5000", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 3500, discountedPrice: 2790, discountPct: 20, rating: 4.9,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #1a252f 0%, #2980b9 100%)",
        image: "images/reel-electric-power.png",
        description: "รอกสปินนิ่งขนาดใหญ่สำหรับตกปลาทะเล รับน้ำหนักสายได้มาก เบรกแรงสูงสุด 15 กก.",
        specs: ["ลูกปืน: 11+1 BB", "อัตราทด: 4.7:1", "เบรกสูงสุด: 15 กก.", "ความจุสาย: PE 3.0/300m", "น้ำหนัก: 390 กรัม", "IPX5: กันน้ำ"]
    },
    {
        id: 8, title: "รอกเบทคาสติ้ง Baitcast Elite XR", category: "reel", categoryName: "รอกตกปลา",
        originalPrice: 2800, discountedPrice: 2190, discountPct: 22, rating: 4.7,
        emoji: "⚙️", gradient: "linear-gradient(135deg, #263238 0%, #37474f 100%)",
        image: "images/reel-baitcast-chroma.png",
        description: "รอกเบทคาสติ้งระดับมืออาชีพ ระบบแบรกแม่เหล็กปรับได้ 12 ระดับ โยนเหยื่อได้ไกลและแม่นยำ",
        specs: ["ลูกปืน: 11 BB + 1 RB", "อัตราทด: 7.3:1", "เบรกแม่เหล็ก: 12 ระดับ", "สปูล: อลูมิเนียม CNC", "น้ำหนัก: 178 กรัม", "ความจุสาย: 12lb/100y"]
    },

    // ===== เหยื่อปลอม (LURE) x3 =====
    {
        id: 11, title: "เหยื่อปลอม Crankbait 3D Mirror", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 350, discountedPrice: 280, discountPct: 20, isHot: true, rating: 4.8,
        emoji: "🐟", gradient: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
        image: "images/lure-crankbait-blue.png",
        description: "เหยื่อปลอม Crankbait ลายเกล็ดปลา 3D สะท้อนแสงได้ดีเยี่ยม แอ็กชันส่ายหางพริ้วไหว",
        specs: ["ประเภท: Crankbait ดำลึก 1.5-2.5m", "ความยาว: 7.5 ซม.", "น้ำหนัก: 12 กรัม", "วัสดุ: ABS แข็งพิเศษ", "เบ็ด: สามทาง เบอร์ 6", "เอฟเฟกต์: เสียงลูกปืน"]
    },
    {
        id: 12, title: "เหยื่อยาง Soft Plastic Swimbait Pro", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 290, discountedPrice: 220, discountPct: 24, rating: 4.7,
        emoji: "🐟", gradient: "linear-gradient(135deg, #006064 0%, #00acc1 100%)",
        image: "images/lure-jerkbait-green.png",
        description: "เหยื่อยางนุ่มเคลื่อนไหวเสมือนจริง หางแบนส่ายได้เอง แม้ดึงช้า มีกลิ่นล่อปลาพิเศษ",
        specs: ["วัสดุ: Soft PVC + สารล่อ", "ขนาด: 4 นิ้ว / 6 นิ้ว", "น้ำหนัก: 8/15 กรัม", "สี: 6 สีให้เลือก", "หาง: Paddle Tail", "กลิ่น: Shrimp+Garlic"]
    },
    {
        id: 13, title: "เหยื่อช้อน Spoon Lure Silver Flash", category: "lure", categoryName: "เหยื่อปลอม",
        originalPrice: 180, discountedPrice: 129, discountPct: 28, rating: 4.6,
        emoji: "🥄", gradient: "linear-gradient(135deg, #37474f 0%, #78909c 100%)",
        image: "images/lure-spoon-silver.png",
        description: "เหยื่อช้อนโลหะสแตนเลสสะท้อนแสงจ้า เคลื่อนไหวแบบสั่นสะเทือนในน้ำ เหมาะสำหรับตกปลาช่อน",
        specs: ["วัสดุ: Stainless Steel 304", "ขนาด: 5 / 7 / 10 กรัม", "ผิว: Chrome Plated Mirror", "เบ็ด: Single Hook แหลมคม", "ใช้งาน: น้ำจืด-น้ำเค็ม", "สี: เงิน / ทอง / ทองแดง"]
    },

    // ===== อาหารตกปลา (BAIT) x3 =====
    {
        id: 17, title: "เหยื่อตกปลา OSAKA สูตรปลานิล", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 220, discountedPrice: 165, discountPct: 25, isHot: true, rating: 4.9,
        emoji: "🐟", gradient: "linear-gradient(135deg, #e65100 0%, #ff8f00 100%)",
        image: "images/bait-osaka.png",
        description: "เหยื่อตกปลาระดับพรีเมียมจากโอซาก้า สูตรเฉพาะสำหรับตกปลานิลและปลาเกล็ด แตกตัวและกระจายกลิ่นได้ดีเยี่ยม",
        specs: ["แบรนด์: OSAKA (โอซาก้า)", "สูตร: ปลานิล / ปลาเกล็ด", "น้ำหนัก: 150 กรัม", "คุณสมบัติ: แตกตัวไว ฟุ้งกระจายได้ดี", "คำเตือน: ห้ามรับประทาน"]
    },
    {
        id: 18, title: "เหยื่อป่น น้องมายด์ ขนมปังกลิ่นกล้วย", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 65, discountedPrice: 45, discountPct: 31, rating: 4.8,
        emoji: "🍌", gradient: "linear-gradient(135deg, #4e342e 0%, #795548 100%)",
        image: "images/bait-nongmind.jpg",
        description: "ขนมปังสูตรเข้มข้นกลิ่นกล้วยหอม ตราน้องมายด์ สูตร 5 ยอดนิยม แตกตัวในน้ำได้ดีเยี่ยม เรียกปลาเข้าฝูงเร็ว",
        specs: ["แบรนด์: น้องมายด์", "สูตร: สูตร 5 (ขนมปังกลิ่นกล้วย)", "น้ำหนัก: 150 กรัม", "เป้าหมาย: ปลาสวาย ปลาเกล็ด ปลาหนัง", "วิธีใช้: ผสมน้ำหมาดๆ พร้อมปั้นเหยื่อ"]
    },
    {
        id: 19, title: "เหยื่อตกปลา แปดแล้ว ไผ่เขียวสูตรเข้มข้น", category: "bait", categoryName: "อาหารตกปลา",
        originalPrice: 95, discountedPrice: 69, discountPct: 27, rating: 4.7,
        emoji: "🎋", gradient: "linear-gradient(135deg, #f57f17 0%, #ffa000 100%)",
        image: "images/bait-eightgreen.jpg",
        description: "เหยื่อตกปลาสูตรไผ่เขียวเข้มข้น ตราแปดแล้ว สำหรับตกปลาน้ำจืดทุกชนิด กลิ่นหอมเฉพาะตัว ดึงดูดปลาได้ผลดีเยี่ยม",
        specs: ["แบรนด์: แปดแล้ว", "สูตร: ไผ่เขียวเข้มข้น", "น้ำหนัก: 120 กรัม", "เป้าหมาย: ปลาน้ำจืดทุกประเภท", "การใช้งาน: ตกปลาธรรมชาติ / บ่อแข่ง"]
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
        
        // ลบสินค้าเก่าทั้งหมดที่มีใน Firestore
        console.log(`🧹 กำลังเคลียร์สินค้าเก่าใน Firestore (${existingSnapshot.size} รายการ)...`);
        for (const docSnap of existingSnapshot.docs) {
            await deleteDoc(doc(db, "products", docSnap.id));
        }

        const expected = defaultProducts.length;
        console.log(`🌱 Seed สินค้า ${expected} รายการเข้า Firestore...`);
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
