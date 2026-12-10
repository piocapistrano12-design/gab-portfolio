export type Project={kind:string;t:string;d:string;s:string[];art:string;role:string;gh?:string;live?:string;sample?:boolean;pending?:boolean;stack:Record<string,string[]>;f:string[]};
const GH='https://github.com/piocapistrano12-design';
export const projects:Project[]=[
{kind:'Business website · Live',t:'StreetWrapping',d:'Website for a car wrap and paint protection shop in San Pablo City, Laguna, with a 3D car you can spin and re-colour in the browser.',s:['HTML','CSS','JavaScript','Three.js','Vercel'],art:'wrap',role:'Design and front-end development',gh:GH+'/streetwrapping-site',live:'https://streetwrapping-site.vercel.app',
stack:{'Front end':['HTML5','CSS3','Vanilla JavaScript','Responsive layout'],'3D':['Three.js 0.160','GLTFLoader','Meshopt decoder','glTF car models (CC BY 4.0)'],'Content':['Wrap colour picker','Project gallery','Services section'],'Hosting':['Vercel','Static site, no build step'],'Tools':['Git','GitHub']},
f:['Interactive 3D car to preview wrap colours','Gallery of finished wraps from the shop','Services and booking call to action','Fast static site deployed on Vercel']},
{kind:'Web system · Python',t:'BDRRT: Barangay Disaster Relief Resource Tracker',d:'A web system for relief inventory, urgency-ranked requests, automatic allocation, delivery routing on a real street map, and offline-first syncing between evacuation centers.',s:['Python','Flask','SQLite','Leaflet','PWA'],art:'relief',role:'System design and full-stack development',gh:GH+'/BDRRT',
stack:{'Back end':['Python 3.12','Flask','REST API','Role-based access (Head, centers, driver, viewer)'],'Data':['SQLite operation log','State rebuilt by replay'],'Algorithms':['Hand-written hash table','Max-urgency heap','Dijkstra routing (haversine)','Undo stack'],'Front end':['JavaScript','Leaflet evacuation map','Service worker (offline)','Web app manifest','i18n'],'Sync':['Operation log','Version vectors','Outbox queue','Conflict handling'],'Extras':['Web Push alerts','DROMIC reports for the LGU','pytest test suite'],'Deploy':['PythonAnywhere','GitHub']},
f:['Relief stock and requests ranked by urgency','Automatic allocation and dispatch to evacuation centers','Shortest delivery routes on an editable barangay map','Works offline on phones and syncs when back online','Accounts per role, activity log and backups']},
{kind:'Business system',t:'POS system',d:'A point-of-sale system for ringing up sales, printing receipts and tracking stock and daily totals.',s:['Point of sale','Inventory','Sales reports'],art:'pos',role:'Full-stack development',pending:true,
stack:{'Features':['Product catalog','Cart and checkout','Receipts','Stock tracking','Daily sales report']},
f:['Fast checkout with cart and change computation','Receipts for every sale','Stock levels update after each sale','End-of-day sales summary']},
{kind:'Networking',t:'Office network setup',d:'Cabling, router and switch setup, and file sharing for a ten-desk office.',s:['LAN','Windows Server','Crimping'],art:'net',role:'Network installation and configuration',sample:true,
stack:{'Cabling':['Cat6 UTP','RJ45 crimping','Cable tester'],'Devices':['Router','24-port switch','Wi-Fi access point'],'Configuration':['DHCP','Static IPs','VLAN for guests','Wi-Fi security (WPA2)'],'Server':['Windows Server','File sharing','User accounts'],'Tools':['Ping and tracert','IP scanner']},
f:['Ten workstations wired and labelled','Shared folders with access per user','Separate guest Wi-Fi','Network map handed over to the owner']},
{kind:'Hardware',t:'Gaming PC build',d:'Part selection, assembly, cable management, OS install and stress testing.',s:['Assembly','BIOS','Windows'],art:'pc',role:'Build, setup and testing',sample:true,
stack:{'Parts':['CPU and cooler','Motherboard','16 GB DDR4 RAM','Graphics card','NVMe SSD','80+ power supply'],'Setup':['BIOS configuration','XMP memory profile','Windows 11 install','Drivers'],'Testing':['Stress test','Temperature monitoring','Benchmark'],'Finish':['Cable management','Airflow tuning']},
f:['Parts chosen to fit the budget','Clean cable routing and airflow','Stable under stress testing','Ready to use, with drivers and updates installed']}
];

export const skills={
  dev:['HTML','CSS','JavaScript','React','Next.js','Tailwind','PHP','MySQL','Git','WordPress'],
  design:['Figma','UI and UX','Wireframing','Prototyping','Logo and branding','Photoshop','Illustrator','Canva'],
  hw:['Install and configure computer systems','Set up computer networks','Set up computer servers','Maintain and repair computer systems and networks'],
  iot:['Arduino','ESP32','Electronics','Industry 4.0'],
  support:['Automation','Virtual assistant','General admin assistant','Social media manager','Leadership and teamwork'],
};
export const skillInfo:Record<string,string>={'HTML':'semantic, accessible page structure','CSS':'layouts, animation, responsive design','JavaScript':'interactivity and app logic','React':'component-based web apps','Next.js':'fast React sites, like this one','Tailwind':'fast utility-first styling','PHP':'server-side pages and APIs','MySQL':'relational databases and queries','Git':'version control and teamwork','WordPress':'client sites they can edit',
'Figma':'UI design, prototypes, handoff','UI and UX':'flows people understand','Wireframing':'structure before style','Prototyping':'clickable, testable ideas','Logo and branding':'identities that stick','Photoshop':'photo editing and mockups','Illustrator':'vector logos and graphics','Canva':'quick, editable templates',
'Install and configure computer systems':'assembly, OS install, drivers','Set up computer networks':'cabling, routers, switches, Wi-Fi','Set up computer servers':'users, sharing, services','Maintain and repair computer systems and networks':'diagnose, repair, prevent',
'Arduino':'basic: sensors, LEDs and simple projects','ESP32':'basic: Wi-Fi boards and IoT prototypes','Electronics':'basic: circuits, soldering, multimeter','Industry 4.0':'basic: electronic process optimization (TUP webinar, 2022)',
'Automation':'brief: no-code workflows and simple scripts','Virtual assistant':'brief: email, calendar, research, data entry','General admin assistant':'brief: documents, files, scheduling','Social media manager':'brief: posts, captions, simple graphics','Leadership and teamwork':'ICpEP Region 4A leadership training, 2022'};
