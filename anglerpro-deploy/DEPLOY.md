# วิธี Deploy โปรเจกต์ AnglerPro ขึ้น Firebase Hosting

โปรเจกต์นี้เชื่อมต่อกับ Firebase Firestore + Authentication ไว้แล้ว
(project id: `anglerpro-cf31d`) โครงสร้างไฟล์ถูกจัดให้พร้อม deploy แล้ว ดังนี้:

```
deploy/
├── firebase.json          # ตั้งค่า Hosting
├── .firebaserc            # ระบุ project id
├── firestore.rules         # กฎความปลอดภัยของฐานข้อมูล
├── firestore.indexes.json  # index (ว่างไว้ก่อน)
└── public/
    ├── index.html
    ├── app.js
    ├── firebase.js
    └── styles.css
```

## ขั้นตอน Deploy

1. ติดตั้ง Firebase CLI (ถ้ายังไม่มี)
   ```bash
   npm install -g firebase-tools
   ```

2. Login เข้าบัญชี Firebase ของคุณ (จะเปิดเบราว์เซอร์ให้ล็อกอิน)
   ```bash
   firebase login
   ```

3. เข้าไปที่โฟลเดอร์ `deploy` ที่แนบมา แล้วตรวจสอบว่า project id ตรงกับที่คุณใช้จริง
   ```bash
   cd deploy
   firebase use anglerpro-cf31d
   ```
   > ถ้ายังไม่เคยสร้างโปรเจกต์นี้ใน Firebase Console ให้สร้างก่อนที่
   > https://console.firebase.google.com และเปิดใช้งาน Firestore + Authentication (Email/Password)

4. Deploy ทั้ง Hosting และ Firestore Rules พร้อมกัน
   ```bash
   firebase deploy --only hosting,firestore:rules
   ```

5. เสร็จแล้ว CLI จะให้ลิงก์เว็บไซต์ เช่น `https://anglerpro-cf31d.web.app`

## หมายเหตุสำคัญ

- **Seed ข้อมูลสินค้า**: โค้ดมีฟังก์ชัน `seedProductsToFirestore()` อยู่แล้วใน `firebase.js`
  ต้องเรียกใช้ครั้งแรก (เช่น เปิดหน้าเว็บแล้วรันผ่าน console หรือเพิ่มปุ่ม admin)
  เพื่อ sync สินค้า 36 รายการเข้า Firestore ก่อนใช้งานจริง
- **ความปลอดภัยของ orders**: ตอนนี้ `saveOrderToFirestore()` ยังไม่ได้ผูก `uid`
  ของผู้ใช้ที่ login เข้าไปในข้อมูล order แนะนำให้เพิ่ม `uid: auth.currentUser?.uid`
  ตอนบันทึก order เพื่อให้กฎความปลอดภัยที่ตั้งไว้ (`firestore.rules`) ทำงานถูกต้อง
- **API Key ที่โผล่ใน `firebase.js`**: เป็นเรื่องปกติสำหรับ Firebase Web SDK
  (ไม่ใช่ความลับ) แต่ควรตั้งค่า App Check หรือจำกัด API key ใน Google Cloud Console
  เพื่อป้องกันการเรียกใช้จากโดเมนอื่น
