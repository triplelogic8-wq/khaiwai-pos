{
// ================= basics =================
const CF=window.KHAIWAI_CONFIG||{};
const K='khaiwai-app-v2',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const baht=n=>'฿'+Math.round(Number(n)||0).toLocaleString('th-TH');
const now=()=>Date.now(),hm=t=>new Date(t).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});
const mins=t=>Math.max(0,Math.round((now()-t)/60000));
const dayKey=(t=now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const uid=()=>now().toString(36)+Math.random().toString(36).slice(2,6);
const clone=o=>JSON.parse(JSON.stringify(o));
const CH={grab:{name:'GrabFood',color:'#00b14f'},lineman:{name:'LINE MAN',color:'#06c755'},shopee:{name:'ShopeeFood',color:'#ee4d2d'},robinhood:{name:'Robinhood',color:'#7b3fe4'}};
const DEFCH={grab:{on:true,gp:30,up:0},lineman:{on:true,gp:30,up:0},shopee:{on:true,gp:25,up:0},robinhood:{on:false,gp:0,up:0}};
const PAY={cash:'เงินสด',pp:'พร้อมเพย์',card:'โอน/บัตร',app:'แอปเดลิเวอรี'};
const NOTES=['ไม่เผ็ด','เผ็ดน้อย','เผ็ดมาก','ไม่ใส่ผัก','ไม่ใส่ผงชูรส','แยกน้ำ','ใส่กล่อง'];
const ROLES={owner:'เจ้าของ',cashier:'แคชเชียร์',kitchen:'ครัว'};
const VIEWS={owner:['sell','tables','kitchen','stock','report','menu','shop'],cashier:['sell','tables','kitchen','stock'],kitchen:['kitchen']};
// ================= ประเภทร้าน (business presets) =================
// tb=มีโต๊ะ · kt=มีครัว/บาร์ · st=เปิดสต็อกให้เลย · code=ใช้บาร์โค้ด/รหัสสินค้า · exp=มีวันหมดอายุ · weigh=ขายเป็นน้ำหนัก
const BIZ={
 food:{n:'ร้านอาหาร / ตามสั่ง',ic:'c-bowl',tb:1,kt:1,st:0,code:0,exp:0,item:'เมนู',items:'เมนูของร้าน',one:'จาน',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกเมนู',
  cats:'จานเดียว, กับข้าว, ทานเล่น, เครื่องดื่ม',
  smp:[['กะเพราหมูสับ',60,'จานเดียว','พิเศษ+10, ไข่ดาว+10, ไข่เจียว+10'],['ข้าวผัดกุ้ง',70,'จานเดียว','พิเศษ+10, ไข่ดาว+10'],['ผัดไทยกุ้งสด',65,'จานเดียว','พิเศษ+15'],['ข้าวมันไก่',50,'จานเดียว','พิเศษ+10, ไก่ทอด+10'],['ต้มยำกุ้ง',120,'กับข้าว','น้ำข้น+0, น้ำใส+0'],['แกงเขียวหวานไก่',70,'กับข้าว',''],['ลาบหมู',60,'กับข้าว',''],['ส้มตำไทย',50,'กับข้าว','ใส่ปู+10, ไข่เค็ม+15'],['ไก่ทอด',80,'ทานเล่น',''],['ปอเปี๊ยะทอด',45,'ทานเล่น',''],['ชาไทยเย็น',35,'เครื่องดื่ม','หวานน้อย+0, ปั่น+10'],['กาแฟเย็น',40,'เครื่องดื่ม','หวานน้อย+0'],['โค้ก',20,'เครื่องดื่ม',''],['น้ำเปล่า',10,'เครื่องดื่ม',''],['ข้าวสวย',10,'เพิ่มเติม',''],['ไข่ดาว',10,'เพิ่มเติม','']]},
 cafe:{n:'คาเฟ่ / ร้านกาแฟ',ic:'c-cup',tb:1,kt:1,st:0,code:0,exp:0,item:'เมนู',items:'เมนูเครื่องดื่มและของว่าง',one:'แก้ว',kname:'บาร์',ksend:'ส่งบาร์',pick:'เลือกเมนู',
  cats:'กาแฟ, ชา, นม/โกโก้, เบเกอรี่',notes:'หวานน้อย, ไม่ใส่น้ำตาล, น้ำแข็งน้อย, ร้อน, ปั่น, ใส่แก้วลูกค้า',
  smp:[['อเมริกาโน่ร้อน',45,'กาแฟ','เพิ่มช็อต+15'],['อเมริกาโน่เย็น',50,'กาแฟ','เพิ่มช็อต+15, หวานน้อย+0'],['ลาเต้ร้อน',55,'กาแฟ','เพิ่มช็อต+15'],['ลาเต้เย็น',60,'กาแฟ','เพิ่มช็อต+15, นมอัลมอนด์+15'],['คาปูชิโน่',60,'กาแฟ',''],['มอคค่าเย็น',65,'กาแฟ',''],['เอสเพรสโซ่',40,'กาแฟ',''],['มัทฉะลาเต้เย็น',65,'ชา','เพิ่มมัทฉะ+15'],['ชาไทยเย็น',45,'ชา','ไข่มุก+10'],['ชามะนาว',40,'ชา',''],['โกโก้เย็น',55,'นม/โกโก้',''],['นมสดเย็น',45,'นม/โกโก้',''],['ครัวซองต์',55,'เบเกอรี่',''],['เค้กช็อกโกแลต',75,'เบเกอรี่',''],['คุกกี้',35,'เบเกอรี่','']]},
 boba:{n:'ชานมไข่มุก / ชาผลไม้',ic:'c-boba',tb:0,kt:1,st:0,code:0,exp:0,item:'เมนู',items:'เมนูเครื่องดื่ม',one:'แก้ว',kname:'คิวชง',ksend:'ส่งคิวชง',pick:'เลือกเมนู',
  cats:'ชานม, ชาผลไม้, นม, ท็อปปิ้ง',notes:'หวาน 100%, หวาน 50%, หวาน 25%, ไม่ใส่น้ำตาล, น้ำแข็งน้อย, ไม่ใส่น้ำแข็ง, แยกไข่มุก',
  smp:[['ชานมไข่มุก',45,'ชานม','ไข่มุก+10, บุกใส+10, วิปครีม+15, แก้วใหญ่+10'],['ชานมไต้หวัน',40,'ชานม','แก้วใหญ่+10'],['ชาเขียวนมไข่มุก',45,'ชานม','ไข่มุก+10'],['โอวัลตินไข่มุก',45,'ชานม','ไข่มุก+10'],['นมสดบราวน์ชูการ์ไข่มุก',55,'ชานม','ไข่มุก+10'],['ชามะนาว',35,'ชาผลไม้','เยลลี่+10'],['ชาพีช',40,'ชาผลไม้','เยลลี่+10'],['ชาลิ้นจี่',40,'ชาผลไม้',''],['ชามะนาวโซดา',45,'ชาผลไม้',''],['นมชมพู',40,'นม',''],['นมสดมัทฉะ',50,'นม',''],['ไข่มุกเพิ่ม',10,'ท็อปปิ้ง',''],['เยลลี่',10,'ท็อปปิ้ง',''],['วิปครีม',15,'ท็อปปิ้ง','']]},
 bakery:{n:'เบเกอรี่ / ร้านขนม',ic:'c-bread',tb:0,kt:0,st:1,code:0,exp:1,item:'สินค้า',items:'ขนมและเครื่องดื่ม',one:'ชิ้น',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'ขนมปัง, เค้ก, คุกกี้, ของคาว, เครื่องดื่ม',
  smp:[['ครัวซองต์',55,'ขนมปัง',''],['ขนมปังโฮลวีท',65,'ขนมปัง',''],['เดนิชลูกเกด',55,'ขนมปัง',''],['บราวนี่',45,'เค้ก',''],['เค้กกล้วยหอม',50,'เค้ก',''],['ชีสเค้ก',85,'เค้ก',''],['คุกกี้ช็อกชิป',30,'คุกกี้',''],['มาการอง',40,'คุกกี้',''],['พายไก่',55,'ของคาว',''],['ไส้กรอกชีส',55,'ของคาว',''],['กาแฟเย็น',45,'เครื่องดื่ม',''],['นมเย็น',35,'เครื่องดื่ม','']]},
 grocery:{n:'ร้านของชำ / มินิมาร์ท',ic:'c-cart',tb:0,kt:0,st:1,code:1,exp:1,item:'สินค้า',items:'สินค้าในร้าน',one:'ชิ้น',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'ของแห้ง, เครื่องดื่ม, ของใช้, ขนม, สดใหม่',notes:'ใส่ถุง, ไม่รับถุง, แยกถุง',
  smp:[['ข้าวสารหอมมะลิ 5 กก.',185,'ของแห้ง',''],['น้ำมันพืช 1 ลิตร',62,'ของแห้ง',''],['น้ำตาลทราย 1 กก.',28,'ของแห้ง',''],['บะหมี่กึ่งสำเร็จรูป',7,'ของแห้ง',''],['ปลากระป๋อง',22,'ของแห้ง',''],['นมกล่อง UHT',14,'เครื่องดื่ม',''],['น้ำเปล่า 600 มล.',7,'เครื่องดื่ม',''],['น้ำอัดลมกระป๋อง',16,'เครื่องดื่ม',''],['ผงซักฟอก 800 ก.',65,'ของใช้',''],['สบู่ก้อน',18,'ของใช้',''],['ยาสีฟัน',45,'ของใช้',''],['กระดาษทิชชู่',22,'ของใช้',''],['ขนมถุง',20,'ขนม',''],['ไข่ไก่ แผง 10 ฟอง',48,'สดใหม่','']]},
 pharmacy:{n:'ร้านยา / เวชภัณฑ์',ic:'c-pill',tb:0,kt:0,st:1,code:1,exp:1,item:'ยา/สินค้า',items:'ยาและเวชภัณฑ์',one:'กล่อง',kname:'ครัว',ksend:'จัดยา',pick:'เลือกรายการ',
  cats:'ยาสามัญ, ยาน้ำ, ยาใช้ภายนอก, เวชภัณฑ์, อาหารเสริม',notes:'ก่อนอาหาร, หลังอาหาร, วันละ 1 ครั้ง, วันละ 2 ครั้ง, วันละ 3 ครั้ง, เฉพาะเวลามีอาการ',
  foot:'ใช้ยาตามคำแนะนำของเภสัชกร · มีอาการแพ้ยาให้หยุดใช้และพบแพทย์',
  smp:[['พาราเซตามอล 500 มก. (10 เม็ด)',12,'ยาสามัญ',''],['คลอร์เฟนิรามีน แก้แพ้ (10 เม็ด)',10,'ยาสามัญ',''],['ยาลดกรด (10 เม็ด)',15,'ยาสามัญ',''],['ยาแก้ไอน้ำดำ 60 มล.',45,'ยาน้ำ',''],['ผงเกลือแร่ ORS',12,'ยาน้ำ',''],['ยาหม่อง',35,'ยาใช้ภายนอก',''],['ยาหอม',25,'ยาใช้ภายนอก',''],['พลาสเตอร์ยา (10 ชิ้น)',20,'เวชภัณฑ์',''],['สำลีก้อน',25,'เวชภัณฑ์',''],['แอลกอฮอล์ล้างแผล 450 มล.',45,'เวชภัณฑ์',''],['หน้ากากอนามัย (กล่อง 50)',65,'เวชภัณฑ์',''],['วิตามินซี 1000 มก. (30 เม็ด)',150,'อาหารเสริม',''],['น้ำมันปลา (30 แคปซูล)',220,'อาหารเสริม',''],['ปรอทวัดไข้ดิจิทัล',180,'เวชภัณฑ์','']]},
 fashion:{n:'เสื้อผ้า / แฟชั่น',ic:'c-shirt',tb:0,kt:0,st:1,code:1,exp:0,item:'สินค้า',items:'สินค้าในร้าน',one:'ชิ้น',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'เสื้อ, กางเกง, กระโปรง/เดรส, เครื่องประดับ',notes:'ใส่ถุง, ห่อของขวัญ, เปลี่ยนไซส์ได้ 7 วัน',
  smp:[['เสื้อยืดคอกลม',290,'เสื้อ','ไซส์ S+0, ไซส์ M+0, ไซส์ L+0, ไซส์ XL+20'],['เสื้อเชิ้ตแขนยาว',590,'เสื้อ','ไซส์ M+0, ไซส์ L+0, ไซส์ XL+30'],['เสื้อโปโล',450,'เสื้อ','ไซส์ M+0, ไซส์ L+0'],['เสื้อฮู้ด',690,'เสื้อ',''],['กางเกงยีนส์',690,'กางเกง','แก้ขา+50'],['กางเกงขาสั้น',350,'กางเกง',''],['กระโปรงยาว',450,'กระโปรง/เดรส',''],['เดรสสั้น',590,'กระโปรง/เดรส',''],['แจ็กเก็ตยีนส์',890,'เสื้อ',''],['หมวกแก๊ป',250,'เครื่องประดับ',''],['ถุงเท้า',60,'เครื่องประดับ',''],['กระเป๋าผ้า',190,'เครื่องประดับ','']]},
 hardware:{n:'ร้านวัสดุ / ฮาร์ดแวร์',ic:'c-tool',tb:0,kt:0,st:1,code:1,exp:0,item:'สินค้า',items:'สินค้าในร้าน',one:'ชิ้น',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'วัสดุก่อสร้าง, ประปา, ไฟฟ้า, ฮาร์ดแวร์, เครื่องมือ',notes:'ส่งหน้างาน, ตัดตามขนาด, ใบกำกับภาษี',
  smp:[['ปูนซีเมนต์ 50 กก.',145,'วัสดุก่อสร้าง',''],['ทรายหยาบ (ถุง)',45,'วัสดุก่อสร้าง',''],['อิฐมอญ (ก้อน)',4,'วัสดุก่อสร้าง',''],['ท่อ PVC 4 หุน (เส้น)',65,'ประปา',''],['ข้องอ PVC',12,'ประปา',''],['เทปพันเกลียว',10,'ประปา',''],['สายไฟ VAF 2x1.5 (เมตร)',18,'ไฟฟ้า',''],['หลอด LED 9 วัตต์',85,'ไฟฟ้า',''],['ปลั๊กพ่วง 3 ช่อง',190,'ไฟฟ้า',''],['ตะปู 2 นิ้ว (กก.)',55,'ฮาร์ดแวร์',''],['สกรูเกลียวปล่อย (แพ็ค)',35,'ฮาร์ดแวร์',''],['ค้อนหงอน',180,'เครื่องมือ',''],['ไขควงชุด 6 ตัว',220,'เครื่องมือ',''],['สีน้ำอะคริลิก 1 แกลลอน',690,'วัสดุก่อสร้าง','']]},
 mobile:{n:'มือถือ / ไอที',ic:'c-tool',tb:0,kt:0,st:1,code:1,exp:0,item:'สินค้า',items:'สินค้าและบริการ',one:'ชิ้น',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'อุปกรณ์เสริม, สายชาร์จ, เสียง, ซิม/เติมเงิน, บริการ',notes:'ติดฟิล์มให้, รับประกัน 7 วัน, ออกใบเสร็จ',
  smp:[['ฟิล์มกระจกกันรอย',150,'อุปกรณ์เสริม','ติดให้+0'],['เคสใส',120,'อุปกรณ์เสริม',''],['สายชาร์จ USB-C',190,'สายชาร์จ',''],['สายชาร์จ Lightning',220,'สายชาร์จ',''],['อะแดปเตอร์ 20W',350,'สายชาร์จ',''],['พาวเวอร์แบงก์ 10000mAh',590,'อุปกรณ์เสริม',''],['หูฟังบลูทูธ',690,'เสียง',''],['ลำโพงบลูทูธ',890,'เสียง',''],['เมมโมรี่การ์ด 64GB',290,'อุปกรณ์เสริม',''],['ซิมเติมเงิน',50,'ซิม/เติมเงิน',''],['เติมเงินมือถือ',100,'ซิม/เติมเงิน',''],['ติดฟิล์ม (ค่าบริการ)',50,'บริการ',''],['ลงโปรแกรม/ล้างเครื่อง',300,'บริการ','']]},
 salon:{n:'ร้านตัดผม / ร้านบริการ',ic:'c-cut',tb:0,kt:1,st:0,code:0,exp:0,item:'บริการ',items:'บริการและสินค้า',one:'ครั้ง',kname:'คิวช่าง',ksend:'ส่งคิวช่าง',pick:'เลือกบริการ',
  cats:'ตัดผม, สระ/ไดร์, ทำสี, ดัด/ยืด, สินค้า',notes:'ช่างประจำ, ลูกค้าใหม่, จองคิวไว้, ตัดสั้น, ไม่สระ',
  smp:[['ตัดผมชาย',150,'ตัดผม',''],['ตัดผมหญิง',250,'ตัดผม',''],['ตัดผมเด็ก',120,'ตัดผม',''],['สระ + ไดร์',200,'สระ/ไดร์',''],['ทำสีผม',900,'ทำสี','โทนสว่าง+300'],['ดัดผม',1200,'ดัด/ยืด',''],['ยืดผม',1500,'ดัด/ยืด',''],['ทรีตเมนต์',500,'สระ/ไดร์',''],['โกนหนวด',80,'ตัดผม',''],['แชมพูขนาดพกพา',120,'สินค้า',''],['เซรั่มบำรุงผม',350,'สินค้า','']]},
 market:{n:'ผัก ผลไม้ / ตลาดสด',ic:'c-cart',tb:0,kt:0,st:1,code:0,exp:1,item:'สินค้า',items:'สินค้าในร้าน',one:'กก.',kname:'ครัว',ksend:'ส่งครัว',pick:'เลือกสินค้า',
  cats:'เนื้อสัตว์, อาหารทะเล, ผัก, ผลไม้, ของแห้ง',notes:'หั่นให้, แยกถุง, ไม่ใส่ถุง',
  smp:[['หมูสามชั้น (กก.)',180,'เนื้อสัตว์',''],['หมูสับ (กก.)',150,'เนื้อสัตว์',''],['อกไก่ (กก.)',90,'เนื้อสัตว์',''],['กุ้งขาว (กก.)',280,'อาหารทะเล',''],['ปลาทู (ตัว)',25,'อาหารทะเล',''],['ผักบุ้ง (กำ)',15,'ผัก',''],['คะน้า (กก.)',45,'ผัก',''],['พริกขี้หนู (ขีด)',15,'ผัก',''],['มะนาว (ลูก)',5,'ผัก',''],['กล้วยหอม (หวี)',45,'ผลไม้',''],['ส้มเขียวหวาน (กก.)',65,'ผลไม้',''],['แตงโม (ลูก)',60,'ผลไม้',''],['ไข่ไก่ (แผง)',48,'ของแห้ง','']]}
};
const BIZK=Object.keys(BIZ);
const SAMPLE=[['กะเพราหมูสับ',60,'จานเดียว','พิเศษ+10, ไข่ดาว+10, ไข่เจียว+10'],['ข้าวผัดกุ้ง',70,'จานเดียว','พิเศษ+10, ไข่ดาว+10'],['ผัดไทยกุ้งสด',65,'จานเดียว','พิเศษ+15, เส้นจันท์+0'],['ข้าวมันไก่',50,'จานเดียว','พิเศษ+10, ไก่ทอด+10'],['ต้มยำกุ้ง',120,'กับข้าว','น้ำข้น+0, น้ำใส+0'],['แกงเขียวหวานไก่',70,'กับข้าว',''],['ลาบหมู',60,'กับข้าว',''],['ส้มตำไทย',50,'กับข้าว','ใส่ปู+10, ไข่เค็ม+15'],['ไก่ทอด',80,'ทานเล่น',''],['ปอเปี๊ยะทอด',45,'ทานเล่น',''],['ชาไทยเย็น',35,'เครื่องดื่ม','หวานน้อย+0, ปั่น+10'],['กาแฟเย็น',40,'เครื่องดื่ม','หวานน้อย+0, ปั่น+10'],['โค้ก',20,'เครื่องดื่ม',''],['น้ำเปล่า',10,'เครื่องดื่ม',''],['ข้าวสวย',10,'เพิ่มเติม',''],['ไข่ดาว',10,'เพิ่มเติม','']];
const PASTEL=['#ffe0d9','#fff1c2','#d6f3e8','#e3e6ff','#ffe1f0','#dff1ff','#f1e6ff'];
const catIcon=c=>/ดื่ม|น้ำ|กาแฟ|ชา/.test(c)?'c-cup':/ทานเล่น|ทอด/.test(c)?'c-leg':/กับข้าว|แกง|ต้ม/.test(c)?'c-pot':/เพิ่ม|ท็อป/.test(c)?'c-plus':'c-bowl';
const parseOpts=s=>String(s||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean).slice(0,12).map(x=>{const m=x.match(/^(.*?)\s*\+\s*(\d+)\s*$/);return m?{n:m[1].trim().slice(0,30),p:+m[2]}:{n:x.slice(0,30),p:0}}).filter(o=>o.n);
const optsText=o=>(o||[]).map(x=>x.n+(x.p?'+'+x.p:'')).join(', ');
function baseCfg(){return{shop:'ร้านของฉัน',biz:'food',pp:'',ppName:'',tables:10,menu:[],notes:NOTES.slice(),ch:clone(DEFCH),svc:0,vat:'none',staff:[],qr:false,codes:{},slipCheck:false,stockOn:false,low:3,blockOver:true,autoOut:true,foot:'',u:0}}
function normCfg(c){const b=baseCfg();const o=Object.assign(b,c||{});o.ch=Object.assign(clone(DEFCH),(c&&c.ch)||{});if(!Array.isArray(o.menu))o.menu=[];if(!Array.isArray(o.staff))o.staff=[];if(!Array.isArray(o.notes))o.notes=NOTES.slice();if(!o.codes||typeof o.codes!=='object')o.codes={};if(!BIZ[o.biz])o.biz='food';o.stockOn=!!o.stockOn;o.low=Math.max(0,Math.round(+o.low||0));o.blockOver=o.blockOver!==false;o.autoOut=o.autoOut!==false;o.foot=String(o.foot||'').slice(0,120);return o}
function blank(){return{cfg:baseCfg(),dev:{paper:80,autoR:false,autoK:false,staff:null},bills:{},tickets:{},orders:{},moves:[],cur:null,back:null,outbox:{},owner:null}}
function load(){try{const s=JSON.parse(localStorage.getItem(K));if(s&&s.cfg){s.cfg=normCfg(s.cfg);const r=Object.assign(blank(),s);if(!Array.isArray(r.moves))r.moves=[];return r}}catch(e){}return null}
let S=load()||blank();
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
const SBON=!!(CF.url&&CF.key&&window.supabase);
{const t=dayKey(),keep=SBON?0:35*864e5,lim=dayKey(now()-keep);for(const id in S.bills){const b=S.bills[id];if(b.status!=='open'&&(b.day||'')<lim&&b.day!==t&&!S.outbox['bills/'+id])delete S.bills[id]}for(const id in S.tickets){if(S.tickets[id].day!==t&&!S.outbox['tickets/'+id])delete S.tickets[id]}}
let view='sell',cat='ทั้งหมด',payM='cash',edit=null,draft={type:'take',table:null,ref:''},cloud='wait',range='today',hist={},split=0,slipOK=null;
const bills=()=>Object.values(S.bills),bill=id=>S.bills[id];
const cur=()=>{const b=bill(S.cur);return b&&b.status==='open'?b:null};
const kind=t=>t==='dine'||t==='take'?t:'deliv';
const chCfg=k=>S.cfg.ch?.[k]||DEFCH[k];
const unit=(b,l)=>Math.round(((+l.price||0)+(l.add||[]).reduce((s,a)=>s+(+a.p||0),0))*(b.mk||1));
function sums(b){const sub=(b.items||[]).reduce((s,l)=>s+unit(b,l)*l.qty,0),d=b.disc||{};let disc=d.t==='pct'?Math.round(sub*(+d.v||0)/100):Math.min(sub,Math.round(+d.v||0));disc=Math.max(0,disc||0);
 const after=sub-disc,svc=Math.round(after*(+b.svc||0)/100);let total=after+svc,vat=0;if(b.vat==='excl'){vat=Math.round(total*.07);total+=vat}else if(b.vat==='incl')vat=Math.round(total*7/107);return{sub,disc,svc,vat,total}}
const tot=b=>sums(b).total,cnt=b=>(b.items||[]).reduce((s,l)=>s+l.qty,0);
const no=b=>'#'+String(b.id).slice(-4).toUpperCase();
const label=b=>b.type==='dine'?'โต๊ะ '+b.table:b.type==='take'?'กลับบ้าน':(CH[b.type]?.name||'เดลิเวอรี')+(b.ref?' '+b.ref:'');
const mods=l=>[...(l.add||[]).map(a=>a.n),l.note].filter(Boolean).join(' · ');
// ================= staff & permissions =================
const me=()=>S.cfg.staff.find(s=>s.id===S.dev.staff)||null;
const role=()=>S.cfg.staff.length?(me()?.role||null):'owner';
const canView=v=>{const r=role();return !!r&&VIEWS[r].includes(v)};
async function hashPin(p){const d=new TextEncoder().encode('khaiwai:'+p);if(crypto.subtle){const h=await crypto.subtle.digest('SHA-256',d);return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}let h=0;for(const c of d)h=(h*31+c)|0;return 'x'+h}
function lockUI(){const L=$('#lock');if(!S.cfg.staff.length||me()){L.classList.remove('on');return}L.classList.add('on');$('#lockt').textContent='ใครใช้งานอยู่?';
 $('#lockbody').innerHTML=`<div class="who">${S.cfg.staff.map(s=>`<button data-st="${esc(s.id)}">${esc(s.name)}<small>${ROLES[s.role]||''}</small></button>`).join('')}</div>`}
let pinCb=null,pinBuf='';
function pinPad(title,cb){pinCb=cb;pinBuf='';const L=$('#lock');L.classList.add('on');$('#lockt').textContent=title;drawPad()}
function drawPad(){$('#lockbody').innerHTML=`<div class="pin">${[0,1,2,3,4,5].map(i=>`<i class="${i<pinBuf.length?'f':''}"></i>`).join('')}</div><p class="msg" id="pinmsg"></p><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-pn="${n}">${n}</button>`).join('')}<button data-pn="x">ลบ</button><button data-pn="0">0</button><button data-pn="ok">ตกลง</button></div><button class="btn ghost" data-pn="cancel" style="margin-top:8px">ยกเลิก</button>`}
async function pinPress(k){if(k==='cancel'){pinCb=null;$('#lock').classList.remove('on');lockUI();return}if(k==='x'){pinBuf=pinBuf.slice(0,-1);drawPad();return}
 if(k!=='ok'){if(pinBuf.length<6)pinBuf+=k;drawPad();if(pinBuf.length<4)return;if(pinBuf.length<6&&k!=='ok')return}
 const h=await hashPin(pinBuf),cb=pinCb;const r=cb&&cb(h);if(r===false){pinBuf='';drawPad();$('#pinmsg').textContent='PIN ไม่ถูกต้อง'}else{pinCb=null;$('#lock').classList.remove('on')}}
function needOwner(why,fn){if(role()==='owner')return fn();if(!S.cfg.staff.some(s=>s.role==='owner'))return fn();pinPad('ต้องใช้ PIN เจ้าของ: '+why,h=>{if(!S.cfg.staff.some(s=>s.role==='owner'&&s.pin===h))return false;setTimeout(fn,0);return true})}
// ================= cloud sync (Supabase) =================
const SB=SBON?window.supabase.createClient(CF.url,CF.key):null;
let USER=null,qs={},pend=0,chan=null;
function push(path,data){if(!SB)return save();S.outbox[path]=clone(data);save();flush()}
function flush(){if(!SB||!USER||!navigator.onLine)return syncUI();
 for(const path in S.outbox){if(qs[path])continue;const data=S.outbox[path];pend++;
  qs[path]=SB.from('docs').upsert({shop_id:USER.id,path,data,day:data.day||null,status:data.status||null,u:data.u||0}).then(({error})=>{if(error)throw error;if(S.outbox[path]&&S.outbox[path].u===data.u)delete S.outbox[path];save()})
  .catch(e=>{if(e&&e.code==='42501')toast('ไม่มีสิทธิ์บันทึก ลองออกจากระบบแล้วเข้าใหม่')})
  .finally(()=>{pend--;delete qs[path];syncUI();if(S.outbox[path]&&S.outbox[path].u!==data.u)setTimeout(flush,50)})}
 syncUI()}
function put(k,o){o.u=now();S[k][o.id]=o;push(k+'/'+o.id,o)}
function putCfg(){S.cfg.u=now();push('pos/config',S.cfg);pushPublic()}
function pushPublic(){if(!SB)return;push('public/menu',{u:now(),qr:!!S.cfg.qr,shop:S.cfg.shop,tables:S.cfg.tables,notes:S.cfg.notes,menu:S.cfg.menu.map(m=>({id:m.id,name:m.name,price:m.price,cat:m.cat,out:!!m.out,opts:m.opts||[],img:m.img&&/^https:/.test(m.img)?m.img:''}))})}
function syncUI(){const n=Object.keys(S.outbox).length,el=$('#sync span');let t,c;
 if(!SB){t='โหมดทดลอง';c='ยังไม่ได้ต่อคลาวด์ (ใส่ค่าในไฟล์ config.js) ข้อมูลอยู่ในเครื่องนี้เท่านั้น'}
 else if(!navigator.onLine){t='ออฟไลน์ · ขายต่อได้'+(n?' ('+n+')':'');c='ยังขายได้ตามปกติ ข้อมูล '+n+' รายการจะขึ้นคลาวด์เมื่อเน็ตกลับมา'}
 else if(cloud==='wait'){t='กำลังเชื่อมต่อ…';c='กำลังเชื่อมต่อคลาวด์'}
 else if(cloud==='slow'){t='เชื่อมคลาวด์ไม่ได้';c='ยังเชื่อมคลาวด์ไม่ได้ ใช้ข้อมูลในเครื่องไปก่อน ระบบจะลองใหม่เอง'}
 else if(n||pend){t='กำลังซิงค์ '+n;c='กำลังส่ง '+n+' รายการขึ้นคลาวด์'}
 else{t='ซิงค์แล้ว';c='ซิงค์ครบทุกเครื่องแล้ว'}
 el.textContent=t;$('#cstat').textContent=c;$('#acct').textContent=USER?'บัญชีร้าน: '+(USER.email||''):'';$('#logout').style.display=USER?'':'none'}
function mergeRow(path,d){if(!d||typeof d!=='object')return false;
 if(path==='pos/config'){if(Array.isArray(d.menu)&&(d.u||0)>=(S.cfg.u||0)&&!S.outbox[path]){S.cfg=normCfg(clone(d));return true}return false}
 const [k]=path.split('/');if(k!=='bills'&&k!=='tickets')return false;if(typeof d.id!=='string'||!Array.isArray(d.items))return false;
 const l=S[k][d.id];if(!l||(d.u||0)>=(l.u||0)&&!S.outbox[path]){S[k][d.id]=clone(d);return true}return false}
async function refresh(){if(!SB||!USER)return;const t=dayKey();
 try{const r=await Promise.all([SB.from('docs').select('path,data').eq('path','pos/config'),SB.from('docs').select('path,data').eq('day',t),SB.from('docs').select('path,data').eq('status','open')]);
  let ch=false,hasCfg=false;for(const x of r){if(x.error)throw x.error;for(const row of x.data||[]){if(row.path==='pos/config')hasCfg=true;ch=mergeRow(row.path,row.data)||ch}}
  if(!hasCfg&&S.cfg.menu.length&&!S.outbox['pos/config'])putCfg();
  cloud='ok';if(ch){save();schedule()}}catch(e){cloud='slow'}
 fetchOrders();syncUI();flush()}
function startSync(user){if(USER&&USER.id===user.id)return;USER=user;$('#login').classList.remove('on');
 if(S.owner!==user.id){const keep=!S.owner&&S.cfg.menu.length?clone(S.cfg):null;S=blank();if(keep)S.cfg=keep;S.owner=user.id;save();render()}
 cloud='wait';syncUI();refresh();
 chan=SB.channel('shop-'+user.id)
  .on('postgres_changes',{event:'*',schema:'public',table:'docs',filter:'shop_id=eq.'+user.id},p=>{const r=p.new;if(r&&r.path&&mergeRow(r.path,r.data)){if(r.path.startsWith('tickets/')&&!S.tickets[r.data.id]?.done&&view==='kitchen')beep();save();schedule()}})
  .on('postgres_changes',{event:'*',schema:'public',table:'orders_in',filter:'shop_id=eq.'+user.id},p=>{const r=p.new;if(!r||!r.id)return;if(r.status==='new'){if(!S.orders[r.id]){beep();toast('มีออเดอร์ใหม่จาก QR โต๊ะ '+r.table_no)}S.orders[r.id]=r}else delete S.orders[r.id];save();schedule()})
  .subscribe(st=>{if(st==='SUBSCRIBED'){cloud='ok';refresh()}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT')cloud='slow';syncUI()});
 lockUI();loadLine()}
function stopSync(){USER=null;if(chan){SB.removeChannel(chan);chan=null}}
async function fetchOrders(){if(!SB||!USER)return;const{data,error}=await SB.from('orders_in').select('*').eq('status','new').order('created_at');if(error)return;S.orders={};(data||[]).forEach(o=>S.orders[o.id]=o);save();schedule()}
if(SB){SB.auth.getSession().then(({data})=>{const s=data&&data.session;if(s)startSync(s.user);else $('#login').classList.add('on')});
 SB.auth.onAuthStateChange((ev,s)=>{if(s&&s.user)startSync(s.user);else if(ev==='SIGNED_OUT'){stopSync();$('#login').classList.add('on')}})}
else{cloud='none';document.body.insertAdjacentHTML('afterbegin','<div class="demo">โหมดทดลอง · ข้อมูลอยู่ในเครื่องนี้เท่านั้น · ฟีเจอร์ AI, QR, ตรวจสลิป และ LINE ต้องต่อคลาวด์ก่อน</div>');lockUI()}
addEventListener('online',()=>{refresh();flush()});addEventListener('offline',syncUI);setInterval(flush,60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
async function fn(name,body){if(!SB||!USER)throw new Error('ต้องต่อคลาวด์และล็อกอินก่อน');const{data,error}=await SB.functions.invoke(name,{body});if(error){let m=error.message;try{const j=await error.context.json();m=j.error||m}catch(e){}throw new Error(m)}if(data&&data.error)throw new Error(data.error);return data}
// ================= printing =================
async function printHTML(html,page){$('#pagesize').textContent=page||`@page{size:${S.dev.paper||80}mm auto;margin:0}`;document.documentElement.style.setProperty('--pw',page?'auto':(S.dev.paper||80)+'mm');$('#printarea').innerHTML=html;setTimeout(()=>{try{window.print()}catch(e){toast('พิมพ์ไม่ได้')}},80)}
function qrSVG(text,cell=5){if(typeof qrcode==='undefined')return '';try{const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:cell,margin:2,scalable:true})}catch(e){return ''}}
function crc(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
function ppPayload(id,amt){const f=(k,v)=>k+String(v.length).padStart(2,'0')+v,d=String(id).replace(/\D/g,'');
 const acc=d.length===15?f('03',d):d.length===13?f('02',d):f('01','0066'+d.replace(/^0/,''));
 const p=f('00','01')+f('01','12')+f('29',f('00','A000000677010111')+acc)+f('58','TH')+f('53','764')+f('54',Number(amt).toFixed(2))+'6304';return p+crc(p)}
const ppQR=amt=>S.cfg.pp?qrSVG(ppPayload(S.cfg.pp,amt)):'';
function slipHTML(b,forPrint){const s=sums(b),R=(a,c,cls='r')=>`<div class="${cls}"><span>${a}</span><span>${c}</span></div>`;
 const rows=b.items.map(l=>R(`${l.qty}× ${esc(l.name)}`,(unit(b,l)*l.qty).toLocaleString('th-TH'))+(mods(l)?`<div class="m">${esc(mods(l))}</div>`:'')).join('');
 const paid=b.status==='paid',fee=b.gp||0;
 return `${forPrint?`<h1>${esc(S.cfg.shop)}</h1>`:`<div class="r"><b>${esc(S.cfg.shop)}</b></div>`}<div class="${forPrint?'c':'r'}">บิล ${no(b)} · ${esc(label(b))}</div><div class="${forPrint?'c':'r'}">${new Date(b.paidAt||now()).toLocaleString('th-TH')}${b.by?' · '+esc(b.by):''}</div><hr>${rows}<hr>`+
 (s.disc||s.svc||s.vat?R('รวมรายการ',baht(s.sub)):'')+(s.disc?R('ส่วนลด','-'+baht(s.disc)):'')+(s.svc?R(`ค่าบริการ ${b.svc}%`,baht(s.svc)):'')+(b.vat==='excl'?R('VAT 7%',baht(s.vat)):'')+
 `<div class="r big"><b>รวม</b><b>${baht(s.total)}</b></div>`+(b.vat==='incl'?R('(รวม VAT 7% แล้ว)',baht(s.vat)):'')+
 (paid?R(PAY[b.method]||'',baht(b.received||s.total))+(b.method==='cash'?R('เงินทอน',baht((b.received||s.total)-s.total)):'')+(b.slip?R('ตรวจสลิปแล้ว',esc(b.slip.ref||'')):'')+(fee?R('GP '+esc(CH[b.type]?.name||''),'-'+baht(fee))+`<div class="r"><b>ร้านได้สุทธิ</b><b>${baht(s.total-fee)}</b></div>`:'')+`<hr><div class="c">ขอบคุณที่อุดหนุนนะคะ</div>`+(S.cfg.foot?`<div class="c">${esc(S.cfg.foot)}</div>`:'')
 :(forPrint&&S.cfg.pp?`<div class="c">สแกนจ่ายพร้อมเพย์</div>${ppQR(s.total)}`:''))}
const kitchenHTML=t=>`<h1>${esc(t.label)}</h1><div class="c">ส่งครัว ${hm(t.at)}</div><hr><ul class="k" style="list-style:none;padding:0;margin:0">${t.items.map(i=>`<li><b>${esc(i.qty)}×</b> ${esc(i.name)}${i.m?`<small>${esc(i.m)}</small>`:''}</li>`).join('')}</ul>`;
// ================= ui helpers =================
function toast(msg,act,cb){$('#tmsg').textContent=msg;const a=$('#tact');a.textContent=act||'';a.style.display=act?'':'none';a.onclick=()=>{cb&&cb();$('#toast').classList.remove('on')};$('#toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').classList.remove('on'),act?6000:2600)}
let actx=null;function beep(){try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.2,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+.5);o.start();o.stop(actx.currentTime+.5)}catch(e){}}
let raf=0;function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
function go(v){if(!VIEWS.owner.includes(v))v='sell';if(!canView(v)||!bizHas(v))v=(VIEWS[role()]||['sell']).find(x=>bizHas(x))||'sell';view=v;$$('#nav a').forEach(a=>{a.classList.toggle('on',a.dataset.v===v);a.hidden=!canView(a.dataset.v)||!bizHas(a.dataset.v)});$$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));document.body.classList.remove('cartopen');if(location.hash.slice(1)!==v)history.replaceState(null,'','#'+v);render()}
addEventListener('hashchange',()=>go(location.hash.slice(1)));
const openModal=h=>{$('#box').innerHTML=h;$('#modal').classList.add('on')},close=()=>$('#modal').classList.remove('on');
function resizeImg(file,max,q=.82){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
// ================= bill actions =================
function newBill(){const t=draft.type;const b={id:uid(),day:dayKey(),type:t,table:t==='dine'?draft.table:null,ref:(draft.ref||'').trim().slice(0,24),mk:kind(t)==='deliv'?1+(chCfg(t).up||0)/100:1,svc:t==='dine'?(+S.cfg.svc||0):0,vat:S.cfg.vat,items:[],status:'open',created:now(),by:me()?.name||''};draft.ref='';S.bills[b.id]=b;S.cur=b.id;return b}
function addLine(b,m,add,note,qty){if(!stockOK(m,qty))return false;note=(note||'').trim().slice(0,80);const key=m.id+'|'+add.map(a=>a.n).join(',')+'|'+note;const l=b.items.find(x=>x.key===key&&x.price===m.price);
 if(l)l.qty+=qty;else b.items.push({key,id:m.id,name:m.name,price:m.price,add:add.map(a=>({n:a.n,p:+a.p||0})),note,qty,sent:0});return true}
function quickAdd(id){const m=S.cfg.menu.find(x=>x.id===id);if(!m||m.out)return;if(draft.type==='dine'&&!cur()&&!draft.table){toast('เลือกโต๊ะก่อนนะ');return}
 if((m.opts||[]).length)return itemBox(m,null);const b=cur()||newBill();addLine(b,m,[],'',1);put('bills',b);renderSell()}
function chg(key,d){const b=cur();if(!b)return;const l=b.items.find(x=>x.key===key);if(!l)return;if(d<0&&l.qty<=l.sent){toast('ส่งไปแล้ว ลดไม่ได้');return}if(d>0&&!stockOK(mItem(l.id),d))return;l.qty+=d;if(l.qty<=0)b.items=b.items.filter(x=>x!==l);put('bills',b);renderSell()}
let IB=null;
function itemBox(m,line){if(line&&line.sent){toast('ส่งครัวแล้ว แก้ไม่ได้ ให้กดเมนูเพิ่มเป็นรายการใหม่');return}
 IB={m,line,add:new Set((line?.add||[]).map(a=>a.n)),notes:new Set((line?.note||'').split(' · ').filter(n=>S.cfg.notes.includes(n))),free:(line?.note||'').split(' · ').filter(n=>n&&!S.cfg.notes.includes(n)).join(' '),qty:line?.qty||1};drawItemBox()}
function drawItemBox(){const{m,line}=IB,add=(m.opts||[]).filter(o=>IB.add.has(o.n)),u=m.price+add.reduce((s,o)=>s+o.p,0);
 openModal(`<h3>${esc(m.name)}</h3><div class="due" style="font-size:34px">${baht(u*IB.qty)}</div>
 ${(m.opts||[]).length?`<p class="lbl">ตัวเลือกเสริม</p><div class="opts">${m.opts.map(o=>`<button class="opt${IB.add.has(o.n)?' on':''}" data-oa="${esc(o.n)}">${esc(o.n)}${o.p?' +'+o.p:''}</button>`).join('')}</div>`:''}
 <p class="lbl">โน้ตถึงครัว</p><div class="opts">${S.cfg.notes.map(n=>`<button class="opt${IB.notes.has(n)?' on':''}" data-on="${esc(n)}">${esc(n)}</button>`).join('')}</div>
 <input id="ibfree" placeholder="พิมพ์โน้ตเพิ่ม เช่น ไม่ใส่หอม" maxlength="60" value="${esc(IB.free)}">
 <div class="stepper"><button data-iq="-1">−</button><span>${IB.qty}</span><button data-iq="1">+</button></div>
 <div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="ibok">${line?'บันทึก':'ใส่บิล'}</button></div>`)}
function itemBoxOk(){const{m,line}=IB,add=(m.opts||[]).filter(o=>IB.add.has(o.n)),note=[...S.cfg.notes.filter(n=>IB.notes.has(n)),($('#ibfree').value||'').trim()].filter(Boolean).join(' · ');
 const b=cur()||newBill();if(line)b.items=b.items.filter(x=>x!==line);addLine(b,m,add,note,IB.qty);put('bills',b);IB=null;close();renderSell()}
function sendK(b,quiet){const it=b.items.filter(l=>l.qty>l.sent).map(l=>({name:l.name,qty:l.qty-l.sent,m:mods(l)}));if(!it.length){quiet||toast('ไม่มีรายการใหม่');return null}
 const t={id:uid(),bill:b.id,label:label(b),ch:kind(b.type)==='deliv'?b.type:null,items:it,at:now(),day:dayKey(),done:false};put('tickets',t);b.items.forEach(l=>l.sent=l.qty);put('bills',b);
 if(S.dev.autoK)printHTML(kitchenHTML(t));quiet||toast('ส่งครัวแล้ว '+it.reduce((s,x)=>s+x.qty,0)+' จาน');render();return t}
function setType(t){const b=cur();
 if(b){if(kind(t)==='deliv'&&b.items.some(l=>l.sent)&&kind(b.type)!=='deliv'){toast('บิลนี้ส่งครัวแล้ว เปลี่ยนเป็นเดลิเวอรีไม่ได้');return}
  b.type=t;if(t!=='dine')b.table=null;b.mk=kind(t)==='deliv'?1+(chCfg(t).up||0)/100:1;b.svc=t==='dine'?(+S.cfg.svc||0):0;put('bills',b)}
 draft.type=t;if(t!=='dine')draft.table=null;renderSell()}
function discBox(){const b=cur();if(!b)return;const d=b.disc||{};
 openModal(`<h3>ส่วนลดบิล ${no(b)}</h3><p class="lbl">ลดเป็นเปอร์เซ็นต์</p><div class="quick">${[5,10,15,20].map(p=>`<button data-dp="${p}" class="${d.t==='pct'&&+d.v===p?'on':''}">${p}%</button>`).join('')}</div>
 <p class="lbl">หรือลดเป็นบาท</p><input id="damt" type="number" min="0" inputmode="numeric" value="${d.t==='amt'?esc(d.v):''}" placeholder="เช่น 20">
 <div class="row2"><button class="btn" id="dclear">ไม่ลด</button><button class="btn pri" id="dok">ใช้ส่วนลด</button></div>`)}
function setDisc(d){const b=cur();if(!b)return;b.disc=d;put('bills',b);close();renderSell();if(d)toast('ใช้ส่วนลดแล้ว −'+baht(sums(b).disc))}
let SP=null;
function splitBox(){const b=cur();if(!b)return;SP={};b.items.forEach(l=>SP[l.key]=0);drawSplit()}
function drawSplit(){const b=cur();const mv=b.items.reduce((s,l)=>s+unit(b,l)*(SP[l.key]||0),0);
 openModal(`<h3>แยกบิล: เลือกรายการที่จะจ่ายก่อน</h3><div class="aiitems">${b.items.map(l=>`<div class="line"><span class="nm">${esc(l.name)}${mods(l)?`<small class="sub"> · ${esc(mods(l))}</small>`:''}</span><span class="amt">${baht(unit(b,l))}</span><div class="qty"><button data-sp="-1" data-k="${esc(l.key)}">−</button><span>${SP[l.key]||0}/${l.qty}</span><button data-sp="1" data-k="${esc(l.key)}">+</button></div></div>`).join('')}</div>
 <div class="change"><span>บิลแยก</span><span class="f" style="color:var(--coD)">${baht(mv)}</span></div><div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="spok"${mv?'':' disabled'}>แยกแล้วรับเงิน</button></div>`)}
function doSplit(){const b=cur();const nb={...clone(b),id:uid(),items:[],created:now(),disc:null,split:b.id};
 b.items.forEach(l=>{const q=SP[l.key]||0;if(!q)return;const sentMove=Math.min(l.sent,q);nb.items.push({...clone(l),qty:q,sent:sentMove});l.qty-=q;l.sent-=sentMove});b.items=b.items.filter(l=>l.qty>0);
 S.bills[nb.id]=nb;put('bills',b);put('bills',nb);S.back=b.items.length?b.id:null;S.cur=nb.id;save();payM='cash';payBox()}
// ================= payment =================
function payBox(){const b=cur();if(!b)return;const t=tot(b);let body='';
 if(payM==='cash'){const r=[...new Set([t,Math.ceil(t/100)*100,Math.ceil(t/500)*500,1000])].filter(v=>v>=t).slice(0,4);
  body=`<label>ลูกค้าให้มา<input id="recv" type="number" inputmode="decimal" min="0" value="${t}"></label><div class="quick">${r.map(v=>`<button data-r="${v}">${v===t?'พอดี':v}</button>`).join('')}</div><div class="change"><span>เงินทอน</span><span class="f" id="chg">฿0</span></div>`}
 else if(payM==='pp'){const svg=ppQR(t);body=!S.cfg.pp?`<p class="hint" style="font-size:15px">ยังไม่ได้ใส่พร้อมเพย์ของร้าน</p><a class="btn" href="#shop" id="gosets">ไปตั้งค่าพร้อมเพย์</a>`:svg?`<div class="qr">${svg}<div>พร้อมเพย์ ${esc(S.cfg.pp)} · ${baht(t)}</div></div>`:'<p class="hint">สร้าง QR ไม่ได้</p>';
  if(S.cfg.slipCheck)body+=`<label class="btn yel" for="slipfile" style="width:100%">ถ่ายรูปสลิปเพื่อตรวจ</label><input type="file" id="slipfile" accept="image/*" capture="environment" hidden><div id="slipres">${slipOK?`<div class="slipres ok">${esc(slipOK.msg)}</div>`:''}</div>`;
  else body+='<p class="hint">ให้ลูกค้าสแกน แล้วเช็กสลิปก่อนกด "รับเงินแล้ว"</p>'}
 else body='<p class="hint" style="font-size:15px">รับโอนหรือรูดบัตรกับเครื่องของธนาคาร แล้วกดยืนยัน</p>';
 openModal(`<h3>รับเงิน · ${esc(label(b))} · บิล ${no(b)}</h3><div class="due">${baht(t)}</div>
 <div class="opts" style="margin:-4px 0 10px">${[2,3,4,5].map(n=>`<button class="opt${split===n?' on':''}" data-split="${n}">หาร ${n}</button>`).join('')}${split?`<span class="opt on" style="display:inline-flex;align-items:center">คนละ ${baht(Math.ceil(t/split))}</span>`:''}</div>
 <div class="tabs3">${['cash','pp','card'].map(k=>`<button data-m="${k}" class="${k===payM?'on':''}">${PAY[k]}</button>`).join('')}</div>${body}<div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="pdone">รับเงินแล้ว</button></div>`);
 if(payM==='cash')calc()}
function calc(){const b=cur();if(!b)return;const r=+$('#recv').value||0,c=r-tot(b);$('#chg').textContent=c>=0?baht(c):'ยังขาด '+baht(-c);$('#chg').style.color=c>=0?'':'var(--coD)';$('#pdone').disabled=c<0}
async function checkSlip(file){const b=cur();if(!b||!file)return;const box=$('#slipres');box.innerHTML='<div class="slipres">กำลังตรวจสลิปกับธนาคาร…</div>';
 try{const img=await resizeImg(file,1400,.85);const r=await fn('slip-verify',{image:img,amount:tot(b),bill:b.id,ppName:S.cfg.ppName||''});
  const lines=[`ยอดในสลิป ${baht(r.amount)}`,`ผู้รับ ${r.receiver||'-'}`,`ผู้โอน ${r.sender||'-'}`,`เวลา ${r.date?new Date(r.date).toLocaleString('th-TH'):'-'}`];
  if(r.ok){slipOK={ref:r.transRef,msg:'สลิปถูกต้อง\n'+lines.join('\n')};box.innerHTML=`<div class="slipres ok">${esc(slipOK.msg)}</div>`;beep()}
  else{slipOK=null;box.innerHTML=`<div class="slipres bad">${esc('ไม่ผ่าน: '+(r.reason||'')+'\n'+lines.join('\n'))}</div>`}}
 catch(e){box.innerHTML=`<div class="slipres bad">${esc('ตรวจไม่ได้: '+e.message)}</div>`}}
function finish(method){const b=cur();if(!b)return;if(BZ().kt)sendK(b,true);cutStock(b);const t=tot(b);b.status='paid';b.method=method;b.paidAt=now();b.day=dayKey();b.by=me()?.name||b.by||'';
 b.received=method==='cash'?(+$('#recv')?.value||t):t;b.gp=method==='app'?Math.round(t*(chCfg(b.type).gp||0)/100):0;if(method==='pp'&&slipOK)b.slip={ref:slipOK.ref};
 put('bills',b);S.cur=S.back&&bill(S.back)?.status==='open'?S.back:null;S.back=null;split=0;slipOK=null;save();receipt(b);if(S.dev.autoR)printHTML(slipHTML(b,true));render()}
function receipt(b){const t=tot(b);openModal(`<h3>${b.method==='app'?'ปิดบิลเดลิเวอรีแล้ว':'รับเงินเรียบร้อย'}</h3>${b.method==='cash'?`<div class="due" style="color:var(--mi)">ทอน ${baht(b.received-t)}</div>`:''}<div class="slip">${slipHTML(b,false)}</div><div class="row2"><button class="btn" id="sprint" data-b="${esc(b.id)}">พิมพ์ใบเสร็จ</button><button class="btn pri" id="mclose">${S.cur?'กลับไปบิลเดิม':'บิลถัดไป'}</button></div>`)}
// ================= QR orders =================
function acceptOrder(o){const n=+o.table_no;let b=bills().find(x=>x.status==='open'&&x.type==='dine'&&x.table===n&&!x.split);const prev=S.cur;
 if(!b){const d=draft;draft={type:'dine',table:n,ref:''};b=newBill();draft=d;S.cur=prev}
 const skip=[];let first=true;(Array.isArray(o.items)?o.items:[]).forEach(it=>{const m=S.cfg.menu.find(x=>x.id===it.id);if(!m||m.out){skip.push(it.name||'?');return}const add=(it.add||[]).map(nm=>(m.opts||[]).find(x=>x.n===nm)).filter(Boolean);addLine(b,m,add,[String(it.note||''),first&&o.note?'(ลูกค้าฝาก) '+o.note:''].filter(Boolean).join(' · ').slice(0,80),Math.max(1,Math.min(50,+it.qty||1)));first=false});
 b.src='qr';put('bills',b);const auto=S.dev.autoQR!==false;if(auto)sendK(b,true);delete S.orders[o.id];save();SB&&SB.from('orders_in').update({status:'accepted'}).eq('id',o.id).then(()=>{});
 toast('รับออเดอร์โต๊ะ '+n+' แล้ว'+(auto?' ส่งเข้าครัวแล้ว':' กดส่งครัวที่บิลได้เลย')+(skip.length?' (ข้ามเมนูที่หมด: '+skip.join(', ')+')':''));render()}
function rejectOrder(o){delete S.orders[o.id];save();SB&&SB.from('orders_in').update({status:'rejected'}).eq('id',o.id).then(()=>{});render()}
function ensureCodes(){let ch=false;for(let i=1;i<=S.cfg.tables;i++){if(!S.cfg.codes[i]){S.cfg.codes[i]=Math.random().toString(36).slice(2,8);ch=true}}return ch}
const orderURL=t=>new URL('order.html',location.href).href.split('#')[0]+`?s=${encodeURIComponent(USER?.id||'')}&t=${t}&k=${encodeURIComponent(S.cfg.codes[t]||'')}`;
// ================= ประเภทร้าน + สต็อก =================
const BZ=()=>BIZ[S.cfg.biz]||BIZ.food;
const bizHas=v=>v==='tables'?!!BZ().tb:v==='kitchen'?!!BZ().kt:v==='stock'?!!S.cfg.stockOn:true;
const mItem=id=>S.cfg.menu.find(m=>m.id===id)||null;
const trk=m=>!!(S.cfg.stockOn&&m&&m.st!==null&&m.st!==undefined&&m.st!=='');
const stQ=m=>Math.round(+m.st||0);
const lowOf=m=>(m.low===null||m.low===undefined||m.low==='')?Math.round(+S.cfg.low||0):Math.max(0,Math.round(+m.low||0));
const unitOf=m=>String(m.unit||BZ().one||'ชิ้น');
const held=id=>bills().filter(b=>b.status==='open').reduce((s,b)=>s+(b.items||[]).filter(l=>l.id===id).reduce((x,l)=>x+l.qty,0),0);
const avail=m=>trk(m)?stQ(m)-held(m.id):Infinity;
const expDays=m=>m.exp?Math.round((new Date(m.exp+'T12:00').getTime()-now())/864e5):null;
function stockOK(m,add){if(!trk(m)||!S.cfg.blockOver)return true;const a=avail(m);if(add>a){toast(a>0?m.name+' เหลือขายได้อีก '+a+' '+unitOf(m):m.name+' หมดสต็อกแล้ว');return false}return true}
function mv(m,d,why){S.moves.unshift({at:now(),id:m.id,n:m.name,d:d,to:stQ(m),why:why||'',by:me()?.name||''});if(S.moves.length>400)S.moves.length=400;save()}
function autoOut(m){if(S.cfg.stockOn&&trk(m)&&S.cfg.autoOut)m.out=stQ(m)<=0}
function addSt(m,d,why){if(!trk(m))m.st=0;m.st=Math.max(0,stQ(m)+Math.round(d));autoOut(m);mv(m,Math.round(d),why)}
function setSt(m,v,why){m.st=Math.max(0,Math.round(v));autoOut(m);mv(m,null,why)}
function cutStock(b){if(!S.cfg.stockOn)return;let ch=false,hit=[];
 (b.items||[]).forEach(l=>{const m=mItem(l.id);if(!trk(m))return;addSt(m,-l.qty,'ขายบิล '+no(b));ch=true;if(stQ(m)<=lowOf(m))hit.push(m)});
 if(ch)putCfg();if(hit.length)setTimeout(()=>toast('สต็อกใกล้หมด: '+hit.map(m=>m.name+' '+stQ(m)+' '+unitOf(m)).join(' · ')),1200)}
const trkAll=()=>S.cfg.stockOn?S.cfg.menu.filter(trk):[];
const lowAll=()=>trkAll().filter(m=>stQ(m)<=lowOf(m));
const outAll=()=>trkAll().filter(m=>stQ(m)<=0);
const expAll=()=>S.cfg.stockOn?S.cfg.menu.filter(m=>m.exp&&expDays(m)<=30):[];
const stValue=()=>trkAll().reduce((s,m)=>s+stQ(m)*(+m.cost||0),0);
const findCode=c=>{c=String(c||'').trim();return c?S.cfg.menu.find(m=>m.code&&String(m.code).toLowerCase()===c.toLowerCase()):null};
let STB=null;
function stockBox(id,mode){const m=mItem(id);if(!m)return;const u=unitOf(m),q=trk(m)?stQ(m):0,B=BZ();STB={id,mode,why:mode==='cut'?'ของเสีย':''};
 const ttl=mode==='rec'?'รับของเข้า':mode==='cut'?'ตัดออกจากสต็อก':'นับสต็อกจริง';
 openModal('<h3>'+esc(ttl)+'</h3><p class="hint">'+esc(m.name)+' · ตอนนี้มี '+q+' '+esc(u)+'</p>'+
 '<label>'+(mode==='cnt'?'นับได้จริง':'จำนวน')+' ('+esc(u)+')<input id="stqty" type="number" min="0" step="1" inputmode="numeric" value="'+(mode==='cnt'?q:'')+'" placeholder="0"></label>'+
 (mode==='rec'?'<label>ต้นทุนต่อ'+esc(u)+' (บาท) ไม่ใส่ก็ได้<input id="stcost" type="number" min="0" step="1" inputmode="numeric" value="'+(m.cost?esc(m.cost):'')+'"></label>':'')+
 (mode==='rec'&&B.exp?'<label>วันหมดอายุ<input id="stexp" type="date" value="'+esc(m.exp||'')+'"></label>':'')+
 (mode==='cut'?'<p class="hint">เพราะอะไร</p><div class="chips">'+['ของเสีย','หมดอายุ','แตก/ชำรุด','คืนผู้ขาย','ใช้ในร้าน'].map((w,i)=>'<button class="chip'+(i?'':' on')+'" data-stw="'+esc(w)+'">'+esc(w)+'</button>').join('')+'</div>':'')+
 '<div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="stok">'+(mode==='rec'?'รับเข้า':mode==='cut'?'ตัดออก':'บันทึกยอดนับ')+'</button></div>');
 setTimeout(()=>$('#stqty')?.focus(),60)}
function stockApply(){if(!STB)return;const m=mItem(STB.id);if(!m)return;const v=Math.max(0,Math.round(+($('#stqty')?.value)||0));
 if(STB.mode==='rec'){if(!v)return toast('ใส่จำนวนก่อนนะ');const c=$('#stcost');if(c&&c.value!=='')m.cost=Math.max(0,Math.round(+c.value||0));const x=$('#stexp');if(x&&x.value)m.exp=x.value;addSt(m,v,'รับเข้า')}
 else if(STB.mode==='cut'){if(!v)return toast('ใส่จำนวนก่อนนะ');addSt(m,-v,STB.why||'ตัดออก')}
 else{const d=v-stQ(m);setSt(m,v,'นับสต็อก'+(d?' ('+(d>0?'+':'')+d+')':' ตรงกับระบบ'))}
 STB=null;putCfg();close();renderStock();toast('บันทึกสต็อกแล้ว')}
function startTrack(id){const m=mItem(id);if(!m)return;if(!trk(m)){m.st=0;m.unit=m.unit||BZ().one;putCfg()}stockBox(id,'rec')}
function trackAll(){let n=0;S.cfg.menu.forEach(m=>{if(m.st===null||m.st===undefined||m.st===''){m.st=0;m.unit=m.unit||BZ().one;n++}});putCfg();renderStock();toast(n?'เริ่มนับสต็อกให้ '+n+' รายการแล้ว (ตั้งต้นที่ 0)':'ทุกรายการนับสต็อกอยู่แล้ว')}
function applyBiz(){const B=BZ(),lb=v=>$('#nav a[data-v="'+v+'"] .lb');
 lb('menu').textContent=B.item;lb('kitchen').textContent=B.kname;lb('tables').textContent=B.tb?'โต๊ะ/ออเดอร์':'บิลค้าง';
 $('#mh').textContent=B.items;$('#q').placeholder='ค้นหา'+B.item+(B.code?' หรือยิงบาร์โค้ด':'')+'…';
 $('#mcat').placeholder='เช่น '+String(B.cats||'').split(',')[0].trim();
 $('#stunitlb').textContent='หน่วยนับ (เช่น '+B.one+')';$('#mnamelb').textContent='ชื่อ'+B.item;
 $$('.only-exp').forEach(e=>e.hidden=!B.exp);$$('.only-code').forEach(e=>e.hidden=!B.code);
 $$('.only-stock').forEach(e=>e.hidden=!S.cfg.stockOn);$$('.only-tables').forEach(e=>e.hidden=!B.tb);
 document.body.dataset.biz=S.cfg.biz}
function setBiz(k,seed){if(!BIZ[k])return;const B=BIZ[k];S.cfg.biz=k;
 if(!B.tb){S.cfg.tables=0;if(draft.type==='dine')draft={type:'take',table:null,ref:''}}else if(!S.cfg.tables)S.cfg.tables=10;
 if(B.notes)S.cfg.notes=String(B.notes).split(',').map(x=>x.trim()).filter(Boolean).slice(0,16);
 if(B.foot)S.cfg.foot=B.foot;
 if(B.st)S.cfg.stockOn=true;
 if(seed){S.cfg.menu=B.smp.map((m,i)=>({id:'m'+i+uid(),name:m[0],price:m[1],cat:m[2],out:false,opts:parseOpts(m[3]||''),unit:B.one,st:B.st?0:null,low:null,cost:0,code:'',exp:''}))}
 putCfg();applyBiz();go(view==='stock'&&!S.cfg.stockOn?'sell':view);toast('ตั้งเป็น '+B.n+' แล้ว')}
// ================= renders =================
function renderSteps(b){const B=BZ(),K=!!B.kt,has=b&&b.items.length,uns=b&&b.items.some(l=>l.qty>l.sent),names=K?[B.pick,B.ksend,'รับเงิน']:[B.pick,'รับเงิน'];
 const st=K?(!has?1:uns?2:3):(!has?1:2);
 $('#steps').innerHTML=names.map((s,i)=>`<span class="${i+1===st?'on':i+1<st?'ok':''}"><b>${i+1<st?'✓':i+1}</b>${esc(s)}</span>`).join('')}
function renderSell(){
 const q=$('#q').value.trim(),menu=S.cfg.menu,cats=['ทั้งหมด',...new Set(menu.map(m=>m.cat))],b=cur(),inB=id=>b?.items.filter(l=>l.id===id).reduce((s,l)=>s+l.qty,0)||0;
 if(!cats.includes(cat))cat='ทั้งหมด';const ci=c=>Math.max(0,cats.indexOf(c)-1)%PASTEL.length;
 const ty=b?b.type:draft.type,k=kind(ty),mk=b?(b.mk||1):(k==='deliv'?1+(chCfg(ty).up||0)/100:1);
 $('#cats').innerHTML=cats.map(c=>`<button class="chip${c===cat?' on':''}" data-c="${esc(c)}">${c==='ทั้งหมด'?'':`<svg class="i"><use href="#${catIcon(c)}"/></svg>`}${esc(c)}</button>`).join('');
 const list=menu.filter(m=>(cat==='ทั้งหมด'||m.cat===cat)&&(!q||m.name.includes(q)));
 $('#items').innerHTML=!menu.length?`<div class="empty" style="grid-column:1/-1"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg><b>ยังไม่มีเมนูเลย</b><span>เริ่มจากเมนูตัวอย่าง หรือพูดชื่อเมนูพร้อมราคา เช่น "ข้าวผัดปู 80 บาท"</span><div class="row2"><button class="btn pri" id="seedmenu">ใส่เมนูตัวอย่าง</button><a class="btn" href="#menu">เพิ่มเมนูเอง</a></div></div>`:
  list.map(m=>{const n=inB(m.id),img=m.img&&/^(https:|data:image)/.test(m.img)?m.img:'';const tk=trk(m),left=tk?avail(m):null,gone=tk&&left<=0;
   return `<button class="tile${m.out||gone?' out':''}" data-id="${esc(m.id)}" style="background:${PASTEL[ci(m.cat)]}">${img?`<span class="ph" style="background-image:url('${esc(img)}')"></span>`:`<span class="ic"><svg class="i"><use href="#${catIcon(m.cat)}"/></svg></span>`}${n?`<span class="q">${n}</span>`:''}<b>${esc(m.name)}</b><span class="price">${esc(Math.round(m.price*mk))}</span>${tk?`<span class="more${gone?' bad':left<=lowOf(m)?' warn':''}">${gone?'หมดสต็อก':'เหลือ '+left+' '+esc(unitOf(m))}</span>`:(m.opts||[]).length?'<span class="more">มีตัวเลือก</span>':''}</button>`}).join('')||`<p class="empty" style="grid-column:1/-1">ไม่พบ${esc(BZ().item)}นี้</p>`;
 const tb=b?b.table:draft.table,s=b?sums(b):{sub:0,disc:0,svc:0,vat:0,total:0},t=s.total,unsent=b?b.items.some(l=>l.qty>l.sent):false,anySent=b?b.items.some(l=>l.sent):false;
 const busy=new Set(bills().filter(x=>x.status==='open'&&x.type==='dine'&&x!==b&&!x.split).map(x=>x.table));
 const opts=`<option value="">— เลือกโต๊ะ —</option>`+Array.from({length:S.cfg.tables},(_,i)=>`<option value="${i+1}"${tb===i+1?' selected':''}${busy.has(i+1)?' disabled':''}>โต๊ะ ${i+1}${busy.has(i+1)?' (มีบิลแล้ว)':''}</option>`).join('');
 const chs=Object.keys(CH).filter(c=>chCfg(c).on).map(c=>`<button class="chb${ty===c?' on':''}" data-ch="${c}" style="${ty===c?'color:'+CH[c].color:''}"><i style="background:${CH[c].color}"></i>${CH[c].name}</button>`).join('');
 $('#cart').innerHTML=`<div class="bhead"><div class="t"><h3>${b?'บิล '+no(b):'บิลใหม่'}${b?.src==='qr'?' <small class="sent">QR</small>':''}</h3><button class="btn ghost closecart" id="cclose">ปิด</button></div>
  <div class="seg">${BZ().tb?`<button data-ty="dine" class="${k==='dine'?'on':''}">ทานที่ร้าน</button>`:''}<button data-ty="take" class="${k==='take'?'on':''}">${BZ().tb?'กลับบ้าน':'ขายหน้าร้าน'}</button><button data-ty="deliv" class="${k==='deliv'?'on':''}">${BZ().tb?'เดลิเวอรี':'สั่ง/ส่งออนไลน์'}</button></div>
  ${k==='dine'?`<select id="tsel" aria-label="โต๊ะ">${opts}</select>`:''}
  ${k==='deliv'?`<div class="chs">${chs||'<span class="hint">เปิดแอปเดลิเวอรีในหน้าตั้งค่าก่อน</span>'}</div><input id="ref" placeholder="เลขออเดอร์จากแอป เช่น GF-1234" value="${esc(b?b.ref:draft.ref)}" maxlength="24">`:''}</div>
 <div class="lines">${b&&b.items.length?b.items.map(l=>`<div class="line"><span class="nm">${esc(l.name)}${l.sent?`<span class="sent">ส่งครัว ${l.sent}</span>`:''}</span><span class="amt">${baht(unit(b,l)*l.qty)}</span>${mods(l)?`<span class="mods">${esc(mods(l))}</span>`:''}<span class="sub">${baht(unit(b,l))} ต่อ${esc(BZ().one)}</span><span></span><div class="qty"><button data-d="-1" data-l="${esc(l.key)}" aria-label="ลด">−</button><span>${l.qty}</span><button data-d="1" data-l="${esc(l.key)}" aria-label="เพิ่ม">+</button>${l.sent?'':`<button class="ed" data-ed="${esc(l.key)}"><svg class="i"><use href="#i-note"/></svg>โน้ต/ตัวเลือก</button>`}</div></div>`).join(''):`<div class="empty"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg>แตะเมนูเพื่อเริ่มบิล</div>`}</div>
 <div class="tot">${s.disc?`<div class="row"><span>ส่วนลด</span><span>−${baht(s.disc)}</span></div>`:''}${s.svc?`<div class="row"><span>ค่าบริการ ${b.svc}%</span><span>${baht(s.svc)}</span></div>`:''}${b&&b.vat==='excl'&&t?`<div class="row"><span>VAT 7%</span><span>${baht(s.vat)}</span></div>`:''}
  <div class="big"><span>${b?cnt(b):0} ${esc(BZ().one)}</span><span class="f">${baht(t)}</span></div>${k==='deliv'&&t?`<div class="row"><span>GP ${chCfg(ty).gp}%</span><span>ร้านได้สุทธิ ${baht(t-Math.round(t*chCfg(ty).gp/100))}</span></div>`:''}</div>
 <div class="acts">${BZ().kt?`<button class="btn yel" id="bsend"${unsent?'':' disabled'}>${esc(BZ().ksend)}</button>`:''}${k==='deliv'?`<button class="btn mint" id="brider"${t?'':' disabled'}>ไรเดอร์รับแล้ว</button>`:`<button class="btn pri" id="bpay"${t?'':' disabled'}>รับเงิน</button>`}
 ${b?`<div class="minor">${t&&k!=='deliv'?'<button class="btn ghost" id="bdisc">ส่วนลด</button>':''}${b.items.length&&(cnt(b)>1)&&k!=='deliv'?'<button class="btn ghost" id="bsplit">แยกบิล</button>':''}${t&&k!=='deliv'?'<button class="btn ghost" id="bcheck">พิมพ์ใบแจ้งยอด</button>':''}${anySent?'<button class="btn ghost" id="bhold">พักบิล</button>':''}<button class="btn ghost" id="bvoid">ยกเลิกบิล</button></div>`:''}</div>`;
 $('#cartbar').innerHTML=`<span>ดูบิล · ${b?cnt(b):0} ${esc(BZ().one)}</span><span class="f">${baht(t)}</span>`;
 renderSteps(b)}
function renderInbox(){const O=Object.values(S.orders).sort((a,b)=>(a.created_at||'').localeCompare(b.created_at||''));$('#ocount').textContent=O.length||'';
 $('#inbox').innerHTML=O.length?`<div class="inbox"><h3><svg class="i"><use href="#i-qr"/></svg>ออเดอร์ใหม่จาก QR (${O.length})</h3><div class="orders">${O.map(o=>`<div class="ord"><b>โต๊ะ ${esc(o.table_no)}</b> <small>${o.created_at?hm(o.created_at):''}</small><ul>${(Array.isArray(o.items)?o.items:[]).map(i=>`<li>${esc(i.qty)}× ${esc(i.name)}${(i.add||[]).length||i.note?` <small>(${esc([...(i.add||[]),i.note].filter(Boolean).join(' · '))})</small>`:''}</li>`).join('')}</ul>${o.note?`<p class="hint">โน้ต: ${esc(o.note)}</p>`:''}<div class="row2"><button class="btn" data-orej="${esc(o.id)}">ปฏิเสธ</button><button class="btn pri" data-oacc="${esc(o.id)}">รับออเดอร์</button></div></div>`).join('')}</div></div>`:''}
function renderTables(){renderInbox();const open=bills().filter(b=>b.status==='open');
 $('#tables').innerHTML=Array.from({length:S.cfg.tables},(_,i)=>{const B=open.filter(x=>x.type==='dine'&&x.table===i+1),b=B[0],sum=B.reduce((s,x)=>s+tot(x),0);return `<button class="tbl${b?' busy':''}" data-t="${i+1}"><b>โต๊ะ ${i+1}</b>${b?`<span class="f">${baht(sum)}</span><small>${B.reduce((s,x)=>s+cnt(x),0)} จาน · นั่งมา ${mins(b.created)} นาที</small>`:'<small>ว่าง · แตะเพื่อเปิดบิล</small>'}</button>`}).join('')||'<p class="hint">ยังไม่ได้ตั้งจำนวนโต๊ะ</p>';
 const card=b=>`<button class="tbl busy" data-b="${esc(b.id)}" ${CH[b.type]?`style="border-color:${CH[b.type].color}"`:''}><b>${CH[b.type]?`<span class="dot" style="background:${CH[b.type].color}"></span> `:''}${esc(label(b))}</b><span class="f">${baht(tot(b))}</span><small>บิล ${no(b)} · ${mins(b.created)} นาที</small></button>`;
 $('#takeaway').innerHTML=open.filter(b=>b.type==='take'&&b.items.length).map(card).join('')||'<p class="hint">ไม่มี</p>';
 $('#deliv').innerHTML=open.filter(b=>CH[b.type]&&b.items.length).map(card).join('')||'<p class="hint">ไม่มี</p>'}
function renderKitchen(){const all=Object.values(S.tickets),pend=all.filter(t=>!t.done).sort((a,b)=>a.at-b.at),done=all.filter(t=>t.done).sort((a,b)=>b.u-a.u).slice(0,4);
 $('#kcount').textContent=pend.length||'';
 $('#tickets').innerHTML=[...pend,...done].map(t=>`<div class="tk${t.done?' done':mins(t.at)>=15?' late':''}" ${!t.done&&CH[t.ch]?`style="border-top-color:${CH[t.ch].color}"`:''}><h4>${esc(t.label)}<small>${t.done?'เสร็จแล้ว':mins(t.at)+' นาที'}</small></h4><ul>${(t.items||[]).map(i=>`<li><b>${esc(i.qty)}×</b>${esc(i.name)}${i.m?`<small>${esc(i.m)}</small>`:''}</li>`).join('')}</ul>${t.done?'':`<div class="row2"><button class="btn" data-kp="${esc(t.id)}">พิมพ์</button><button class="btn mint" data-k="${esc(t.id)}">เสร็จแล้ว</button></div>`}</div>`).join('')||`<div class="empty" style="grid-column:1/-1"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg>ไม่มีออเดอร์ค้าง พักได้</div>`}
// ---- report & history ----
const RANGES={today:'วันนี้',yesterday:'เมื่อวาน',d7:'7 วัน',d30:'30 วัน',month:'เดือนนี้'};
function rangeDays(r){const d=new Date();d.setHours(12);const back=n=>dayKey(d.getTime()-n*864e5);
 return r==='today'?[back(0),back(0)]:r==='yesterday'?[back(1),back(1)]:r==='d7'?[back(6),back(0)]:r==='d30'?[back(29),back(0)]:[dayKey(new Date(d.getFullYear(),d.getMonth(),1).getTime()),back(0)]}
function localPaid(a,b){return bills().filter(x=>x.status==='paid'&&(x.day||dayKey(x.paidAt))>=a&&(x.day||dayKey(x.paidAt))<=b)}
async function paidIn(r){const[a,b]=rangeDays(r);if(r==='today'||!SB||!USER)return localPaid(a,b);const key=a+b;if(hist[key]&&now()-hist[key].t<60000)return hist[key].d;
 const out=[];let from=0;while(true){const{data,error}=await SB.from('docs').select('data').like('path','bills/%').eq('status','paid').gte('day',a).lte('day',b).range(from,from+999);if(error)throw error;(data||[]).forEach(x=>x.data&&Array.isArray(x.data.items)&&out.push(x.data));if(!data||data.length<1000)break;from+=1000}
 const ids=new Set(out.map(x=>x.id));localPaid(a,b).forEach(x=>{if(!ids.has(x.id))out.push(x)});hist[key]={t:now(),d:out};return out}
let lastP=[];
async function renderReport(){
 $('#range').innerHTML=Object.keys(RANGES).map(k=>`<button class="chip${k===range?' on':''}" data-rg="${k}">${RANGES[k]}</button>`).join('');
 const[a,b]=rangeDays(range);$('#rnote').textContent=a===b?new Date(a+'T12:00').toLocaleDateString('th-TH',{dateStyle:'full'}):`${new Date(a+'T12:00').toLocaleDateString('th-TH')} – ${new Date(b+'T12:00').toLocaleDateString('th-TH')}`+(!SB&&range!=='today'?' (โหมดทดลองเก็บย้อนหลัง 35 วันในเครื่อง)':'');
 let P;try{P=await paidIn(range)}catch(e){$('#rnote').textContent='โหลดข้อมูลย้อนหลังไม่ได้: '+e.message;P=localPaid(a,b)}lastP=P;
 const gross=P.reduce((s,x)=>s+tot(x),0),fee=P.reduce((s,x)=>s+(x.gp||0),0),disc=P.reduce((s,x)=>s+sums(x).disc,0),n=P.length;
 $('#kpis').innerHTML=`<div class="kpi lead"><small>ยอดขายรวม</small><div class="f">${baht(gross)}</div></div><div class="kpi"><small>ร้านได้สุทธิ (หัก GP)</small><div class="f">${baht(gross-fee)}</div></div><div class="kpi"><small>บิล · เฉลี่ยต่อบิล</small><div class="f">${n} · ${baht(n?gross/n:0)}</div></div><div class="kpi"><small>ส่วนลดที่ให้ไป</small><div class="f">${baht(disc)}</div></div>`;
 const it={};P.forEach(x=>x.items.forEach(l=>{const e=it[l.name]=it[l.name]||{q:0,v:0};e.q+=l.qty;e.v+=unit(x,l)*l.qty}));
 const top=Object.entries(it).sort((p,q)=>q[1].v-p[1].v),mx=top[0]?.[1].v||1;
 const chans=[['shop','หน้าร้าน','var(--co)'],...Object.keys(CH).map(k=>[k,CH[k].name,CH[k].color])].map(([k,nm,c])=>{const B=P.filter(x=>k==='shop'?!CH[x.type]:x.type===k),g=B.reduce((s,x)=>s+tot(x),0),f=B.reduce((s,x)=>s+(x.gp||0),0);return{k,nm,c,g,f,n:B.length}}).filter(x=>x.k==='shop'||x.n);
 const bm={};P.filter(x=>!CH[x.type]).forEach(x=>bm[x.method]=(bm[x.method]||0)+tot(x));const shopG=chans[0].g;
 let chart='';
 if(a===b){const hr=Array(24).fill(0);P.forEach(x=>hr[new Date(x.paidAt).getHours()]+=tot(x));const hrs=P.map(x=>new Date(x.paidAt).getHours()),h0=Math.min(10,...hrs),h1=Math.max(Math.min(23,h0+6),...hrs),hs=hr.slice(h0,h1+1),hx=Math.max(1,...hs);
  chart=`<div class="panel"><h3>ขายดีช่วงไหน</h3><div class="hours">${hs.map((v,i)=>`<div title="${baht(v)}"><i style="height:${v/hx*100}%"></i>${h0+i}</div>`).join('')}</div></div>`}
 else{const days=[];for(let t=new Date(a+'T12:00').getTime();dayKey(t)<=b;t+=864e5)days.push(dayKey(t));const dv=days.map(d=>P.filter(x=>(x.day||dayKey(x.paidAt))===d).reduce((s,x)=>s+tot(x),0)),dx=Math.max(1,...dv);
  const wd=['อา','จ','อ','พ','พฤ','ศ','ส'],wv=Array(7).fill(0),wc=Array(7).fill(0);days.forEach((d,i)=>{const w=new Date(d+'T12:00').getDay();wv[w]+=dv[i];wc[w]++});
  chart=`<div class="panel"><h3>ยอดขายรายวัน</h3><div class="hours">${dv.map((v,i)=>`<div title="${days[i]} ${baht(v)}"><i style="height:${v/dx*100}%"></i>${days.length<=10?+days[i].slice(8):''}</div>`).join('')}</div></div><div class="panel"><h3>วันไหนขายดี (เฉลี่ย)</h3>${wd.map((w,i)=>`<div class="bar"><span>วัน${w}</span><i style="width:${wc[i]?wv[i]/wc[i]/Math.max(1,...wv.map((v,j)=>wc[j]?v/wc[j]:0))*100:0}%;background:var(--bu)"></i><span>${baht(wc[i]?wv[i]/wc[i]:0)}</span></div>`).join('')}</div>`}
 $('#panels').innerHTML=`<div class="panel"><h3>เมนูขายดี</h3>${top.slice(0,8).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${v.v/mx*100}%"></i><span>${v.q} · ${baht(v.v)}</span></div>`).join('')||'<p class="hint">ยังไม่มียอดขายช่วงนี้</p>'}${top.length>8?`<p class="hint">ขายน้อยสุด: ${top.slice(-3).map(([k,v])=>esc(k)+' ('+v.q+')').join(', ')}</p>`:''}</div>
 <div class="panel"><h3><svg class="i"><use href="#i-bike"/></svg>หน้าร้าน vs เดลิเวอรี</h3>${chans.map(x=>`<div class="chrow"><span><span class="dot" style="background:${x.c}"></span> ${esc(x.nm)} · ${x.n} บิล</span><small>${x.f?'GP -'+baht(x.f):''}</small><span class="f">${baht(x.g-x.f)}</span></div>`).join('')}<p class="hint" style="margin-top:8px">ตัวเลขขวาสุดคือเงินที่ร้านได้จริง</p></div>
 <div class="panel"><h3>หน้าร้าน รับเงินทางไหน</h3>${['cash','pp','card'].map(k=>`<div class="bar"><span>${PAY[k]}</span><i style="width:${shopG?(bm[k]||0)/shopG*100:0}%;background:${k==='pp'?'#2b6cb0':k==='card'?'var(--bu)':'var(--mi)'}"></i><span>${baht(bm[k]||0)}</span></div>`).join('')}</div>${chart}${stockPanel(P)}`;
 $('#aisug').innerHTML=['สรุปยอดอาทิตย์นี้ให้หน่อย','เมนูไหนขายไม่ดี ควรตัดไหม','ช่วงไหนควรจัดโปร','เดลิเวอรีคุ้มไหมเมื่อหัก GP'].map(s=>`<button class="chip" data-ai="${esc(s)}">${esc(s)}</button>`).join('');
 $('#aipanel').hidden=!SB}
let stF='all',stQ2='';
function renderStock(){
 if(!$('#stlist'))return;const B=BZ(),M=S.cfg.menu,T=trkAll(),low=lowAll(),out=outAll(),ex=expAll(),untr=M.filter(m=>!trk(m));
 $('#stkpi').innerHTML=`<div class="kpi lead"><small>รายการที่นับสต็อก</small><div class="f">${T.length}</div></div>
 <div class="kpi"><small>ใกล้หมด (เหลือน้อยกว่าที่ตั้งไว้)</small><div class="f" style="color:${low.length?'var(--coD)':''}">${low.length}</div></div>
 <div class="kpi"><small>หมดแล้ว</small><div class="f">${out.length}</div></div>
 <div class="kpi"><small>มูลค่าสต็อก (ตามต้นทุน)</small><div class="f">${baht(stValue())}</div></div>`;
 const F=[['all','ทั้งหมด',T.length],['low','ใกล้หมด',low.length],['out','หมดแล้ว',out.length]].concat(B.exp?[['exp','ใกล้หมดอายุ',ex.length]]:[]).concat([['untr','ยังไม่นับสต็อก',untr.length]]);
 if(!F.some(f=>f[0]===stF))stF='all';
 $('#stfilter').innerHTML=F.map(f=>`<button class="chip${f[0]===stF?' on':''}" data-stf="${f[0]}">${f[1]} ${f[2]}</button>`).join('');
 const q=stQ2.trim().toLowerCase();
 let L=stF==='low'?low:stF==='out'?out:stF==='exp'?ex:stF==='untr'?untr:T;
 if(q)L=L.filter(m=>m.name.toLowerCase().includes(q)||String(m.code||'').toLowerCase().includes(q));
 $('#stlist').innerHTML=L.map(m=>{const tk=trk(m),n=stQ(m),u=unitOf(m),d=expDays(m),cls=tk&&n<=0?' bad':tk&&n<=lowOf(m)?' warn':'';
  return `<div class="srow${cls}"><span><b>${esc(m.name)}</b><small>${esc(m.cat)}${m.code?' · '+esc(m.code):''}${m.cost?' · ทุน '+baht(m.cost):''}${m.exp?` · หมดอายุ ${esc(m.exp)}${d<=0?' (เลยกำหนด)':d<=30?' (อีก '+d+' วัน)':''}`:''}</small></span>
  ${tk?`<span class="sq">${n} <small>${esc(u)}</small></span><div class="qty"><button data-sd="-1" data-sid="${esc(m.id)}" aria-label="ลด">−</button><span>${n}</span><button data-sd="1" data-sid="${esc(m.id)}" aria-label="เพิ่ม">+</button></div>
  <span class="sbtn"><button class="btn" data-srec="${esc(m.id)}">รับเข้า</button><button class="btn" data-scnt="${esc(m.id)}">นับ</button><button class="btn ghost" data-scut="${esc(m.id)}">ตัดออก</button></span>`
  :`<span class="sq">—</span><span></span><span class="sbtn"><button class="btn" data-son="${esc(m.id)}">เริ่มนับสต็อก</button></span>`}</div>`}).join('')||`<div class="empty"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg>${stF==='all'?'ยังไม่มีรายการที่นับสต็อก กด "เริ่มนับสต็อกทุกรายการ" ได้เลย':'ไม่มีรายการในกลุ่มนี้'}</div>`;
 const MV=S.moves.slice(0,25);
 $('#stmoves').innerHTML=MV.map(x=>`<div class="mvrow"><span><b>${esc(x.n)}</b><small>${esc(x.why||'')}${x.by?' · '+esc(x.by):''}</small></span><span class="sq">${x.d===null||x.d===undefined?'ตั้งเป็น '+x.to:(x.d>0?'+'+x.d:x.d)}</span><small>${hm(x.at)}</small></div>`).join('')||'<p class="hint">ยังไม่มีการเคลื่อนไหวสต็อก</p>'}
function renderMenu(){$('#mh').textContent=BZ().items;$('#catlist').innerHTML=[...new Set(S.cfg.menu.map(m=>m.cat))].map(c=>`<option value="${esc(c)}">`).join('');
 $('#msave').textContent=edit?'บันทึกการแก้ไข':'เพิ่มเมนู';$('#mcancel').hidden=!edit;
 $('#mlist').innerHTML=S.cfg.menu.map(m=>{const img=m.img&&/^(https:|data:image)/.test(m.img)?m.img:'';return `<div class="mrow"><span class="th" ${img?`style="background-image:url('${esc(img)}')"`:''}>${img?'':`<svg class="i"><use href="#${catIcon(m.cat)}"/></svg>`}</span><span><b>${esc(m.name)}</b><small>${esc(m.cat)}${trk(m)?' · คงเหลือ '+stQ(m)+' '+esc(unitOf(m)):''}${m.code?' · '+esc(m.code):''}${(m.opts||[]).length?' · '+esc(optsText(m.opts)):''}</small></span><span class="f">${baht(m.price)}</span><label class="sw"><input type="checkbox" data-out="${esc(m.id)}"${m.out?' checked':''}>หมด</label><span><button class="btn" data-e="${esc(m.id)}">แก้</button> <button class="btn ghost" data-x="${esc(m.id)}">ลบ</button></span></div>`}).join('')||`<div class="empty"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg>ยังไม่มีเมนู กด "พูดเพิ่มเมนู" แล้วพูดชื่อพร้อมราคา หรือกรอกด้านบน<button class="btn pri" id="seedmenu">ใส่เมนูตัวอย่าง</button></div>`}
let LINE=null;
async function loadLine(){if(!SB||!USER)return;const{data}=await SB.from('line_links').select('code,line_user_id').eq('shop_id',USER.id).maybeSingle();LINE=data||null;if(view==='shop')renderShop()}
function renderShop(){const c=S.cfg;const B=BZ();
 $('#sbiz').innerHTML=BIZK.map(k=>`<option value="${k}"${k===c.biz?' selected':''}>${esc(BIZ[k].n)}</option>`).join('');
 $('#bizhint').textContent=`${B.n}: ${B.tb?'มีโต๊ะ · ':''}${B.kt?'ส่ง'+B.kname+' · ':''}${B.st?'ใช้สต็อก · ':''}${B.code?'บาร์โค้ด · ':''}${B.exp?'วันหมดอายุ · ':''}นับเป็น "${B.one}"`;
 $('#stockon').checked=!!c.stockOn;$('#slow').value=c.low;$('#sblock').checked=c.blockOver!==false;$('#sautoout').checked=c.autoOut!==false;$('#sfoot').value=c.foot||'';
 $('#sname').value=c.shop;$('#spp').value=c.pp||'';$('#sppname').value=c.ppName||'';$('#stables').value=c.tables;$('#ssvc').value=c.svc||0;$('#svat').value=c.vat||'none';$('#snotes').value=c.notes.join(', ');
 $('#chset').innerHTML=`<span></span><span class="h">แอป</span><span class="h">GP %</span><span class="h">บวกราคา %</span>`+Object.keys(CH).map(k=>`<input type="checkbox" data-con="${k}"${chCfg(k).on?' checked':''} aria-label="เปิด ${CH[k].name}" style="width:22px;min-height:22px;accent-color:${CH[k].color}"><span><span class="dot" style="background:${CH[k].color}"></span> ${CH[k].name}</span><input type="number" min="0" max="60" data-cgp="${k}" value="${chCfg(k).gp}" aria-label="GP ${CH[k].name}"><input type="number" min="0" max="60" data-cup="${k}" value="${chCfg(k).up||0}" aria-label="บวกราคา ${CH[k].name}">`).join('');
 $('#paper').value=String(S.dev.paper||80);$('#autoR').checked=!!S.dev.autoR;$('#autoK').checked=!!S.dev.autoK;
 $('#stafflist').innerHTML=c.staff.map(s=>`<div class="strow"><span><b>${esc(s.name)}</b> · ${ROLES[s.role]||''}${s.id===S.dev.staff?' (เครื่องนี้)':''}</span><button class="btn ghost" data-sx="${esc(s.id)}">ลบ</button></div>`).join('')||'<p class="hint">ยังไม่มีพนักงาน ทุกคนใช้งานได้เต็มสิทธิ์</p>';
 $('#qron').checked=!!c.qr;$('#qrauto').checked=S.dev.autoQR!==false;$('#qrprint').disabled=!c.qr||!SB;$('#qrreset').disabled=!c.qr;$('#qron').disabled=!SB;
 $('#slipon').checked=!!c.slipCheck;$('#slipon').disabled=!SB;
 const ls=$('#lstat');ls.className='status'+(LINE?.line_user_id?' ok':'');ls.textContent=!SB?'ต้องต่อคลาวด์ก่อน':LINE?.line_user_id?'เชื่อม LINE แล้ว สรุปยอดจะส่งทุกคืน 22:00':'ยังไม่ได้เชื่อม';
 $('#lhow').innerHTML=LINE&&!LINE.line_user_id&&LINE.code?`<div class="howto">1. แอด LINE ร้านเรา <b style="font-size:18px">${esc(CF.lineOA||'@khaiwai')}</b>${CF.lineAddUrl&&/^https:/.test(CF.lineAddUrl)?` (<a href="${esc(CF.lineAddUrl)}" target="_blank" rel="noopener">กดแอด</a>)`:''}<br>2. พิมพ์รหัสนี้ส่งในแชต: <b>${esc(LINE.code)}</b></div>`:'';
 $('#llink').disabled=!SB;$('#lsend').disabled=!LINE?.line_user_id;syncUI()}
function render(){$('#shopname').textContent=S.cfg.shop;const w=me();$('#who').hidden=!S.cfg.staff.length;$('#who span').textContent=w?w.name:'';renderKitchen();renderInbox();
 ({sell:renderSell,tables:renderTables,report:renderReport,menu:renderMenu,shop:renderShop,stock:renderStock})[view]?.();stockBadge();syncUI()}
function stockBadge(){const n=S.cfg.stockOn?lowAll().length:0;const el=$('#lcount');if(el)el.textContent=n||''}
// ================= events: sell =================
$('#q').oninput=renderSell;
$('#q').addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();const v=$('#q').value.trim();if(!v)return;
 const m=findCode(v)||S.cfg.menu.filter(x=>x.name.toLowerCase().includes(v.toLowerCase()))[0];
 if(!m){toast('ไม่พบ'+BZ().item+' '+v);return}$('#q').value='';quickAdd(m.id);toast('ใส่บิล: '+m.name)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(t&&t.id==='seedmenu')seedMenu()});
$('#cats').onclick=e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;renderSell()}};
$('#items').onclick=e=>{const b=e.target.closest('[data-id]');b&&quickAdd(b.dataset.id)};
$('#cartbar').onclick=()=>document.body.classList.add('cartopen');
$('#cart').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const b=cur();
 if(t.dataset.l)chg(t.dataset.l,+t.dataset.d);
 else if(t.dataset.ed){const l=b?.items.find(x=>x.key===t.dataset.ed);const m=l&&S.cfg.menu.find(x=>x.id===l.id);if(m)itemBox(m,l);else toast('เมนูนี้ถูกลบไปแล้ว')}
 else if(t.dataset.ty){const ty=t.dataset.ty;if(ty==='deliv'){const f=Object.keys(CH).find(c=>chCfg(c).on);setType(kind(b?.type||draft.type)==='deliv'?(b?.type||draft.type):(f||'grab'))}else setType(ty)}
 else if(t.dataset.ch)setType(t.dataset.ch);
 else if(t.id==='cclose')document.body.classList.remove('cartopen');
 else if(t.id==='bsend'&&b)sendK(b);
 else if(t.id==='bpay'&&b){payM='cash';split=0;slipOK=null;payBox()}
 else if(t.id==='brider'&&b){if(!b.ref){toast('ใส่เลขออเดอร์จากแอปก่อนนะ');$('#ref')?.focus();return}finish('app')}
 else if(t.id==='bdisc'&&b)needOwner('ให้ส่วนลด',discBox);
 else if(t.id==='bsplit'&&b)splitBox();
 else if(t.id==='bcheck'&&b)printHTML(slipHTML(b,true));
 else if(t.id==='bhold'&&b){S.cur=null;save();go('tables')}
 else if(t.id==='bvoid'&&b){const doit=()=>{const snap=clone(b);b.status='void';b.voidBy=me()?.name||'';put('bills',b);S.cur=null;save();renderSell();toast('ยกเลิกบิลแล้ว','เลิกทำ',()=>{S.cur=snap.id;put('bills',snap);renderSell()})};b.items.some(l=>l.sent)?needOwner('ยกเลิกบิลที่ส่งครัวแล้ว',doit):doit()}});
$('#cart').addEventListener('change',e=>{const b=cur();
 if(e.target.id==='tsel'){const v=+e.target.value||null;draft.table=v;if(b){b.table=v;put('bills',b)}renderSell()}
 if(e.target.id==='ref'){const v=e.target.value.trim().slice(0,24);if(b){b.ref=v;put('bills',b)}else draft.ref=v}});
$('#cart').addEventListener('input',e=>{if(e.target.id==='ref'&&!cur())draft.ref=e.target.value});
// ================= events: tables / kitchen =================
$('#tables').onclick=e=>{const t=e.target.closest('[data-t]');if(!t)return;const n=+t.dataset.t,o=bills().find(b=>b.status==='open'&&b.type==='dine'&&b.table===n);
 if(o)S.cur=o.id;else{S.cur=null;draft={type:'dine',table:n,ref:''}}save();go('sell')};
const openB=e=>{const t=e.target.closest('[data-b]');if(t){S.cur=t.dataset.b;save();go('sell')}};$('#takeaway').onclick=openB;$('#deliv').onclick=openB;
$('#inbox').onclick=e=>{const t=e.target.closest('button');if(!t)return;const o=S.orders[t.dataset.oacc||t.dataset.orej];if(!o)return;if(t.dataset.oacc)acceptOrder(o);else rejectOrder(o)};
$('#tickets').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.k){const k=S.tickets[t.dataset.k];if(k){k.done=true;put('tickets',k);renderKitchen()}}if(t.dataset.kp){const k=S.tickets[t.dataset.kp];k&&printHTML(kitchenHTML(k))}};
// ================= events: modal =================
$('#modal').addEventListener('click',e=>{const t=e.target;if(t===$('#modal')||t.id==='mclose'){if(t.id==='mclose'&&S.cur)renderSell();return close()}const bt=t.closest('button');if(!bt){if(t.id==='gosets')close();return}
 if(bt.dataset.oa){IB.add.has(bt.dataset.oa)?IB.add.delete(bt.dataset.oa):IB.add.add(bt.dataset.oa);IB.free=$('#ibfree').value;drawItemBox()}
 else if(bt.dataset.on){IB.notes.has(bt.dataset.on)?IB.notes.delete(bt.dataset.on):IB.notes.add(bt.dataset.on);IB.free=$('#ibfree').value;drawItemBox()}
 else if(bt.dataset.iq){IB.qty=Math.max(1,IB.qty+ +bt.dataset.iq);IB.free=$('#ibfree').value;drawItemBox()}
 else if(bt.id==='ibok')itemBoxOk();
 else if(bt.dataset.dp)setDisc({t:'pct',v:+bt.dataset.dp});else if(bt.id==='dok'){const v=+$('#damt').value||0;setDisc(v>0?{t:'amt',v}:null)}else if(bt.id==='dclear')setDisc(null);
 else if(bt.dataset.sp){const b=cur(),l=b.items.find(x=>x.key===bt.dataset.k);SP[l.key]=Math.max(0,Math.min(l.qty,(SP[l.key]||0)+ +bt.dataset.sp));drawSplit()}else if(bt.id==='spok')doSplit();
 else if(bt.dataset.split){split=split===+bt.dataset.split?0:+bt.dataset.split;payBox()}
 else if(bt.dataset.m){payM=bt.dataset.m;payBox()}else if(bt.dataset.r){$('#recv').value=bt.dataset.r;calc()}
 else if(bt.id==='pdone'){if(payM==='pp'&&S.cfg.slipCheck&&!slipOK){bt.textContent='ยังไม่ได้ตรวจสลิป กดอีกครั้งเพื่อยืนยัน';if(bt.dataset.warn){finish(payM)}bt.dataset.warn=1;return}finish(payM)}
 else if(bt.id==='sprint'){const b=bill(bt.dataset.b);b&&printHTML(slipHTML(b,true))}
 else if(bt.id==='aiadd'){const add=[];$$('[data-ai-i]').forEach(c=>{if(c.checked){const i=+c.dataset.aiI,r=AIM[i];add.push({id:'m'+uid()+i,name:String(r.name).slice(0,40),price:Math.max(0,Math.round(+$(`[data-ai-p="${i}"]`).value||0)),cat:String(r.cat||'อื่นๆ').slice(0,20),out:false,opts:parseOpts(r.opts||'')})}});S.cfg.menu.push(...add);putCfg();close();render();toast('เพิ่ม '+add.length+' เมนูแล้ว')}});
$('#modal').addEventListener('input',e=>{if(e.target.id==='recv')calc()});
$('#modal').addEventListener('change',e=>{if(e.target.id==='slipfile')checkSlip(e.target.files[0])});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.body.classList.remove('cartopen')}});
// ================= events: lock / staff =================
$('#lock').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.st){const s=S.cfg.staff.find(x=>x.id===b.dataset.st);if(!s)return;pinPad('PIN ของ '+s.name,h=>{if(h!==s.pin)return false;S.dev.staff=s.id;save();setTimeout(()=>go(view),0);return true})}
 if(b.dataset.pn)pinPress(b.dataset.pn)});
document.addEventListener('keydown',e=>{if(!$('#lock').classList.contains('on')||!pinCb)return;if(/^\d$/.test(e.key))pinPress(e.key);else if(e.key==='Backspace')pinPress('x');else if(e.key==='Enter')pinPress('ok')});
$('#who').onclick=()=>{S.dev.staff=null;save();lockUI()};
$('#stadd').onclick=async()=>{const name=$('#stname').value.trim().slice(0,20),r=$('#strole').value,pin=$('#stpin').value.trim();
 if(!name||!/^\d{4,6}$/.test(pin)){toast('ใส่ชื่อ และ PIN ตัวเลข 4-6 หลัก');return}if(!S.cfg.staff.length&&r!=='owner'){toast('คนแรกต้องเป็นเจ้าของ');return}
 const h=await hashPin(pin);if(S.cfg.staff.some(s=>s.pin===h)){toast('PIN นี้มีคนใช้แล้ว');return}
 const s={id:'s'+uid(),name,role:r,pin:h};S.cfg.staff.push(s);if(S.cfg.staff.length===1)S.dev.staff=s.id;putCfg();$('#stname').value='';$('#stpin').value='';render();toast('เพิ่ม '+name+' แล้ว')};
$('#stafflist').onclick=e=>{const b=e.target.closest('[data-sx]');if(!b)return;const s=S.cfg.staff.find(x=>x.id===b.dataset.sx);if(!s)return;
 if(s.role==='owner'&&S.cfg.staff.filter(x=>x.role==='owner').length===1&&S.cfg.staff.length>1){toast('ต้องมีเจ้าของอย่างน้อย 1 คน');return}
 S.cfg.staff=S.cfg.staff.filter(x=>x!==s);if(S.dev.staff===s.id)S.dev.staff=null;putCfg();render();lockUI()};
// ================= events: report =================
$('#range').onclick=e=>{const b=e.target.closest('[data-rg]');if(b){range=b.dataset.rg;renderReport()}};
async function askAI(q){q=(q||'').trim();if(!q)return;const box=$('#aians');box.hidden=false;box.textContent='กำลังคิด…';try{const r=await fn('ai-ask',{q});box.textContent=r.answer||'-'}catch(e){box.textContent='ถามไม่ได้: '+e.message}}
$('#aisug').onclick=e=>{const b=e.target.closest('[data-ai]');if(b){$('#aiq').value=b.dataset.ai;askAI(b.dataset.ai)}};
$('#aiform').onsubmit=e=>{e.preventDefault();askAI($('#aiq').value)};
function stockPanel(P){if(!S.cfg.stockOn)return '';const low=lowAll(),ex=expAll(),B=BZ();
 let cogs=0,known=0;(P||[]).forEach(x=>(x.items||[]).forEach(l=>{const m=mItem(l.id);if(m&&+m.cost){cogs+=(+m.cost)*l.qty;known+=unit(x,l)*l.qty}}));
 return `<div class="panel"><h3><svg class="i"><use href="#i-box"/></svg>สต็อกและกำไร</h3>
 <div class="bar"><span>มูลค่าสต็อก</span><i style="width:100%;background:var(--mi)"></i><span>${baht(stValue())}</span></div>
 ${cogs?`<div class="bar"><span>ต้นทุนที่ขายไป</span><i style="width:${Math.min(100,known?cogs/known*100:0)}%;background:var(--co)"></i><span>${baht(cogs)}</span></div><div class="bar"><span>กำไรขั้นต้น</span><i style="width:${Math.max(0,Math.min(100,known?(known-cogs)/known*100:0))}%;background:var(--bu)"></i><span>${baht(known-cogs)}</span></div><p class="hint">คิดจากรายการที่ใส่ต้นทุนไว้เท่านั้น (ขายไป ${baht(known)})</p>`:'<p class="hint">ใส่ต้นทุนต่อหน่วยในหน้าสต็อก จะคิดกำไรขั้นต้นให้ด้วย</p>'}
 ${low.length?`<p class="hint" style="color:var(--coD)">ใกล้หมด: ${low.slice(0,8).map(m=>esc(m.name)+' ('+stQ(m)+')').join(', ')}</p>`:'<p class="hint">ไม่มีรายการใกล้หมด</p>'}
 ${B.exp&&ex.length?`<p class="hint" style="color:var(--coD)">ใกล้หมดอายุ: ${ex.slice(0,8).map(m=>esc(m.name)+' ('+esc(m.exp)+')').join(', ')}</p>`:''}
 <a class="btn" href="#stock">ไปหน้าสต็อก</a></div>`}
const copy=(txt,msg)=>navigator.clipboard?.writeText(txt).then(()=>toast(msg),()=>toast('คัดลอกไม่ได้'));
function sumText(P){const g=P.reduce((s,x)=>s+tot(x),0),f=P.reduce((s,x)=>s+(x.gp||0),0),bm={};P.forEach(x=>bm[x.method]=(bm[x.method]||0)+tot(x));return{g,f,bm}}
$('#closeday').onclick=()=>{const{g,f,bm}=sumText(lastP);copy(`สรุปยอด ${S.cfg.shop} (${RANGES[range]})\nยอดขาย ${baht(g)} · ${lastP.length} บิล\nหัก GP ${baht(f)} → สุทธิ ${baht(g-f)}\n`+Object.keys(PAY).map(k=>`${PAY[k]} ${baht(bm[k]||0)}`).join('\n'),'คัดลอกสรุปแล้ว ส่งเข้า LINE ได้เลย')};
$('#printday').onclick=()=>{const{g,f,bm}=sumText(lastP);printHTML(`<h1>${esc(S.cfg.shop)}</h1><div class="c">สรุปยอด ${esc($('#rnote').textContent)}</div><hr><div class="r big"><b>ยอดขาย</b><b>${baht(g)}</b></div><div class="r"><span>จำนวนบิล</span><span>${lastP.length}</span></div><div class="r"><span>หัก GP</span><span>-${baht(f)}</span></div><div class="r"><b>สุทธิ</b><b>${baht(g-f)}</b></div><hr>${Object.keys(PAY).map(k=>`<div class="r"><span>${PAY[k]}</span><span>${baht(bm[k]||0)}</span></div>`).join('')}`)};
function csv(name,rows){const q=v=>{const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};const blob=new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
$('#csvbills').onclick=()=>{const[a,b]=rangeDays(range);csv(`khaiwai-bills-${a}_${b}.csv`,[['วันที่','เวลา','บิล','ประเภท','รายการ','ยอดรายการ','ส่วนลด','ค่าบริการ','VAT','ยอดสุทธิ','GP','ร้านได้','ชำระโดย','พนักงาน'],...lastP.sort((x,y)=>x.paidAt-y.paidAt).map(x=>{const s=sums(x);return[x.day,hm(x.paidAt),no(x),label(x),x.items.map(l=>l.qty+'x '+l.name+(mods(l)?' ('+mods(l)+')':'')).join('; '),s.sub,s.disc,s.svc,s.vat,s.total,x.gp||0,s.total-(x.gp||0),PAY[x.method]||'',x.by||'']})])};
$('#csvitems').onclick=()=>{const[a,b]=rangeDays(range),it={};lastP.forEach(x=>x.items.forEach(l=>{const e=it[l.name]=it[l.name]||{q:0,v:0};e.q+=l.qty;e.v+=unit(x,l)*l.qty}));csv(`khaiwai-items-${a}_${b}.csv`,[['เมนู','จำนวน','ยอดขาย'],...Object.entries(it).sort((p,q)=>q[1].v-p[1].v).map(([k,v])=>[k,v.q,v.v])])};
// ================= events: menu =================
function seedMenu(){const B=BZ();S.cfg.menu=(B.smp||SAMPLE).map((m,i)=>({id:'m'+i+uid(),name:m[0],price:m[1],cat:m[2],out:false,opts:parseOpts(m[3]||''),unit:B.one,st:B.st?0:null,low:null,cost:0,code:'',exp:''}));putCfg();render();toast('ใส่'+B.item+'ตัวอย่างของ'+B.n+'แล้ว แก้ได้ที่แท็บ'+B.item)}
async function menuPhoto(file,id){if(!file)return '';const small=await resizeImg(file,360,.8);if(!SB||!USER)return small;
 try{const blob=await (await fetch(small)).blob(),path=`${USER.id}/${id}-${now()}.jpg`;const{error}=await SB.storage.from('menu').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(error)throw error;return SB.storage.from('menu').getPublicUrl(path).data.publicUrl}catch(e){toast('อัปโหลดรูปไม่ได้ ใช้รูปในเครื่องแทน');return small}}
function formStock(){const v=$('#mst').value.trim(),x={unit:$('#munit').value.trim().slice(0,12)||BZ().one,low:$('#mlow').value===''?null:Math.max(0,Math.round(+$('#mlow').value||0)),cost:Math.max(0,Math.round(+$('#mcost').value||0)),code:$('#mcode').value.trim().slice(0,40),exp:$('#mexp').value||''};
 x.st=(!S.cfg.stockOn||v==='')?null:Math.max(0,Math.round(+v||0));return x}
$('#mform').onsubmit=async e=>{e.preventDefault();const name=$('#mname').value.trim().slice(0,40),price=Math.max(0,Math.round(+$('#mprice').value||0)),c=$('#mcat').value.trim().slice(0,20)||'อื่นๆ',opts=parseOpts($('#mopts').value),file=$('#mimg').files[0];if(!name)return;
 const sv=formStock();
 const btn=$('#msave');btn.disabled=true;try{const id=edit||'m'+uid();const img=file?await menuPhoto(file,id):null;
  if(edit){const m=S.cfg.menu.find(m=>m.id===edit);if(m){const was=trk(m)?stQ(m):null;Object.assign(m,{name,price,cat:c,opts},sv,img?{img}:{});if(sv.st!==null&&was!==sv.st)mv(m,null,'แก้ในหน้า'+BZ().item);autoOut(m)}edit=null}else{const m={id,name,price,cat:c,out:false,opts,img:img||''};Object.assign(m,sv);S.cfg.menu.push(m);if(trk(m))mv(m,sv.st,'ตั้งต้น')}
  e.target.reset();putCfg();renderMenu();toast('บันทึกเมนูแล้ว')}finally{btn.disabled=false}};
$('#mcancel').onclick=()=>{edit=null;$('#mform').reset();renderMenu()};
$('#mlist').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.e){const m=S.cfg.menu.find(x=>x.id===t.dataset.e);if(!m)return;edit=m.id;$('#mname').value=m.name;$('#mprice').value=m.price;$('#mcat').value=m.cat;$('#mopts').value=optsText(m.opts);$('#mst').value=trk(m)?stQ(m):'';$('#munit').value=m.unit||'';$('#mlow').value=(m.low===null||m.low===undefined)?'':m.low;$('#mcost').value=m.cost||'';$('#mcode').value=m.code||'';$('#mexp').value=m.exp||'';renderMenu();$('#mname').focus();scrollTo({top:0,behavior:'smooth'})}
 if(t.dataset.x){const i=S.cfg.menu.findIndex(x=>x.id===t.dataset.x);if(i<0)return;const m=S.cfg.menu[i];S.cfg.menu.splice(i,1);putCfg();renderMenu();toast('ลบ '+m.name+' แล้ว','เลิกทำ',()=>{S.cfg.menu.splice(i,0,m);putCfg();renderMenu()})}});
$('#mlist').addEventListener('change',e=>{const id=e.target.dataset.out;if(id){const m=S.cfg.menu.find(m=>m.id===id);if(m){m.out=e.target.checked;putCfg()}}});
let AIM=[];
$('#aiphoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!SB||!USER){toast('ฟีเจอร์ AI ต้องต่อคลาวด์ก่อน');return}
 openModal('<h3>AI กำลังอ่านเมนู…</h3><div class="empty"><svg class="m" viewBox="0 0 64 64"><use href="#mascot"/></svg>ใช้เวลาประมาณ 10–30 วินาที</div>');
 try{const img=await resizeImg(f,1600,.85);const r=await fn('ai-menu',{image:img});AIM=(r.items||[]).filter(x=>x&&x.name).slice(0,150);
  if(!AIM.length){openModal('<h3>ไม่พบเมนูในรูป</h3><p class="hint">ลองถ่ายให้ชัดขึ้น ให้เห็นชื่อและราคาครบ</p><button class="btn pri" id="mclose">ตกลง</button>');return}
  openModal(`<h3>AI เจอ ${AIM.length} เมนู</h3><p class="hint">ติ๊กเมนูที่จะเพิ่ม แก้ราคาได้ก่อนกดเพิ่ม</p><div class="aiitems">${AIM.map((x,i)=>`<label class="aiitem"><input type="checkbox" data-ai-i="${i}" checked><span><b>${esc(x.name)}</b> <small class="hint">${esc(x.cat||'')}</small></span><input type="number" min="0" data-ai-p="${i}" value="${esc(Math.round(+x.price||0))}"></label>`).join('')}</div><div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="aiadd">เพิ่มเมนูที่เลือก</button></div>`)}
 catch(err){openModal(`<h3>อ่านเมนูไม่สำเร็จ</h3><p class="hint">${esc(err.message)}</p><button class="btn pri" id="mclose">ตกลง</button>`)}};
// ================= voice: speak orders / menu =================
const NUMW='(?:หนึ่ง|นึง|สอง|ยี่|สาม|สี่|ห้า|หก|เจ็ด|แปด|เก้า|สิบ|เอ็ด|ร้อย|พัน)+';
const DIG={'หนึ่ง':1,'นึง':1,'เอ็ด':1,'สอง':2,'ยี่':2,'สาม':3,'สี่':4,'ห้า':5,'หก':6,'เจ็ด':7,'แปด':8,'เก้า':9},UNIT={'สิบ':10,'ร้อย':100,'พัน':1000};
/** "หนึ่งร้อยยี่สิบ" → 120, "45" → 45 */
function wnum(w){w=String(w||'').replace(/\s+/g,'');if(/^\d+$/.test(w))return +w;let total=0,cur=0;for(const t of w.match(/หนึ่ง|นึง|สอง|ยี่|สาม|สี่|ห้า|หก|เจ็ด|แปด|เก้า|สิบ|เอ็ด|ร้อย|พัน/g)||[]){if(DIG[t]!==undefined)cur=DIG[t];else{total+=(cur||1)*UNIT[t];cur=0}}return total+cur}
const PRICE_RE=new RegExp('(?:ราคา)?(\\d+|'+NUMW+')บาท');
const nospace=s=>String(s||'').replace(/\s+/g,'');
function thNum(seg){const m=seg.slice(0,18).match(new RegExp('\\d+|'+NUMW));return m?Math.max(1,wnum(m[0])):1}
const guessCat=n=>{const have=[...new Set(S.cfg.menu.map(m=>m.cat))];const g=/ชา|กาแฟ|น้ำ|โกโก้|นม|โซดา|โค้ก|เบียร์|ปั่น/.test(n)?'เครื่องดื่ม':/ทอด|ปอเปี๊ยะ|เฟรนช์/.test(n)?'ทานเล่น':/ต้ม|แกง|ยำ|ลาบ|ตำ|น้ำตก/.test(n)?'กับข้าว':/ข้าว|ก๋วยเตี๋ยว|ผัดไทย|บะหมี่|ราดหน้า|สุกี้/.test(n)?'จานเดียว':/บัว|ไอติม|ขนม|เค้ก|ทับทิม/.test(n)?'ของหวาน':'อื่นๆ';return have.includes(g)||g!=='อื่นๆ'?g:'อื่นๆ'};
/** แปลงคำพูดเป็นรายการ แบบไม่ใช้ AI (ใช้ตอนโหมดทดลอง/ออฟไลน์) */
function localCustom(text){const custom=[],names=S.cfg.menu.map(m=>nospace(m.name)).filter(Boolean),hasMenu=x=>names.some(n=>nospace(x).includes(n)||n.includes(nospace(x))&&nospace(x).length>=4);
 const re=new RegExp('([^\\d]*?)\\s*(?:ราคา)?\\s*(\\d+|'+NUMW+')\\s*บาท\\s*(?:(\\d+|'+NUMW+')\\s*(?:จาน|แก้ว|ที่|ชุด|กล่อง|ถุง))?','g');let rest=text,m;
 while((m=re.exec(text))){const tok=m[1].trim().split(/\s+/).filter(Boolean);let k=tok.length;while(k>0&&!/จาน|แก้ว|ที่|ชุด|กล่อง|ถุง|^\d+$/.test(tok[k-1])&&!hasMenu(tok[k-1])&&!new RegExp('^'+NUMW+'$').test(tok[k-1]))k--;
  const name=tok.slice(k).join('').replace(/^(และ|กับ|แล้วก็)/,'').replace(/ราคา$/,'');if(k<tok.length&&name.length>=2&&!hasMenu(name)){custom.push({name,price:wnum(m[2]),qty:m[3]?Math.max(1,wnum(m[3])):1,note:''});rest=rest.replace(m[0],tok.slice(0,k).join(' ')+' ')}}
 return{custom,rest}}
function localOrder(text){const lc=localCustom(text);text=lc.rest;const t=nospace(text),menu=[...S.cfg.menu].sort((a,b)=>b.name.length-a.name.length),used=new Array(t.length).fill(false);let hits=[];
 for(const m of menu){const n=nospace(m.name);if(!n)continue;let i=t.indexOf(n);while(i>=0){if(!used.slice(i,i+n.length).some(Boolean)){hits.push({m,i,end:i+n.length});for(let k=i;k<i+n.length;k++)used[k]=true}i=t.indexOf(n,i+1)}}
 hits.sort((a,b)=>a.i-b.i);hits=hits.filter((h,j)=>{const p=hits[j-1];return !(p&&h.i-p.end<16&&(p.m.opts||[]).some(o=>nospace(o.n)===nospace(h.m.name)))});
 const items=hits.map((h,j)=>{let seg=t.slice(h.end,j+1<hits.length?hits[j+1].i:t.length);const pm=seg.match(PRICE_RE);let price;if(pm){price=wnum(pm[1]);seg=seg.replace(pm[0],'')}
  return{id:h.m.id,qty:Math.min(50,thNum(seg)),price:price&&price!==h.m.price?price:undefined,add:(h.m.opts||[]).filter(o=>seg.includes(nospace(o.n))).map(o=>o.n),note:S.cfg.notes.filter(n=>seg.includes(nospace(n))).join(' · ')}});
 return{items,custom:lc.custom,unknown:items.length||lc.custom.length||!text.trim()?[]:[text]}}
/** "ข้าวผัดปู 80 บาท ต้มแซ่บ หนึ่งร้อยยี่สิบบาท หมวดกับข้าว พิเศษบวก 10 บาท" → เมนูใหม่ */
function localMenu(text){const out=[],re=new RegExp('(.*?)(?:ราคา)?\\s*(?:(\\d+)\\s*(?:บาท|฿)?|('+NUMW+')\\s*(?:บาท|฿))','g');let m,last=0;
 while((m=re.exec(text))){last=re.lastIndex;let name=m[1].trim().replace(/^(และ|กับ|แล้วก็|ต่อไป|เมนู)\s*/,'');const price=wnum(m[2]||m[3]);const prev=out[out.length-1];
  const cm=name.match(/^หมวด\s*(\S+)\s*(.*)$/);if(cm){if(prev)prev.cat=cm[1].slice(0,20);name=cm[2].trim()}
  if(prev&&/^(พิเศษ|เพิ่ม|บวก|ใส่)/.test(name)){const on=name.replace(/^(บวก|เพิ่ม)\s*/,'').replace(/\s*(บวก|เพิ่ม)$/,'').trim()||'พิเศษ';prev.opts=(prev.opts?prev.opts+', ':'')+on+'+'+price;continue}
  if(name)out.push({name:name.slice(0,40),price,cat:guessCat(name),opts:''})}
 const tail=text.slice(last).match(/หมวด\s*(\S+)/);if(tail&&out.length)out[out.length-1].cat=tail[1].slice(0,20);return out}
const VEX={order:[['กะเพราหมูสับ พิเศษ ไม่เผ็ด สองจาน','เมนู + ตัวเลือก + โน้ต + จำนวน'],['ชาไทยเย็น สามแก้ว ข้าวสวย สองจาน','หลายเมนูในประโยคเดียว'],['ข้าวผัดกุ้ง ราคา 80 บาท','พูดราคา = เปลี่ยนราคาเฉพาะจานนี้'],['ไข่เจียวหมูสับ 50 บาท หนึ่งจาน','เมนูนอกร้าน พูดราคาแล้วใส่บิลได้']],
 menu:[['ข้าวผัดปู 80','ชื่อ + ตัวเลข ไม่ต้องพูดว่าบาท'],['ต้มแซ่บกระดูกอ่อน หนึ่งร้อยยี่สิบบาท หมวดกับข้าว','เลขเป็นคำ ต้องมีคำว่าบาท'],['ก๋วยเตี๋ยวเรือ 50 พิเศษบวก 10','ตัวเลือกเสริม พูด "พิเศษบวก…"'],['ชาไทย 35 โกโก้ 40 ชามะนาว 35','หลายเมนูทีเดียว']]};
const VTIPS={order:['พูดชื่อเมนูก่อน แล้วตามด้วยตัวเลือก โน้ต และจำนวน เช่น "…พิเศษ ไม่เผ็ด สองจาน"','สั่งหลายเมนูในครั้งเดียวได้ เว้นจังหวะนิดหนึ่งระหว่างเมนู','อยากให้จานนี้ราคาไม่เหมือนในเมนู ให้พูด "ราคา … บาท" (ต้องมีคำว่า "บาท" เสมอ)','เมนูที่ยังไม่มีในร้าน พูดชื่อ + ราคา ระบบจะใส่เป็นรายการพิเศษ','ไม่พูดจำนวน = 1 จาน และตรวจรายการก่อนกดใส่บิลทุกครั้ง'],
 menu:['พูดชื่อแล้วตามด้วยตัวเลข เช่น "ข้าวผัด 50" ไม่ต้องพูดคำว่าบาท ต่อกันได้หลายเมนู','ถ้าพูดราคาเป็นคำไทย เช่น "หนึ่งร้อยยี่สิบ" ต้องมีคำว่า "บาท" ต่อท้ายด้วย ไม่งั้นระบบแยกจากชื่อเมนูไม่ออก','พูดหมวดต่อท้ายได้ เช่น "หมวดเครื่องดื่ม" ถ้าไม่พูด ระบบเดาให้','ตัวเลือกเสริมพูดหลังเมนูนั้น เช่น "พิเศษบวก 10 บาท" หรือ "ไข่ดาวเพิ่ม 10 บาท"','ตรวจชื่อ ราคา หมวด ก่อนกดเพิ่มเมนูทุกครั้ง']};
let DICT=null;if(window.claude&&typeof window.claude.use==='function')window.claude.use('dictation').then(d=>{DICT=d||null}).catch(()=>{});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let VO=null;
function voiceBox(mode){if(VO?.active)voiceStop();VO={mode,active:false,engine:null,base:'',fin:'',rec:null,chunks:[],unsub:[]};
 openModal(`<div class="vbox"><h3>${mode==='menu'?'พูดเพิ่มเมนูใหม่':'พูดสั่งอาหาร'}</h3>
 <button class="mic" id="vmic" aria-label="เริ่ม/หยุดฟัง"><svg class="i"><use href="#i-mic"/></svg></button><div class="vstate" id="vstate">แตะไมค์แล้วพูด · มีเวลาตั้งตัว 5 วิ พูดจบเงียบ 2.5 วิ ปิดไมค์ให้เอง</div><div class="vlive" id="vlive"></div>
 <textarea id="vtext" rows="3" placeholder="คำที่ได้ยินจะขึ้นตรงนี้ แก้หรือพิมพ์เองก็ได้" maxlength="600"></textarea>
 <div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="vgo">แปลงเป็นรายการ</button></div>
 <p class="lbl" style="text-align:left">ตัวอย่างการพูด (แตะเพื่อลอง)</p><div class="vex">${VEX[mode].map(([t,c])=>`<button data-vex="${esc(t)}"><b>"${esc(t)}"</b><small>${esc(c)}</small></button>`).join('')}</div>
 <details class="vhelp"><summary>วิธีพูดให้แม่น</summary><ul>${VTIPS[mode].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details></div>`)}
function vSet(state,live){const s=$('#vstate');if(!s)return;s.textContent=state;if(live!==undefined)$('#vlive').textContent=live;$('#vmic')?.classList.toggle('on',!!VO?.active)}
function vText(){const ta=$('#vtext');if(ta)ta.value=(VO.base+' '+VO.fin).trim()}
// รอให้เริ่มพูด 5 วิ แล้วพอเงียบ 2.5 วิ ปิดไมค์ให้เอง
const VGRACE=5000,VQUIET=2500,VNOSPEAK=15000,VLEVEL=.06;
function vHeard(){if(VO)VO.heardAt=now()}
function vWatch(){if(!VO)return;clearInterval(VO.sw);VO.startAt=now();VO.heardAt=0;VO.auto=false;
 VO.sw=setInterval(()=>{
  if(!VO||!VO.active){clearInterval(VO?.sw);return}
  if(VO.level&&VO.level()>VLEVEL)vHeard();
  const t=now(),waited=t-VO.startAt;
  if(!VO.heardAt){
   if(waited<VGRACE)vSet('กำลังฟัง… เริ่มพูดได้เลย ('+Math.ceil((VGRACE-waited)/1000)+')');
   else if(waited<VNOSPEAK)vSet('ยังไม่ได้ยินอะไร พูดได้เลย');
   else{VO.auto=true;voiceStop()}
   return}
  const quiet=t-VO.heardAt;
  if(quiet>VQUIET){VO.auto=true;voiceStop();return}
  if(quiet>700)vSet('กำลังฟัง… เงียบอีก '+Math.ceil((VQUIET-quiet)/1000)+' วิแล้วปิดไมค์ให้เอง')
 },250)}
function vDone(){const a=VO&&VO.auto;clearInterval(VO?.sw);vSet(a?'เงียบแล้ว ปิดไมค์ให้เอง ตรวจคำแล้วกด "แปลงเป็นรายการ"':'หยุดฟังแล้ว ตรวจคำแล้วกด "แปลงเป็นรายการ"','')}
function voiceToggle(){if(!VO)return;if(VO.active)return voiceStop();VO.base=$('#vtext').value.trim();VO.fin='';
 if(DICT){VO.engine='dict';const st=DICT.start({language:'th'});VO.active=true;vSet('กำลังฟัง… เริ่มพูดได้เลย (5)','');
  vWatch();
  VO.unsub=[DICT.onPartial(({text})=>{vHeard();vSet('กำลังฟัง…',text)}),DICT.onFinal(({text})=>{vHeard();VO.fin+=text;vText();vSet('กำลังฟัง…','')}),DICT.onState(({state})=>{if(state==='idle'&&VO){VO.active=false;VO.unsub.forEach(f=>f());vDone()}})];
  st.catch(e=>{VO.active=false;clearInterval(VO.sw);VO.unsub.forEach(f=>f());vSet(e?.code==='not_granted'?'ไม่ได้รับอนุญาตใช้ไมค์ พิมพ์แทนได้':'ใช้ไมค์ไม่ได้ ('+(e?.code||'')+') พิมพ์แทนได้','')});return}
 if(SR){VO.engine='sr';const r=new SR();r.lang='th-TH';r.interimResults=true;r.continuous=true;VO.rec=r;
  r.onresult=e=>{let live='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)VO.fin+=' '+x[0].transcript;else live+=x[0].transcript}vHeard();vText();vSet('กำลังฟัง…',live)};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')vSet('ไม่ได้รับอนุญาตใช้ไมค์ พิมพ์แทนได้','')};
  r.onend=()=>{if(VO){VO.active=false;vDone()}};
  try{r.start();VO.active=true;vSet('กำลังฟัง… เริ่มพูดได้เลย (5)','');vWatch()}catch(e){vSet('เปิดไมค์ไม่ได้ พิมพ์แทนได้','')}return}
 if(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&SB&&USER){VO.engine='rec';navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{const mr=new MediaRecorder(stream);VO.rec=mr;VO.chunks=[];mr.ondataavailable=e=>e.data.size&&VO.chunks.push(e.data);
   mr.onstop=async()=>{clearInterval(VO.sw);VO.level=null;try{VO.ac&&VO.ac.close()}catch(e){}VO.ac=null;stream.getTracks().forEach(t=>t.stop());VO.active=false;const blob=new Blob(VO.chunks,{type:mr.mimeType||'audio/webm'});if(blob.size<1500){vSet('ไม่ได้ยินเสียง ลองใหม่อีกครั้ง','');return}
    vSet('AI กำลังฟังเสียง…','');try{const audio=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=rej;fr.readAsDataURL(blob)});const r=await fn('voice',{audio,mode:VO.mode});VO.fin=r.text||'';vText();showParsed(r)}catch(e){vSet('แปลงเสียงไม่ได้: '+e.message,'')}};
   try{const ac=new (window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);
    VO.ac=ac;VO.level=()=>{an.getByteTimeDomainData(buf);let p=0;for(let i=0;i<buf.length;i++){const d=Math.abs(buf[i]-128);if(d>p)p=d}return p/128}}catch(e){VO.level=null}
   mr.start();VO.active=true;vSet('กำลังอัดเสียง… เริ่มพูดได้เลย (5)','');vWatch();setTimeout(()=>{if(VO?.active&&VO.rec===mr)voiceStop()},30000)}).catch(()=>vSet('ไม่ได้รับอนุญาตใช้ไมค์ พิมพ์แทนได้',''));return}
 vSet(SB?'เครื่องนี้ฟังเสียงไม่ได้ ลองใช้ Chrome หรือพิมพ์แทน':'เครื่องนี้ฟังเสียงไม่ได้ในโหมดทดลอง พิมพ์แทนได้','')}
function voiceStop(){if(!VO)return;clearInterval(VO.sw);if(VO.engine==='dict'&&DICT)DICT.stop().catch(()=>{});else if(VO.rec){try{VO.rec.stop()}catch(e){}}}
async function voiceGo(){const text=($('#vtext')?.value||'').trim();if(VO?.active)voiceStop();if(!text){vSet('ยังไม่มีคำพูด แตะไมค์หรือพิมพ์ก่อนนะ','');return}
 if(SB&&USER){vSet('AI กำลังแปลงเป็นรายการ…','');try{showParsed(await fn('voice',{text,mode:VO.mode}));return}catch(e){toast('AI ใช้ไม่ได้ ('+e.message+') ใช้ตัวแปลงพื้นฐานแทน')}}
 showParsed(VO.mode==='menu'?{text,menu:localMenu(text)}:{text,...localOrder(text)})}
let VP=[];
function showParsed(r){if(!VO)return;const heard=`<div class="heard">ได้ยินว่า: "${esc(r.text||'')}"</div>`;
 if(VO.mode==='menu'){AIM=(r.menu||[]).filter(x=>x&&x.name).slice(0,50);if(!AIM.length){vSet('ไม่เจอชื่อเมนูกับราคา ลองพูดใหม่ เช่น "ข้าวผัดปู แปดสิบบาท"','');return}
  openModal(`<h3>จะเพิ่ม ${AIM.length} เมนู</h3>${heard}<div class="aiitems">${AIM.map((x,i)=>`<label class="aiitem"><input type="checkbox" data-ai-i="${i}" checked><span><b>${esc(x.name)}</b> <small class="hint">${esc(x.cat||'')}${x.opts?' · '+esc(x.opts):''}</small></span><input type="number" min="0" data-ai-p="${i}" value="${esc(Math.round(+x.price||0))}"></label>`).join('')}</div><div class="row2"><button class="btn" id="vagain">พูดใหม่</button><button class="btn pri" id="aiadd">เพิ่มเมนูที่เลือก</button></div>`);return}
 VP=(r.items||[]).map(it=>({...it,m:S.cfg.menu.find(x=>x.id===it.id)})).filter(it=>it.m).concat((r.custom||[]).filter(c=>c&&c.name&&+c.price>0).map(c=>({qty:c.qty,note:c.note||'',add:[],price:+c.price,custom:true,m:{id:'x'+uid(),name:String(c.name).slice(0,40),price:+c.price,opts:[],out:false}})));
 if(!VP.length){vSet('ไม่เจอเมนูที่ตรงกัน ลองพูดชื่อเมนูให้ชัดขึ้น หรือพูดราคาด้วยถ้าเป็นเมนูนอกร้าน','');$('#vlive').textContent=(r.unknown||[]).join(', ');return}
 openModal(`<h3>ได้ ${VP.reduce((s,x)=>s+(+x.qty||1),0)} จาน ตรวจก่อนใส่บิล</h3>${heard}<div class="aiitems">${VP.map((x,i)=>`<label class="aiitem vrow"><input type="checkbox" data-vp="${i}" checked${x.m.out?' disabled':''}><span><b>${esc(x.m.name)}</b>${x.custom?' <small class="sent">นอกเมนู</small>':''}${x.m.out?' <small class="unk">หมด</small>':''}<small class="hint" style="display:block">${esc([...(x.add||[]),x.note].filter(Boolean).join(' · '))}</small></span><input type="number" min="0" data-vpp="${i}" value="${esc(x.price??x.m.price)}" aria-label="ราคาต่อจาน" title="ราคาต่อจาน"><input type="number" min="1" max="50" data-vq="${i}" value="${esc(Math.max(1,+x.qty||1))}" aria-label="จำนวน" title="จำนวน"></label>`).join('')}</div>
 <p class="hint" style="text-align:right">ช่องซ้าย = ราคาต่อจาน (ยังไม่รวมตัวเลือกเสริม) · ช่องขวา = จำนวน</p>${(r.unknown||[]).length?`<p class="unk">ไม่เข้าใจ: ${esc(r.unknown.join(', '))}</p>`:''}<div class="row2"><button class="btn" id="vagain">พูดใหม่</button><button class="btn pri" id="vadd">ใส่บิล</button></div>`)}
function voiceAdd(){if(draft.type==='dine'&&!cur()&&!draft.table){close();toast('เลือกโต๊ะก่อนนะ แล้วพูดใหม่');document.body.classList.add('cartopen');return}
 const b=cur()||newBill();let n=0;VP.forEach((x,i)=>{const c=$(`[data-vp="${i}"]`);if(!c||!c.checked||x.m.out)return;const q=Math.max(1,Math.min(50,+$(`[data-vq="${i}"]`).value||1)),pr=Math.max(0,Math.round(+$(`[data-vpp="${i}"]`).value||0));
  const add=(x.m.opts||[]).filter(o=>(x.add||[]).includes(o.n));addLine(b,{...x.m,price:pr},add,x.note||'',q);n+=q});
 put('bills',b);close();VO=null;renderSell();toast('ใส่บิลแล้ว '+n+' จาน')}
$('#vorder').onclick=()=>voiceBox('order');$('#vmenu').onclick=()=>voiceBox('menu');
$('#modal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!VO)return;if(b.id==='vmic')voiceToggle();else if(b.id==='vgo')voiceGo();else if(b.id==='vadd')voiceAdd();else if(b.id==='vagain')voiceBox(VO.mode);else if(b.dataset.vex){$('#vtext').value=b.dataset.vex;vSet('แตะ "แปลงเป็นรายการ" ได้เลย','')}else if(b.id==='mclose'){voiceStop();VO=null}});
// ================= events: settings =================
$('#ssave').onclick=()=>{S.cfg.shop=$('#sname').value.trim().slice(0,40)||'ร้านของฉัน';S.cfg.pp=$('#spp').value.replace(/\D/g,'').slice(0,15);S.cfg.ppName=$('#sppname').value.trim().slice(0,60);S.cfg.tables=Math.min(80,Math.max(0,+$('#stables').value||0));if(S.cfg.qr)ensureCodes();putCfg();render();toast('บันทึกแล้ว')};
$('#bsave').onclick=()=>{S.cfg.svc=Math.min(20,Math.max(0,+$('#ssvc').value||0));S.cfg.vat=$('#svat').value;S.cfg.notes=$('#snotes').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).slice(0,16);putCfg();render();toast('บันทึกแล้ว (มีผลกับบิลใหม่)')};
$('#chsave').onclick=()=>{const ch=S.cfg.ch=Object.assign(clone(DEFCH),S.cfg.ch||{});for(const k in CH){ch[k]={on:$(`[data-con="${k}"]`).checked,gp:Math.min(60,Math.max(0,+$(`[data-cgp="${k}"]`).value||0)),up:Math.min(60,Math.max(0,+$(`[data-cup="${k}"]`).value||0))}}putCfg();render();toast('บันทึกเดลิเวอรีแล้ว')};
$('#paper').onchange=e=>{S.dev.paper=+e.target.value;save()};$('#autoR').onchange=e=>{S.dev.autoR=e.target.checked;save()};$('#autoK').onchange=e=>{S.dev.autoK=e.target.checked;save()};
$('#ptest').onclick=()=>printHTML(`<h1>${esc(S.cfg.shop)}</h1><div class="c">ทดสอบเครื่องพิมพ์ ${(S.dev.paper||80)} มม.</div><hr><div class="r"><span>ภาษาไทย ก ข ค</span><span>123</span></div><hr><div class="c">ขายไว POS</div>`);
$('#qron').onchange=e=>{S.cfg.qr=e.target.checked;if(S.cfg.qr)ensureCodes();putCfg();render();toast(S.cfg.qr?'เปิด QR สั่งอาหารแล้ว พิมพ์ QR ไปวางที่โต๊ะได้เลย':'ปิด QR สั่งอาหารแล้ว')};
$('#qrauto').onchange=e=>{S.dev.autoQR=e.target.checked;save()};
$('#qrreset').onclick=()=>needOwner('เปลี่ยนรหัส QR',()=>{S.cfg.codes={};ensureCodes();putCfg();toast('เปลี่ยนรหัสแล้ว QR เก่าใช้ไม่ได้ พิมพ์ใหม่ได้เลย')});
$('#qrprint').onclick=()=>{if(!USER)return;ensureCodes();printHTML(`<h1>${esc(S.cfg.shop)} · QR สั่งอาหาร</h1><div class="qrs">${Array.from({length:S.cfg.tables},(_,i)=>`<div class="qrc"><b>โต๊ะ ${i+1}</b>${qrSVG(orderURL(i+1),4)}<div>สแกนเพื่อดูเมนูและสั่งอาหาร</div></div>`).join('')}</div>`,'@page{size:A4;margin:10mm}')};
$('#slipon').onchange=e=>{S.cfg.slipCheck=e.target.checked;putCfg();toast(S.cfg.slipCheck?'เปิดตรวจสลิปแล้ว ใช้ตอนรับเงินพร้อมเพย์':'ปิดตรวจสลิปแล้ว')};
$('#llink').onclick=async()=>{if(!USER)return;const code=String(Math.floor(100000+Math.random()*900000));const{error}=await SB.from('line_links').upsert({shop_id:USER.id,code,line_user_id:null});if(error){toast('เชื่อมไม่ได้: '+error.message);return}LINE={code,line_user_id:null};renderShop();
 clearInterval(loadLine.t);let n=0;loadLine.t=setInterval(()=>{if(++n>60||LINE?.line_user_id)clearInterval(loadLine.t);loadLine()},5000)};
$('#lsend').onclick=async()=>{try{await fn('line-summary',{now:true});toast('ส่งสรุปเข้า LINE แล้ว')}catch(e){toast('ส่งไม่ได้: '+e.message)}};
$('#bcopy').onclick=()=>copy(JSON.stringify({cfg:S.cfg,bills:S.bills,tickets:S.tickets}),'คัดลอกข้อมูลสำรองแล้ว');
// ================= events: stock =================
if($('#v-stock')){
 $('#stsearch').oninput=e=>{stQ2=e.target.value;renderStock()};
 $('#stfilter').onclick=e=>{const t=e.target.closest('[data-stf]');if(!t)return;stF=t.dataset.stf;renderStock()};
 $('#stlist').onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.sid){const m=mItem(d.sid);if(!m)return;addSt(m,+d.sd,+d.sd>0?'ปรับเพิ่มมือ':'ปรับลดมือ');putCfg();renderStock();return}
  if(d.srec)return stockBox(d.srec,'rec');
  if(d.scnt)return stockBox(d.scnt,'cnt');
  if(d.scut)return stockBox(d.scut,'cut');
  if(d.son)return startTrack(d.son)};
 $('#sttrackall').onclick=()=>needOwner('เริ่มนับสต็อกทุกรายการ',trackAll);
 $('#stcsv').onclick=()=>csv('khaiwai-stock-'+dayKey()+'.csv',[['ชื่อ','หมวด','รหัส/บาร์โค้ด','คงเหลือ','หน่วย','เตือนเมื่อเหลือ','ต้นทุน/หน่วย','มูลค่า','วันหมดอายุ','ราคาขาย'],...trkAll().map(m=>[m.name,m.cat,m.code||'',stQ(m),unitOf(m),lowOf(m),+m.cost||0,stQ(m)*(+m.cost||0),m.exp||'',m.price])]);
 $('#stmvcsv').onclick=()=>csv('khaiwai-stock-moves-'+dayKey()+'.csv',[['วันเวลา','รายการ','เปลี่ยน','คงเหลือหลังทำ','เหตุผล','โดย'],...S.moves.map(x=>[new Date(x.at).toLocaleString('th-TH'),x.n,(x.d===null||x.d===undefined)?'ตั้งค่า':x.d,x.to,x.why||'',x.by||''])]);
 $('#stprint').onclick=()=>printHTML('<h1>'+esc(S.cfg.shop)+' · ใบนับสต็อก</h1><div class="c">'+new Date().toLocaleString('th-TH')+'</div><hr>'+trkAll().map(m=>'<div class="r"><span>'+esc(m.name)+'</span><span>'+stQ(m)+' '+esc(unitOf(m))+'</span></div>').join('')+'<hr><div class="c">ช่องว่างสำหรับนับจริง ______</div>');
}
$('#modal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!STB)return;
 if(b.dataset.stw){STB.why=b.dataset.stw;$$('[data-stw]').forEach(x=>x.classList.toggle('on',x===b))}
 else if(b.id==='stok')stockApply()});
// ================= events: business type & stock settings =================
$('#sbiz').onchange=e=>{const k=e.target.value;needOwner('เปลี่ยนประเภทร้าน',()=>setBiz(k,false));renderShop()};
$('#bizseed').onclick=()=>{const k=$('#sbiz').value,B=BIZ[k];if(!B)return;
 openModal('<h3>ใส่รายการตัวอย่างของ'+esc(B.n)+'</h3><p class="hint">จะ<b>ลบ'+esc(BZ().item)+'เดิมทั้งหมด</b>แล้วใส่ตัวอย่าง '+B.smp.length+' รายการแทน ยอดขายและบิลเก่าไม่หาย</p><div class="row2"><button class="btn" id="mclose">ยกเลิก</button><button class="btn pri" id="bizseedok">ใส่ตัวอย่างแทนของเดิม</button></div>')};
$('#modal').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id==='bizseedok'){close();needOwner('ใส่รายการตัวอย่าง',()=>setBiz($('#sbiz').value,true))}});
$('#stockon').onchange=e=>{S.cfg.stockOn=e.target.checked;putCfg();applyBiz();go(S.cfg.stockOn?'stock':view);toast(S.cfg.stockOn?'เปิดสต็อกแล้ว ไปตั้งจำนวนคงเหลือได้ที่แท็บสต็อก':'ปิดสต็อกแล้ว')};
$('#stsave').onclick=()=>{S.cfg.low=Math.max(0,Math.round(+$('#slow').value||0));S.cfg.blockOver=$('#sblock').checked;S.cfg.autoOut=$('#sautoout').checked;S.cfg.foot=$('#sfoot').value.trim().slice(0,120);putCfg();render();toast('บันทึกแล้ว')};
// ================= login =================
async function auth(up){const em=$('#lemail').value.trim(),pw=$('#lpass').value,m=$('#lmsg');if(!em||pw.length<6){m.textContent='กรอกอีเมลและรหัสผ่านอย่างน้อย 6 ตัว';return}
 m.textContent='กำลังดำเนินการ…';const r=up?await SB.auth.signUp({email:em,password:pw}):await SB.auth.signInWithPassword({email:em,password:pw});
 if(r.error){const x=r.error.message;m.textContent=/Invalid login/i.test(x)?'อีเมลหรือรหัสผ่านไม่ถูกต้อง':/registered/i.test(x)?'อีเมลนี้สมัครแล้ว กดเข้าสู่ระบบได้เลย':/fetch|network/i.test(x)?'เชื่อมต่อไม่ได้ เช็กอินเทอร์เน็ตแล้วลองใหม่':/confirm/i.test(x)?'ยังไม่ได้ยืนยันอีเมล เช็กกล่องจดหมายก่อนนะ':'ทำไม่สำเร็จ: '+x;return}
 if(up&&!r.data.session){m.textContent='สมัครแล้ว เช็กอีเมลเพื่อยืนยัน แล้วกลับมากดเข้าสู่ระบบ';return}m.textContent=''}
$('#lform').onsubmit=e=>{e.preventDefault();auth(false)};$('#lup').onclick=()=>{if($('#lform').reportValidity())auth(true)};
let confirmLogout=false;
$('#logout').onclick=async()=>{if(Object.keys(S.outbox).length&&!confirmLogout){confirmLogout=true;toast('ยังมีข้อมูลรอส่งขึ้นคลาวด์ กดออกอีกครั้งเพื่อยืนยัน');setTimeout(()=>confirmLogout=false,4000);return}await SB.auth.signOut()};
setInterval(()=>{if(view==='kitchen'||view==='tables')render();else renderKitchen()},30000);
applyBiz();go(location.hash.slice(1)||(S.cfg.menu.length?'sell':'menu'));lockUI();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
