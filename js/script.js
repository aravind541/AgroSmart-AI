// =================== LANGUAGE SYSTEM ===================
let currentLang = 'en';
let currentStageCrop = null;

const FULL_LANGS = {
  en: {
    'nav-home':'🏡 Home','nav-dashboard':'📊 Dashboard','nav-stages':'🌱 Crop Stages',
    'nav-disease':'🔬 Disease Detection','nav-schemes':'🏛️ Govt. Schemes','nav-budget':'💰 Crop Budget',
    'hero-tag':'🌾 AI-Powered Smart Agriculture',
    'hero-title':'Empowering Every <span>Farmer</span> with Intelligence',
    'hero-sub':'Plan smarter crops, detect diseases instantly, track budgets, and access government schemes — all in one platform designed for India\'s farmers.',
    'hero-btn1':'📊 View Dashboard','hero-btn2':'🔬 Detect Disease',
    'stat-label-1':'States Covered','stat-label-2':'Crops Monitored','stat-label-3':'% Disease Accuracy','stat-label-4':'Govt. Schemes',
    'features-title':'Everything a Farmer Needs','features-sub':'AI-driven tools built for real farm challenges',
    'feature-title-1':'Smart Dashboard','feature-desc-1':'State-wise crop profit analytics with animated charts',
    'feature-title-2':'Budget Planner','feature-desc-2':'Step-by-step crop budgets from seeds to market',
    'feature-title-3':'Crop Stages','feature-desc-3':'Visual timeline with daily care reminders and tips',
    'feature-title-4':'Disease Detection','feature-desc-4':'Upload crop photos for instant AI diagnosis',
    'feature-title-5':'Govt. Schemes','feature-desc-5':'Central and state subsidies, loans & welfare schemes',
    'feature-title-6':'AI Chatbot','feature-desc-6':'Ask any farming question and get smart answers 24/7',
    'quotes-title':'Farmer Wisdom','quotes-sub':'Voices from the field',
    'dash-title':'📊 Crop Analytics Dashboard','dash-sub':'State-wise major & minor crop profitability',
    'kpi-label-1':'Avg Profit / Acre','kpi-label-2':'Major Crops','kpi-label-3':'Minor Crops',
    'chart-title-1':'📊 Major Crops — Profit (₹/acre)','chart-title-2':'🥧 Major vs Minor Crops','chart-title-3':'📈 All Crops Profitability Overview',
    'budget-title':'💰 Crop Budget Planner','budget-sub':'Select your state and click any crop for a detailed step-by-step budget breakdown',
    'budget-total-label':'💼 Total Estimated Cost','budget-step-heading':'📋 Step-by-Step Budget Breakdown (per acre)',
    'budget-note':'*Estimates vary by region, season, and input prices','budget-duration-label':'🗓️ Crop Duration:',
    'budget-back-btn':'← Back to Crops',
    'stages-title':'🌱 Crop Growth Stages','stages-sub':'Track every stage of your crop from seed to harvest — with tips and daily reminders',
    'stages-search-ph':'🔍 Search crop name...','stages-view':'View Stages →',
    'stages-modal-sub':'Complete guide from sowing to harvest',
    'stages-notif-heading':'📅 Today\'s Care Schedule',
    'stages-reminder':'🔔 Daily care notifications are enabled. You will receive timely alerts!',
    'stages-back-btn':'← Back to Crops',
    'disease-title':'🔬 AI Crop Disease Detection','disease-sub':'Upload a photo of your affected crop and get instant AI diagnosis with a complete treatment plan',
    'disease-sample-label':'Or click a sample disease below to test the system:',
    'upload-title':'Upload Crop Photo','upload-sub':'Click to browse or drag & drop your image here','upload-formats':'Supports JPG, PNG, WEBP',
    'scan-complete':'✅ Analysis complete!','scan-analyzing':'Analyzing image...',
    'treatment-heading':'🩺 Recommended Treatment Steps','recovery-label':'Expected Recovery:','recovery-note':'Continue monitoring for 3 weeks after treatment.',
    'd-tab-cause':'Cause & Symptoms','d-tab-treat':'Treatment Plan','d-tab-prev':'Prevention',
    'detected-on':'Detected on:','ai-confidence':'AI Confidence:',
    'schemes-title':'🏛️ Government Schemes for Farmers','schemes-sub':'Central & State government schemes, subsidies, loans and welfare programs',
    'scheme-apply-btn':'Learn More & Apply →',
    'sstat-label-1':'Total Schemes','sstat-label-2':'Central Govt.','sstat-label-3':'State Schemes','sstat-label-4':'Loan Schemes',
    'filter-all':'All Schemes','filter-central':'🇮🇳 Central Govt.','filter-state':'🏛️ State Govt.',
    'filter-loan':'💳 Loans','filter-subsidy':'🎁 Subsidies','filter-insurance':'🛡️ Insurance',
    'scheme-benefit':'Benefit Amount','scheme-who':'Who Can Apply','scheme-contact':'📞 Contact / Helpline:',
    'scheme-back-btn':'← Back to Schemes',
    'chat-title':'AgroBot AI','chat-subtitle':'Online • Ask in any language','chat-input-ph':'Ask anything about farming...',
    'back-btn-text':'← Back','state-all':'All States',
    'major-badge':'Major','minor-badge':'Minor',
    'budget-modal-duration':'🗓️ Crop Duration:',
    'stages-stage-label':'Stage',
    'stages-tip-label':'💡 Tip:',
    'sev-high':'⚠️ High Severity','sev-med':'⚡ Moderate Severity','sev-low':'✅ Low Severity',
    'scan-steps':['Reading image','Preprocessing','Pattern analysis','Comparing database','Generating report'],
    'scheme-apply-at':'Apply at',
    // Hero image labels
    'hero-img-1':'Wheat Fields','hero-img-2':'Modern Farming','hero-img-3':'Rice Paddies','hero-img-4':'AI Analysis',
    // Quotes
    'quote-text-1':'The farmer is the only man in our economy who buys everything at retail, sells everything at wholesale, and pays the freight both ways.',
    'quote-author-1':'— John F. Kennedy',
    'quote-text-2':'Agriculture is the noblest of all alchemy; for it turns earth, and even manure, into gold, conferring upon its cultivator the additional reward of health.',
    'quote-author-2':'— Paul Chatfield',
    'quote-text-3':'The discovery of agriculture was the first big step toward a civilized life. Now, with AI, we take the next big leap forward together for a better tomorrow.',
    'quote-author-3':'— AgroSmart Vision',
    // Crop names
    'crop-Rice':'Rice','crop-Wheat':'Wheat','crop-Cotton':'Cotton','crop-Sugarcane':'Sugarcane','crop-Maize':'Maize',
    'crop-Chillies':'Chillies','crop-Groundnut':'Groundnut','crop-Red Gram':'Red Gram','crop-Turmeric':'Turmeric',
    'crop-Castor':'Castor','crop-Soyabean':'Soyabean','crop-Tobacco':'Tobacco','crop-Jowar':'Jowar','crop-Soybean':'Soybean',
    'crop-Bajra':'Bajra','crop-Tur':'Tur','crop-Gram':'Gram','crop-Mangoes':'Mangoes','crop-Grapes':'Grapes',
    'crop-Oranges':'Oranges','crop-Ragi':'Ragi','crop-Coconut':'Coconut','crop-Banana':'Banana','crop-Tea':'Tea',
    'crop-Coffee':'Coffee','crop-Rubber':'Rubber','crop-Potatoes':'Potatoes','crop-Mustard':'Mustard','crop-Peas':'Peas',
    'crop-Lentils':'Lentils','crop-Barley':'Barley','crop-Sunflower':'Sunflower','crop-Cashew':'Cashew',
    'crop-Cocoa':'Cocoa','crop-Black Pepper':'Black Pepper','crop-Cardamom':'Cardamom','crop-Ginger':'Ginger',
    'crop-Nutmeg':'Nutmeg','crop-Tapioca':'Tapioca','crop-Jackfruit':'Jackfruit',
    // Disease severity/scan
    'disease-central':'🇮🇳 Central Govt.','disease-state':'🏛️ State Govt.',
    'scheme-central-badge':'🇮🇳 Central Govt.','scheme-state-badge':'🏛️ State Govt.',
    'scheme-details-heading':'Scheme Details',
    // Budget step names (for translated rendering)
    'bstep-land-prep':'Land Preparation','bstep-seeds':'Seeds & Nursery','bstep-fert-basal':'Fertilizers — Basal',
    'bstep-fert-top':'Fertilizers — Top Dress','bstep-irrigation':'Irrigation','bstep-pesticides':'Pesticides & Weedicides',
    'bstep-labor':'Labor — Transplanting','bstep-harvest':'Harvesting & Threshing','bstep-transport':'Transport & Market'
  },
  hi: {
    'nav-home':'🏡 होम','nav-dashboard':'📊 डैशबोर्ड','nav-stages':'🌱 फसल अवस्था',
    'nav-disease':'🔬 रोग पहचान','nav-schemes':'🏛️ सरकारी योजनाएं','nav-budget':'💰 फसल बजट',
    'hero-tag':'🌾 AI-संचालित स्मार्ट कृषि',
    'hero-title':'हर <span>किसान</span> को बुद्धिमत्ता से सशक्त बनाएं',
    'hero-sub':'स्मार्ट फसल की योजना बनाएं, बीमारियों का तुरंत पता लगाएं, बजट ट्रैक करें और सरकारी योजनाओं तक पहुंचें — भारत के किसानों के लिए एक मंच।',
    'hero-btn1':'📊 डैशबोर्ड देखें','hero-btn2':'🔬 रोग पहचानें',
    'stat-label-1':'राज्य कवर किए','stat-label-2':'फसलें ट्रैक','stat-label-3':'% रोग सटीकता','stat-label-4':'सरकारी योजनाएं',
    'features-title':'किसान की हर जरूरत','features-sub':'वास्तविक खेती की चुनौतियों के लिए AI उपकरण',
    'feature-title-1':'स्मार्ट डैशबोर्ड','feature-desc-1':'राज्यवार फसल लाभ विश्लेषण चार्ट',
    'feature-title-2':'बजट प्लानर','feature-desc-2':'बीज से बाजार तक चरणबद्ध बजट',
    'feature-title-3':'फसल अवस्था','feature-desc-3':'दैनिक देखभाल अनुस्मारक के साथ दृश्य समयरेखा',
    'feature-title-4':'रोग पहचान','feature-desc-4':'तत्काल AI निदान के लिए फसल फोटो अपलोड करें',
    'feature-title-5':'सरकारी योजनाएं','feature-desc-5':'केंद्रीय और राज्य सब्सिडी, ऋण और कल्याण योजनाएं',
    'feature-title-6':'AI चैटबॉट','feature-desc-6':'कोई भी खेती सवाल पूछें और 24/7 स्मार्ट जवाब पाएं',
    'quotes-title':'किसान की बुद्धिमत्ता','quotes-sub':'खेत से आवाजें',
    'dash-title':'📊 फसल विश्लेषण डैशबोर्ड','dash-sub':'राज्यवार प्रमुख और लघु फसल लाभप्रदता',
    'kpi-label-1':'औसत लाभ / एकड़','kpi-label-2':'प्रमुख फसलें','kpi-label-3':'लघु फसलें',
    'chart-title-1':'📊 प्रमुख फसलें — लाभ (₹/एकड़)','chart-title-2':'🥧 प्रमुख बनाम लघु फसलें','chart-title-3':'📈 सभी फसलें लाभप्रदता अवलोकन',
    'budget-title':'💰 फसल बजट प्लानर','budget-sub':'अपना राज्य चुनें और विस्तृत चरणबद्ध बजट के लिए किसी भी फसल पर क्लिक करें',
    'budget-total-label':'💼 कुल अनुमानित लागत','budget-step-heading':'📋 चरणबद्ध बजट विवरण (प्रति एकड़)',
    'budget-note':'*अनुमान क्षेत्र, मौसम और इनपुट कीमतों के अनुसार भिन्न होते हैं','budget-duration-label':'🗓️ फसल अवधि:',
    'budget-back-btn':'← फसलों पर वापस',
    'stages-title':'🌱 फसल वृद्धि अवस्थाएं','stages-sub':'बुवाई से कटाई तक — दैनिक सुझावों और अनुस्मारकों के साथ',
    'stages-search-ph':'🔍 फसल का नाम खोजें...','stages-view':'अवस्थाएं देखें →',
    'stages-modal-sub':'बुवाई से कटाई तक संपूर्ण मार्गदर्शिका',
    'stages-notif-heading':'📅 आज की देखभाल अनुसूची',
    'stages-reminder':'🔔 दैनिक देखभाल सूचनाएं सक्रिय हैं। आपको समय पर अलर्ट मिलेंगे!',
    'stages-back-btn':'← फसलों पर वापस',
    'disease-title':'🔬 AI फसल रोग पहचान','disease-sub':'अपनी प्रभावित फसल की फोटो अपलोड करें और तत्काल AI निदान पाएं',
    'disease-sample-label':'या नीचे एक नमूना रोग पर क्लिक करके सिस्टम का परीक्षण करें:',
    'upload-title':'फसल फोटो अपलोड करें','upload-sub':'ब्राउज़ करने के लिए क्लिक करें या यहां खींचें और छोड़ें','upload-formats':'JPG, PNG, WEBP समर्थित',
    'scan-complete':'✅ विश्लेषण पूर्ण!','scan-analyzing':'छवि का विश्लेषण हो रहा है...',
    'treatment-heading':'🩺 अनुशंसित उपचार चरण','recovery-label':'अपेक्षित रिकवरी:','recovery-note':'उपचार के बाद 3 सप्ताह तक निगरानी जारी रखें।',
    'd-tab-cause':'कारण और लक्षण','d-tab-treat':'उपचार योजना','d-tab-prev':'बचाव',
    'detected-on':'पता चला:','ai-confidence':'AI विश्वास:',
    'schemes-title':'🏛️ किसानों के लिए सरकारी योजनाएं','schemes-sub':'केंद्र और राज्य सरकार की योजनाएं, सब्सिडी, ऋण और कल्याण कार्यक्रम',
    'scheme-apply-btn':'अधिक जानें और आवेदन करें →',
    'sstat-label-1':'कुल योजनाएं','sstat-label-2':'केंद्र सरकार','sstat-label-3':'राज्य योजनाएं','sstat-label-4':'ऋण योजनाएं',
    'filter-all':'सभी योजनाएं','filter-central':'🇮🇳 केंद्र सरकार','filter-state':'🏛️ राज्य सरकार',
    'filter-loan':'💳 ऋण','filter-subsidy':'🎁 सब्सिडी','filter-insurance':'🛡️ बीमा',
    'scheme-benefit':'लाभ राशि','scheme-who':'कौन आवेदन कर सकता है','scheme-contact':'📞 संपर्क / हेल्पलाइन:',
    'scheme-back-btn':'← योजनाओं पर वापस',
    'chat-title':'AgroBot AI','chat-subtitle':'ऑनलाइन • किसी भी भाषा में पूछें','chat-input-ph':'खेती के बारे में कुछ भी पूछें...',
    'back-btn-text':'← वापस','state-all':'सभी राज्य',
    'major-badge':'प्रमुख','minor-badge':'लघु',
    'budget-modal-duration':'🗓️ फसल अवधि:',
    'stages-stage-label':'अवस्था',
    'stages-tip-label':'💡 सुझाव:',
    'sev-high':'⚠️ उच्च गंभीरता','sev-med':'⚡ मध्यम गंभीरता','sev-low':'✅ कम गंभीरता',
    'scan-steps':['छवि पढ़ना','प्रीप्रोसेसिंग','पैटर्न विश्लेषण','डेटाबेस तुलना','रिपोर्ट तैयार करना'],
    'scheme-apply-at':'यहां आवेदन करें',
    // Hero image labels
    'hero-img-1':'गेहूं के खेत','hero-img-2':'आधुनिक खेती','hero-img-3':'धान के खेत','hero-img-4':'AI विश्लेषण',
    // Quotes
    'quote-text-1':'किसान हमारी अर्थव्यवस्था का एकमात्र व्यक्ति है जो खुदरा में सब कुछ खरीदता है, थोक में सब कुछ बेचता है, और दोनों तरफ से भाड़ा चुकाता है।',
    'quote-author-1':'— जॉन एफ. कैनेडी',
    'quote-text-2':'कृषि सबसे महान कीमिया है; क्योंकि यह मिट्टी और यहाँ तक कि खाद को भी सोने में बदल देती है, और इसके साथ-साथ इसके काश्तकार को स्वास्थ्य का अतिरिक्त पुरस्कार भी देती है।',
    'quote-author-2':'— पॉल चैटफील्ड',
    'quote-text-3':'कृषि की खोज सभ्य जीवन की ओर पहला बड़ा कदम था। अब, AI के साथ, हम एक बेहतर कल के लिए मिलकर अगली बड़ी छलांग लगाते हैं।',
    'quote-author-3':'— AgroSmart विजन',
    // Crop names
    'crop-Rice':'धान','crop-Wheat':'गेहूं','crop-Cotton':'कपास','crop-Sugarcane':'गन्ना','crop-Maize':'मक्का',
    'crop-Chillies':'मिर्च','crop-Groundnut':'मूंगफली','crop-Red Gram':'अरहर','crop-Turmeric':'हल्दी',
    'crop-Castor':'अरंडी','crop-Soyabean':'सोयाबीन','crop-Tobacco':'तंबाकू','crop-Jowar':'ज्वार','crop-Soybean':'सोयाबीन',
    'crop-Bajra':'बाजरा','crop-Tur':'तुअर','crop-Gram':'चना','crop-Mangoes':'आम','crop-Grapes':'अंगूर',
    'crop-Oranges':'संतरा','crop-Ragi':'रागी','crop-Coconut':'नारियल','crop-Banana':'केला','crop-Tea':'चाय',
    'crop-Coffee':'कॉफी','crop-Rubber':'रबर','crop-Potatoes':'आलू','crop-Mustard':'सरसों','crop-Peas':'मटर',
    'crop-Lentils':'मसूर','crop-Barley':'जौ','crop-Sunflower':'सूरजमुखी','crop-Cashew':'काजू',
    'crop-Cocoa':'कोको','crop-Black Pepper':'काली मिर्च','crop-Cardamom':'इलायची','crop-Ginger':'अदरक',
    'crop-Nutmeg':'जायफल','crop-Tapioca':'कसावा','crop-Jackfruit':'कटहल',
    'scheme-central-badge':'🇮🇳 केंद्र सरकार','scheme-state-badge':'🏛️ राज्य सरकार',
    'scheme-details-heading':'योजना विवरण'
  },
  te: {
    'nav-home':'🏡 హోమ్','nav-dashboard':'📊 డాష్‌బోర్డ్','nav-stages':'🌱 పంట దశలు',
    'nav-disease':'🔬 వ్యాధి గుర్తింపు','nav-schemes':'🏛️ ప్రభుత్వ పథకాలు','nav-budget':'💰 పంట బడ్జెట్',
    'hero-tag':'🌾 AI-ఆధారిత స్మార్ట్ వ్యవసాయం',
    'hero-title':'ప్రతి <span>రైతుకు</span> తెలివితో శక్తి',
    'hero-sub':'స్మార్ట్ పంటలు ప్లాన్ చేయండి, వ్యాధులను తక్షణమే గుర్తించండి, బడ్జెట్‌లు ట్రాక్ చేయండి మరియు ప్రభుత్వ పథకాలను యాక్సెస్ చేయండి — భారత రైతుల కోసం.',
    'hero-btn1':'📊 డాష్‌బోర్డ్ చూడండి','hero-btn2':'🔬 వ్యాధి గుర్తించండి',
    'stat-label-1':'రాష్ట్రాలు కవర్','stat-label-2':'పంటలు ట్రాక్','stat-label-3':'% వ్యాధి ఖచ్చితత్వం','stat-label-4':'ప్రభుత్వ పథకాలు',
    'features-title':'రైతుకు అవసరమైన అన్నీ','features-sub':'వాస్తవ వ్యవసాయ సవాళ్ల కోసం AI సాధనాలు',
    'feature-title-1':'స్మార్ట్ డాష్‌బోర్డ్','feature-desc-1':'రాష్ట్రవారీ పంట లాభ విశ్లేషణ చార్ట్‌లు',
    'feature-title-2':'బడ్జెట్ ప్లానర్','feature-desc-2':'విత్తనం నుండి మార్కెట్ వరకు బడ్జెట్',
    'feature-title-3':'పంట దశలు','feature-desc-3':'రోజువారీ సంరక్షణ రిమైండర్లతో దృశ్య వేదిక',
    'feature-title-4':'వ్యాధి గుర్తింపు','feature-desc-4':'తక్షణ AI నిర్ధారణ కోసం పంట ఫోటో అప్‌లోడ్ చేయండి',
    'feature-title-5':'ప్రభుత్వ పథకాలు','feature-desc-5':'కేంద్ర మరియు రాష్ట్ర సబ్సిడీలు, రుణాలు & సంక్షేమ పథకాలు',
    'feature-title-6':'AI చాట్‌బాట్','feature-desc-6':'వ్యవసాయ ప్రశ్న అడగండి మరియు 24/7 సమాధానాలు పొందండి',
    'quotes-title':'రైతు జ్ఞానం','quotes-sub':'పొలం నుండి గొంతులు',
    'dash-title':'📊 పంట విశ్లేషణ డాష్‌బోర్డ్','dash-sub':'రాష్ట్రవారీ ప్రధాన & చిన్న పంట లాభదాయకత',
    'kpi-label-1':'సగటు లాభం / ఎకరా','kpi-label-2':'ప్రధాన పంటలు','kpi-label-3':'చిన్న పంటలు',
    'chart-title-1':'📊 ప్రధాన పంటలు — లాభం (₹/ఎకరా)','chart-title-2':'🥧 ప్రధాన vs చిన్న పంటలు','chart-title-3':'📈 అన్ని పంటల లాభదాయకత అవలోకనం',
    'budget-title':'💰 పంట బడ్జెట్ ప్లానర్','budget-sub':'మీ రాష్ట్రను ఎంచుకోండి మరియు వివరణాత్మక దశలవారీ బడ్జెట్ కోసం పంటపై క్లిక్ చేయండి',
    'budget-total-label':'💼 మొత్తం అంచనా వ్యయం','budget-step-heading':'📋 దశలవారీ బడ్జెట్ వివరణ (ఎకరాకు)',
    'budget-note':'*అంచనాలు ప్రాంతం, సీజన్ మరియు ఇన్‌పుట్ ధరలకు అనుగుణంగా మారతాయి','budget-duration-label':'🗓️ పంట వ్యవధి:',
    'budget-back-btn':'← పంటలకు వెనక్కి',
    'stages-title':'🌱 పంట వృద్ధి దశలు','stages-sub':'విత్తనం నుండి కోత వరకు — సలహాలు మరియు రిమైండర్లతో',
    'stages-search-ph':'🔍 పంట పేరు వెతకండి...','stages-view':'దశలు చూడండి →',
    'stages-modal-sub':'విత్తనం నుండి కోత వరకు సంపూర్ణ మార్గదర్శి',
    'stages-notif-heading':'📅 నేటి సంరక్షణ షెడ్యూల్',
    'stages-reminder':'🔔 రోజువారీ సంరక్షణ నోటిఫికేషన్‌లు సక్రియంగా ఉన్నాయి! మీకు సకాలంలో హెచ్చరికలు వస్తాయి.',
    'stages-back-btn':'← పంటలకు వెనక్కి',
    'disease-title':'🔬 AI పంట వ్యాధి గుర్తింపు','disease-sub':'మీ ప్రభావిత పంట ఫోటో అప్‌లోడ్ చేయండి మరియు తక్షణ AI నిర్ధారణ పొందండి',
    'disease-sample-label':'లేదా క్రింది నమూనా వ్యాధిపై క్లిక్ చేసి సిస్టమ్‌ను పరీక్షించండి:',
    'upload-title':'పంట ఫోటో అప్‌లోడ్ చేయండి','upload-sub':'బ్రౌజ్ చేయడానికి క్లిక్ చేయండి లేదా ఇక్కడ డ్రాగ్ & డ్రాప్ చేయండి','upload-formats':'JPG, PNG, WEBP మద్దతు ఉంది',
    'scan-complete':'✅ విశ్లేషణ పూర్తైంది!','scan-analyzing':'చిత్రాన్ని విశ్లేషిస్తోంది...',
    'treatment-heading':'🩺 సిఫార్సు చికిత్స దశలు','recovery-label':'అంచనా వేసిన రికవరీ:','recovery-note':'చికిత్స తర్వాత 3 వారాలు పర్యవేక్షించండి.',
    'd-tab-cause':'కారణం & లక్షణాలు','d-tab-treat':'చికిత్స ప్లాన్','d-tab-prev':'నివారణ',
    'detected-on':'గుర్తించబడింది:','ai-confidence':'AI విశ్వాసం:',
    'schemes-title':'🏛️ రైతులకు ప్రభుత్వ పథకాలు','schemes-sub':'కేంద్ర & రాష్ట్ర ప్రభుత్వ పథకాలు, సబ్సిడీలు, రుణాలు మరియు సంక్షేమ కార్యక్రమాలు',
    'scheme-apply-btn':'మరింత తెలుసుకోండి & దరఖాస్తు చేయండి →',
    'sstat-label-1':'మొత్తం పథకాలు','sstat-label-2':'కేంద్ర ప్రభుత్వం','sstat-label-3':'రాష్ట్ర పథకాలు','sstat-label-4':'రుణ పథకాలు',
    'filter-all':'అన్ని పథకాలు','filter-central':'🇮🇳 కేంద్ర ప్రభుత్వం','filter-state':'🏛️ రాష్ట్ర ప్రభుత్వం',
    'filter-loan':'💳 రుణాలు','filter-subsidy':'🎁 సబ్సిడీలు','filter-insurance':'🛡️ బీమా',
    'scheme-benefit':'లాభ మొత్తం','scheme-who':'ఎవరు దరఖాస్తు చేయవచ్చు','scheme-contact':'📞 సంప్రదించండి / హెల్ప్‌లైన్:',
    'scheme-back-btn':'← పథకాలకు వెనక్కి',
    'chat-title':'AgroBot AI','chat-subtitle':'ఆన్‌లైన్ • ఏ భాషలోనైనా అడగండి','chat-input-ph':'వ్యవసాయం గురించి ఏదైనా అడగండి...',
    'back-btn-text':'← వెనక్కి','state-all':'అన్ని రాష్ట్రాలు',
    'major-badge':'ప్రధాన','minor-badge':'చిన్న',
    'budget-modal-duration':'🗓️ పంట వ్యవధి:',
    'stages-stage-label':'దశ',
    'stages-tip-label':'💡 చిట్కా:',
    'sev-high':'⚠️ అధిక తీవ్రత','sev-med':'⚡ మధ్యస్థ తీవ్రత','sev-low':'✅ తక్కువ తీవ్రత',
    'scan-steps':['చిత్రం చదవడం','ప్రీప్రోసెసింగ్','నమూనా విశ్లేషణ','డేటాబేస్ పోల్చడం','నివేదిక తయారు చేయడం'],
    'scheme-apply-at':'దరఖాస్తు చేయండి',
    // Hero image labels
    'hero-img-1':'గోధుమ పొలాలు','hero-img-2':'ఆధునిక వ్యవసాయం','hero-img-3':'వరి పొలాలు','hero-img-4':'AI విశ్లేషణ',
    // Quotes
    'quote-text-1':'రైతు మన ఆర్థిక వ్యవస్థలో ఏకైక వ్యక్తి — అన్నీ చిల్లర ధరకు కొంటాడు, అన్నీ సగం ధరకు అమ్ముతాడు, రెండు వైపుల నుండి రవాణా చెల్లిస్తాడు.',
    'quote-author-1':'— జాన్ ఎఫ్. కెన్నడీ',
    'quote-text-2':'వ్యవసాయం అన్నింటిలో గొప్ప రసవిద్య — ఇది మట్టిని, ఎరువులను సైతం బంగారంగా మారుస్తుంది, మరియు దాని సాగుదారుకి ఆరోగ్యమనే అదనపు బహుమతి ఇస్తుంది.',
    'quote-author-2':'— పాల్ చాట్‌ఫీల్డ్',
    'quote-text-3':'వ్యవసాయం ఆవిష్కరణ నాగరిక జీవితం వైపు మొదటి గొప్ప అడుగు. ఇప్పుడు, AI తో, మనం మెరుగైన రేపటి కోసం కలిసి తదుపరి గొప్ప ముందడుగు వేస్తున్నాం.',
    'quote-author-3':'— AgroSmart దార్శనికత',
    // Crop names
    'crop-Rice':'వరి','crop-Wheat':'గోధుమ','crop-Cotton':'పత్తి','crop-Sugarcane':'చెరకు','crop-Maize':'మొక్కజొన్న',
    'crop-Chillies':'మిరప','crop-Groundnut':'వేరుశనగ','crop-Red Gram':'కంది','crop-Turmeric':'పసుపు',
    'crop-Castor':'ఆముదం','crop-Soyabean':'సోయాబీన్','crop-Tobacco':'పొగాకు','crop-Jowar':'జొన్న','crop-Soybean':'సోయాబీన్',
    'crop-Bajra':'సజ్జలు','crop-Tur':'కంది','crop-Gram':'శనగలు','crop-Mangoes':'మామిడి','crop-Grapes':'ద్రాక్ష',
    'crop-Oranges':'నారంజ','crop-Ragi':'రాగి','crop-Coconut':'కొబ్బరి','crop-Banana':'అరటి','crop-Tea':'టీ',
    'crop-Coffee':'కాఫీ','crop-Rubber':'రబ్బరు','crop-Potatoes':'ఆలుగడ్డ','crop-Mustard':'ఆవాలు','crop-Peas':'బఠాణీలు',
    'crop-Lentils':'కందులు','crop-Barley':'బార్లీ','crop-Sunflower':'పొద్దుతిరుగుడు','crop-Cashew':'జీడిపప్పు',
    'crop-Cocoa':'కోకో','crop-Black Pepper':'మిరియాలు','crop-Cardamom':'యాలకులు','crop-Ginger':'అల్లం',
    'crop-Nutmeg':'జాజికాయ','crop-Tapioca':'చేమడలు','crop-Jackfruit':'పనస',
    'scheme-central-badge':'🇮🇳 కేంద్ర ప్రభుత్వం','scheme-state-badge':'🏛️ రాష్ట్ర ప్రభుత్వం',
    'scheme-details-heading':'పథకం వివరాలు'
  }
};

function t(key) {
  return (FULL_LANGS[currentLang] && FULL_LANGS[currentLang][key]) || (FULL_LANGS['en'][key]) || key;
}

function setLang(lang, btn) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  applyLangToAllPages();
  // re-render dynamic content if on that page
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    const pid = activePage.id;
    if (pid === 'dashboard') updateDashboard();
    if (pid === 'budget') initBudget();
    if (pid === 'stages') {
      initStages();
      // Re-render the currently open crop-stage modal in the new language.
      if (currentStageCrop && document.getElementById('stages-modal')?.classList.contains('open')) {
        showStages(currentStageCrop);
      }
    }
    if (pid === 'schemes') initSchemes();
    if (pid === 'disease') initDisease();
  }
}

function applyLangToAllPages() {
  // Static IDs — update innerHTML
  const staticIds = [
    'nav-home','nav-dashboard','nav-stages','nav-disease','nav-schemes','nav-budget',
    'hero-tag','hero-title','hero-sub','hero-btn1','hero-btn2',
    'stat-label-1','stat-label-2','stat-label-3','stat-label-4',
    'features-title','features-sub',
    'feature-title-1','feature-desc-1','feature-title-2','feature-desc-2',
    'feature-title-3','feature-desc-3','feature-title-4','feature-desc-4',
    'feature-title-5','feature-desc-5','feature-title-6','feature-desc-6',
    'quotes-title','quotes-sub',
    'dash-title','dash-sub',
    'budget-title','budget-sub',
    'stages-title','stages-sub',
    'disease-title','disease-sub','disease-sample-label',
    'upload-title','upload-sub','upload-formats',
    'schemes-title','schemes-sub',
    'chat-title','chat-subtitle',
    'filter-all','filter-central','filter-state','filter-loan','filter-subsidy','filter-insurance',
    'budget-back-btn','stages-back-btn','scheme-back-btn',
    // Hero image labels
    'hero-img-1','hero-img-2','hero-img-3','hero-img-4',
    // Quotes
    'quote-text-1','quote-author-1','quote-text-2','quote-author-2','quote-text-3','quote-author-3'
  ];
  staticIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = t(id);
  });

  // Placeholders
  const stagesSearch = document.getElementById('stages-search');
  if (stagesSearch) stagesSearch.placeholder = t('stages-search-ph');
  const chatInput = document.getElementById('chat-input');
  if (chatInput) chatInput.placeholder = t('chat-input-ph');

  // Translate breadcrumb / back bar and site logo
  const backBtn = document.getElementById('back-btn-el');
  if (backBtn) backBtn.innerHTML = '<span>←</span> ' + (currentLang === 'hi' ? 'वापस' : currentLang === 'te' ? 'వెనక్కి' : 'Back');

  const bcHome = document.querySelector('.bc-home');
  if (bcHome) {
    bcHome.textContent = currentLang === 'hi' ? '🏡 होम' : currentLang === 'te' ? '🏡 హోమ్' : '🏡 Home';
  }

  const logo = document.querySelector('#navbar .logo');
  if (logo) {
    logo.innerHTML = currentLang === 'hi'
      ? 'एग्रोस्मार्ट AI'
      : currentLang === 'te'
        ? 'అగ్రోస్మార్ట్ AI'
        : 'AgroSmart AI';
  }

  // All States option
  const stateAllOpt = document.getElementById('state-all-opt');
  if (stateAllOpt) stateAllOpt.textContent = t('state-all');

  // Translate all state dropdown options
  ['state-select', 'stages-state'].forEach(selectId => {
    const stateSelect = document.getElementById(selectId);
    if (stateSelect) {
      Array.from(stateSelect.options).forEach(opt => {
        if (opt.value === 'all') {
          opt.textContent = t('state-all');
        } else {
          opt.textContent = getStateName(opt.value);
        }
      });
    }
  });

  // Sync chat language selector with global lang
  document.querySelectorAll('.clang-btn').forEach(b => b.classList.remove('active'));
  const matchingChatBtn = document.querySelector(`.clang-btn[onclick*="'${currentLang}'"]`);
  if (matchingChatBtn) matchingChatBtn.classList.add('active');
  chatLang = currentLang;
  if (chatInput) chatInput.placeholder = t('chat-input-ph');
  renderSuggestions(currentLang);
}

// =================== DATA ===================
const CROPS = {
  maharashtra:{major:["Sugarcane","Cotton","Jowar","Rice","Wheat","Soybean"],minor:["Bajra","Tur","Gram","Mangoes","Grapes","Oranges"],profits:[85000,65000,35000,42000,38000,55000,20000,28000,25000,70000,90000,40000]},
  telangana:{major:["Rice","Cotton","Maize","Chillies","Groundnut","Red Gram"],minor:["Turmeric","Castor","Soyabean","Tobacco"],profits:[45000,65000,38000,72000,55000,40000,35000,28000,30000,25000]},
  tamilnadu:{major:["Rice","Sugarcane","Cotton","Ragi","Coconut","Banana"],minor:["Jowar","Bajra","Tea","Coffee","Rubber","Groundnut"],profits:[42000,78000,60000,30000,65000,48000,22000,20000,90000,85000,75000,52000]},
  up:{major:["Wheat","Sugarcane","Rice","Potatoes","Maize"],minor:["Bajra","Mustard","Peas","Lentils","Barley","Mangoes"],profits:[38000,80000,40000,55000,32000,20000,28000,22000,25000,18000,60000]},
  ap:{major:["Rice","Chillies","Cotton","Maize","Groundnut","Coconut"],minor:["Tobacco","Sunflower","Cashew","Cocoa","Mangoes"],profits:[43000,70000,62000,36000,52000,68000,30000,25000,55000,48000,62000]},
  kerala:{major:["Rubber","Coconut","Rice","Black Pepper","Cardamom","Tea"],minor:["Coffee","Ginger","Nutmeg","Tapioca","Banana","Jackfruit"],profits:[95000,65000,38000,120000,150000,88000,82000,55000,70000,30000,45000,40000]}
};
const EMOJI = {Sugarcane:"🌿",Cotton:"🪴",Jowar:"🌾",Rice:"🍚",Wheat:"🌾",Soybean:"🫘",Bajra:"🌾",Tur:"🫘",Gram:"🟡",Mangoes:"🥭",Grapes:"🍇",Oranges:"🍊",Maize:"🌽",Chillies:"🌶️",Groundnut:"🥜","Red Gram":"🫘",Turmeric:"🌱",Castor:"🌱",Soyabean:"🫘",Tobacco:"🌿",Ragi:"🌾",Coconut:"🥥",Banana:"🍌",Tea:"🍵",Coffee:"☕",Rubber:"🌳",Potatoes:"🥔",Mustard:"🟡",Peas:"🟢",Lentils:"🫘",Barley:"🌾",Sunflower:"🌻",Cashew:"🥜",Cocoa:"🍫","Black Pepper":"⚫",Cardamom:"💚",Ginger:"🫚",Nutmeg:"🟤",Tapioca:"⚪",Jackfruit:"🍈"};
const STATE_NAMES = {maharashtra:"Maharashtra",telangana:"Telangana",tamilnadu:"Tamil Nadu",up:"Uttar Pradesh",ap:"Andhra Pradesh",kerala:"Kerala"};
const STATE_NAMES_HI = {maharashtra:"महाराष्ट्र",telangana:"तेलंगाना",tamilnadu:"तमिलनाडु",up:"उत्तर प्रदेश",ap:"आंध्र प्रदेश",kerala:"केरल"};
const STATE_NAMES_TE = {maharashtra:"మహారాష్ట్ర",telangana:"తెలంగాణ",tamilnadu:"తమిళనాడు",up:"ఉత్తర్ ప్రదేశ్",ap:"ఆంధ్ర ప్రదేశ్",kerala:"కేరళ"};

function getStateName(key) {
  if (currentLang === 'hi') return STATE_NAMES_HI[key] || STATE_NAMES[key];
  if (currentLang === 'te') return STATE_NAMES_TE[key] || STATE_NAMES[key];
  return STATE_NAMES[key];
}

const BUDGET_DB = {
  Rice:{duration:"90–120 days",total:"₹38,500 – ₹52,000 / acre",steps:[{n:"Land Preparation",d:"Plowing, leveling, bunding, puddling for wet rice.",c:"₹3,500–₹5,000"},{n:"Seeds & Nursery",d:"HYV certified seeds. Nursery bed prep & transplanting.",c:"₹2,000–₹3,500"},{n:"Fertilizers — Basal",d:"DAP, Urea, MOP applied before transplanting.",c:"₹4,500–₹6,500"},{n:"Fertilizers — Top Dress",d:"Urea split at tillering & panicle stages.",c:"₹2,500–₹3,500"},{n:"Irrigation",d:"Flood or AWD irrigation. Motor electricity charges.",c:"₹5,000–₹8,000"},{n:"Pesticides & Weedicides",d:"Herbicide, fungicide, insecticide applications.",c:"₹3,000–₹5,000"},{n:"Labor — Transplanting",d:"Transplanting, weeding, inter-culture labor.",c:"₹7,000–₹9,000"},{n:"Harvesting & Threshing",d:"Combine or manual harvest + threshing charges.",c:"₹5,500–₹7,500"},{n:"Transport & Market",d:"Bags, transport to mandi, market fees.",c:"₹2,500–₹4,000"}]},
  Wheat:{duration:"100–130 days",total:"₹25,000 – ₹38,000 / acre",steps:[{n:"Land Preparation",d:"Deep plow, harrow, level field. Add FYM.",c:"₹2,500–₹4,000"},{n:"Certified Seeds",d:"HYV wheat seed (HD-2967, PBW-343) + seed treatment.",c:"₹2,000–₹3,000"},{n:"Basal Fertilizers",d:"DAP and potash applied at sowing.",c:"₹3,500–₹5,500"},{n:"Irrigation (4–6 rounds)",d:"CRI, tillering, jointing, flowering, grain fill, maturity.",c:"₹4,000–₹6,500"},{n:"Urea Top Dressing",d:"1/2 N at CRI, 1/2 at tillering stage.",c:"₹2,000–₹3,000"},{n:"Weed & Pest Control",d:"Herbicide + fungicide for rust/smut prevention.",c:"₹2,500–₹4,000"},{n:"Combine Harvesting",d:"Combine harvester charges per acre.",c:"₹4,500–₹6,000"},{n:"Storage & Market",d:"Bags, storage drying, transport to mandi.",c:"₹2,500–₹3,500"}]},
  Cotton:{duration:"150–180 days",total:"₹55,000 – ₹75,000 / acre",steps:[{n:"Land Preparation",d:"Deep tillage, ridges/furrows at 90cm spacing.",c:"₹3,000–₹5,000"},{n:"Bt Cotton Seeds",d:"Certified Bt hybrid — 1 packet (450g) per acre.",c:"₹7,000–₹9,500"},{n:"Basal Fertilizers",d:"FYM, SSP, NPK complex at sowing.",c:"₹5,500–₹7,000"},{n:"Irrigation (8–12)",d:"Drip or furrow. Critical at squaring & boll fill.",c:"₹8,000–₹12,000"},{n:"Top Dressing",d:"Urea + micronutrients at squaring & boll stage.",c:"₹4,000–₹6,000"},{n:"Pest Management",d:"Multiple sprays for bollworm, jassids, whitefly.",c:"₹8,000–₹12,000"},{n:"Manual Picking Labor",d:"3–4 rounds of hand-picking over 2 months.",c:"₹12,000–₹16,000"},{n:"Transport & Ginning",d:"Transport, ginning charges, miscellaneous.",c:"₹4,000–₹6,000"}]},
  Sugarcane:{duration:"10–12 months",total:"₹85,000 – ₹1,20,000 / acre",steps:[{n:"Land Preparation",d:"Deep plow, sub-soil, form furrows. Add FYM 10T.",c:"₹5,000–₹7,000"},{n:"Seed Setts",d:"2-budded setts — 35–40 qtl per acre required.",c:"₹8,000–₹12,000"},{n:"Basal Fertilizers",d:"SSP, MOP, micronutrients at planting.",c:"₹7,000–₹10,000"},{n:"Irrigation (25–30 rounds)",d:"Drip or flood over 10–12 months.",c:"₹15,000–₹22,000"},{n:"N Top Dressing",d:"Urea in 3–4 splits; potash at mid-stage.",c:"₹6,000–₹9,000"},{n:"Plant Protection",d:"Termite, borer, wilt, smut control.",c:"₹5,000–₹8,000"},{n:"Earthing & Propping",d:"Mechanical earthing up, staking labor.",c:"₹6,000–₹8,000"},{n:"Harvest & Mill Transport",d:"Manual cutting, loading, transport to mill.",c:"₹15,000–₹20,000"}]},
  Maize:{duration:"80–100 days",total:"₹28,000 – ₹40,000 / acre",steps:[{n:"Land Preparation",d:"Plow, harrow, level, bed formation.",c:"₹2,000–₹3,500"},{n:"Hybrid Seeds",d:"Certified hybrid, 8kg/acre. Seed treatment.",c:"₹2,500–₹4,000"},{n:"Basal Fertilizers",d:"DAP + potash at sowing. FYM incorporation.",c:"₹3,500–₹5,500"},{n:"Irrigation (5–7)",d:"At germination, knee-high, tasseling, silking, fill.",c:"₹3,500–₹5,500"},{n:"Top Dressing",d:"Urea at 3-leaf and knee-high stages.",c:"₹2,000–₹3,000"},{n:"Weed & Pest Control",d:"Herbicide; stem borer, FAW management.",c:"₹3,000–₹4,500"},{n:"Harvest & Shelling",d:"Combine or manual harvest + shelling cost.",c:"₹4,000–₹6,000"}]}
};

const STAGES_DB = {
  Rice:[{s:"Pre-Sowing (Day 0–5)",d:"Select HYV certified seeds. Treat with fungicide (Carbendazim 2g/kg). Prepare nursery beds — 1/10th of main field. Ensure good drainage in nursery.",t:"Soak seeds 24hrs before sowing for 80%+ germination rate."},
    {s:"Nursery Stage (Day 6–25)",d:"Maintain thin film of water. Apply 1/3 nitrogen dose at 10 DAS. Watch for nursery blast and damping off diseases.",t:"Spray Thiram + Carbendazim mix at 10 DAS for disease-free seedlings."},
    {s:"Transplanting (Day 26–30)",d:"Transplant 21–25 day old seedlings. 2–3 per hill at 20×15cm spacing. Uproot carefully to avoid root damage.",t:"Transplant in evening to reduce heat stress. Water immediately after."},
    {s:"Tillering (Day 31–50)",d:"Maintain shallow water 5cm. Apply 2nd N dose at 30 DAS. Remove weeds manually or spray herbicide at 15 DAS.",t:"AWD (Alternate Wetting & Drying) saves 25–30% irrigation water."},
    {s:"Panicle Initiation (Day 51–65)",d:"Apply potash + last nitrogen dose. Keep fields flooded 10cm. Watch for neck blast and BLB disease symptoms.",t:"Spray Tricyclazole at first blast symptom — don't wait for spread."},
    {s:"Flowering (Day 66–80)",d:"Critical water stage — no stress. Flood irrigation essential. Watch for stem borer and BPH.",t:"NEVER spray insecticides during flowering 8AM–12PM — kills pollinators."},
    {s:"Grain Filling (Day 81–100)",d:"Intermittent irrigation. Apply zinc sulfate foliar if yellowing. Grains turn green then yellow-white.",t:"Yellowing of lower leaves at this stage is normal — not disease."},
    {s:"Maturity & Harvest (Day 101–120)",d:"Drain fields 7–10 days before harvest. Harvest when 80% grains are golden yellow. Use combine or manual.",t:"Dry grain to below 14% moisture before storage to prevent fungi."}],
  Wheat:[{s:"Sowing (Day 0–7)",d:"Deep plow, add FYM, level field. Sow at 100kg seed/ha at 20cm row spacing at 3cm depth.",t:"Best sowing window: Oct 15–Nov 15 for North India. Late sowing reduces yield 1–1.5% per day delay."},
    {s:"CRI Irrigation (Day 20–22)",d:"First and most critical irrigation — Crown Root Initiation. Apply 1/3 urea top dress.",t:"Missing CRI irrigation reduces yield by 15–20%. Never skip this."},
    {s:"Tillering (Day 30–45)",d:"2nd irrigation + 1st urea top dress. Maximum tiller formation. Pre-emergence weed control.",t:"Monitor for yellow rust (Puccinia striiformis) from this stage."},
    {s:"Jointing (Day 50–65)",d:"3rd irrigation. 2nd nitrogen dose. Aphid attack monitoring begins.",t:"Spray Imidacloprid if aphid count exceeds 20 per tiller."},
    {s:"Heading & Flowering (Day 70–85)",d:"4th irrigation. Ear emergence. Foliar spray of KNO3 2% for grain quality.",t:"Protect from powdery mildew — spray Sulfur 80% WP 3g/litre."},
    {s:"Grain Fill (Day 86–100)",d:"5th irrigation. Monitor for terminal heat stress. Foliar KNO3 improves plumpness.",t:"Avoid irrigation after grain hardening — causes lodging."},
    {s:"Harvest (Day 100–130)",d:"Stop irrigation 15 days before. Harvest when golden. Below 12% moisture for storage.",t:"Combine harvesting at 80% crop maturity minimizes shattering losses."}],
  Cotton:[{s:"Land Prep (Day 0–7)",d:"Deep plow, add FYM 5T/acre, form ridges at 90cm. Test soil — cotton prefers pH 6.5–8.",t:"Deep plow (45cm) breaks hard pan and improves drainage — critical for cotton."},
    {s:"Sowing (Day 8–15)",d:"Sow Bt seeds 3cm deep, one seed per hill. Plant spacing 90×60cm. Fill gaps at 7 DAS.",t:"Treat seeds with Imidacloprid 48FS 3ml/kg for early sucking pest protection."},
    {s:"Seedling Stage (Day 15–30)",d:"First irrigation 4–5 days after sowing. Thin to one plant per hill at 10 DAS.",t:"Install sticky yellow traps (6/acre) for whitefly monitoring from day 1."},
    {s:"Squaring (Day 35–65)",d:"2nd fertilizer dose at 45 DAS. Irrigation every 8–10 days. Scout for bollworm eggs.",t:"Install pheromone traps for bollworm — 5/acre. Replace lures monthly."},
    {s:"Flowering (Day 66–95)",d:"Peak water demand. Apply potash. Watch for bacterial blight, grey mildew.",t:"Spray at evening — open cotton flowers attract bees, avoid morning spray."},
    {s:"Boll Development (Day 96–135)",d:"Regular irrigation every 10 days. Multiple pest management rounds.",t:"Pick first-opened bolls early — prevents staining and grade loss."},
    {s:"Boll Opening (Day 136–165)",d:"Reduce irrigation. Hand-pick in 3–4 rounds. Store in dry ventilated area.",t:"Clean picking containers before use — contamination reduces cotton grade."},
    {s:"Final Harvest (Day 166–180)",d:"Complete all picking rounds. Plow and shred stubble post harvest.",t:"Incorporate stubble into soil — destroys pest pupae and adds organic matter."}],
  Maize:[{s:"Land Prep & Sowing",d:"Plow to 20cm depth. Add FYM 5T/acre. Sow hybrid seeds at 8kg/acre, 60×20cm spacing.",t:"Apply Chlorpyrifos in furrow during sowing to control termites and soil pests."},
    {s:"Germination (Day 5–10)",d:"Ensure adequate soil moisture. Gap filling at 8–10 DAS. Thin to one plant per spot.",t:"Earthing up at 25 DAS prevents lodging and supports root development."},
    {s:"Knee-high Stage (Day 25–35)",d:"Apply 1/3 urea top dress. 2nd irrigation. Monitor for stem borer egg masses.",t:"If FAW (Fall Armyworm) whorl damage seen, apply Emamectin 0.5g/litre."},
    {s:"Tasseling (Day 50–60)",d:"3rd irrigation — most critical for pollination. Apply 2nd urea dose.",t:"Drought at tasseling stage reduces yield by 40–50% — never miss irrigation."},
    {s:"Silking & Pollination (Day 60–70)",d:"Ensure adequate moisture. Avoid chemical spray during silk emergence.",t:"Pollination happens in 5–7 days. Wind-aided — maintain plant density."},
    {s:"Grain Filling (Day 75–90)",d:"4th irrigation at milk stage. Watch for ear rot. Apply potash foliar.",t:"Silk turning brown and drying = pollination done. Ear starts filling."},
    {s:"Maturity & Harvest (Day 90–100)",d:"Harvest when husk turns dry. Shelling at 22% moisture, store at 12–14%.",t:"Artificial drying cuts grain losses significantly in high-rainfall areas."}]
};

// =================== TRANSLATED BUDGET DB ===================
const BUDGET_DB_HI = {
  Rice:{duration:"90–120 दिन",total:"₹38,500 – ₹52,000 / एकड़",steps:[{n:"भूमि तैयारी",d:"जुताई, समतल करना, बंधाई, गीले धान के लिए पुडलिंग।",c:"₹3,500–₹5,000"},{n:"बीज व नर्सरी",d:"HYV प्रमाणित बीज। नर्सरी बेड तैयारी व रोपाई।",c:"₹2,000–₹3,500"},{n:"उर्वरक — आधार",d:"रोपाई से पहले DAP, यूरिया, MOP।",c:"₹4,500–₹6,500"},{n:"उर्वरक — टॉप ड्रेस",d:"कंसे व बाली अवस्था पर यूरिया।",c:"₹2,500–₹3,500"},{n:"सिंचाई",d:"बाढ़ या AWD सिंचाई।",c:"₹5,000–₹8,000"},{n:"कीटनाशक व खरपतवार",d:"शाकनाशी, फफूंदनाशी, कीटनाशी।",c:"₹3,000–₹5,000"},{n:"श्रम — रोपाई",d:"रोपाई, निराई, अंतर्सस्य श्रम।",c:"₹7,000–₹9,000"},{n:"कटाई व मड़ाई",d:"कंबाइन या हाथ से कटाई।",c:"₹5,500–₹7,500"},{n:"परिवहन व बाजार",d:"बोरे, मंडी परिवहन, शुल्क।",c:"₹2,500–₹4,000"}]},
  Wheat:{duration:"100–130 दिन",total:"₹25,000 – ₹38,000 / एकड़",steps:[{n:"भूमि तैयारी",d:"गहरी जुताई, हैरो, समतल। FYM मिलाएं।",c:"₹2,500–₹4,000"},{n:"प्रमाणित बीज",d:"HYV गेहूं (HD-2967, PBW-343) + बीज उपचार।",c:"₹2,000–₹3,000"},{n:"आधार उर्वरक",d:"DAP और पोटाश बुआई पर।",c:"₹3,500–₹5,500"},{n:"सिंचाई",d:"CRI, कंसे, जोड़, फूल, दाना भरना।",c:"₹4,000–₹6,500"},{n:"यूरिया टॉप ड्रेस",d:"CRI पर 1/2 N, कंसे पर 1/2।",c:"₹2,000–₹3,000"},{n:"खरपतवार व कीट",d:"शाकनाशी + रस्ट/स्मट के लिए फफूंदनाशी।",c:"₹2,500–₹4,000"},{n:"कंबाइन कटाई",d:"प्रति एकड़ कंबाइन हार्वेस्टर शुल्क।",c:"₹4,500–₹6,000"},{n:"भंडारण व बाजार",d:"बोरे, सुखाना, मंडी परिवहन।",c:"₹2,500–₹3,500"}]},
  Cotton:{duration:"150–180 दिन",total:"₹55,000 – ₹75,000 / एकड़",steps:[{n:"भूमि तैयारी",d:"गहरी जुताई, 90cm पर मेड़/नाली।",c:"₹3,000–₹5,000"},{n:"Bt कपास बीज",d:"प्रमाणित Bt हाइब्रिड — 1 पैकेट/एकड़।",c:"₹7,000–₹9,500"},{n:"आधार उर्वरक",d:"FYM, SSP, NPK बुआई पर।",c:"₹5,500–₹7,000"},{n:"सिंचाई",d:"ड्रिप या नाली। स्क्वेरिंग व बॉल भरने पर जरूरी।",c:"₹8,000–₹12,000"},{n:"टॉप ड्रेसिंग",d:"स्क्वेरिंग व बॉल अवस्था पर यूरिया।",c:"₹4,000–₹6,000"},{n:"कीट प्रबंधन",d:"बॉलवर्म, जैसिड, व्हाइटफ्लाई पर छिड़काव।",c:"₹8,000–₹12,000"},{n:"हाथ चुनाई श्रम",d:"2 महीने में 3–4 बार हाथ चुनाई।",c:"₹12,000–₹16,000"},{n:"परिवहन व जिनिंग",d:"परिवहन, जिनिंग शुल्क।",c:"₹4,000–₹6,000"}]},
  Sugarcane:{duration:"10–12 माह",total:"₹85,000 – ₹1,20,000 / एकड़",steps:[{n:"भूमि तैयारी",d:"गहरी जुताई, उपमृदा, नाली। FYM 10T।",c:"₹5,000–₹7,000"},{n:"बीज कलम",d:"2-आंख वाली कलम — 35–40 क्विंटल/एकड़।",c:"₹8,000–₹12,000"},{n:"आधार उर्वरक",d:"SSP, MOP, सूक्ष्म पोषक तत्व।",c:"₹7,000–₹10,000"},{n:"सिंचाई",d:"ड्रिप या बाढ़ — 10–12 माह।",c:"₹15,000–₹22,000"},{n:"नाइट्रोजन टॉप ड्रेस",d:"3–4 बार यूरिया; मध्य अवस्था पर पोटाश।",c:"₹6,000–₹9,000"},{n:"पौध संरक्षण",d:"दीमक, बोरर, विल्ट, स्मट नियंत्रण।",c:"₹5,000–₹8,000"},{n:"मिट्टी चढ़ाना",d:"यांत्रिक मिट्टी चढ़ाना, स्टेकिंग।",c:"₹6,000–₹8,000"},{n:"कटाई व मिल परिवहन",d:"हाथ कटाई, लोडिंग, मिल परिवहन।",c:"₹15,000–₹20,000"}]},
  Maize:{duration:"80–100 दिन",total:"₹28,000 – ₹40,000 / एकड़",steps:[{n:"भूमि तैयारी",d:"20cm गहरी जुताई। FYM 5T/एकड़।",c:"₹2,000–₹3,500"},{n:"हाइब्रिड बीज",d:"प्रमाणित हाइब्रिड, 8kg/एकड़।",c:"₹2,500–₹4,000"},{n:"आधार उर्वरक",d:"DAP + पोटाश बुआई पर।",c:"₹3,500–₹5,500"},{n:"सिंचाई",d:"अंकुरण, घुटने, टेसलिंग, सिल्किंग पर।",c:"₹3,500–₹5,500"},{n:"टॉप ड्रेसिंग",d:"3-पत्ती व घुटने की ऊंचाई पर यूरिया।",c:"₹2,000–₹3,000"},{n:"खरपतवार व कीट",d:"शाकनाशी; तना बोरर, FAW प्रबंधन।",c:"₹3,000–₹4,500"},{n:"कटाई व शेलिंग",d:"कंबाइन/हाथ कटाई + शेलिंग।",c:"₹4,000–₹6,000"}]}
};
const BUDGET_DB_TE = {
  Rice:{duration:"90–120 రోజులు",total:"₹38,500 – ₹52,000 / ఎకరా",steps:[{n:"భూమి సిద్ధం",d:"దుక్కి, చదును, బేడులు, తడి వరికి పుడ్లింగ్.",c:"₹3,500–₹5,000"},{n:"విత్తనాలు & నారుమడి",d:"HYV ధృవీకరించిన విత్తనాలు. నారుమడి & నాట్లు.",c:"₹2,000–₹3,500"},{n:"ఎరువులు — బేసల్",d:"నాట్లకు ముందు DAP, యూరియా, MOP.",c:"₹4,500–₹6,500"},{n:"ఎరువులు — టాప్ డ్రెస్",d:"నారుపోటు & పానికల్ దశలలో యూరియా.",c:"₹2,500–₹3,500"},{n:"నీటిపారుదల",d:"వరద లేదా AWD నీటిపారుదల.",c:"₹5,000–₹8,000"},{n:"పురుగుమందులు & కలుపు",d:"కలుపు మందు, పుప్పొడి మందు, పురుగు మందు.",c:"₹3,000–₹5,000"},{n:"కూలి — నాట్లు",d:"నాట్లు, గడ్డి తీత, అంతర్ సాగు కూలి.",c:"₹7,000–₹9,000"},{n:"కోత & నూర్పు",d:"కంబైన్ లేదా చేతితో కోత.",c:"₹5,500–₹7,500"},{n:"రవాణా & మార్కెట్",d:"సంచులు, మండికి రవాణా, రుసుము.",c:"₹2,500–₹4,000"}]},
  Wheat:{duration:"100–130 రోజులు",total:"₹25,000 – ₹38,000 / ఎకరా",steps:[{n:"భూమి సిద్ధం",d:"లోతు దుక్కి, హ్యారో, చదను. FYM వేయండి.",c:"₹2,500–₹4,000"},{n:"ధృవీకరించిన విత్తనాలు",d:"HYV గోధుమ (HD-2967) + విత్తన సంరక్షణ.",c:"₹2,000–₹3,000"},{n:"బేసల్ ఎరువులు",d:"విత్తేటప్పుడు DAP, పొటాష్.",c:"₹3,500–₹5,500"},{n:"నీటిపారుదల",d:"CRI, నారుపోటు, జాయింటింగ్, పూత, గింజ నిండే దశ.",c:"₹4,000–₹6,500"},{n:"యూరియా టాప్ డ్రెస్",d:"CRI లో 1/2 N, నారుపోటులో 1/2.",c:"₹2,000–₹3,000"},{n:"కలుపు & తెగులు",d:"కలుపు మందు + రస్ట్ నివారణకు పుప్పొడి మందు.",c:"₹2,500–₹4,000"},{n:"కంబైన్ కోత",d:"ఎకరాకు కంబైన్ హార్వెస్టర్ రుసుము.",c:"₹4,500–₹6,000"},{n:"నిల్వ & మార్కెట్",d:"సంచులు, ఆరపెట్టడం, మండికి రవాణా.",c:"₹2,500–₹3,500"}]},
  Cotton:{duration:"150–180 రోజులు",total:"₹55,000 – ₹75,000 / ఎకరా",steps:[{n:"భూమి సిద్ధం",d:"లోతు దుక్కి, 90cm వద్ద మేటు/కాలువ.",c:"₹3,000–₹5,000"},{n:"Bt పత్తి విత్తనాలు",d:"ధృవీకరించిన Bt హైబ్రిడ్ — 1 పాకెట్/ఎకరా.",c:"₹7,000–₹9,500"},{n:"బేసల్ ఎరువులు",d:"విత్తేటప్పుడు FYM, SSP, NPK.",c:"₹5,500–₹7,000"},{n:"నీటిపారుదల",d:"డ్రిప్ లేదా కాలువ. స్క్వేరింగ్ & బాల్ నిండడంలో కీలకం.",c:"₹8,000–₹12,000"},{n:"టాప్ డ్రెసింగ్",d:"స్క్వేరింగ్ & బాల్ దశలో యూరియా.",c:"₹4,000–₹6,000"},{n:"తెగులు నిర్వహణ",d:"బాల్‌వర్మ్, జాసిడ్, వైట్‌ఫ్లై పిచికారీ.",c:"₹8,000–₹12,000"},{n:"చేతి ఏరికె కూలి",d:"2 నెలల్లో 3–4 సార్లు చేతితో ఏరికె.",c:"₹12,000–₹16,000"},{n:"రవాణా & జిన్నింగ్",d:"రవాణా, జిన్నింగ్ రుసుము.",c:"₹4,000–₹6,000"}]},
  Sugarcane:{duration:"10–12 నెలలు",total:"₹85,000 – ₹1,20,000 / ఎకరా",steps:[{n:"భూమి సిద్ధం",d:"లోతు దుక్కి, కాలువలు. FYM 10T.",c:"₹5,000–₹7,000"},{n:"విత్తన కత్తిరింపులు",d:"2-మొగ్గ కత్తిరింపులు — 35–40 క్విం/ఎకరా.",c:"₹8,000–₹12,000"},{n:"బేసల్ ఎరువులు",d:"SSP, MOP, సూక్ష్మ పోషకాలు.",c:"₹7,000–₹10,000"},{n:"నీటిపారుదల",d:"డ్రిప్ లేదా వరద — 10–12 నెలలు.",c:"₹15,000–₹22,000"},{n:"నత్రజని టాప్ డ్రెస్",d:"3–4 విభజనలలో యూరియా; మధ్య దశలో పొటాష్.",c:"₹6,000–₹9,000"},{n:"మొక్కల రక్షణ",d:"చెదలు, బోరర్, విల్ట్, స్మట్ నియంత్రణ.",c:"₹5,000–₹8,000"},{n:"మట్టి కప్పడం",d:"యాంత్రిక మట్టి కప్పడం, స్టేకింగ్.",c:"₹6,000–₹8,000"},{n:"కోత & మిల్లు రవాణా",d:"చేతితో కోత, లోడింగ్, మిల్లుకు రవాణా.",c:"₹15,000–₹20,000"}]},
  Maize:{duration:"80–100 రోజులు",total:"₹28,000 – ₹40,000 / ఎకరా",steps:[{n:"భూమి సిద్ధం",d:"20cm లోతు దుక్కి. FYM 5T/ఎకరా.",c:"₹2,000–₹3,500"},{n:"హైబ్రిడ్ విత్తనాలు",d:"ధృవీకరించిన హైబ్రిడ్, 8kg/ఎకరా.",c:"₹2,500–₹4,000"},{n:"బేసల్ ఎరువులు",d:"విత్తేటప్పుడు DAP + పొటాష్.",c:"₹3,500–₹5,500"},{n:"నీటిపారుదల",d:"మొలక, మోకాలి, టాసెలింగ్, సిల్కింగ్ దశలలో.",c:"₹3,500–₹5,500"},{n:"టాప్ డ్రెసింగ్",d:"3-ఆకు & మోకాలి ఎత్తు దశలో యూరియా.",c:"₹2,000–₹3,000"},{n:"కలుపు & తెగులు",d:"కలుపు మందు; కాండం బోరర్, FAW నిర్వహణ.",c:"₹3,000–₹4,500"},{n:"కోత & నూర్పు",d:"కంబైన్/చేతి కోత + నూర్పు ఖర్చు.",c:"₹4,000–₹6,000"}]}
};

// =================== TRANSLATED STAGES DB ===================
const STAGES_DB_HI = {
  Rice:[{s:"पूर्व-बुआई (दिन 0–5)",d:"HYV प्रमाणित बीज चुनें। फफूंदनाशी उपचार (Carbendazim 2g/kg)। नर्सरी बेड तैयार करें।",t:"बुआई से 24 घंटे पहले बीज भिगोएं — 80%+ अंकुरण।"},
    {s:"नर्सरी अवस्था (दिन 6–25)",d:"पतली पानी की फिल्म बनाए रखें। 1/3 नाइट्रोजन 10 DAS पर। नर्सरी ब्लास्ट देखें।",t:"10 DAS पर Thiram+Carbendazim स्प्रे — रोगमुक्त पौध।"},
    {s:"रोपाई (दिन 26–30)",d:"21–25 दिन के पौध रोपें। 2–3 प्रति हिल, 20×15cm। जड़ को नुकसान न हो।",t:"शाम को रोपाई — गर्मी का तनाव कम। तुरंत पानी दें।"},
    {s:"कंसे फूटना (दिन 31–50)",d:"5cm उथला पानी। 30 DAS पर 2री नाइट्रोजन। खरपतवार हटाएं।",t:"AWD से 25–30% सिंचाई पानी की बचत।"},
    {s:"पैनिकल आरंभ (दिन 51–65)",d:"पोटाश + अंतिम नाइट्रोजन। 10cm बाढ़। नेक ब्लास्ट देखें।",t:"पहले लक्षण पर Tricyclazole — फैलने का इंतजार न करें।"},
    {s:"फूल (दिन 66–80)",d:"महत्वपूर्ण जल अवस्था। बाढ़ सिंचाई जरूरी। तना बोरर देखें।",t:"फूल के दौरान 8–12 बजे कीटनाशक न छिड़कें।"},
    {s:"दाना भरना (दिन 81–100)",d:"रुक-रुक कर सिंचाई। पीलेपन पर जिंक सल्फेट। दाने हरे से पीले।",t:"इस अवस्था में नीचे की पत्तियों का पीलापन सामान्य है।"},
    {s:"पकना व कटाई (दिन 101–120)",d:"कटाई से 7–10 दिन पहले पानी निकालें। 80% दाने सुनहरे होने पर काटें।",t:"भंडारण से पहले नमी 14% से नीचे सुखाएं।"}],
  Wheat:[{s:"बुआई (दिन 0–7)",d:"गहरी जुताई, FYM, समतल। 20cm पंक्ति अंतर।",t:"उत्तर भारत में अक्टूबर 15–नवंबर 15 सर्वोत्तम।"},
    {s:"CRI सिंचाई (दिन 20–22)",d:"पहली और सबसे महत्वपूर्ण सिंचाई। 1/3 यूरिया टॉप।",t:"CRI सिंचाई छोड़ने से 15–20% उपज कम।"},
    {s:"कंसे फूटना (दिन 30–45)",d:"2री सिंचाई + 1ली यूरिया। पीली रस्ट देखें।",t:"इस अवस्था से पीली रस्ट की निगरानी।"},
    {s:"जोड़ बनना (दिन 50–65)",d:"3री सिंचाई। 2री नाइट्रोजन। माहू देखें।",t:"20 माहू प्रति कल्ले पर Imidacloprid।"},
    {s:"बाली व फूल (दिन 70–85)",d:"4थी सिंचाई। KNO3 2% फोलियर।",t:"Sulfur 80% WP से चूर्णी फफूंद से बचाव।"},
    {s:"दाना भरना (दिन 86–100)",d:"5वीं सिंचाई। गर्मी तनाव देखें।",t:"दाना कड़ा होने के बाद सिंचाई बंद करें।"},
    {s:"कटाई (दिन 100–130)",d:"15 दिन पहले पानी बंद। सुनहरा होने पर काटें।",t:"80% पकने पर कंबाइन — बिखराव कम।"}],
  Cotton:[{s:"भूमि तैयारी (दिन 0–7)",d:"गहरी जुताई करें, प्रति एकड़ 5 टन FYM डालें और 90cm की दूरी पर मेड़ बनाएं। मिट्टी की जांच करें — कपास के लिए pH 6.5–8 उपयुक्त है।",t:"45cm गहरी जुताई से कठोर परत टूटती है और जल निकासी बेहतर होती है।"},
    {s:"बुआई (दिन 8–15)",d:"Bt बीज 3cm गहराई पर, प्रति हिल एक बीज बोएं। पौधों के बीच 90×60cm दूरी रखें। 7 DAS पर खाली जगह भरें।",t:"शुरुआती रस चूसने वाले कीटों से बचाव के लिए बीज उपचार करें।"},
    {s:"पौध अवस्था (दिन 15–30)",d:"बुआई के 4–5 दिन बाद पहली सिंचाई करें। 10 DAS पर प्रति हिल एक पौधा रखें।",t:"पहले दिन से सफेद मक्खी की निगरानी के लिए प्रति एकड़ 6 पीले चिपचिपे ट्रैप लगाएं।"},
    {s:"स्क्वेरिंग अवस्था (दिन 35–65)",d:"45 DAS पर दूसरी उर्वरक खुराक दें। हर 8–10 दिन में सिंचाई करें। बॉलवर्म के अंडों की निगरानी करें।",t:"बॉलवर्म के लिए प्रति एकड़ 5 फेरोमोन ट्रैप लगाएं और हर महीने ल्यूर बदलें।"},
    {s:"फूल अवस्था (दिन 66–95)",d:"इस अवस्था में पानी की मांग अधिक होती है। पोटाश डालें। बैक्टीरियल ब्लाइट और ग्रे मिल्ड्यू के लक्षण देखें।",t:"शाम को छिड़काव करें — खुले कपास के फूल मधुमक्खियों को आकर्षित करते हैं; सुबह छिड़काव न करें।"},
    {s:"बॉल विकास अवस्था (दिन 96–135)",d:"हर 10 दिन में नियमित सिंचाई करें। कीट प्रबंधन के कई चरण पूरे करें।",t:"सबसे पहले खुले कपास के बॉल जल्दी चुनें — दाग और गुणवत्ता में कमी से बचा जा सकता है।"},
    {s:"बॉल खुलने की अवस्था (दिन 136–165)",d:"सिंचाई कम करें। 3–4 चरणों में हाथ से कपास चुनें। सूखी और हवादार जगह पर भंडारण करें।",t:"उपयोग से पहले कपास चुनने वाले कंटेनर साफ करें — गंदगी से कपास की गुणवत्ता घटती है।"},
    {s:"अंतिम कटाई (दिन 166–180)",d:"सभी चुनाई के चरण पूरे करें। कटाई के बाद फसल के अवशेषों को जुताई करके छोटे टुकड़ों में मिलाएं।",t:"फसल अवशेषों को मिट्टी में मिलाने से कीट प्यूपा नष्ट होते हैं और जैविक पदार्थ बढ़ता है।"}],
  Maize:[{s:"भूमि तैयारी व बुआई",d:"20cm गहरी जुताई करें। 5T/एकड़ FYM डालें। 8kg/एकड़ हाइब्रिड बीज 60×20cm दूरी पर बोएं।",t:"बुआई के समय उचित मिट्टी उपचार से दीमक और मिट्टी के कीटों का प्रबंधन करें।"},
    {s:"अंकुरण (दिन 5–10)",d:"मिट्टी में पर्याप्त नमी रखें। 8–10 DAS पर गैप भरें। एक स्थान पर एक पौधा रखें।",t:"25 DAS पर मिट्टी चढ़ाने से पौधे गिरने से बचते हैं और जड़ों का विकास बेहतर होता है।"},
    {s:"घुटना-ऊंचाई अवस्था (दिन 25–35)",d:"1/3 यूरिया टॉप ड्रेसिंग दें। दूसरी सिंचाई करें। तना छेदक के अंडों की निगरानी करें।",t:"FAW का नुकसान दिखे तो कृषि विशेषज्ञ की सलाह के अनुसार उपचार करें।"},
    {s:"टैसलिंग (दिन 50–60)",d:"परागण के लिए तीसरी सिंचाई सबसे महत्वपूर्ण है। दूसरी यूरिया खुराक दें।",t:"टैसलिंग के समय पानी की कमी से उपज घट सकती है — सिंचाई न छोड़ें।"},
    {s:"सिल्किंग व परागण (दिन 60–70)",d:"पर्याप्त नमी बनाए रखें। सिल्क निकलने के दौरान अनावश्यक रासायनिक छिड़काव से बचें।",t:"परागण 5–7 दिनों में होता है। पौधों की उचित संख्या बनाए रखें।"},
    {s:"दाना भरना (दिन 75–90)",d:"मिल्क स्टेज पर चौथी सिंचाई करें। भुट्टे में सड़न की निगरानी करें।",t:"सिल्क का भूरा होकर सूखना बताता है कि परागण पूरा हो चुका है और दाना भरना शुरू है।"},
    {s:"पकना व कटाई (दिन 90–100)",d:"भुट्टे का छिलका सूखने पर कटाई करें। सुरक्षित नमी पर भंडारण करें।",t:"उचित सुखाने से दाने का नुकसान कम होता है।"}]
};
const STAGES_DB_TE = {
  Rice:[{s:"విత్తే ముందు (రోజు 0–5)",d:"HYV ధృవీకరించిన విత్తనాలు ఎంచుకోండి. Carbendazim 2g/kg తో సంరక్షణ. నారుమడి బెడ్‌లు తయారు చేయండి.",t:"విత్తడానికి 24 గంటల ముందు నానపెట్టండి — 80%+ మొలక."},
    {s:"నారుమడి దశ (రోజు 6–25)",d:"సన్నటి నీటి పొర నిర్వహించండి. 10 DAS వద్ద 1/3 నత్రజని. నారుమడి బ్లాస్ట్ చూడండి.",t:"10 DAS వద్ద Thiram+Carbendazim పిచికారీ చేయండి."},
    {s:"నాట్లు (రోజు 26–30)",d:"21–25 రోజుల నారులు నాటండి. హిల్‌కు 2–3, 20×15cm దూరం.",t:"సాయంత్రం నాటండి — వేడి తక్కువ. వెంటనే నీరు పెట్టండి."},
    {s:"నారుపోటు (రోజు 31–50)",d:"5cm నిస్సారమైన నీరు. 30 DAS వద్ద 2వ నత్రజని. కలుపు తీయండి.",t:"AWD వల్ల 25–30% నీటి ఆదా."},
    {s:"పానికల్ ప్రారంభం (రోజు 51–65)",d:"పొటాష్ + చివరి నత్రజని. 10cm వరద. నెక్ బ్లాస్ట్ చూడండి.",t:"మొదటి లక్షణంలోనే Tricyclazole పిచికారీ చేయండి."},
    {s:"పూత (రోజు 66–80)",d:"కీలక నీటి దశ. వరద నీటిపారుదల తప్పనిసరి. కాండం బోరర్ చూడండి.",t:"పూత సమయంలో ఉదయం 8–12 మధ్య పురుగు మందు వేయవద్దు."},
    {s:"గింజ నిండడం (రోజు 81–100)",d:"మధ్య మధ్య నీరు. పసుపు రంగుకు జింక్ సల్ఫేట్. గింజలు పచ్చ నుండి పసుపు.",t:"ఈ దశలో కింది ఆకుల పసుపు రంగు సాధారణమే."},
    {s:"పక్వత & కోత (రోజు 101–120)",d:"కోతకు 7–10 రోజుల ముందు నీరు తీసేయండి. 80% గింజలు బంగారు రంగులో ఉన్నప్పుడు కోయండి.",t:"నిల్వ చేయడానికి ముందు తేమ 14% కంటే తక్కువగా ఆరపెట్టండి."}],
  Wheat:[{s:"విత్తడం (రోజు 0–7)",d:"లోతు దుక్కి, FYM, చదను. 20cm వరుస దూరం.",t:"ఉత్తర భారతదేశంలో అక్టోబర్ 15–నవంబర్ 15 సర్వోత్తమం."},
    {s:"CRI నీటిపారుదల (రోజు 20–22)",d:"మొదటి, అత్యంత కీలకమైన నీటిపారుదల. 1/3 యూరియా.",t:"CRI వదిలేస్తే దిగుబడి 15–20% తగ్గుతుంది."},
    {s:"నారుపోటు (రోజు 30–45)",d:"2వ నీరు + 1వ యూరియా. పసుపు రస్ట్ చూడండి.",t:"ఈ దశ నుండి పసుపు రస్ట్ పర్యవేక్షించండి."},
    {s:"జాయింటింగ్ (రోజు 50–65)",d:"3వ నీరు. 2వ నత్రజని. నల్లి పురుగు చూడండి.",t:"నల్లి 20 పైగా ఉంటే Imidacloprid వేయండి."},
    {s:"తల & పూత (రోజు 70–85)",d:"4వ నీరు. KNO3 2% ఫోలియర్.",t:"Sulfur 80% WP తో పొడి తెగులు నివారణ."},
    {s:"గింజ నిండడం (రోజు 86–100)",d:"5వ నీరు. వేడి ఒత్తిడి చూడండి.",t:"గింజ గట్టిపడిన తర్వాత నీరు వేయవద్దు."},
    {s:"కోత (రోజు 100–130)",d:"15 రోజుల ముందు నీరు ఆపండి. బంగారు రంగులో కోయండి.",t:"80% పక్వతలో కంబైన్ కోత — నష్టాలు తక్కువ."}],
  Cotton:[{s:"భూమి తయారీ (రోజు 0–7)",d:"లోతుగా దున్ని, ఎకరానికి 5 టన్నుల FYM వేయండి. 90cm దూరంలో బోదెలు ఏర్పాటు చేయండి. నేల pH 6.5–8 మధ్య ఉండేలా పరీక్షించండి.",t:"45cm లోతుగా దున్నడం గట్టి నేలను తొలగించి నీటి పారుదల మెరుగుపరుస్తుంది."},
    {s:"విత్తడం (రోజు 8–15)",d:"Bt విత్తనాలను 3cm లోతులో, కొండకు ఒక విత్తనం చొప్పున విత్తండి. మొక్కల మధ్య 90×60cm దూరం ఉంచండి. 7 DAS వద్ద ఖాళీలను పూరించండి.",t:"ప్రారంభ దశలో రసం పీల్చే పురుగుల నివారణకు విత్తన శుద్ధి చేయండి."},
    {s:"నారుమొక్క దశ (రోజు 15–30)",d:"విత్తిన 4–5 రోజుల తర్వాత మొదటి నీటిపారుదల చేయండి. 10 DAS వద్ద ఒక్క కొండకు ఒక మొక్క మాత్రమే ఉండేలా పలుచన చేయండి.",t:"మొదటి రోజు నుంచే తెల్లదోమ పర్యవేక్షణకు ఎకరానికి 6 పసుపు అంటుకునే ఉచ్చులు ఏర్పాటు చేయండి."},
    {s:"చదరపు మొగ్గ దశ (రోజు 35–65)",d:"45 DAS వద్ద 2వ ఎరువుల మోతాదు ఇవ్వండి. ప్రతి 8–10 రోజులకు నీటిపారుదల చేయండి. కాయతొలుచు పురుగు గుడ్లను పరిశీలించండి.",t:"కాయతొలుచు పురుగు కోసం ఎకరానికి 5 ఫెరోమోన్ ఉచ్చులు ఏర్పాటు చేసి, నెలకు ఒకసారి ల్యూర్ మార్చండి."},
    {s:"పుష్పించే దశ (రోజు 66–95)",d:"ఈ దశలో నీటి అవసరం ఎక్కువగా ఉంటుంది. పొటాష్ వేయండి. బ్యాక్టీరియా మచ్చ తెగులు, గ్రే మిల్డ్యూ లక్షణాలను గమనించండి.",t:"సాయంత్రం పిచికారీ చేయండి — తెరిచిన పత్తి పూలు తేనెటీగలను ఆకర్షిస్తాయి; ఉదయం పిచికారీ చేయవద్దు."},
    {s:"కాయ అభివృద్ధి దశ (రోజు 96–135)",d:"ప్రతి 10 రోజులకు క్రమం తప్పకుండా నీటిపారుదల చేయండి. అనేక పురుగు నిర్వహణ చర్యలు చేపట్టండి.",t:"మొదట తెరుచుకున్న పత్తి కాయలను త్వరగా ఏరండి — మరకలు మరియు నాణ్యత నష్టం నివారించవచ్చు."},
    {s:"కాయ తెరుచుకునే దశ (రోజు 136–165)",d:"నీటిపారుదల తగ్గించండి. 3–4 విడతల్లో చేతితో పత్తి ఏరండి. పొడి, గాలి ప్రసరణ ఉన్న ప్రదేశంలో నిల్వ చేయండి.",t:"వాడే ముందు పత్తి ఏరే బుట్టలను శుభ్రం చేయండి — కలుషితం పత్తి నాణ్యతను తగ్గిస్తుంది."},
    {s:"చివరి కోత (రోజు 166–180)",d:"అన్ని ఏరే విడతలను పూర్తి చేయండి. కోత తర్వాత మిగిలిన కాండాన్ని దున్ని చిన్న ముక్కలుగా చేయండి.",t:"పంట అవశేషాలను నేలలో కలపడం వల్ల పురుగు ప్యూపాలను నాశనం చేసి సేంద్రియ పదార్థం పెరుగుతుంది."}],
  Maize:[{s:"భూమి సిద్ధం & విత్తడం",d:"20cm లోతుగా దుక్కి చేయండి. ఎకరానికి 5T FYM వేయండి. 8kg/ఎకరం హైబ్రిడ్ విత్తనాలను 60×20cm దూరంలో విత్తండి.",t:"విత్తే సమయంలో సరైన నేల చికిత్సతో నేల పురుగులను నియంత్రించండి."},
    {s:"మొలక దశ (రోజు 5–10)",d:"నేలలో తగిన తేమ ఉండేలా చూడండి. 8–10 DAS వద్ద ఖాళీలు పూరించండి. ప్రతి చోట ఒక మొక్క ఉంచండి.",t:"25 DAS వద్ద మట్టిని మొక్కల చుట్టూ ఎత్తడం వల్ల మొక్కలు పడిపోకుండా, వేర్ల అభివృద్ధి మెరుగుపడుతుంది."},
    {s:"మోకాలి ఎత్తు దశ (రోజు 25–35)",d:"1/3 యూరియా పైపూత ఇవ్వండి. 2వ నీటిపారుదల చేయండి. కాండం తొలిచే పురుగు గుడ్లను గమనించండి.",t:"FAW నష్టం కనిపిస్తే వ్యవసాయ నిపుణుల సలహా మేరకు చికిత్స చేయండి."},
    {s:"టాసెలింగ్ (రోజు 50–60)",d:"పరాగసంపర్కానికి 3వ నీటిపారుదల అత్యంత ముఖ్యమైనది. 2వ యూరియా మోతాదు ఇవ్వండి.",t:"టాసెలింగ్ సమయంలో నీటి కొరత దిగుబడిని తగ్గించవచ్చు — నీటిపారుదల మిస్ చేయవద్దు."},
    {s:"సిల్కింగ్ & పరాగసంపర్కం (రోజు 60–70)",d:"తగిన తేమ ఉండేలా చూడండి. సిల్క్ బయటకు వచ్చే సమయంలో అవసరం లేని రసాయన పిచికారీ నివారించండి.",t:"పరాగసంపర్కం 5–7 రోజుల్లో జరుగుతుంది. సరైన మొక్కల సాంద్రతను కొనసాగించండి."},
    {s:"గింజ నిండడం (రోజు 75–90)",d:"మిల్క్ దశలో 4వ నీటిపారుదల చేయండి. కంకిలో కుళ్లు లక్షణాలను గమనించండి.",t:"సిల్క్ గోధుమ రంగులోకి మారి ఎండిపోవడం పరాగసంపర్కం పూర్తై గింజ నిండడం ప్రారంభమైందని సూచిస్తుంది."},
    {s:"పక్వత & కోత (రోజు 90–100)",d:"పొట్టు ఎండినప్పుడు కోత చేయండి. సురక్షిత తేమ స్థాయిలో నిల్వ చేయండి.",t:"సరైన ఎండబెట్టడం వల్ల గింజల నష్టం తగ్గుతుంది."}]
};

function getBudgetDB() {
  if (currentLang === 'hi') return BUDGET_DB_HI;
  if (currentLang === 'te') return BUDGET_DB_TE;
  return BUDGET_DB;
}
function getStagesDB() {
  if (currentLang === 'hi') return STAGES_DB_HI;
  if (currentLang === 'te') return STAGES_DB_TE;
  return STAGES_DB;
}

const DISEASES = [
  {id:"blast",name:"Rice Blast",crop:"Rice",emoji:"🍃",sev:"high",conf:92,cause:"Fungus: Magnaporthe oryzae — spreads in humid, cloudy conditions.",symptoms:"Diamond-shaped gray lesions with brown border on leaves. Neck blast causes empty grains.",prevent:"Avoid excess nitrogen. Use resistant varieties. Drain nursery water.",treatments:[{i:"💊",n:"Tricyclazole 75% WP",d:"Spray 0.6g/litre water. Two sprays at 10-day interval.",dose:"Dose: 200g/acre in 200L water"},{i:"🌿",n:"Resistant Varieties",d:"Use IR-64, Swarna Sub1, MTU-1010 in next season.",dose:"Prevention measure"},{i:"🪣",n:"Reduce Nitrogen",d:"Excess N increases susceptibility. Reduce urea by 20%.",dose:"Split N into 3–4 doses"},{i:"💧",n:"AWD Irrigation",d:"Alternate wet-dry cycles reduce blast spread in fields.",dose:"Drain every 5–7 days"}],recovery:"7–14 days with proper treatment"},
  {id:"bollworm",name:"Cotton Bollworm",crop:"Cotton",emoji:"🐛",sev:"high",conf:89,cause:"Helicoverpa armigera larvae feed on squares, flowers, and bolls.",symptoms:"Entry holes in bolls, frass outside. Wilting squares that drop off.",prevent:"Bt cotton, crop rotation, pheromone traps, timely harvesting.",treatments:[{i:"💊",n:"Emamectin Benzoate 5 SG",d:"0.4g/litre — spray at first larva sighting. Repeat at 10 days.",dose:"Dose: 80g/acre in 200L water"},{i:"🪤",n:"Pheromone Traps",d:"Install 5–8 traps/acre. Captures and monitors moth population.",dose:"Replace lure every 21 days"},{i:"🌱",n:"Trichogramma Release",d:"Biological control — parasitoid of bollworm eggs.",dose:"1.5 lakh/acre, 3 releases"},{i:"🔥",n:"Destroy Crop Stubble",d:"Plow and shred debris after harvest to kill pupae.",dose:"Post-harvest measure"}],recovery:"10–20 days with consistent spray program"},
  {id:"rust",name:"Wheat Rust",crop:"Wheat",emoji:"🌾",sev:"med",conf:88,cause:"Fungal spores (Puccinia) spread by wind in cool, moist weather (5–15°C).",symptoms:"Orange/brown pustules on leaves and stems. Yellow leaf rust, brown stem rust.",prevent:"Use resistant varieties (HD-2967). Early sowing. Crop rotation.",treatments:[{i:"💊",n:"Propiconazole 25% EC",d:"Spray 1ml/litre water at first symptom. Repeat after 15 days.",dose:"Dose: 200ml/acre in 200L water"},{i:"💊",n:"Tebuconazole 25.9% EC",d:"0.8ml/litre — more effective for stem rust varieties.",dose:"Dose: 160ml/acre"},{i:"🌱",n:"Use Resistant Variety",d:"K-307, HD-2781 are rust-resistant — plan for next season.",dose:"Variety selection"},{i:"🧹",n:"Remove Infected Leaves",d:"Manually remove and burn heavily infected leaves.",dose:"Sanitation measure"}],recovery:"5–10 days — stop spread within 3 days of spray"},
  {id:"mildew",name:"Powdery Mildew",crop:"General",emoji:"🍃",sev:"med",conf:85,cause:"Fungal disease (Erysiphe spp.) in low humidity with warm days, cool nights.",symptoms:"White powdery coating on upper leaf surface. Leaves turn yellow and drop.",prevent:"Improve air circulation. Avoid dense planting. Sulfur-based preventive sprays.",treatments:[{i:"💊",n:"Wettable Sulfur 80% WP",d:"3g/litre water — 2–3 applications at 10-day intervals.",dose:"Dose: 600g/acre in 200L"},{i:"💊",n:"Hexaconazole 5% SC",d:"Curative treatment for moderate to severe infection.",dose:"Dose: 1ml/litre water"},{i:"🌬️",n:"Improve Air Circulation",d:"Remove dense, overlapping branches. Reduce planting density.",dose:"Cultural control"},{i:"🏪",n:"Potassium Bicarbonate",d:"Organic option — 5g/litre water as contact fungicide.",dose:"Dose: 5g/litre, every 7 days"}],recovery:"3–7 days of spray to halt new lesion formation"},
  {id:"rootrot",name:"Root Rot / Damping Off",crop:"Seedlings",emoji:"🌱",sev:"low",conf:83,cause:"Soil fungi Pythium, Fusarium, Rhizoctonia — in waterlogged, poorly drained soils.",symptoms:"Seedlings collapse at soil level. Dark brown to black rot on roots. Yellowing.",prevent:"Avoid overwatering. Treat seeds. Improve drainage. Healthy FYM only.",treatments:[{i:"🌱",n:"Seed Treatment — Thiram",d:"Treat seeds with Thiram 3g + Carbendazim 2g per kg seed.",dose:"Pre-sowing treatment"},{i:"🪣",n:"Improve Drainage",d:"Create drainage channels. Avoid flat irrigation. Raised beds.",dose:"Field management"},{i:"💊",n:"Carbendazim Soil Drench",d:"0.2% solution poured around plant base and root zone.",dose:"2g/litre, 100ml per plant"},{i:"♻️",n:"Crop Rotation",d:"Avoid same family crops for 2 years in affected field.",dose:"Seasonal rotation plan"}],recovery:"New seedlings show recovery in 5–7 days"}
];

const DISEASES_HI = [
  {id:"blast",name:"धान ब्लास्ट",crop:"धान",emoji:"🍃",sev:"high",conf:92,cause:"कवक: Magnaporthe oryzae — आर्द्र, बादल वाले मौसम में फैलता है।",symptoms:"पत्तियों पर हीरे के आकार के भूरे किनारों वाले धूसर धब्बे। नेक ब्लास्ट से खाली दाने।",prevent:"अतिरिक्त नाइट्रोजन न दें। प्रतिरोधी किस्में उपयोग करें।",treatments:[{i:"💊",n:"Tricyclazole 75% WP",d:"0.6g/लीटर पानी। 10 दिन के अंतर पर दो छिड़काव।",dose:"खुराक: 200g/एकड़"},{i:"🌿",n:"प्रतिरोधी किस्में",d:"IR-64, Swarna Sub1, MTU-1010 उपयोग करें।",dose:"रोकथाम उपाय"},{i:"🪣",n:"नाइट्रोजन कम करें",d:"अतिरिक्त N से संवेदनशीलता बढ़ती है।",dose:"3–4 बार में बांटें"},{i:"💧",n:"AWD सिंचाई",d:"रुक-रुक कर सूखा-गीला चक्र ब्लास्ट कम करता है।",dose:"हर 5–7 दिन"}],recovery:"सही इलाज से 7–14 दिन"},
  {id:"bollworm",name:"कपास बॉलवर्म",crop:"कपास",emoji:"🐛",sev:"high",conf:89,cause:"Helicoverpa armigera लार्वा फूल व बॉल खाते हैं।",symptoms:"बॉल में प्रवेश छेद, बाहर मल। मुरझाए स्क्वेयर झड़ते हैं।",prevent:"Bt कपास, फसल चक्र, फेरोमोन ट्रैप।",treatments:[{i:"💊",n:"Emamectin Benzoate 5 SG",d:"0.4g/लीटर — पहले लार्वा पर। 10 दिन बाद दोबारा।",dose:"खुराक: 80g/एकड़"},{i:"🪤",n:"फेरोमोन ट्रैप",d:"5–8 ट्रैप/एकड़। कीट आबादी की निगरानी।",dose:"21 दिन बाद लालच बदलें"},{i:"🌱",n:"Trichogramma",d:"जैविक नियंत्रण — बॉलवर्म अंडों का परजीवी।",dose:"1.5 लाख/एकड़"},{i:"🔥",n:"अवशेष नष्ट करें",d:"कटाई बाद जुताई करें।",dose:"फसल बाद"}],recovery:"नियमित छिड़काव से 10–20 दिन"},
  {id:"rust",name:"गेहूं रस्ट",crop:"गेहूं",emoji:"🌾",sev:"med",conf:88,cause:"पवन से फैलने वाले फफूंद बीजाणु (Puccinia) — ठंडे, नम मौसम में।",symptoms:"पत्तियों पर नारंगी/भूरे फुंसियां। पीली पत्ती रस्ट, भूरी तना रस्ट।",prevent:"प्रतिरोधी किस्में। जल्दी बुआई।",treatments:[{i:"💊",n:"Propiconazole 25% EC",d:"1ml/लीटर। पहले लक्षण पर। 15 दिन बाद फिर।",dose:"खुराक: 200ml/एकड़"},{i:"💊",n:"Tebuconazole 25.9% EC",d:"0.8ml/लीटर।",dose:"खुराक: 160ml/एकड़"},{i:"🌱",n:"प्रतिरोधी किस्म",d:"K-307, HD-2781 अगले मौसम के लिए।",dose:"किस्म चुनाव"},{i:"🧹",n:"संक्रमित पत्तियां हटाएं",d:"भारी संक्रमित पत्तियां जलाएं।",dose:"स्वच्छता उपाय"}],recovery:"5–10 दिन — छिड़काव के 3 दिन में फैलाव रुकता है"},
  {id:"mildew",name:"चूर्णी फफूंद",crop:"सामान्य",emoji:"🍃",sev:"med",conf:85,cause:"कम नमी में गर्म दिन, ठंडी रात में फफूंद रोग।",symptoms:"पत्ती की ऊपरी सतह पर सफेद पाउडर। पत्तियां पीली होकर गिरती हैं।",prevent:"वायु संचार सुधारें। घनी बुआई न करें।",treatments:[{i:"💊",n:"Wettable Sulfur 80% WP",d:"3g/लीटर — 10 दिन के अंतर पर 2–3 छिड़काव।",dose:"खुराक: 600g/एकड़"},{i:"💊",n:"Hexaconazole 5% SC",d:"मध्यम से गंभीर संक्रमण का इलाज।",dose:"1ml/लीटर"},{i:"🌬️",n:"वायु संचार सुधारें",d:"घनी शाखाएं हटाएं।",dose:"कृषि नियंत्रण"},{i:"🏪",n:"पोटेशियम बाइकार्बोनेट",d:"जैविक विकल्प — 5g/लीटर।",dose:"हर 7 दिन"}],recovery:"छिड़काव के 3–7 दिन में नए धब्बे रुकते हैं"},
  {id:"rootrot",name:"जड़ सड़न / डैम्पिंग ऑफ",crop:"पौध",emoji:"🌱",sev:"low",conf:83,cause:"मिट्टी के कवक जलभराव में।",symptoms:"पौध मिट्टी स्तर पर गिरती है। जड़ों पर काला सड़न।",prevent:"अधिक पानी न दें। बीज उपचार। जल निकासी।",treatments:[{i:"🌱",n:"बीज उपचार — Thiram",d:"Thiram 3g + Carbendazim 2g प्रति kg बीज।",dose:"बुआई पूर्व"},{i:"🪣",n:"जल निकासी सुधारें",d:"नाली बनाएं। उठी हुई क्यारियां।",dose:"खेत प्रबंधन"},{i:"💊",n:"Carbendazim ड्रेंच",d:"0.2% घोल जड़ क्षेत्र में डालें।",dose:"2g/लीटर, 100ml/पौध"},{i:"♻️",n:"फसल चक्र",d:"2 साल तक एक ही परिवार की फसल न लगाएं।",dose:"मौसमी चक्र"}],recovery:"5–7 दिन में नई पौध सुधार दिखाती है"}
];
const DISEASES_TE = [
  {id:"blast",name:"వరి బ్లాస్ట్",crop:"వరి",emoji:"🍃",sev:"high",conf:92,cause:"శిలీంధ్రం: Magnaporthe oryzae — తేమ, మేఘావృత వాతావరణంలో వ్యాపిస్తుంది.",symptoms:"ఆకులపై వజ్రాకార బూడిద మచ్చలు, గోధుమ అంచులు. నెక్ బ్లాస్ట్ వల్ల ఖాళీ గింజలు.",prevent:"అధిక నత్రజని వేయవద్దు. నిరోధక రకాలు వాడండి.",treatments:[{i:"💊",n:"Tricyclazole 75% WP",d:"0.6g/లీటర్ నీరు. 10 రోజుల వ్యవధిలో రెండు పిచికారీలు.",dose:"మోతాదు: 200g/ఎకరా"},{i:"🌿",n:"నిరోధక రకాలు",d:"IR-64, Swarna Sub1, MTU-1010 వాడండి.",dose:"నివారణ చర్య"},{i:"🪣",n:"నత్రజని తగ్గించండి",d:"అధిక N సంవేదనశీలత పెంచుతుంది.",dose:"3–4 విభజనలలో వేయండి"},{i:"💧",n:"AWD నీటిపారుదల",d:"మార్చి మార్చి తడి-పొడి చక్రాలు బ్లాస్ట్ తగ్గిస్తాయి.",dose:"ప్రతి 5–7 రోజులు"}],recovery:"సరైన చికిత్సతో 7–14 రోజులు"},
  {id:"bollworm",name:"పత్తి బాల్‌వర్మ్",crop:"పత్తి",emoji:"🐛",sev:"high",conf:89,cause:"Helicoverpa armigera లార్వాలు పువ్వులు, బాల్‌లు తింటాయి.",symptoms:"బాల్‌లో ప్రవేశ రంధ్రాలు, బాహ్య వ్యర్థాలు. వాడిన స్క్వేర్‌లు రాలిపోవడం.",prevent:"Bt పత్తి, పంట మార్పిడి, ఫెరోమోన్ ట్రాప్‌లు.",treatments:[{i:"💊",n:"Emamectin Benzoate 5 SG",d:"0.4g/లీటర్ — మొదటి లార్వా దర్శనంలో. 10 రోజులకు మళ్ళీ.",dose:"మోతాదు: 80g/ఎకరా"},{i:"🪤",n:"ఫెరోమోన్ ట్రాప్‌లు",d:"5–8 ట్రాప్‌లు/ఎకరా. పురుగుల సంఖ్య పర్యవేక్షణ.",dose:"21 రోజులకు ఎరను మార్చండి"},{i:"🌱",n:"Trichogramma విడుదల",d:"జీవ నియంత్రణ — బాల్‌వర్మ్ గుడ్ల పరాన్నజీవి.",dose:"1.5 లక్షలు/ఎకరా"},{i:"🔥",n:"అవశేషాలు నాశనం",d:"కోత తర్వాత దుక్కి చేయండి.",dose:"కోత తర్వాత చర్య"}],recovery:"నిరంతర పిచికారీతో 10–20 రోజులు"},
  {id:"rust",name:"గోధుమ రస్ట్",crop:"గోధుమ",emoji:"🌾",sev:"med",conf:88,cause:"గాలిలో వ్యాపించే శిలీంధ్ర బీజాలు (Puccinia) — చల్లని, తడి వాతావరణంలో.",symptoms:"ఆకులు, కాండాలపై నారింజ/గోధుమ పస్చ్యులులు. పసుపు ఆకు రస్ట్.",prevent:"నిరోధక రకాలు. ముందు విత్తడం.",treatments:[{i:"💊",n:"Propiconazole 25% EC",d:"1ml/లీటర్. మొదటి లక్షణంలో. 15 రోజులకు మళ్ళీ.",dose:"మోతాదు: 200ml/ఎకరా"},{i:"💊",n:"Tebuconazole 25.9% EC",d:"0.8ml/లీటర్.",dose:"మోతాదు: 160ml/ఎకరా"},{i:"🌱",n:"నిరోధక రకం",d:"K-307, HD-2781 తదుపరి సీజన్‌కు.",dose:"రకం ఎంపిక"},{i:"🧹",n:"సోకిన ఆకులు తొలగించండి",d:"తీవ్రంగా సోకిన ఆకులు తగలబెట్టండి.",dose:"పరిశుభ్రత చర్య"}],recovery:"5–10 రోజులు — పిచికారీ 3 రోజులలో వ్యాప్తి ఆగుతుంది"},
  {id:"mildew",name:"పొడి తెగులు",crop:"సాధారణ",emoji:"🍃",sev:"med",conf:85,cause:"తక్కువ తేమలో వేడి పగలు, చల్లని రాత్రులలో శిలీంధ్ర వ్యాధి.",symptoms:"ఆకు పై ఉపరితలంపై తెలుపు పొడి పూత. ఆకులు పసుపు పడి రాలుతాయి.",prevent:"గాలి ప్రసరణ మెరుగుపరచండి. దట్టంగా నాటవద్దు.",treatments:[{i:"💊",n:"Wettable Sulfur 80% WP",d:"3g/లీటర్ — 10 రోజుల వ్యవధిలో 2–3 పిచికారీలు.",dose:"మోతాదు: 600g/ఎకరా"},{i:"💊",n:"Hexaconazole 5% SC",d:"మధ్యస్థ నుండి తీవ్ర వ్యాధికి.",dose:"1ml/లీటర్"},{i:"🌬️",n:"గాలి ప్రసరణ మెరుగు",d:"దట్టమైన కొమ్మలు తొలగించండి.",dose:"సాంస్కృతిక నియంత్రణ"},{i:"🏪",n:"పొటాషియం బైకార్బోనేట్",d:"సేంద్రీయ ఎంపిక — 5g/లీటర్.",dose:"ప్రతి 7 రోజులు"}],recovery:"పిచికారీ 3–7 రోజులలో కొత్త మచ్చలు ఆగుతాయి"},
  {id:"rootrot",name:"వేర్లు కుళ్ళు / డ్యాంపింగ్ ఆఫ్",crop:"నారు",emoji:"🌱",sev:"low",conf:83,cause:"నీరు నిలిచే మట్టిలో శిలీంధ్రాలు.",symptoms:"నారు మట్టి స్థాయి వద్ద పడిపోవడం. వేర్లపై చీకటి సంపన్న కుళ్ళు.",prevent:"అధిక నీరు వేయవద్దు. విత్తన సంరక్షణ. నీటి పారుదల.",treatments:[{i:"🌱",n:"విత్తన సంరక్షణ — Thiram",d:"Thiram 3g + Carbendazim 2g per kg విత్తనం.",dose:"విత్తే ముందు"},{i:"🪣",n:"నీటి పారుదల మెరుగు",d:"కాలువలు చేయండి. పెంచిన మడులు.",dose:"పొలం నిర్వహణ"},{i:"💊",n:"Carbendazim సాయిల్ డ్రెంచ్",d:"0.2% ద్రావణం వేర్ల చుట్టూ పోయండి.",dose:"2g/లీటర్, 100ml/మొక్క"},{i:"♻️",n:"పంట మార్పిడి",d:"2 సంవత్సరాలు అదే కుటుంబ పంటలు వేయవద్దు.",dose:"మౌసమి మార్పిడి"}],recovery:"5–7 రోజులలో కొత్త నారు మెరుగుపడుతుంది"}
];
function getDiseasesDB() {
  if (currentLang === 'hi') return DISEASES_HI;
  if (currentLang === 'te') return DISEASES_TE;
  return DISEASES;
}

// =================== DISEASE DETECTION ===================

function initDisease() {
  const db = getDiseasesDB();

  document.getElementById('sample-diseases').innerHTML = `
    <p style="width:100%;font-size:12px;color:#888;margin-bottom:8px">
      Sample demonstrations only — these do not run the AI model.
    </p>
    ${db.map(d => `
      <div class="sample-disease-btn"
           onclick="runSampleDiseaseScan('${d.id}')">
        <span class="s-emoji">${d.emoji}</span>
        <div class="s-name">${d.name}</div>
        <div style="font-size:11px;color:#aaa;margin-top:2px">
          ${d.crop}
        </div>
      </div>
    `).join('')}
  `;

  const fileInput = document.getElementById('disease-file');

  // Allow selecting the same image again
  fileInput.value = '';
}

// --------------------------------------------------
// SAMPLE DEMONSTRATION (NOT REAL AI PREDICTION)
// --------------------------------------------------

function runSampleDiseaseScan(diseaseId) {
  const db = getDiseasesDB();
  const disease = db.find(d => d.id === diseaseId);

  if (!disease) return;

  document.getElementById('disease-result').classList.remove('show');

  const progress = document.getElementById('scan-progress');
  const steps = t('scan-steps');
  const stepsEl = document.getElementById('scan-steps-row');
  const bar = document.getElementById('scan-bar');
  const status = document.getElementById('scan-status');

  stepsEl.innerHTML = steps.map(s =>
    `<div class="scan-step">${s}</div>`
  ).join('');

  progress.classList.add('show');

  let i = 0;
  bar.style.width = '0%';
  status.textContent = 'Sample demonstration...';

  const interval = setInterval(() => {
    if (i < steps.length) {
      const stepEls = stepsEl.querySelectorAll('.scan-step');

      if (i > 0) stepEls[i - 1].className = 'scan-step done';

      stepEls[i].className = 'scan-step active';
      status.textContent = steps[i] + '...';

      bar.style.width = ((i + 1) / steps.length * 100) + '%';
      i++;
    } else {
      clearInterval(interval);

      stepsEl.querySelectorAll('.scan-step').forEach(el => {
        el.className = 'scan-step done';
      });

      progress.classList.remove('show');

      showDiseaseResult(disease);
    }
  }, 400);
}

// --------------------------------------------------
// REAL AI IMAGE PREDICTION
// --------------------------------------------------

async function runDiseaseScan(diseaseId, event) {
  console.log("ACTUAL AI UPLOAD FUNCTION CALLED");
  console.log("AI UPLOAD FUNCTION STARTED");

  const fileInput = document.getElementById('disease-file');
  const file = event?.target?.files?.[0] || fileInput.files[0];
  console.log("Selected file:", file);
  if (!file) {
    alert('Please select a crop image first.');
    return;
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.type)) {
    alert('Please upload a JPG, PNG or WEBP image.');
    fileInput.value = '';
    return;
  }

  if (file.size > 8 * 1024 * 1024) {
    alert('Image size must be less than 8 MB.');
    fileInput.value = '';
    return;
  }

  document.getElementById('disease-result').classList.remove('show');

  const progress = document.getElementById('scan-progress');
  const stepsEl = document.getElementById('scan-steps-row');
  const bar = document.getElementById('scan-bar');
  const status = document.getElementById('scan-status');

  const steps = [
    'Reading image',
    'Preprocessing image',
    'Running AI model',
    'Generating prediction'
  ];

  stepsEl.innerHTML = steps.map(s =>
    `<div class="scan-step">${s}</div>`
  ).join('');

  progress.classList.add('show');

  bar.style.width = '10%';
  status.textContent = 'Uploading image to AgroSmart AI...';

  const stepEls = stepsEl.querySelectorAll('.scan-step');

  stepEls[0].className = 'scan-step active';

  try {
    const formData = new FormData();
    formData.append('image', file);

    bar.style.width = '30%';
    status.textContent = 'Analyzing your rice leaf image...';

    stepEls[0].className = 'scan-step done';
    stepEls[1].className = 'scan-step active';

    const response = await fetch('/api/predict', {
      method: 'POST',
      body: formData
    });

    bar.style.width = '75%';

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Prediction failed.');
    }

    stepEls[1].className = 'scan-step done';
    stepEls[2].className = 'scan-step done';
    stepEls[3].className = 'scan-step done';

    bar.style.width = '100%';
    status.textContent = 'AI classification completed!';

    showModelResult(result);

  } catch (error) {
    console.error('AgroSmart prediction error:', error);

    alert('Prediction failed: ' + error.message);

    document.getElementById('disease-result').classList.remove('show');

  } finally {
    progress.classList.remove('show');
    fileInput.value = '';
  }
}

// --------------------------------------------------
// DISPLAY ACTUAL MODEL RESULT
// --------------------------------------------------

function showModelResult(result) {
  const classNames = {
    'Healthy': 'Healthy Rice Leaf',
    'bacterial_leaf_blight': 'Bacterial Leaf Blight',
    'brown_spot': 'Brown Spot',
    'leaf_blast': 'Leaf Blast',
    'leaf_scald': 'Leaf Scald',
    'narrow_brown_spot': 'Narrow Brown Spot',
    'neck_blast': 'Neck Blast',
    'rice_hispa': 'Rice Hispa (Pest)',
    'sheath_blight': 'Sheath Blight',
    'tungro': 'Tungro'
  };

  const predictedName =
    classNames[result.prediction] || result.prediction;

  const confidence = Number(result.confidence);

  const topPredictions = result.top_predictions || [];

  const el = document.getElementById('disease-result');

  el.innerHTML = `
    <div class="d-header">
      <div class="d-icon">🌾</div>

      <div style="flex:1">
        <div class="d-name">
          ${predictedName}
        </div>

        <span class="severity-badge sev-low">
          AI Model Prediction
        </span>

        <div class="confidence-bar">
          <label>
            Model confidence:
            <strong>${confidence.toFixed(2)}%</strong>
          </label>

          <div class="conf-track">
            <div class="conf-fill"
                 style="width:${Math.max(0, Math.min(100, confidence))}%">
            </div>
          </div>
        </div>

        <div style="font-size:12px;color:#888;margin-top:8px">
          Classified using AgroSmart's trained rice model.
        </div>
      </div>
    </div>

    <div style="margin-top:20px">
      <h4>Top 3 model predictions</h4>

      ${topPredictions.map(item => `
        <div style="margin-top:12px">
          <div style="display:flex;justify-content:space-between;gap:10px">
            <strong>
              ${classNames[item.class] || item.class}
            </strong>

            <strong>${Number(item.confidence).toFixed(2)}%</strong>
          </div>

          <div class="conf-track">
            <div class="conf-fill"
                 style="width:${Math.max(0, Math.min(100, Number(item.confidence)))}%">
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="margin-top:20px;padding:14px;background:#fff7e6;border-radius:10px">
      <strong>Important:</strong>
      This is an AI image classification result, not a confirmed
      agricultural diagnosis. Similar symptoms can have different
      causes. Consult an agricultural expert before applying treatment.
    </div>
  `;

  el.classList.add('show');
}

// --------------------------------------------------
// EXISTING SAMPLE RESULT FUNCTIONS
// --------------------------------------------------

function showDiseaseResult(d) {
  const sevClass = {
    'high': 'sev-high',
    'med': 'sev-med',
    'low': 'sev-low'
  }[d.sev];

  const sevLabel = t({
    'high': 'sev-high',
    'med': 'sev-med',
    'low': 'sev-low'
  }[d.sev]);

  const el = document.getElementById('disease-result');

  el.innerHTML = `
    <div class="d-header">
      <div class="d-icon">${d.emoji}</div>

      <div style="flex:1">
        <div class="d-name">${d.name}</div>

        <span class="severity-badge ${sevClass}">
          ${sevLabel}
        </span>

        <div class="confidence-bar">
          <label>
            Demonstration confidence:
            <strong>${d.conf}%</strong>
          </label>

          <div class="conf-track">
            <div class="conf-fill" style="width:${d.conf}%"></div>
          </div>
        </div>

        <div style="font-size:12px;color:#888;margin-top:4px">
          Sample demonstration — not an AI prediction.
        </div>
      </div>
    </div>

    <div class="disease-info-tabs">
      <div class="d-tab active"
           onclick="switchDTab(this,'cause-${d.id}')">
        ${t('d-tab-cause')}
      </div>

      <div class="d-tab"
           onclick="switchDTab(this,'treat-${d.id}')">
        ${t('d-tab-treat')}
      </div>

      <div class="d-tab"
           onclick="switchDTab(this,'prev-${d.id}')">
        ${t('d-tab-prev')}
      </div>
    </div>

    <div class="d-tab-content active" id="cause-${d.id}">
      <p>${d.cause}</p>
      <br>
      <p>${d.symptoms}</p>
    </div>

    <div class="d-tab-content" id="treat-${d.id}">
      <div class="treatment-list">
        <h4>${t('treatment-heading')}</h4>

        ${d.treatments.map(tr => `
          <div class="t-row">
            <div class="t-row-icon">${tr.i}</div>

            <div>
              <h5>${tr.n}</h5>
              <p>${tr.d}</p>
              <span class="dosage-pill">${tr.dose}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="d-tab-content" id="prev-${d.id}">
      <p>${d.prevent}</p>
    </div>

    <div class="recovery-box">
      <span style="font-size:28px">⏰</span>

      <div>
        <strong>${t('recovery-label')}</strong>
        ${d.recovery}
        <br>
        <span style="font-size:12px;color:#555">
          ${t('recovery-note')}
        </span>
      </div>
    </div>
  `;

  el.classList.add('show');
}

function switchDTab(btn, contentId) {
  const parent = btn.closest('.disease-result');

  parent.querySelectorAll('.d-tab').forEach(tb =>
    tb.classList.remove('active')
  );

  parent.querySelectorAll('.d-tab-content').forEach(tc =>
    tc.classList.remove('active')
  );

  btn.classList.add('active');

  document.getElementById(contentId).classList.add('active');
}


const SCHEMES = [
  {id:1,name:"PM-KISAN",type:"central",cat:"subsidy",emoji:"💰",desc:"Direct income support of ₹6,000 per year to all eligible landholder farmer families in three equal installments of ₹2,000 each.",amount:"₹6,000/year",eligibility:"All landholder farmer families",apply:"pmkisan.gov.in",tags:["Income Support","Direct Transfer"],details:"Launched in 2019. 11+ crore farmers enrolled. Aadhaar + bank account + land records required. No income ceiling for farmers with small landholdings.",contact:"Helpline: 155261"},
  {id:2,name:"PM Fasal Bima Yojana",type:"central",cat:"insurance",emoji:"🛡️",desc:"Comprehensive crop insurance covering pre-sowing to post-harvest losses due to natural calamities, pests, and diseases.",amount:"Premium: 1.5–5% crop value",eligibility:"All farmers with notified crops",apply:"pmfby.gov.in",tags:["Crop Insurance","Disaster Relief"],details:"Farmer pays 1.5% for Rabi, 2% for Kharif, 5% for commercial crops. Government pays remaining premium. Covers floods, drought, hailstorm, cyclone.",contact:"Helpline: 14447"},
  {id:3,name:"Kisan Credit Card (KCC)",type:"central",cat:"loan",emoji:"💳",desc:"Flexible revolving credit for agricultural needs including seeds, fertilizers, and farm equipment at 4% effective interest rate.",amount:"Up to ₹3 lakh @ 4%",eligibility:"All farmers, tenant farmers, sharecroppers",apply:"Any nationalized bank",tags:["Short-term Loan","4% Interest"],details:"Interest subvention of 2% + 3% prompt repayment incentive = 4% effective rate. Covers crop production + allied activities. Revolving credit — no need to reapply.",contact:"Contact nearest bank branch"},
  {id:4,name:"PM Krishi Sinchai Yojana",type:"central",cat:"subsidy",emoji:"💧",desc:"Micro-irrigation subsidy for drip and sprinkler systems — 55% subsidy for small/marginal farmers, 45% for others.",amount:"55% cost subsidy",eligibility:"Farmers with own/leased land",apply:"pmksy.gov.in",tags:["Irrigation","Water Saving"],details:"Har Khet Ko Pani — every field gets water. Har Drop More Crop. Drip irrigation saves 40–50% water. Subsidy on equipment + installation. State co-contribution.",contact:"State Agriculture Department"},
  {id:5,name:"Soil Health Card Scheme",type:"central",cat:"subsidy",emoji:"🧪",desc:"Free soil testing every 2 years and personalized nutrient management advice to reduce fertilizer costs and improve yields.",amount:"Free soil testing service",eligibility:"All farmers",apply:"soilhealth.dac.gov.in",tags:["Soil Testing","Free Service"],details:"24-crore soil health cards issued. Tests N, P, K, S, Zn, Fe, Mn, Cu, B, pH, EC, OC. Provides fertilizer recommendations per crop. Reduces input cost by 15–20%.",contact:"State Agriculture Dept"},
  {id:6,name:"E-NAM Online Mandi",type:"central",cat:"subsidy",emoji:"🖥️",desc:"National online agricultural market connecting farmers directly to buyers across India for transparent and better price realization.",amount:"Better price realization",eligibility:"All registered farmers",apply:"enam.gov.in",tags:["Market Access","Better Price"],details:"1,361 mandis connected across 23 states. Farmers can sell from phone. Transparent bidding process. No middlemen. Saves 5–15% on commission charges.",contact:"Toll-free: 1800-270-0224"},
  {id:7,name:"Rythu Bandhu (Telangana)",type:"state",cat:"subsidy",emoji:"🌾",desc:"Telangana's flagship farm investment support scheme providing ₹5,000 per acre per season to all landholder farmers.",amount:"₹10,000/acre/year",eligibility:"Telangana landholder farmers",apply:"rythubandhu.telangana.gov.in",tags:["Investment Support","TS Only"],details:"Launched 2018. ₹5,000 per acre per crop season (Kharif + Rabi). No loan repayment. Distributed before sowing season. 62 lakh farmers benefited.",contact:"Rythu Call Centre: 1800-599-9970"},
  {id:8,name:"YSR Rythu Bharosa (AP)",type:"state",cat:"subsidy",emoji:"🏛️",desc:"Andhra Pradesh investment support for farmers and registered tenant farmers — ₹13,500 per year per farm household.",amount:"₹13,500/household/year",eligibility:"AP farmers + tenant farmers",apply:"ysrrythubharosa.ap.gov.in",tags:["Investment Support","AP Only"],details:"₹7,500 state + ₹6,000 PM-KISAN combined. Tenant farmers included — unique feature. Biometric verification for payment. Auto-credited to Aadhaar-linked account.",contact:"1902"},
  {id:9,name:"NABARD Kisan Loan",type:"central",cat:"loan",emoji:"🏦",desc:"Long-term agricultural development loans through cooperative and rural banks for farm infrastructure, storage, and equipment.",amount:"₹50,000 – ₹10 lakh",eligibility:"Progressive & marginal farmers",apply:"nabard.org / rural banks",tags:["Long-term Loan","Infrastructure"],details:"Farm development loans for irrigation, land development, plantation, horticulture. 3–15 year repayment. Lower interest through RIDF fund. NABARD refinances banks.",contact:"NABARD: 022-26539895"},
  {id:10,name:"PM Kisan MaanDhan Yojana",type:"central",cat:"insurance",emoji:"👴",desc:"Pension scheme for small and marginal farmers — guaranteed ₹3,000/month pension after age 60 with minimal contribution.",amount:"₹3,000/month pension",eligibility:"Farmers aged 18–40 with <2ha land",apply:"pmkmy.gov.in",tags:["Pension","Old Age Support"],details:"Farmer contributes ₹55–₹200/month (age-based). Govt. matches equal contribution. Entry age 18–40 years. Life pension after 60. Family pension to spouse.",contact:"LIC: 022-67819281"},
  {id:11,name:"Agri Infrastructure Fund",type:"central",cat:"loan",emoji:"🏗️",desc:"₹1 lakh crore fund providing 3% interest subvention for post-harvest infrastructure including cold storage, processing units, and silos.",amount:"3% interest subvention",eligibility:"Farmer cooperatives, FPOs, SHGs",apply:"agriinfra.dac.gov.in",tags:["Infrastructure","Post-harvest"],details:"Medium-long term loans for cold chains, warehouses, silos, primary processing. 3% interest rate subsidy. Collateral-free up to ₹2 crore for FPOs. 7 year loan.",contact:"AIF: 1800-180-1551"},
  {id:12,name:"PM Micro Food Processing",type:"central",cat:"subsidy",emoji:"🏭",desc:"35% capital subsidy for setting up or upgrading micro food processing enterprises with a ceiling of ₹10 lakh.",amount:"35% subsidy (max ₹10L)",eligibility:"Individual micro enterprises",apply:"mofpi.gov.in",tags:["Agro Processing","Subsidy"],details:"One District One Product approach. Supports value addition to farm produce. Self-help groups, FPOs, cooperatives eligible. Seed capital for SHGs @ 3% interest.",contact:"MoFPI: 011-26406557"},
  {id:13,name:"Paramparagat Krishi Vikas",type:"central",cat:"subsidy",emoji:"🌿",desc:"Cluster-based organic farming promotion with ₹50,000/hectare over 3 years for transition to certified organic farming.",amount:"₹50,000/ha over 3 years",eligibility:"Organic farming cluster groups",apply:"pgsindia.net",tags:["Organic Farming","Certification"],details:"50-acre cluster of 50 farmers. ₹31,000 for organic inputs, ₹8,800 for certification, ₹10,200 for marketing. PGS-India certification. 3-year program.",contact:"State Agriculture Dept"},
  {id:14,name:"Kisan Suvidha App",type:"central",cat:"subsidy",emoji:"📱",desc:"Free government mobile app providing weather forecasts, market prices, fertilizer dealers, and expert agriculture advice.",amount:"Free digital service",eligibility:"All farmers",apply:"Play Store / App Store",tags:["Digital","Advisory"],details:"Weather advisory for 7 days. Mandi prices from 3,000+ mandis. Plant protection info. Nearby input dealers. Soil testing labs directory. Available in 11 languages.",contact:"Download: Kisan Suvidha App"},
  {id:15,name:"Rashtriya Krishi Vikas Yojana",type:"central",cat:"subsidy",emoji:"📊",desc:"Comprehensive agricultural development fund for state-specific initiatives in crop production, horticulture, and farmer training.",amount:"Project-based funding",eligibility:"State governments and FPOs",apply:"rkvy.nic.in",tags:["Development Fund","Training"],details:"Flexible fund — states design their own projects. Covers crop husbandry, horticulture, water management, livestock, fisheries, agro-processing. Special sub-schemes.",contact:"State Agriculture Dept"},
  {id:16,name:"Free Seed Distribution (Kerala)",type:"state",cat:"subsidy",emoji:"🌱",desc:"Kerala government's program distributing free certified seeds of rice, vegetables, and tubers to registered farmers each season.",amount:"Free certified seeds",eligibility:"Kerala registered farmers",apply:"keralafarmer.gov.in",tags:["Seed Supply","KL Only"],details:"Certified HYV rice seeds, vegetable seed kits, tuber crop material distributed free. Coordinated by Kerala Agricultural University and VFPCK. Season-wise distribution.",contact:"Krishibhavan / Local Panchayat"},
  {id:17,name:"Mukhyamantri Krishi Sa Sajuli (MH)",type:"state",cat:"subsidy",emoji:"🔧",desc:"Maharashtra scheme providing free or subsidized agricultural tools and equipment to small and marginal farmers up to ₹5,000.",amount:"Up to ₹5,000 subsidy",eligibility:"Maharashtra small/marginal farmers",apply:"mahaagri.gov.in",tags:["Tools & Equipment","MH Only"],details:"Includes sprayers, sickles, spades, seed-drill, sprinklers. Priority to women farmers and SC/ST beneficiaries. One-time benefit per household.",contact:"District Agriculture Office MH"}
];

const SCHEMES_HI = [
  {id:1,name:"PM-KISAN",type:"central",cat:"subsidy",emoji:"💰",desc:"सभी पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता — ₹2,000 की तीन किश्तों में।",amount:"₹6,000/वर्ष",eligibility:"सभी भूमिधारक किसान परिवार",apply:"pmkisan.gov.in",tags:["आय सहायता","DBT"],details:"2019 में शुरू। 11 करोड़+ किसान पंजीकृत। आधार + बैंक खाता + भूमि रिकॉर्ड आवश्यक।",contact:"हेल्पलाइन: 155261"},
  {id:2,name:"PM फसल बीमा योजना",type:"central",cat:"insurance",emoji:"🛡️",desc:"पूर्व-बुआई से लेकर कटाई के बाद तक प्राकृतिक आपदाओं, कीटों और बीमारियों से फसल नुकसान का व्यापक बीमा।",amount:"प्रीमियम: फसल मूल्य का 1.5–5%",eligibility:"अधिसूचित फसलों वाले सभी किसान",apply:"pmfby.gov.in",tags:["फसल बीमा","आपदा राहत"],details:"किसान रबी के लिए 1.5%, खरीफ के लिए 2%, व्यावसायिक के लिए 5% प्रीमियम देता है।",contact:"हेल्पलाइन: 14447"},
  {id:3,name:"किसान क्रेडिट कार्ड (KCC)",type:"central",cat:"loan",emoji:"💳",desc:"4% प्रभावी ब्याज दर पर बीज, उर्वरक, कृषि उपकरण सहित कृषि जरूरतों के लिए लचीला क्रेडिट।",amount:"₹3 लाख तक @ 4%",eligibility:"सभी किसान, बटाईदार, हिस्सेदार",apply:"कोई भी राष्ट्रीयकृत बैंक",tags:["अल्पकालिक ऋण","4% ब्याज"],details:"2% ब्याज अनुदान + 3% समय पर भुगतान प्रोत्साहन = 4% प्रभावी दर।",contact:"निकटतम बैंक शाखा"},
  {id:4,name:"PM कृषि सिंचाई योजना",type:"central",cat:"subsidy",emoji:"💧",desc:"ड्रिप और स्प्रिंकलर प्रणाली के लिए सूक्ष्म सिंचाई सब्सिडी — लघु/सीमांत किसानों को 55% सब्सिडी।",amount:"55% लागत सब्सिडी",eligibility:"स्वामित्व/पट्टे की भूमि वाले किसान",apply:"pmksy.gov.in",tags:["सिंचाई","जल बचत"],details:"हर खेत को पानी। हर बूंद अधिक फसल। ड्रिप से 40–50% पानी की बचत।",contact:"राज्य कृषि विभाग"},
  {id:5,name:"मृदा स्वास्थ्य कार्ड",type:"central",cat:"subsidy",emoji:"🧪",desc:"हर 2 साल में मुफ्त मिट्टी परीक्षण और उर्वरक लागत कम करने के लिए व्यक्तिगत पोषक प्रबंधन सलाह।",amount:"मुफ्त मिट्टी परीक्षण",eligibility:"सभी किसान",apply:"soilhealth.dac.gov.in",tags:["मिट्टी परीक्षण","मुफ्त सेवा"],details:"24 करोड़ स्वास्थ्य कार्ड जारी। N, P, K, Zn परीक्षण। इनपुट लागत 15–20% कम।",contact:"राज्य कृषि विभाग"},
  {id:6,name:"e-NAM ऑनलाइन मंडी",type:"central",cat:"subsidy",emoji:"🖥️",desc:"पारदर्शी और बेहतर मूल्य प्राप्ति के लिए किसानों को सीधे खरीदारों से जोड़ने वाला राष्ट्रीय ऑनलाइन कृषि बाजार।",amount:"बेहतर मूल्य प्राप्ति",eligibility:"सभी पंजीकृत किसान",apply:"enam.gov.in",tags:["बाजार पहुंच","बेहतर मूल्य"],details:"23 राज्यों में 1,361 मंडियां। बिना बिचौलिए।",contact:"टोल-फ्री: 1800-270-0224"},
  {id:7,name:"रायथु बंधु (तेलंगाना)",type:"state",cat:"subsidy",emoji:"🌾",desc:"तेलंगाना की प्रमुख कृषि निवेश सहायता योजना — सभी भूमिधारक किसानों को प्रति एकड़ प्रति मौसम ₹5,000।",amount:"₹10,000/एकड़/वर्ष",eligibility:"तेलंगाना भूमिधारक किसान",apply:"rythubandhu.telangana.gov.in",tags:["निवेश सहायता","केवल TS"],details:"2018 में शुरू। 62 लाख किसान लाभान्वित।",contact:"रायथु कॉल सेंटर: 1800-599-9970"},
  {id:8,name:"YSR रायथु भरोसा (AP)",type:"state",cat:"subsidy",emoji:"🏛️",desc:"आंध्र प्रदेश में किसानों और पंजीकृत बटाईदारों के लिए निवेश सहायता — ₹13,500/वर्ष/घर।",amount:"₹13,500/घर/वर्ष",eligibility:"AP किसान + बटाईदार",apply:"ysrrythubharosa.ap.gov.in",tags:["निवेश सहायता","केवल AP"],details:"₹7,500 राज्य + ₹6,000 PM-KISAN संयुक्त।",contact:"1902"},
  {id:9,name:"NABARD किसान ऋण",type:"central",cat:"loan",emoji:"🏦",desc:"सहकारी और ग्रामीण बैंकों के माध्यम से कृषि बुनियादी ढांचे के लिए दीर्घकालिक विकास ऋण।",amount:"₹50,000 – ₹10 लाख",eligibility:"प्रगतिशील और सीमांत किसान",apply:"nabard.org",tags:["दीर्घकालिक ऋण","बुनियादी ढांचा"],details:"3–15 वर्ष चुकौती। NABARD बैंकों को पुनर्वित्त करता है।",contact:"NABARD: 022-26539895"},
  {id:10,name:"PM किसान मानधन",type:"central",cat:"insurance",emoji:"👴",desc:"लघु और सीमांत किसानों के लिए पेंशन योजना — 60 वर्ष बाद ₹3,000/माह।",amount:"₹3,000/माह पेंशन",eligibility:"18–40 वर्ष, <2ha भूमि वाले किसान",apply:"pmkmy.gov.in",tags:["पेंशन","वृद्धावस्था सहायता"],details:"किसान ₹55–₹200/माह जमा करता है।",contact:"LIC: 022-67819281"},
  {id:11,name:"कृषि बुनियादी ढांचा कोष",type:"central",cat:"loan",emoji:"🏗️",desc:"कोल्ड स्टोरेज, प्रोसेसिंग यूनिट के लिए 3% ब्याज अनुदान।",amount:"3% ब्याज अनुदान",eligibility:"किसान सहकारी, FPO, SHG",apply:"agriinfra.dac.gov.in",tags:["बुनियादी ढांचा","फसल के बाद"],details:"FPO के लिए ₹2 करोड़ तक बिना गारंटी।",contact:"AIF: 1800-180-1551"},
  {id:12,name:"PM सूक्ष्म खाद्य प्रसंस्करण",type:"central",cat:"subsidy",emoji:"🏭",desc:"सूक्ष्म खाद्य प्रसंस्करण उद्यमों के लिए 35% पूंजी सब्सिडी।",amount:"35% सब्सिडी (अधिकतम ₹10L)",eligibility:"व्यक्तिगत सूक्ष्म उद्यम",apply:"mofpi.gov.in",tags:["कृषि प्रसंस्करण","सब्सिडी"],details:"एक जिला एक उत्पाद दृष्टिकोण।",contact:"MoFPI: 011-26406557"},
  {id:13,name:"परम्परागत कृषि विकास",type:"central",cat:"subsidy",emoji:"🌿",desc:"3 वर्षों में ₹50,000/हेक्टेयर के साथ जैविक खेती संवर्धन।",amount:"₹50,000/ha 3 वर्षों में",eligibility:"जैविक खेती समूह",apply:"pgsindia.net",tags:["जैविक खेती","प्रमाणन"],details:"50 एकड़ का 50 किसानों का समूह।",contact:"राज्य कृषि विभाग"},
  {id:14,name:"किसान सुविधा ऐप",type:"central",cat:"subsidy",emoji:"📱",desc:"मौसम पूर्वानुमान, बाजार भाव, उर्वरक डीलर देने वाला सरकारी मोबाइल ऐप।",amount:"मुफ्त डिजिटल सेवा",eligibility:"सभी किसान",apply:"Play Store / App Store",tags:["डिजिटल","सलाह"],details:"7 दिन का मौसम। 3,000+ मंडियों के भाव।",contact:"किसान सुविधा ऐप डाउनलोड करें"},
  {id:15,name:"राष्ट्रीय कृषि विकास योजना",type:"central",cat:"subsidy",emoji:"📊",desc:"राज्य-विशिष्ट कृषि विकास पहलों के लिए व्यापक कृषि विकास कोष।",amount:"परियोजना आधारित",eligibility:"राज्य सरकारें और FPO",apply:"rkvy.nic.in",tags:["विकास कोष","प्रशिक्षण"],details:"लचीला कोष — राज्य अपनी परियोजनाएं बनाते हैं।",contact:"राज्य कृषि विभाग"},
  {id:16,name:"मुफ्त बीज वितरण (केरल)",type:"state",cat:"subsidy",emoji:"🌱",desc:"केरल सरकार द्वारा पंजीकृत किसानों को प्रत्येक मौसम में मुफ्त बीज।",amount:"मुफ्त प्रमाणित बीज",eligibility:"केरल पंजीकृत किसान",apply:"keralafarmer.gov.in",tags:["बीज आपूर्ति","केवल KL"],details:"HYV चावल बीज, सब्जी बीज किट मुफ्त।",contact:"कृषिभवन / पंचायत"},
  {id:17,name:"कृषि उपकरण सब्सिडी (MH)",type:"state",cat:"subsidy",emoji:"🔧",desc:"महाराष्ट्र में छोटे और सीमांत किसानों को ₹5,000 तक मुफ्त/रियायती कृषि उपकरण।",amount:"₹5,000 तक सब्सिडी",eligibility:"महाराष्ट्र लघु/सीमांत किसान",apply:"mahaagri.gov.in",tags:["उपकरण","केवल MH"],details:"स्प्रेयर, हंसिया, कुदाल, बीज ड्रिल।",contact:"जिला कृषि कार्यालय MH"}
];
const SCHEMES_TE = [
  {id:1,name:"PM-KISAN",type:"central",cat:"subsidy",emoji:"💰",desc:"అర్హత ఉన్న అన్ని భూమి యజమాని రైతు కుటుంబాలకు ₹2,000 చొప్పున మూడు సమాన వాయిదాలలో సంవత్సరానికి ₹6,000 ప్రత్యక్ష ఆదాయ మద్దతు.",amount:"₹6,000/సంవత్సరం",eligibility:"అన్ని భూమి యజమాని రైతు కుటుంబాలు",apply:"pmkisan.gov.in",tags:["ఆదాయ మద్దతు","DBT"],details:"2019లో ప్రారంభించబడింది. 11 కోట్లకు పైగా రైతులు నమోదయ్యారు. ఆధార్ + బ్యాంక్ ఖాతా + భూమి రికార్డులు అవసరం.",contact:"హెల్ప్‌లైన్: 155261"},
  {id:2,name:"PM పంట బీమా యోజన",type:"central",cat:"insurance",emoji:"🛡️",desc:"విత్తడానికి ముందు నుండి కోత తర్వాత వరకు సహజ విపత్తులు, తెగుళ్ళు మరియు వ్యాధుల వల్ల పంట నష్టానికి సమగ్ర బీమా.",amount:"ప్రీమియం: పంట విలువలో 1.5–5%",eligibility:"నిర్ధారిత పంటలు కలిగిన అన్ని రైతులు",apply:"pmfby.gov.in",tags:["పంట బీమా","విపత్తు సహాయం"],details:"రైతు రబీకి 1.5%, ఖరీఫ్‌కి 2%, వాణిజ్య పంటలకు 5% ప్రీమియం చెల్లిస్తారు.",contact:"హెల్ప్‌లైన్: 14447"},
  {id:3,name:"కిసాన్ క్రెడిట్ కార్డ్ (KCC)",type:"central",cat:"loan",emoji:"💳",desc:"4% వడ్డీ రేటుతో విత్తనాలు, ఎరువులు, వ్యవసాయ పరికరాలకు సౌకర్యవంతమైన తిరుగు క్రెడిట్.",amount:"₹3 లక్షల వరకు @ 4%",eligibility:"అన్ని రైతులు, కౌలు రైతులు",apply:"ఏదైనా జాతీయ బ్యాంక్",tags:["స్వల్పకాలిక రుణం","4% వడ్డీ"],details:"2% వడ్డీ రాయితీ + 3% సకాలంలో చెల్లింపు ప్రోత్సాహం = 4% వాస్తవ వడ్డీ.",contact:"సమీప బ్యాంక్ శాఖ"},
  {id:4,name:"PM కృషి సించాయి యోజన",type:"central",cat:"subsidy",emoji:"💧",desc:"డ్రిప్ మరియు స్ప్రింక్లర్ వ్యవస్థలకు మైక్రో ఇరిగేషన్ సబ్సిడీ — చిన్న/సన్నకారు రైతులకు 55%.",amount:"55% వ్యయ సబ్సిడీ",eligibility:"సొంత/లీజు భూమి ఉన్న రైతులు",apply:"pmksy.gov.in",tags:["నీటిపారుదల","నీటి ఆదా"],details:"హర్ ఖేత్ కో పానీ. డ్రిప్ ద్వారా 40–50% నీటి ఆదా.",contact:"రాష్ట్ర వ్యవసాయ శాఖ"},
  {id:5,name:"నేల ఆరోగ్య కార్డు",type:"central",cat:"subsidy",emoji:"🧪",desc:"ప్రతి 2 సంవత్సరాలకు ఉచిత మట్టి పరీక్ష మరియు వ్యక్తిగతీకరించిన పోషక నిర్వహణ సలహా.",amount:"ఉచిత మట్టి పరీక్ష",eligibility:"అన్ని రైతులు",apply:"soilhealth.dac.gov.in",tags:["మట్టి పరీక్ష","ఉచిత సేవ"],details:"24 కోట్ల ఆరోగ్య కార్డులు జారీ. ఇన్‌పుట్ వ్యయం 15–20% తగ్గించవచ్చు.",contact:"రాష్ట్ర వ్యవసాయ శాఖ"},
  {id:6,name:"e-NAM ఆన్‌లైన్ మండి",type:"central",cat:"subsidy",emoji:"🖥️",desc:"పారదర్శక మరియు మెరుగైన ధర సాధించడానికి రైతులను నేరుగా కొనుగోలుదారులకు అనుసంధానించే జాతీయ ఆన్‌లైన్ వ్యవసాయ మార్కెట్.",amount:"మెరుగైన ధర సాధన",eligibility:"నమోదు చేసుకున్న అన్ని రైతులు",apply:"enam.gov.in",tags:["మార్కెట్ యాక్సెస్","మెరుగైన ధర"],details:"23 రాష్ట్రాల్లో 1,361 మండులు. దళారీలు లేకుండా.",contact:"టోల్-ఫ్రీ: 1800-270-0224"},
  {id:7,name:"రైతు బంధు (తెలంగాణ)",type:"state",cat:"subsidy",emoji:"🌾",desc:"తెలంగాణ ప్రముఖ వ్యవసాయ పెట్టుబడి మద్దతు పథకం — అన్ని భూమి యజమాని రైతులకు ఎకరానికి సీజన్‌కు ₹5,000.",amount:"₹10,000/ఎకరా/సంవత్సరం",eligibility:"తెలంగాణ భూమి యజమాని రైతులు",apply:"rythubandhu.telangana.gov.in",tags:["పెట్టుబడి మద్దతు","TS మాత్రమే"],details:"2018లో ప్రారంభించబడింది. 62 లక్షల రైతులు లబ్ధి పొందారు.",contact:"రైతు కాల్ సెంటర్: 1800-599-9970"},
  {id:8,name:"YSR రైతు భరోసా (AP)",type:"state",cat:"subsidy",emoji:"🏛️",desc:"ఆంధ్రప్రదేశ్‌లో రైతులకు మరియు నమోదు చేసుకున్న కౌలు రైతులకు పెట్టుబడి మద్దతు — ₹13,500/సంవత్సరం/గృహం.",amount:"₹13,500/గృహం/సంవత్సరం",eligibility:"AP రైతులు + కౌలు రైతులు",apply:"ysrrythubharosa.ap.gov.in",tags:["పెట్టుబడి మద్దతు","AP మాత్రమే"],details:"₹7,500 రాష్ట్రం + ₹6,000 PM-KISAN కలిపి.",contact:"1902"},
  {id:9,name:"NABARD కిసాన్ రుణం",type:"central",cat:"loan",emoji:"🏦",desc:"వ్యవసాయ మౌలిక సదుపాయాల కోసం సహకార మరియు గ్రామీణ బ్యాంకుల ద్వారా దీర్ఘకాలిక అభివృద్ధి రుణాలు.",amount:"₹50,000 – ₹10 లక్షలు",eligibility:"ప్రగతిశీల & సన్నకారు రైతులు",apply:"nabard.org",tags:["దీర్ఘకాలిక రుణం","మౌలిక సదుపాయాలు"],details:"3–15 సంవత్సరాల చెల్లింపు.",contact:"NABARD: 022-26539895"},
  {id:10,name:"PM కిసాన్ మాన్‌ధన్",type:"central",cat:"insurance",emoji:"👴",desc:"చిన్న మరియు సన్నకారు రైతులకు పెన్షన్ పథకం — 60 సంవత్సరాల తర్వాత నెలకు ₹3,000 హమీ పెన్షన్.",amount:"₹3,000/నెల పెన్షన్",eligibility:"18–40 సంవత్సరాలు, <2ha భూమి",apply:"pmkmy.gov.in",tags:["పెన్షన్","వృద్ధాప్య మద్దతు"],details:"రైతు నెలకు ₹55–₹200 జమ చేస్తారు.",contact:"LIC: 022-67819281"},
  {id:11,name:"వ్యవసాయ మౌలిక సదుపాయాల నిధి",type:"central",cat:"loan",emoji:"🏗️",desc:"కోల్డ్ స్టోరేజీ, ప్రాసెసింగ్ యూనిట్లకు 3% వడ్డీ రాయితీ.",amount:"3% వడ్డీ రాయితీ",eligibility:"రైతు సహకారాలు, FPOలు, SHGలు",apply:"agriinfra.dac.gov.in",tags:["మౌలిక సదుపాయాలు","కోత తర్వాత"],details:"FPOలకు ₹2 కోట్ల వరకు హమీ లేకుండా.",contact:"AIF: 1800-180-1551"},
  {id:12,name:"PM సూక్ష్మ ఆహార ప్రాసెసింగ్",type:"central",cat:"subsidy",emoji:"🏭",desc:"సూక్ష్మ ఆహార ప్రాసెసింగ్ సంస్థలకు 35% మూలధన సబ్సిడీ.",amount:"35% సబ్సిడీ (గరిష్టం ₹10L)",eligibility:"వ్యక్తిగత సూక్ష్మ సంస్థలు",apply:"mofpi.gov.in",tags:["వ్యవసాయ ప్రాసెసింగ్","సబ్సిడీ"],details:"ఒక జిల్లా ఒక ఉత్పత్తి విధానం.",contact:"MoFPI: 011-26406557"},
  {id:13,name:"పరంపరాగత కృషి వికాస్",type:"central",cat:"subsidy",emoji:"🌿",desc:"3 సంవత్సరాలలో హెక్టారుకు ₹50,000తో సేంద్రీయ వ్యవసాయ ప్రోత్సాహం.",amount:"₹50,000/ha 3 సంవత్సరాలలో",eligibility:"సేంద్రీయ వ్యవసాయ సమూహ గ్రూపులు",apply:"pgsindia.net",tags:["సేంద్రీయ వ్యవసాయం","ధృవీకరణ"],details:"50 ఎకరాల 50 రైతుల క్లస్టర్.",contact:"రాష్ట్ర వ్యవసాయ శాఖ"},
  {id:14,name:"కిసాన్ సువిధ అప్లికేషన్",type:"central",cat:"subsidy",emoji:"📱",desc:"వాతావరణ సూచనలు, మార్కెట్ ధరలు, ఎరువుల డీలర్లు అందించే ఉచిత ప్రభుత్వ మొబైల్ అప్లికేషన్.",amount:"ఉచిత డిజిటల్ సేవ",eligibility:"అన్ని రైతులు",apply:"Play Store / App Store",tags:["డిజిటల్","సలహా"],details:"7 రోజుల వాతావరణ సూచన. 3,000+ మండుల ధరలు.",contact:"కిసాన్ సువిధ అప్ డౌన్‌లోడ్ చేయండి"},
  {id:15,name:"రాష్ట్రీయ కృషి వికాస్ యోజన",type:"central",cat:"subsidy",emoji:"📊",desc:"రాష్ట్ర-నిర్దిష్ట వ్యవసాయ అభివృద్ధి కార్యక్రమాల కోసం సమగ్ర నిధి.",amount:"ప్రాజెక్ట్ ఆధారిత",eligibility:"రాష్ట్ర ప్రభుత్వాలు మరియు FPOలు",apply:"rkvy.nic.in",tags:["అభివృద్ధి నిధి","శిక్షణ"],details:"రాష్ట్రాలు తమ స్వంత ప్రాజెక్టులు రూపొందిస్తాయి.",contact:"రాష్ట్ర వ్యవసాయ శాఖ"},
  {id:16,name:"ఉచిత విత్తన పంపిణీ (కేరళ)",type:"state",cat:"subsidy",emoji:"🌱",desc:"కేరళ ప్రభుత్వం ప్రతి సీజన్‌లో నమోదు చేసుకున్న రైతులకు ఉచిత ధృవీకరించిన విత్తనాలు.",amount:"ఉచిత ధృవీకరించిన విత్తనాలు",eligibility:"కేరళ నమోదు రైతులు",apply:"keralafarmer.gov.in",tags:["విత్తన సరఫరా","KL మాత్రమే"],details:"HYV వరి విత్తనాలు, కూరగాయల విత్తన కిట్‌లు ఉచితంగా.",contact:"కృషిభవన్ / పంచాయతీ"},
  {id:17,name:"వ్యవసాయ పరికరాల సబ్సిడీ (MH)",type:"state",cat:"subsidy",emoji:"🔧",desc:"మహారాష్ట్ర పథకం చిన్న మరియు సన్నకారు రైతులకు ₹5,000 వరకు ఉచిత/రాయితీ వ్యవసాయ పరికరాలు.",amount:"₹5,000 వరకు సబ్సిడీ",eligibility:"మహారాష్ట్ర చిన్న/సన్నకారు రైతులు",apply:"mahaagri.gov.in",tags:["పరికరాలు","MH మాత్రమే"],details:"స్ప్రేయర్లు, కొడవళ్ళు, పార లు.",contact:"జిల్లా వ్యవసాయ కార్యాలయం MH"}
];
function getSchemesDB() {
  if (currentLang === 'hi') return SCHEMES_HI;
  if (currentLang === 'te') return SCHEMES_TE;
  return SCHEMES;
}

// =================== CHARTS ===================
let charts={};
function updateDashboard(){
  const s=document.getElementById('state-select').value;
  const d=CROPS[s];
  const all=[...d.major,...d.minor];
  const colors=['#2d7a4f','#4caf78','#f5c842','#e8981d','#8b5e3c','#1a4d2e','#6ab04c','#badc58','#f9ca24','#e55039','#2980b9','#8e44ad'];
  const avg=Math.round(d.profits.reduce((a,b)=>a+b,0)/d.profits.length/1000);
  document.getElementById('kpi-row').innerHTML=`
    <div class="kpi-card"><div class="kpi-num">₹${avg}K</div><div class="kpi-label">${t('kpi-label-1')}</div></div>
    <div class="kpi-card" style="border-color:var(--gold)"><div class="kpi-num" style="color:var(--amber)">${d.major.length}</div><div class="kpi-label">${t('kpi-label-2')}</div></div>
    <div class="kpi-card" style="border-color:#e55039"><div class="kpi-num" style="color:#e55039">${d.minor.length}</div><div class="kpi-label">${t('kpi-label-3')}</div></div>`;
  document.getElementById('dash-grid').innerHTML=`
    <div class="chart-card"><h3>${t('chart-title-1')}</h3><canvas id="barC" height="240"></canvas></div>
    <div class="chart-card"><h3>${t('chart-title-2')}</h3><canvas id="pieC" height="240"></canvas></div>
    <div class="chart-card" style="grid-column:span 2"><h3>${t('chart-title-3')}</h3><canvas id="lineC" height="150"></canvas></div>`;
  setTimeout(()=>{
    ['bar','pie','line'].forEach(k=>{if(charts[k])charts[k].destroy();});
    charts.bar=new Chart(document.getElementById('barC'),{type:'bar',data:{labels:d.major,datasets:[{label:t('kpi-label-1'),data:d.profits.slice(0,d.major.length),backgroundColor:colors,borderRadius:8,borderSkipped:false}]},options:{responsive:true,plugins:{legend:{display:false}},animation:{duration:1200,easing:'easeOutBounce'},scales:{y:{beginAtZero:true,ticks:{callback:v=>'₹'+v.toLocaleString()}}}}});
    charts.pie=new Chart(document.getElementById('pieC'),{type:'doughnut',data:{labels:[t('kpi-label-2'),t('kpi-label-3')],datasets:[{data:[d.major.length,d.minor.length],backgroundColor:['#2d7a4f','#f5c842'],borderWidth:0,hoverOffset:10}]},options:{responsive:true,cutout:'65%',animation:{animateRotate:true,duration:1500},plugins:{legend:{position:'bottom'}}}});
    charts.line=new Chart(document.getElementById('lineC'),{type:'line',data:{labels:all,datasets:[{label:t('kpi-label-1'),data:d.profits,borderColor:'#2d7a4f',backgroundColor:'rgba(45,122,79,.1)',borderWidth:3,fill:true,tension:.4,pointBackgroundColor:'#f5c842',pointRadius:5}]},options:{responsive:true,animation:{duration:1500},scales:{y:{beginAtZero:true,ticks:{callback:v=>'₹'+v.toLocaleString()}}},plugins:{legend:{display:false}}}});
  },100);
}

// =================== BUDGET ===================
function initBudget(){
  const stateKeys=Object.keys(CROPS);
  document.getElementById('budget-tabs').innerHTML=stateKeys.map((k,i)=>`<button class="state-tab${i===0?' active':''}" onclick="loadBudgetCrops('${k}',this)">${getStateName(k)}</button>`).join('');
  loadBudgetCrops('maharashtra',document.querySelector('.state-tab'));
}
function loadBudgetCrops(state,btn){
  document.querySelectorAll('.state-tab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const d=CROPS[state];
  const all=[...d.major.map(c=>({n:c,tp:'major'})),...d.minor.map(c=>({n:c,tp:'minor'}))];
  document.getElementById('budget-crops').innerHTML=all.map(c=>`<div class="crop-card" onclick="showBudget('${c.n}')"><span class="crop-emoji">${EMOJI[c.n]||'🌾'}</span><div class="crop-name">${t('crop-'+c.n)||c.n}</div><span class="crop-badge ${c.tp}">${c.tp==='major'?t('major-badge'):t('minor-badge')}</span></div>`).join('');
}
function showBudget(name){
  const db=getBudgetDB();
  const b=db[name]||BUDGET_DB[name]||{duration:"90–120 days",total:"₹30,000–₹48,000 / acre",steps:[{n:"Land Preparation",d:"Plowing, leveling, bed formation as per crop requirement.",c:"₹2,500–₹4,000"},{n:"Seeds / Planting Material",d:"Certified quality seeds or seedlings from trusted source.",c:"₹2,000–₹5,000"},{n:"Fertilizers (Basal + Top Dress)",d:"NPK as per soil test. Split nitrogen application.",c:"₹5,000–₹9,000"},{n:"Irrigation",d:"Canal / drip / pump irrigation across growth stages.",c:"₹4,000–₹8,000"},{n:"Plant Protection",d:"Herbicides, fungicides, insecticides as required.",c:"₹3,000–₹6,000"},{n:"Labor",d:"Planting, weeding, inter-culture, harvesting labor.",c:"₹6,000–₹10,000"},{n:"Harvesting & Processing",d:"Machine/manual harvest, threshing, grading.",c:"₹4,000–₹7,000"},{n:"Transport & Marketing",d:"Bags, transport, market/mandi fees.",c:"₹2,000–₹4,000"}]};
  document.getElementById('budget-modal-body').innerHTML=`
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:22px">
      <span style="font-size:56px">${EMOJI[name]||'🌾'}</span>
      <div><h2 style="font-family:'Playfair Display',serif;color:var(--green-dark);font-size:26px">${t('crop-'+name)||name}</h2>
      <p style="color:#888;font-size:13px">${t('budget-duration-label')} ${b.duration}</p></div>
    </div>
    <h3 style="color:var(--green-dark);margin-bottom:14px;font-size:16px">${t('budget-step-heading')}</h3>
    ${b.steps.map((s,i)=>`<div class="budget-step" style="animation-delay:${i*.06}s">
      <div class="step-num">${i+1}</div>
      <div class="step-info"><h4>${s.n}</h4><p>${s.d}</p><div class="step-cost">💰 ${s.c}</div></div>
    </div>`).join('')}
    <div class="budget-total"><span>${t('budget-total-label')}</span><span>${b.total}</span></div>
    <p style="text-align:center;font-size:11px;color:#aaa;margin-top:10px">${t('budget-note')}</p>`;
  document.getElementById('budget-modal').classList.add('open');
}

// =================== CROP STAGES ===================
function initStages(){renderStagesCrops();}
function renderStagesCrops(){
  const search=document.getElementById('stages-search').value.toLowerCase();
  const state=document.getElementById('stages-state').value;
  let crops=[];
  Object.entries(CROPS).forEach(([k,v])=>{
    if(state==='all'||state===k)[...v.major,...v.minor].forEach(c=>{if(!crops.find(x=>x===c))crops.push(c);});
  });
  if(search)crops=crops.filter(c=>c.toLowerCase().includes(search));
  document.getElementById('stages-grid').innerHTML=crops.map(c=>`
    <div class="stage-crop-btn" onclick="showStages('${c}')">
      <div style="font-size:38px;margin-bottom:8px">${EMOJI[c]||'🌾'}</div>
      <div style="font-weight:800;color:var(--green-dark);font-size:13px">${t('crop-'+c)||c}</div>
      <div style="font-size:11px;color:#aaa;margin-top:3px">${t('stages-view')}</div>
    </div>`).join('');
}

function getGenericStages() {
  if (currentLang === 'hi') {
    return [
      {s:"भूमि तैयारी",d:"मिट्टी की जांच करें, खेत तैयार करें और फसल के अनुसार उचित जैविक खाद डालें।",t:"बुआई से पहले मिट्टी की नमी और जल निकासी की जांच करें।"},
      {s:"बुआई / रोपाई",d:"क्षेत्र और मौसम के अनुसार प्रमाणित बीज तथा सही दूरी और गहराई का उपयोग करें।",t:"स्वस्थ और प्रमाणित बीज चुनें।"},
      {s:"अंकुरण व शुरुआती वृद्धि",d:"नमी देखें, खाली जगह भरें और शुरुआती कीट या रोग के लक्षणों की निगरानी करें।",t:"इस अवस्था में पानी की कमी या अधिकता से बचें।"},
      {s:"वानस्पतिक वृद्धि",d:"फसल की जरूरत के अनुसार खाद दें, सिंचाई करें और खरपतवार नियंत्रण रखें।",t:"पत्तियों का रंग और पौधे की वृद्धि नियमित रूप से देखें।"},
      {s:"फूल / प्रजनन अवस्था",d:"पानी और पोषक तत्वों की कमी न होने दें। फूलों और शुरुआती फल या दानों की निगरानी करें।",t:"फूल आने के समय तनाव से बचाना उपज के लिए महत्वपूर्ण है।"},
      {s:"फल / दाना भरना",d:"फसल की जरूरत के अनुसार सिंचाई और पोषण जारी रखें तथा कीट और रोग की निगरानी करें।",t:"कटाई के नजदीक अनावश्यक सिंचाई और रसायनों से बचें।"},
      {s:"पकना व कटाई",d:"सही परिपक्वता पर कटाई करें, उपज को अच्छी तरह सुखाएं और सुरक्षित स्थान पर रखें।",t:"समय पर कटाई से खेत में होने वाला नुकसान कम होता है।"}
    ];
  }
  if (currentLang === 'te') {
    return [
      {s:"భూమి సిద్ధం",d:"నేల పరీక్ష చేయండి, పొలాన్ని సిద్ధం చేయండి మరియు పంటకు అనుగుణంగా సేంద్రియ ఎరువు వేయండి.",t:"విత్తే ముందు నేల తేమ మరియు నీటి పారుదల సరిగా ఉందో చూడండి."},
      {s:"విత్తడం / నాటడం",d:"ప్రాంతం మరియు కాలానికి అనుగుణంగా ధృవీకరించిన విత్తనాలు, సరైన దూరం మరియు లోతు ఉపయోగించండి.",t:"ఆరోగ్యకరమైన ధృవీకరించిన విత్తనాలను ఎంచుకోండి."},
      {s:"మొలక & ప్రారంభ పెరుగుదల",d:"తేమను పరిశీలించండి, ఖాళీలను పూరించండి మరియు ప్రారంభ తెగుళ్లు లేదా వ్యాధి లక్షణాలను గమనించండి.",t:"ఈ దశలో నీటి కొరత లేదా అధిక నీటిని నివారించండి."},
      {s:"వృక్ష పెరుగుదల దశ",d:"పంట అవసరానికి అనుగుణంగా ఎరువులు మరియు నీటిపారుదల ఇవ్వండి, కలుపు నియంత్రణ చేయండి.",t:"ఆకుల రంగు మరియు మొక్కల పెరుగుదలను క్రమం తప్పకుండా పరిశీలించండి."},
      {s:"పూత / ప్రజనన దశ",d:"నీరు మరియు పోషకాల కొరత రాకుండా చూడండి. పూత మరియు ప్రారంభ కాయలు లేదా గింజలను గమనించండి.",t:"పూత సమయంలో ఒత్తిడిని నివారించడం దిగుబడికి చాలా ముఖ్యం."},
      {s:"కాయ / గింజ నిండే దశ",d:"పంట అవసరానికి అనుగుణంగా నీటిపారుదల మరియు పోషణ కొనసాగించండి. తెగుళ్లు మరియు వ్యాధులను గమనించండి.",t:"కోతకు దగ్గరగా అవసరం లేని నీరు మరియు రసాయన పిచికారీలను నివారించండి."},
      {s:"పక్వత & కోత",d:"సరైన పక్వత వచ్చినప్పుడు కోత చేయండి, పంటను బాగా ఆరబెట్టి సురక్షితంగా నిల్వ చేయండి.",t:"సమయానికి కోత చేయడం వల్ల పొలంలో పంట నష్టం తగ్గుతుంది."}
    ];
  }
  return [
    {s:"Land Preparation",d:"Test the soil, prepare the field, and apply suitable organic matter according to the crop.",t:"Check soil moisture and drainage before sowing."},
    {s:"Sowing / Planting",d:"Use certified seed and the recommended spacing and depth for your region and season.",t:"Choose healthy, certified planting material."},
    {s:"Germination & Early Growth",d:"Monitor moisture, fill gaps, and watch for early pest or disease symptoms.",t:"Avoid both water stress and excess water at this stage."},
    {s:"Vegetative Growth",d:"Apply nutrients and irrigation according to crop needs and maintain weed control.",t:"Regularly check leaf colour and plant growth."},
    {s:"Flowering / Reproductive Stage",d:"Prevent water and nutrient stress and monitor flowers and early fruits or grains.",t:"Avoid stress during flowering because it is important for yield."},
    {s:"Fruit / Grain Filling",d:"Continue irrigation and nutrition as needed and monitor pests and diseases.",t:"Avoid unnecessary irrigation and chemical sprays close to harvest."},
    {s:"Maturity & Harvest",d:"Harvest at the correct maturity, dry the produce properly, and store it safely.",t:"Timely harvest reduces field losses."}
  ];
}

function showStages(name){
  currentStageCrop = name;
  const stagesDbLocal=getStagesDB();
  const stages=stagesDbLocal[name] || STAGES_DB[name] || getGenericStages();
  const stageLabel = t('stages-stage-label');
  const tipLabel = t('stages-tip-label');
  const reminders=[{time:"6:00 AM",task:`${t('crop-'+name)||name} — ${currentLang==='hi'?'सुबह सिंचाई जांच':currentLang==='te'?'తెల్లవారు సేద్యం తనిఖీ':'Morning irrigation check'}`},{time:"8:00 AM",task:currentLang==='hi'?'पत्तियों में कीट/रोग की जांच':currentLang==='te'?'ఆకుల్లో తెగులు లక్షణాలు తనిఖీ':'Inspect leaves for pest/disease symptoms'},{time:"4:00 PM",task:currentLang==='hi'?'शाम की सिंचाई / ड्रिप जांच':currentLang==='te'?'సాయంత్రం నీరు / డ్రిప్ తనిఖీ':'Evening watering / drip system check'},{time:"6:30 PM",task:currentLang==='hi'?'फसल वृद्धि दर्ज करें और इनपुट लगाएं':currentLang==='te'?'పంట వృద్ధిని నమోదు చేయండి':'Record crop growth and apply scheduled inputs'}];
  document.getElementById('stages-modal-body').innerHTML=`
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:22px">
      <span style="font-size:56px">${EMOJI[name]||'🌾'}</span>
      <div><h2 style="font-family:'Playfair Display',serif;color:var(--green-dark);font-size:26px">${t('crop-'+name)||name}</h2>
      <p style="color:#888;font-size:13px">${t('stages-modal-sub')}</p></div>
    </div>
    <div class="timeline">
      ${stages.map((s,i)=>`<div class="t-item" style="animation-delay:${i*.07}s">
        <h4>${stageLabel} ${i+1}: ${s.s}</h4><p>${s.d}</p>
        <div class="t-tip">${tipLabel} ${s.t}</div>
      </div>`).join('')}
    </div>
    <div class="t-reminder">${t('stages-reminder')}</div>
    <div class="notif-sched">
      <h4>${t('stages-notif-heading')}</h4>
      ${reminders.map(r=>`<div class="notif-item"><span class="notif-time">${r.time}</span><span>${r.task}</span></div>`).join('')}
    </div>`;
  document.getElementById('stages-modal').classList.add('open');
}


// =================== DISEASE DETECTION ===================

function initDisease() {
  const db = getDiseasesDB();

  document.getElementById('sample-diseases').innerHTML = db.map(d => `
    <div class="sample-disease-btn"
         onclick="runSampleDiseaseScan('${d.id}')">
      <span class="s-emoji">${d.emoji}</span>
      <div class="s-name">${d.name}</div>
      <div style="font-size:11px;color:#aaa;margin-top:2px">
        ${d.crop}
      </div>
    </div>
  `).join('');
}

function switchDTab(btn, contentId) {
  const parent = btn.closest('.disease-info-tabs');

  parent.querySelectorAll('.d-tab').forEach(tab =>
    tab.classList.remove('active')
  );

  btn.classList.add('active');

  const result = document.getElementById('disease-result');

  result.querySelectorAll('.d-tab-content').forEach(content =>
    content.classList.remove('active')
  );

  document.getElementById(contentId).classList.add('active');
}

// =================== SCHEMES ===================
function initSchemes(){
  const db=getSchemesDB();
  document.getElementById('scheme-stats').innerHTML=`
    <div class="sstat-card"><div class="sstat-num">${db.length}</div><div class="sstat-label">${t('sstat-label-1')}</div></div>
    <div class="sstat-card"><div class="sstat-num">${db.filter(s=>s.type==='central').length}</div><div class="sstat-label">${t('sstat-label-2')}</div></div>
    <div class="sstat-card"><div class="sstat-num">${db.filter(s=>s.type==='state').length}</div><div class="sstat-label">${t('sstat-label-3')}</div></div>
    <div class="sstat-card"><div class="sstat-num">${db.filter(s=>s.cat==='loan').length}</div><div class="sstat-label">${t('sstat-label-4')}</div></div>`;
  renderSchemes('all');
}
function filterSchemes(type,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderSchemes(type);
}
function renderSchemes(type){
  const db=getSchemesDB();
  let filtered=db;
  if(type==='central')filtered=db.filter(s=>s.type==='central');
  else if(type==='state')filtered=db.filter(s=>s.type==='state');
  else if(type==='loan')filtered=db.filter(s=>s.cat==='loan');
  else if(type==='subsidy')filtered=db.filter(s=>s.cat==='subsidy');
  else if(type==='insurance')filtered=db.filter(s=>s.cat==='insurance');
  document.getElementById('schemes-grid').innerHTML=filtered.map(s=>`
    <div class="scheme-card">
      <span class="s-badge s-${s.type==='central'?'central':s.cat}">${s.type==='central'?t('scheme-central-badge'):t('scheme-state-badge')}</span>
      <div style="font-size:30px;margin-bottom:8px">${s.emoji}</div>
      <div class="scheme-name">${s.name}</div>
      <div class="scheme-desc">${s.desc}</div>
      <div class="scheme-meta">
        <div class="scheme-meta-item"><span class="m-label">${t('scheme-benefit')}</span><span class="m-val">${s.amount}</span></div>
        <div class="scheme-meta-item"><span class="m-label">${t('scheme-who')}</span><span class="m-val">${s.eligibility}</span></div>
      </div>
      <div class="scheme-tags">${s.tags.map(tg=>`<span class="scheme-tag">${tg}</span>`).join('')}</div>
      <button class="apply-btn" onclick="showSchemeDetail(${s.id})">${t('scheme-apply-btn')}</button>
    </div>`).join('');
}
function showSchemeDetail(id){
  const db=getSchemesDB();
  const s=db.find(x=>x.id===id)||SCHEMES.find(x=>x.id===id);
  document.getElementById('scheme-modal-body').innerHTML=`
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:22px">
      <span style="font-size:52px">${s.emoji}</span>
      <div><h2 style="font-family:'Playfair Display',serif;color:var(--green-dark);font-size:26px">${s.name}</h2>
      <span class="s-badge s-${s.type==='central'?'central':s.cat}">${s.type==='central'?t('scheme-central-badge'):t('scheme-state-badge')}</span></div>
    </div>
    <div style="background:var(--cream);border-radius:12px;padding:18px;margin-bottom:18px">
      <h4 style="color:var(--green-dark);margin-bottom:10px">📋 ${t('scheme-details-heading')}</h4>
      <p style="font-size:13px;line-height:1.7;color:#444">${s.details}</p>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
      <div style="background:#e8f5e9;padding:14px;border-radius:10px"><div style="font-size:11px;color:#666;margin-bottom:4px">${t('scheme-benefit').toUpperCase()}</div><div style="font-weight:800;color:var(--green-dark)">${s.amount}</div></div>
      <div style="background:#e3f2fd;padding:14px;border-radius:10px"><div style="font-size:11px;color:#666;margin-bottom:4px">${t('scheme-who').toUpperCase()}</div><div style="font-weight:800;color:#1565c0">${s.eligibility}</div></div>
    </div>
    <div style="background:#fff8e1;border-radius:10px;padding:14px;margin-bottom:16px;font-size:13px">
      <strong>${t('scheme-contact')}</strong> ${s.contact}
    </div>
    <a href="https://${s.apply}" target="_blank" style="display:block">
      <button class="apply-btn">🔗 ${t('scheme-apply-at')} ${s.apply} →</button>
    </a>`;
  document.getElementById('scheme-modal').classList.add('open');
}

// =================== CHATBOT ===================
let chatLang = 'en';
let chatOpen = false;
let chatHistory = [];

function buildContextSnapshot() {
  return `AgroSmart AI Platform — 6 Indian states, 60+ crops tracked.`;
}

const LANG_CONFIG = {
  en: {
    systemSuffix: 'Always respond in English.',
    placeholder: 'Ask anything about farming...',
    welcome: `👋 <strong>Namaste!</strong> I'm <strong>AgroBot AI</strong> — powered by Claude AI.<br><br>Ask me about crops, profits, diseases, schemes, fertilizers, and more! 🌾`,
    suggestions: ['Rice profit in Telangana','Best crop in Kerala','Cotton vs wheat','Sugarcane diseases','PM-KISAN scheme','Drip irrigation benefits','Black soil crops'],
    clearMsg: '👋 Chat cleared! Ask me any farming question.',
    errorMsg: '⚠️ Connection issue. Please check your internet and try again.',
  },
  hi: {
    systemSuffix: 'हमेशा हिंदी में जवाब दें। साफ, सरल हिंदी इस्तेमाल करें।',
    placeholder: 'खेती के बारे में कुछ भी पूछें...',
    welcome: `👋 <strong>नमस्ते!</strong> मैं <strong>AgroBot AI</strong> हूँ।<br><br>फसल, मुनाफा, रोग, योजनाएं, खाद — कुछ भी पूछें! 🌾`,
    suggestions: ['तेलंगाना में धान का मुनाफा','महाराष्ट्र की बेस्ट फसल','गेहूं की बीमारियां','PM-KISAN योजना','काली मिट्टी में कौन सी फसल','ड्रिप सिंचाई के फायदे'],
    clearMsg: '👋 चैट साफ हो गई! कृषि से जुड़ा कोई भी सवाल पूछें।',
    errorMsg: '⚠️ कनेक्शन में समस्या है। कृपया इंटरनेट जाँचें और दोबारा कोशिश करें।',
  },
  te: {
    systemSuffix: 'ఎల్లప్పుడూ తెలుగులో సమాధానం ఇవ్వండి. సరళమైన తెలుగు వాడండి.',
    placeholder: 'వ్యవసాయం గురించి ఏదైనా అడగండి...',
    welcome: `👋 <strong>నమస్తే!</strong> నేను <strong>AgroBot AI</strong>.<br><br>పంటలు, లాభాలు, వ్యాధులు, పథకాలు — ఏదైనా అడగండి! 🌾`,
    suggestions: ['తెలంగాణలో వరి లాభం','కేరళలో మంచి పంట','పత్తి వ్యాధులు','రైతు బంధు పథకం','నల్ల మట్టి పంటలు','మిరప సాగు చిట్కాలు'],
    clearMsg: '👋 చాట్ క్లియర్ అయింది! వ్యవసాయం గురించి ఏదైనా అడగండి.',
    errorMsg: '⚠️ కనెక్షన్ సమస్య. ఇంటర్నెట్ తనిఖీ చేసి మళ్ళీ ప్రయత్నించండి.',
  }
};

function setChatLang(lang, btn) {
  chatLang = lang;
  document.querySelectorAll('.clang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cfg = LANG_CONFIG[lang];
  document.getElementById('chat-input').placeholder = cfg.placeholder;
  renderSuggestions(lang);
}

function renderSuggestions(lang) {
  const cfg = LANG_CONFIG[lang || chatLang];
  document.getElementById('chat-sugg').innerHTML =
    cfg.suggestions.map(s => `<button class="sugg-btn" onclick="quickMsg('${s}')">${s}</button>`).join('');
}

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatbot-window').classList.toggle('open', chatOpen);
  if (chatOpen) {
    document.getElementById('chat-notif').style.display = 'none';
    const msgs = document.getElementById('chat-messages');
    if (!msgs.innerHTML.trim()) initChatWelcome();
  }
}

function initChatWelcome() {
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = `<div class="chat-msg bot">${LANG_CONFIG[chatLang].welcome}</div>`;
  renderSuggestions(chatLang);
}

function clearChat() {
  chatHistory = [];
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = `<div class="chat-msg bot">${LANG_CONFIG[chatLang].clearMsg}</div>`;
  renderSuggestions(chatLang);
}

function quickMsg(text) {
  document.getElementById('chat-input').value = text;
  sendChat();
}

// Detect language from message content
function detectMsgLang(msg) {
  // 1. Actual Telugu script characters typed
  if (/[\u0C00-\u0C7F]/.test(msg)) return 'te';
  // 2. Actual Hindi/Devanagari script characters typed
  if (/[\u0900-\u097F]/.test(msg)) return 'hi';

  const lc = msg.toLowerCase();

  // 3. Word "telugu" or "hindi" appears ANYWHERE in the message (most common case)
  //    e.g. "sugarcane diseases telugu", "rice in telugu", "telugu lo cheppu"
  if (lc.includes('telugu')) return 'te';
  if (lc.includes('hindi')) return 'hi';

  // 4. Telugu farming keywords typed in English romanization
  if (/\b(vari|panta|pantalu|raitu|senaga|cheru|vanakaya|wari|patthi|cheruku|pellapu|nuvvulu|minapappu)\b/.test(lc)) return 'te';

  // 5. Hindi farming keywords typed in English romanization
  if (/\b(gehu|ganna|dhan\b|kapas|makka|sarson|chawal|khet\b|kheti|pani\b|khad\b|rog\b|beej\b|fasal|faslon|arhar|bajre|mitti)\b/.test(lc)) return 'hi';

  // 6. Fall back to the currently selected chat/UI language
  return chatLang;
}

async function sendChat() {
  const inp = document.getElementById('chat-input');
  const msg = inp.value.trim();
  if (!msg) return;
  const msgLang = detectMsgLang(msg);
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  inp.value = '';
  const typingId = 'typing_' + Date.now();
  msgs.innerHTML += `<div class="chat-typing" id="${typingId}"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  msgs.scrollTop = msgs.scrollHeight;
  chatHistory.push({ role: 'user', content: msg });

  // Build messages for API — inject lang instruction into the last user message
  const apiMessages = chatHistory.slice(-10).map((m, i, arr) => {
    if (i === arr.length - 1 && m.role === 'user') {
      const langNote = msgLang === 'te'
        ? '\n\n[SYSTEM NOTE: You MUST reply ONLY in Telugu (తెలుగు). Do NOT use any English or Hindi words in your response.]'
        : msgLang === 'hi'
        ? '\n\n[SYSTEM NOTE: You MUST reply ONLY in Hindi (हिंदी). Do NOT use any English or Telugu words in your response.]'
        : '';
      return { role: 'user', content: m.content + langNote };
    }
    return m;
  });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: buildSystemPrompt(msgLang),
        messages: apiMessages
      })
    });
    document.getElementById(typingId)?.remove();
    if (!response.ok) throw new Error('API error');
    const data = await response.json();
    const reply = data.content?.[0]?.text || 'Sorry, no response.';
    chatHistory.push({ role: 'assistant', content: reply });
    msgs.innerHTML += `<div class="chat-msg bot">${formatBotReply(reply)}</div>`;
  } catch (err) {
    document.getElementById(typingId)?.remove();
    const localReply = getBotReply(msg, msgLang);
    chatHistory.push({ role: 'assistant', content: localReply });
    msgs.innerHTML += `<div class="chat-msg bot">${localReply}</div>`;
  }
  msgs.scrollTop = msgs.scrollHeight;
}

function buildSystemPrompt(lang) {
  lang = lang || chatLang;
  const instructions = {
    en: 'Respond in English.',
    hi: `CRITICAL LANGUAGE RULE: Your ENTIRE response must be in Hindi (हिंदी) only.
- Every single word, sentence, label, and tip must be in Hindi.
- Do NOT write any English sentences or Telugu words.
- Use Devanagari script throughout.
- Simple, clear Hindi that Indian farmers can understand.
- Even crop names should have Hindi equivalents where possible (e.g., "गेहूँ" for wheat, "धान" for rice).`,
    te: `CRITICAL LANGUAGE RULE: Your ENTIRE response must be in Telugu (తెలుగు) only.
- Every single word, sentence, label, and tip must be in Telugu.
- Do NOT write any English sentences or Hindi words.
- Use Telugu script throughout.
- Simple, clear Telugu that Indian farmers can understand.
- Even crop names should have Telugu equivalents where possible (e.g., "వరి" for rice, "పత్తి" for cotton).`
  };
  return `You are AgroBot AI — expert agricultural assistant for Indian farmers on AgroSmart platform.

${instructions[lang]}

Your expertise covers: all Indian crops (rice, wheat, cotton, sugarcane, maize, chillies, turmeric, groundnut, black pepper, cardamom, coconut, banana, rubber, tea, coffee, ragi, and 40+ more), diseases & pests with exact chemical treatments and doses, fertilizer schedules with exact NPK quantities, government schemes (PM-KISAN ₹6000/yr, Fasal Bima Yojana, KCC 4% loan, Rythu Bandhu ₹10K/acre, YSR Rythu Bharosa ₹13500/yr, NABARD), soil management, irrigation methods, state-wise recommendations for Maharashtra, Telangana, Tamil Nadu, UP, Andhra Pradesh, Kerala.

Response rules: Be specific with exact doses/variety names/chemical names. Use bullet points for clarity. Keep under 300 words. End with one actionable tip the farmer can use today.`;
}

function formatBotReply(text) {
  return text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/^### (.*)/gm,'<strong style="font-size:13px;display:block;margin:8px 0 4px;color:var(--gold)">$1</strong>').replace(/^## (.*)/gm,'<strong style="font-size:14px;display:block;margin:8px 0 4px;color:var(--gold)">$1</strong>').replace(/^# (.*)/gm,'<strong style="font-size:15px;display:block;margin:8px 0 4px;color:var(--gold)">$1</strong>').replace(/^[\-\•] (.*)/gm,'• $1').replace(/\n\n/g,'<br><br>').replace(/\n/g,'<br>');
}

// ---- Full Crop Knowledge Base ----
const CROP_KB = {
  "Rice":      {emoji:"🍚",season:"Kharif (Jun–Oct) & Rabi (Nov–Feb)",duration:"90–120 days",soil:"Clayey loam, waterlogged",water:"High (1,200–2,000mm)",varieties:"IR-64, MTU-1010, Swarna Sub1, BPT-5204",fertilizer:"NPK 120:60:40 kg/ha. Split urea in 3 doses.",diseases:"Blast, Brown Spot, BLB, Sheath Blight",pests:"Brown Plant Hopper, Stem Borer, Leaf Folder",yield:"20–30 qtl/acre",tips:"Use AWD irrigation to save 25% water. Transplant at 21-day seedling age."},
  "Wheat":     {emoji:"🌾",season:"Rabi (Oct–March)",duration:"100–130 days",soil:"Loamy, well-drained, pH 6–7.5",water:"Medium (450–650mm), 6 irrigations",varieties:"HD-2967, PBW-343, K-307, GW-322",fertilizer:"NPK 120:60:40 kg/ha. Apply DAP at sowing.",diseases:"Yellow Rust, Brown Rust, Loose Smut, Karnal Bunt",pests:"Aphids, Termites, Pink Stem Borer",yield:"18–25 qtl/acre",tips:"Sow between Oct 15–Nov 15 for best yield. Never miss CRI irrigation at 20–22 DAS."},
  "Cotton":    {emoji:"🪴",season:"Kharif (Apr–May sowing)",duration:"150–180 days",soil:"Deep black cotton soil, pH 7–8.5",water:"Medium-High (700–1,200mm)",varieties:"Bt hybrids: NHH-44, RCH-2, JKCH-1947",fertilizer:"NPK 100:50:50 kg/ha. High potash at boll fill.",diseases:"Bacterial Blight, Fusarium Wilt, Grey Mildew, Leaf Curl Virus",pests:"Bollworm, Whitefly, Jassids, Thrips, Pink Bollworm",yield:"8–15 qtl lint/acre",tips:"Install 5 pheromone traps/acre from 45 DAS. Spray at evening only."},
  "Sugarcane": {emoji:"🌿",season:"Plant: Feb–Mar (Spring), Sep–Oct (Autumn)",duration:"10–14 months",soil:"Deep loamy, well-drained, pH 6–8",water:"Very High (1,500–2,500mm)",varieties:"CoM-0265, Co-86032, CoC-671",fertilizer:"NPK 250:100:120 kg/ha + FYM 10T",diseases:"Red Rot, Smut, Ratoon Stunting, Wilt, Pokkah Boeng",pests:"Early Shoot Borer, Pyrilla, Wooly Aphid, Top Borer",yield:"300–500 qtl/acre",tips:"Earthing up at 60–90 DAS prevents lodging. Drip irrigation saves 30–40% water."},
  "Maize":     {emoji:"🌽",season:"Kharif (Jun–Jul) & Rabi (Oct–Nov)",duration:"80–100 days",soil:"Sandy loam to clay loam, pH 5.5–7.5",water:"Medium (600–900mm)",varieties:"DHM-117, P-3396, NK-6240 (hybrids)",fertilizer:"NPK 120:60:40 kg/ha. Urea at tasseling stage.",diseases:"Turcicum Blight, Leaf Rust, Stalk Rot, Ear Rot",pests:"Fall Armyworm, Stem Borer, Corn Earworm",yield:"20–30 qtl/acre",tips:"Irrigation at tasseling & silking is most critical. Never miss these two stages."},
  "Chillies":  {emoji:"🌶️",season:"Kharif & Rabi both possible",duration:"120–150 days",soil:"Sandy loam, well-drained, pH 6–7",water:"Medium (700–900mm)",varieties:"LCA-206, LCA-334, Pusa Jwala, Byadagi",fertilizer:"NPK 100:60:80 kg/ha. Extra potash for colour.",diseases:"Die-back, Anthracnose, Powdery Mildew, Leaf Curl, Cercospora",pests:"Thrips, Mites, Fruit Borer, Aphids",yield:"10–20 qtl dry/acre",tips:"Guntur chilli commands premium price. Red pigment improves with potash."},
  "Turmeric":  {emoji:"🌱",season:"May–Jun planting, harvest Jan–Feb",duration:"8–9 months",soil:"Loamy, well-drained with organic matter",water:"Medium (1,200–1,500mm)",varieties:"Erode Local, Nizamabad Bulb, Rajapore",fertilizer:"FYM 20T + NPK 60:30:60 kg/ha",diseases:"Rhizome Rot, Leaf Blotch, Leaf Spot",pests:"Shoot Borer, Scale Insect, Rhizome Fly",yield:"25–35 qtl dry/acre",tips:"Mulching with dry leaves saves moisture and suppresses weeds."},
  "Groundnut": {emoji:"🥜",season:"Kharif (Jun–Jul) & Rabi (Nov–Dec)",duration:"100–130 days",soil:"Sandy loam, well-drained, pH 6–7",water:"Low-Medium (400–600mm)",varieties:"TAG-24, K-6, ICGS-44, GG-20",fertilizer:"NPK 20:60:20 kg/ha + Gypsum at pegging.",diseases:"Tikka Leaf Spot, Rust, Stem Rot, Crown Rot",pests:"Thrips, Leaf Miner, White Grub, Aphids",yield:"8–14 qtl/acre",tips:"Apply gypsum 200kg/acre at peg initiation for bigger kernels."},
  "Jowar":     {emoji:"🌾",season:"Kharif (Jun–Jul) & Rabi (Oct–Nov)",duration:"100–120 days",soil:"Medium-deep black soil, pH 6.5–8",water:"Low (350–500mm), drought-tolerant",varieties:"CSH-16, SPV-462, M-35-1",fertilizer:"NPK 80:40:40 kg/ha",diseases:"Grain Mold, Anthracnose, Shoot Fly damage, Downy Mildew",pests:"Shoot Fly, Stem Borer, Midge, Aphids",yield:"8–12 qtl/acre",tips:"Extremely drought tolerant — ideal for rain-shadow regions of Marathwada."},
  "Soybean":   {emoji:"🫘",season:"Kharif (Jun–Jul)",duration:"90–110 days",soil:"Well-drained clay loam, pH 6.5–7.5",water:"Medium (600–800mm)",varieties:"JS-335, JS-9305, MACS-450",fertilizer:"NPK 30:80:40 kg/ha. Rhizobium seed treatment essential.",diseases:"Yellow Mosaic, Stem Canker, Charcoal Rot, Rust",pests:"Girdle Beetle, Stem Fly, Leaf Eating Caterpillar",yield:"8–15 qtl/acre",tips:"Rhizobium + PSB seed treatment reduces fertilizer cost by 25%."},
  "Potatoes":  {emoji:"🥔",season:"Rabi (Oct–Nov)",duration:"75–90 days",soil:"Sandy loam to loamy, pH 5.5–7",water:"Medium (500–600mm)",varieties:"Kufri Jyoti, Kufri Chandramukhi, Kufri Sindhuri",fertilizer:"NPK 120:80:100 kg/ha. Split K application.",diseases:"Late Blight, Early Blight, Common Scab, Black Leg",pests:"Potato Tuber Moth, Aphids, White Fly",yield:"80–120 qtl/acre",tips:"Earthing up prevents green tubers. Harvest on dry days to reduce bruising."},
  "Mustard":   {emoji:"🟡",season:"Rabi (Oct–Nov)",duration:"90–120 days",soil:"Sandy loam to loam, pH 6–7.5",water:"Low-Medium (300–400mm), 2–3 irrigations",varieties:"Pusa Bold, RH-30, Varuna",fertilizer:"NPK 80:40:40 kg/ha. Sulfur 20kg/acre essential.",diseases:"White Rust, Alternaria Blight, Downy Mildew, Sclerotinia",pests:"Aphids, Painted Bug, Sawfly",yield:"6–10 qtl/acre",tips:"Sulfur application increases oil content by 2–3%."},
  "Coconut":   {emoji:"🥥",season:"Perennial — plant any time",duration:"5–6 years to first yield, then 60+ years",soil:"Sandy loam, well-drained, pH 5.5–8",water:"Medium-High (1,000–2,000mm)",varieties:"WCT, ECT, Dwarf × Tall hybrids",fertilizer:"NPK 500:320:1200g per palm/year + FYM 50kg",diseases:"Bud Rot, Crown Rot, Grey Leaf Blight, Thanjavur Wilt",pests:"Rhinoceros Beetle, Red Palm Weevil, Eriophyid Mite",yield:"80–100 nuts/palm/year",tips:"Fertigation through drip increases nut yield by 30–40%."},
  "Banana":    {emoji:"🍌",season:"Year-round; avoid Feb–Mar in North",duration:"11–14 months",soil:"Well-drained loamy, pH 6–7.5",water:"High (1,200–1,500mm)",varieties:"G9 (Cavendish), Grand Naine, Poovan, Robusta",fertilizer:"NPK 200:30:300g per plant. High K for quality.",diseases:"Panama Wilt, Sigatoka Leaf Spot, Bunchy Top, Crown Rot",pests:"Banana Weevil, Thrips, Nematodes",yield:"200–400 bunches/acre",tips:"Propping with bamboo prevents lodging during bunch development."},
  "Rubber":    {emoji:"🌳",season:"Perennial — best planted Jun–Jul",duration:"5–7 years before tapping",soil:"Laterite, well-drained, pH 4.5–6",water:"High (2,000–2,500mm)",varieties:"RRII-105, GT-1, PB-260",fertilizer:"NPK 10:10:10g N:P:K per tree, 3×/year",diseases:"Abnormal Leaf Fall, Phytophthora, Powdery Mildew, Pink Disease",pests:"Scale Insects, Mealy Bug, Bark Borers",yield:"400–600g dry rubber/tree/year",tips:"Tapping should be done early morning for maximum latex flow. V-notch cut at 30° angle."},
  "Black Pepper":{emoji:"⚫",season:"Perennial climber; harvest Nov–Feb",duration:"3–4 years to first yield",soil:"Red laterite, well-drained, pH 5–6.5",water:"High (2,000–3,000mm)",varieties:"Panniyur-1, Karimunda, Sreekara",fertilizer:"NPK 50:50:150g per vine per year",diseases:"Phytophthora Foot Rot, Anthracnose, Slow Decline",pests:"Pollu Beetle, Scale Insects, Root Knot Nematode",yield:"1.5–3kg dry pepper/vine/year",tips:"Penniyur-1 is most popular — high yielding, semi-erect, disease-tolerant variety."},
  "Cardamom":  {emoji:"💚",season:"Perennial; flowers Apr–May, harvest Oct–Jan",duration:"2–3 years to bearing",soil:"Deep loamy, forest soil, pH 5–6.5",water:"Very High (1,500–3,000mm)",varieties:"Malabar, Mysore, Vazhukka",fertilizer:"NPK 75:75:150kg/ha/year",diseases:"Katte (Mosaic Virus), Azhukal (Capsule Rot), Clump Rot",pests:"Thrips, Shoot Fly, Root Grub",yield:"100–300kg dry/acre",tips:"Shade management is critical — 40–50% shade needed."},
  "Tea":       {emoji:"🍵",season:"Perennial; flush harvested every 7–15 days",duration:"3–5 years to first pluck",soil:"Acidic, well-drained, pH 4.5–5.5",water:"Very High (1,800–2,500mm)",varieties:"TV-29, P-312, Assam Hybrid",fertilizer:"NPK 90:30:40kg/ha/year. Monthly N application.",diseases:"Blister Blight, Grey Blight, Red Root Rot, Thorny Stem Blight",pests:"Mosquito Bug, Tea Looper, Mites, Thrips",yield:"600–1,200kg made tea/acre/year",tips:"First flush (March) and second flush (May) give highest quality."},
  "Coffee":    {emoji:"☕",season:"Perennial; harvest Nov–Feb",duration:"3–4 years to first yield",soil:"Well-drained loamy, pH 6–6.5",water:"High (1,200–2,000mm)",varieties:"S-795, Cauvery (Catimor), Selection-6",fertilizer:"NPK 40:15:30g per plant per year",diseases:"Coffee Berry Borer, White Stem Borer, Leaf Rust, Black Rot",pests:"Mealy Bug, Stem Borer, Nematode",yield:"2–4kg cherry/plant/year",tips:"Shade trees (Silver Oak, Erythrina) regulate temperature and humidity for quality cup."},
  "Ragi":      {emoji:"🌾",season:"Kharif (Jun–Aug) & Rabi in South",duration:"90–120 days",soil:"Sandy loam to red loam, pH 5.5–7",water:"Low (500–700mm), drought-tolerant",varieties:"GPU-28, MR-6, Indaf-5",fertilizer:"NPK 60:30:20 kg/ha",diseases:"Blast, Brown Spot, Finger Millet Rust",pests:"Shoot Fly, Armyworm, Aphids",yield:"10–18 qtl/acre",tips:"Ragi has excellent drought tolerance and high nutritional value — growing demand for health foods."},
  "Sunflower":  {emoji:"🌻",season:"Kharif & Rabi both; best in Rabi",duration:"90–100 days",soil:"Sandy loam, well-drained, pH 6.5–8",water:"Low-Medium (350–500mm)",varieties:"MSFH-8, KBSH-41, Sungold",fertilizer:"NPK 80:60:40 kg/ha. Boron 1kg/acre at flower bud.",diseases:"Alternaria Blight, Downy Mildew, Sclerotinia Rot, Rust",pests:"Capitulum Borer, Aphids, Painted Bug",yield:"6–9 qtl/acre",tips:"Boron application prevents head rot and improves oil content."},
  "Tobacco":   {emoji:"🌿",season:"Oct–Nov transplanting",duration:"90–120 days",soil:"Sandy loam, pH 5.5–7",water:"Low-Medium (500–800mm)",varieties:"Hicks, Virginia Gold, Mysore Sarasankara",fertilizer:"NPK 60:30:40 kg/ha. Avoid excess N for quality.",diseases:"Frog Eye Spot, Black Shank, Mosaic Virus, Brown Spot",pests:"Tobacco Caterpillar, Aphids, Thrips",yield:"7–12 qtl cured leaf/acre",tips:"Topping (removing flower head) at button stage forces leaf development."},
  "Mangoes":   {emoji:"🥭",season:"Perennial; flowers Jan–Feb, harvest May–Jun",duration:"4–6 years to first yield",soil:"Deep loamy, well-drained, pH 5.5–7.5",water:"Low-Medium (900–1,200mm)",varieties:"Alphonso (MH), Himsagar, Langra, Kesar, Banganapalli (AP)",fertilizer:"NPK 500:300:500g per tree/year",diseases:"Powdery Mildew, Anthracnose, Gummosis, Bacterial Canker",pests:"Mango Hopper, Fruit Fly, Stem Borer, Mealybug",yield:"80–150 kg/tree (mature)",tips:"Alphonso from Konkan commands ₹200–400/kg premium."},
  "Grapes":    {emoji:"🍇",season:"Pruning Jan & Jun; harvest May–Jun",duration:"Perennial — 2–3 years to first yield",soil:"Sandy loam to clay loam, pH 6.5–7.5",water:"Medium (700–900mm) + drip irrigation",varieties:"Thompson Seedless, Sharad Seedless, Flame Seedless",fertilizer:"NPK 40:60:50g per vine/year. High K at berry fill.",diseases:"Powdery Mildew, Downy Mildew, Anthracnose, Botrytis",pests:"Thrips, Mites, Mealy Bug",yield:"5–12 T/acre",tips:"Nashik district grapes are exported globally."},
  "Bajra":     {emoji:"🌾",season:"Kharif (Jun–Jul)",duration:"70–90 days",soil:"Sandy loam, low fertility, pH 6.5–8",water:"Very Low (200–350mm), drought tolerant",varieties:"HHB-67, MPMH-17, Pusa Composite-443",fertilizer:"NPK 60:30:30 kg/ha",diseases:"Downy Mildew, Ergot, Smut, Rust",pests:"Shoot Fly, Stem Borer, Greasy Cutworm",yield:"8–15 qtl/acre",tips:"Most drought-tolerant cereal — ideal for arid Marathwada and Rajasthan belts."},
  "Castor":    {emoji:"🌱",season:"Kharif (Jun–Aug)",duration:"180–240 days",soil:"Deep well-drained loam, pH 5.5–7.5",water:"Low (500–600mm), drought tolerant",varieties:"GCH-4, DCH-177, GCH-7",fertilizer:"NPK 40:20:0 kg/ha",diseases:"Alternaria Blight, Leaf Spot, Wilt",pests:"Semilooper, Capsule Borer, Hairy Caterpillar",yield:"7–12 qtl/acre",tips:"Castor oil demand for industrial use is growing. Telangana is India's largest castor producer."},
  "Ginger":    {emoji:"🫚",season:"Apr–May planting, harvest Dec–Jan",duration:"8–9 months",soil:"Well-drained loamy, high organic matter, pH 5.5–6.5",water:"Medium-High (1,000–1,500mm)",varieties:"Rio-De-Janeiro, China, Maran, Himachal",fertilizer:"FYM 25T + NPK 75:50:50 kg/ha",diseases:"Rhizome Rot (Pythium), Bacterial Wilt, Leaf Spot",pests:"Shoot Borer, Rhizome Scale, Root Knot Nematode",yield:"50–100 qtl fresh/acre",tips:"Seed rhizome selection from disease-free crop is most critical step."},
  "Tapioca":   {emoji:"⚪",season:"May–Jun planting, harvest after 8–12 months",duration:"8–12 months",soil:"Sandy loam to loam, pH 5.5–7.5",water:"Medium (1,000–1,200mm)",varieties:"H-97, H-226, Sree Visakham",fertilizer:"NPK 100:50:100 kg/ha",diseases:"Mosaic Virus, Bacterial Blight, Leaf Spot",pests:"Mites, Whiteflies, Mealybugs",yield:"80–150 qtl tubers/acre",tips:"Intercrop with cowpea or sweet potato in early months to maximize land utilization."},
  "Nutmeg":    {emoji:"🟤",season:"Perennial; harvest twice a year",duration:"6–8 years to first yield",soil:"Laterite to loamy, well-drained, pH 5.5–7",water:"High (2,000–3,500mm)",varieties:"IISR Viswasree, IISR Keralasree, A-9/3",fertilizer:"NPK 20:18:50g per tree per year + FYM 25kg",diseases:"Thread Blight, Leaf Blight",pests:"Nutmeg Scale, Bud Borer",yield:"1,500–2,000 nuts/tree/year",tips:"Both nutmeg (spice) and mace (aril) are sold — mace is more valuable at ₹600–800/kg."},
  "Jackfruit":  {emoji:"🍈",season:"Perennial; fruits Apr–Jun",duration:"5–7 years to first fruit",soil:"Well-drained loamy, pH 6–7.5",water:"Medium (1,200–1,500mm)",varieties:"Singapore Jack, Hybrid Jack-1, Sindoor",fertilizer:"NPK 500:250:500g per tree/year + FYM 50kg",diseases:"Fruit Rot, Stem Rot, Sooty Mould",pests:"Bark Borer, Fruit Fly, Mealy Bug",yield:"50–200 fruits/tree/year",tips:"Jackfruit is gaining popularity as 'meat alternative' — organic jack can command premium market prices."},
  "Cashew":    {emoji:"🥜",season:"Perennial; flowers Dec–Jan, harvest Mar–May",duration:"3–4 years to first yield",soil:"Laterite, sandy loam, pH 4.5–6.5",water:"Low-Medium (600–900mm)",varieties:"BPP-1, Ullal-1, Vengurla-4",fertilizer:"NPK 250:125:125g per tree/year",diseases:"Tea Mosquito Bug damage, Powdery Mildew, Leaf & Nut Blight",pests:"Tea Mosquito Bug, Stem & Root Borer, Thrips",yield:"5–10 kg nut/tree/year",tips:"Cashew processing adds huge value — raw nut ₹80/kg vs processed kernel ₹800–1,200/kg."},
  "Oranges":   {emoji:"🍊",season:"Perennial; harvest Nov–Jan (Nagpur)",duration:"4–5 years to first yield",soil:"Well-drained loamy, pH 5.5–7.5",water:"Medium (900–1,200mm)",varieties:"Nagpur Mandarin, Kinnow, Coorg",fertilizer:"NPK 600:300:600g per tree/year",diseases:"Gummosis, Citrus Canker, Greening (HLB)",pests:"Citrus Psylla, Leaf Miner, Scale Insects",yield:"50–150 kg/tree/year",tips:"Nagpur mandarin has GI tag. Water stress 6 weeks before flowering improves fruit set."},
  "Lentils":   {emoji:"🫘",season:"Rabi (Oct–Nov)",duration:"80–100 days",soil:"Sandy loam to clay loam, pH 6–7.5",water:"Low (350–450mm), 2–3 irrigations",varieties:"PL-639, K-75, IPL-81",fertilizer:"NPK 20:40:20 kg/ha. Rhizobium seed treatment.",diseases:"Rust, Stemphylium Blight, Wilt",pests:"Aphids, Pod Borer, Pea Leaf Weevil",yield:"4–7 qtl/acre",tips:"Lentil fixes 80–100kg N/ha through symbiosis — excellent soil health crop."},
  "Peas":      {emoji:"🟢",season:"Rabi (Oct–Dec)",duration:"60–90 days",soil:"Sandy loam to loam, pH 6–7.5",water:"Low-Medium (350–500mm)",varieties:"Arkel, Bonneville, Matar Ageta, AP-3",fertilizer:"NPK 20:50:20 kg/ha. Rhizobium seed treatment.",diseases:"Powdery Mildew, Rust, Downy Mildew, Wilt",pests:"Pea Aphid, Pod Borer, Leaf Miner",yield:"15–30 qtl green pods/acre",tips:"Peas are excellent for soil health — legume root nodules fix atmospheric nitrogen."},
  "Barley":    {emoji:"🌾",season:"Rabi (Oct–Nov)",duration:"80–100 days",soil:"Sandy loam, well-drained, pH 6–7.5",water:"Low (280–400mm), 2–3 irrigations",varieties:"K-551, Jyoti, NDB-1173, RD-2552",fertilizer:"NPK 60:30:20 kg/ha",diseases:"Stripe Rust, Powdery Mildew, Covered Smut",pests:"Aphids, Grasshoppers, Termites",yield:"12–18 qtl/acre",tips:"Barley has excellent frost tolerance and is ideal for areas where wheat cultivation is risky."},
  "Tur":       {emoji:"🫘",season:"Kharif (Jun–Jul)",duration:"150–180 days",soil:"Medium-deep loam, pH 6–7.5",water:"Low-Medium (600–800mm)",varieties:"Maruti, ICPL-87119, Asha (ICPL-87), Pragati",fertilizer:"NPK 20:50:20 kg/ha. Rhizobium treatment.",diseases:"Wilt, Sterility Mosaic, Phytophthora Blight",pests:"Pod Fly, Gram Pod Borer, Tur Hairy Caterpillar",yield:"5–8 qtl/acre",tips:"Intercrop tur with sorghum in 1:2 ratio for risk management and better land use efficiency."},
  "Gram":      {emoji:"🟡",season:"Rabi (Oct–Nov) in rainfed areas",duration:"90–110 days",soil:"Sandy loam to clay loam, pH 6–7.5",water:"Low (300–400mm), 1–2 irrigations",varieties:"JG-11, Vijay, Udai, Phule G-12",fertilizer:"NPK 20:40:20 kg/ha. Rhizobium + PSB treatment.",diseases:"Wilt, Dry Root Rot, Blight",pests:"Gram Pod Borer (Helicoverpa), Cutworm",yield:"5–9 qtl/acre",tips:"Pod borer causes 40–60% yield loss if untreated. Spray Bacillus thuringiensis as biological control."}
};

const CROP_ALIASES = {
  'arhar':'Tur','pigeon pea':'Tur','toor':'Tur','chickpea':'Gram','bengal gram':'Gram',
  'pearl millet':'Bajra','sorghum':'Jowar','paddy':'Rice','dhan':'Rice','gehu':'Wheat',
  'kapas':'Cotton','mirchi':'Chillies','chilli':'Chillies','haldi':'Turmeric',
  'adrak':'Ginger','nariyal':'Coconut','coconuts':'Coconut','elaichi':'Cardamom',
  'jaiphal':'Nutmeg','kela':'Banana','pepper':'Black Pepper','peanut':'Groundnut',
  'peanuts':'Groundnut','groundnuts':'Groundnut','cassava':'Tapioca','mango':'Mangoes',
  'orange':'Oranges','grape':'Grapes','coffee bean':'Coffee','sunflowers':'Sunflower',
  'cattail millet':'Bajra','red gram':'Tur','soyabean':'Soybean',
  // Telugu crop names
  'వరి':'Rice','ధాన్యం':'Rice','వడ్లు':'Rice',
  'పత్తి':'Cotton','కాటన్':'Cotton',
  'మొక్కజొన్న':'Maize','జొన్న':'Jowar',
  'మిరప':'Chillies','మిరపకాయ':'Chillies',
  'వేరుశనగ':'Groundnut','వేరుసెనగ':'Groundnut',
  'పసుపు':'Turmeric','కంది':'Tur','మినుమలు':'Tur',
  'చెరకు':'Sugarcane','చెరకు మొక్క':'Sugarcane',
  'గోధుమ':'Wheat','గోధుమలు':'Wheat',
  'సోయాబీన్':'Soybean','సోయా':'Soybean',
  'కొబ్బరి':'Coconut','అరటి':'Banana',
  'మామిడి':'Mangoes','నిమ్మ':'Lemon',
  'కాఫీ':'Coffee','టీ':'Tea','రబ్బరు':'Rubber',
  'అల్లం':'Ginger','యాలకులు':'Cardamom',
  'మిరియాలు':'Black Pepper','జీడిపప్పు':'Cashew',
  'పొగాకు':'Tobacco','ఆముదం':'Castor',
  'రాగులు':'Ragi','బజ్రా':'Bajra','బజ్ర':'Bajra',
  'సజ్జలు':'Bajra','సన్‌ఫ్లవర్':'Sunflower',
  'ఆలుగడ్డ':'Potatoes','ఆలు':'Potatoes','బంగాళాదుంప':'Potatoes',
  'ద్రాక్ష':'Grapes','నారంజ':'Oranges',
  // Hindi crop names
  'गेहूं':'Wheat','गेहूँ':'Wheat','धान':'Rice','चावल':'Rice',
  'कपास':'Cotton','मक्का':'Maize','मिर्च':'Chillies',
  'मूंगफली':'Groundnut','हल्दी':'Turmeric','गन्ना':'Sugarcane',
  'सोयाबीन':'Soybean','नारियल':'Coconut','केला':'Banana',
  'आम':'Mangoes','कॉफी':'Coffee','चाय':'Tea',
  'अदरक':'Ginger','इलायची':'Cardamom','काली मिर्च':'Black Pepper',
  'तंबाकू':'Tobacco','अरंडी':'Castor','रागी':'Ragi'
};

const STATE_MAP = {
  'maharashtra':'maharashtra','mh':'maharashtra','maha':'maharashtra',
  'telangana':'telangana','ts':'telangana','hyderabad':'telangana',
  'tamilnadu':'tamilnadu','tamil':'tamilnadu','tn':'tamilnadu','tamilnad':'tamilnadu','tamil nadu':'tamilnadu',
  'uttar pradesh':'up','up':'up','uttarpradesh':'up','lucknow':'up',
  'andhra pradesh':'ap','ap':'ap','andhra':'ap','amaravati':'ap',
  'kerala':'kerala','kl':'kerala','trivandrum':'kerala',
  // Telugu state names
  'తెలంగాణ':'telangana','తెలంగాణా':'telangana','హైదరాబాద్':'telangana',
  'ఆంధ్రప్రదేశ్':'ap','ఆంధ్ర':'ap','అమరావతి':'ap',
  'మహారాష్ట్ర':'maharashtra','తమిళనాడు':'tamilnadu',
  'కేరళ':'kerala','కేరళా':'kerala','ఉత్తర ప్రదేశ్':'up',
  // Hindi state names
  'तेलंगाना':'telangana','हैदराबाद':'telangana',
  'आंध्र प्रदेश':'ap','आंध्र':'ap','महाराष्ट्र':'maharashtra',
  'तमिलनाडु':'tamilnadu','केरल':'kerala','केरला':'kerala',
  'उत्तर प्रदेश':'up','यूपी':'up'
};

function detectCropFromMsg(lm) {
  for (const [alias, real] of Object.entries(CROP_ALIASES)) { if (lm.includes(alias)) return real; }
  for (const cname of Object.keys(CROP_KB)) { if (lm.includes(cname.toLowerCase())) return cname; }
  return null;
}

function detectStateFromMsg(lm) {
  for (const [alias, key] of Object.entries(STATE_MAP)) { if (lm.includes(alias)) return key; }
  return null;
}

function getProfitForCropState(cropName, stateKey) {
  const sd = CROPS[stateKey]; if (!sd) return null;
  const all = [...sd.major, ...sd.minor];
  const idx = all.findIndex(c => c.toLowerCase() === cropName.toLowerCase());
  return idx !== -1 ? sd.profits[idx] : null;
}

function fmtMoney(n) { return '₹' + n.toLocaleString('en-IN'); }

function getBotReply(msg, msgLang) {
  // Use passed-in language (auto-detected from message), fall back to chatLang or currentLang
  const lang = msgLang || chatLang || currentLang || 'en';
  const lm = msg.toLowerCase().trim();
  const detectedCrop  = detectCropFromMsg(lm);
  const detectedState = detectStateFromMsg(lm);
  const stateLabel    = detectedState ? getStateName(detectedState) : null;
  const ck            = detectedCrop  ? CROP_KB[detectedCrop] : null;

  // Helper: pick the right language string
  const L = (en, hi, te) => lang === 'hi' ? hi : lang === 'te' ? te : en;

  const isProfitQ  = /profit|income|earn|revenue|how much|return|yield income|money|sale|price|per acre|lakh|thousand|munnafa|labh|labha|లాభం|లాభ|ఆదాయం|సంపాదన|ధర|విక్రయ|మునాఫా|लाभ|मुनाफा|आमदनी|कमाई|कितना|दाम/.test(lm);
  const isCompare  = /compare|vs|versus|better|difference between|which is better|పోలిక|vs|తుల్యం|పోల్చు|तुलना|बेहतर/.test(lm);
  const isBestCrop = /best crop|top crop|which crop|most profitable|highest profit|good crop|మంచి పంట|అత్యుత్తమ|లాభదాయక పంట|सबसे अच्छी फसल|सबसे ज्यादा मुनाफा/.test(lm);
  const isDiseaseQ = /disease|pest|insect|blight|rot|wilt|fungal|spray|treatment|symptom|rogon|vyadhi|tegulu|teegulu|వ్యాధి|తెగులు|పురుగు|చీడ|రోగం|రోగాలు|बीमारी|रोग|कीट|कीड़ा/.test(lm);
  const isFertQ    = /fertilizer|fertiliser|manure|npk|urea|dap|potash|nutrient|khad|ఎరువు|ఎరువులు|యూరియా|డీఏపీ|పోషకాలు|खाद|उर्वरक|यूरिया/.test(lm);
  const isSeasonQ  = /season|when|sow|plant|sowing time|kharif|rabi|zaid|monsoon|సీజన్|విత్తే సమయం|నాటే సమయం|ఖరీఫ్|రబీ|మాన్సూన్|मौसम|बुवाई|खरीफ|रबी/.test(lm);
  const isWaterQ   = /water|irrigation|drip|sprinkler|irrigat|moisture|flood|నీరు|నీటిపారుదల|డ్రిప్|స్ప్రింక్లర్|పారుదల|पानी|सिंचाई|ड्रिप/.test(lm);
  const isSchemeQ  = /scheme|subsidy|loan|kcc|pm.?kisan|rythu|government|govt|yojana|insurance|fasal bima|yojana|పథకం|సబ్సిడీ|రుణం|రైతు బంధు|ప్రభుత్వం|योजना|सब्सिडी|किसान|सरकार/.test(lm);
  const isBudgetQ  = /budget|cost|expense|investment|capital|input cost|lagat|బడ్జెట్|ఖర్చు|పెట్టుబడి|అంచనా వ్యయం|बजट|खर्च|लागत/.test(lm);

  // ---- PROFIT ----
  if (isProfitQ) {
    if (detectedCrop && detectedState) {
      const profit = getProfitForCropState(detectedCrop, detectedState);
      if (profit) return `${ck?.emoji||'🌾'} <strong>${detectedCrop} ${lang==='hi'?'का मुनाफा':lang==='te'?'లాభం':' Profit'} — ${stateLabel}:</strong><br><br>
💰 <strong>${lang==='hi'?'अनुमानित मुनाफा':lang==='te'?'అంచనా లాభం':'Estimated Profit'}: ${fmtMoney(profit)} ${lang==='hi'?'प्रति एकड़':lang==='te'?'ఎకరాకు':'per acre'}</strong><br><br>
📊 ${lang==='hi'?'मुख्य जानकारी':lang==='te'?'ముఖ్య వివరాలు':'Key Facts'}:<br>
• ${lang==='hi'?'उपज':'Yield'}: ${ck?.yield||'—'}<br>
• ${lang==='hi'?'मौसम':'Season'}: ${ck?.season||'—'}<br>
• ${lang==='hi'?'अवधि':'Duration'}: ${ck?.duration||'—'}<br><br>
💡 ${ck?.tips||''}`;
      return `ℹ️ <strong>${detectedCrop}</strong> ${lang==='hi'?'की जानकारी':lang==='te'?'సమాచారం':''} ${stateLabel} ${lang==='hi'?'के लिए उपलब्ध नहीं।':lang==='te'?'కోసం అందుబాటులో లేదు.':' data not available.'}`;
    }
    if (detectedCrop && !detectedState) {
      const rows = Object.entries(CROPS).map(([sk,sd])=>{
        const all=[...sd.major,...sd.minor];
        const idx=all.findIndex(c=>c.toLowerCase()===detectedCrop.toLowerCase());
        return idx!==-1?`• <strong>${getStateName(sk)}</strong>: ${fmtMoney(sd.profits[idx])}/${lang==='hi'?'एकड़':lang==='te'?'ఎకరా':'acre'}`:'';
      }).filter(Boolean).join('<br>');
      return rows ? `${ck?.emoji||'🌾'} <strong>${detectedCrop} ${lang==='hi'?'— सभी राज्यों में मुनाफा':lang==='te'?'— అన్ని రాష్ట్రాలలో లాభం':'— Profit Across States'}:</strong><br><br>${rows}` : `${lang==='hi'?'इस फसल का डेटा उपलब्ध नहीं।':lang==='te'?'ఈ పంట డేటా అందుబాటులో లేదు.':'Crop data not found.'}`;
    }
    if (!detectedCrop && detectedState) {
      const sd=CROPS[detectedState];const all=[...sd.major,...sd.minor];
      return `📊 <strong>${lang==='hi'?'सभी फसलें':lang==='te'?'అన్ని పంటలు':'All Crop Profits'} — ${stateLabel}:</strong><br><br>${all.map((c,i)=>`• ${EMOJI[c]||'🌾'} <strong>${c}</strong>: ${fmtMoney(sd.profits[i])}/${lang==='hi'?'एकड़':lang==='te'?'ఎకరా':'acre'}`).join('<br>')}`;
    }
    return `💰 <strong>${lang==='hi'?'औसत फसल मुनाफा':lang==='te'?'సగటు పంట లాభాలు':'Avg Crop Profits (per acre)'}:</strong><br><br>• 🌿 Sugarcane: ₹85,000+<br>• 💚 Cardamom: ₹1,50,000+<br>• ⚫ Black Pepper: ₹1,20,000+<br>• 🍇 Grapes: ₹80,000+<br>• 🪴 Cotton: ₹65,000<br>• 🍚 Rice: ₹45,000<br>• 🌾 Wheat: ₹38,000`;
  }

  // ---- BEST CROP FOR STATE ----
  if (isBestCrop && detectedState) {
    const sd=CROPS[detectedState];const all=[...sd.major,...sd.minor];
    const sorted=all.map((c,i)=>({c,p:sd.profits[i]})).sort((a,b)=>b.p-a.p);
    const top3=sorted.slice(0,3);
    return `🏆 <strong>${lang==='hi'?'सबसे लाभदायक फसलें':lang==='te'?'అత్యంత లాభదాయక పంటలు':'Top Profitable Crops'} — ${stateLabel}:</strong><br><br>
🥇 ${EMOJI[top3[0].c]||'🌾'} <strong>${top3[0].c}</strong> — ${fmtMoney(top3[0].p)}<br>
🥈 ${EMOJI[top3[1].c]||'🌾'} <strong>${top3[1].c}</strong> — ${fmtMoney(top3[1].p)}<br>
🥉 ${EMOJI[top3[2].c]||'🌾'} <strong>${top3[2].c}</strong> — ${fmtMoney(top3[2].p)}<br><br>
💡 ${lang==='hi'?`"${top3[0].c} के बारे में बताएं" पूछ सकते हैं`:lang==='te'?`"${top3[0].c} గురించి చెప్పండి" అడగవచ్చు`:`Ask: "Tell me about ${top3[0].c}"`}`;
  }

  // ---- COMPARE TWO CROPS ----
  if (isCompare) {
    const found=[];
    for (const [alias,real] of Object.entries(CROP_ALIASES)){if(lm.includes(alias)&&!found.includes(real))found.push(real);}
    for (const cname of Object.keys(CROP_KB)){if(lm.includes(cname.toLowerCase())&&!found.includes(cname))found.push(cname);}
    if (found.length>=2) {
      const [c1,c2]=[found[0],found[1]];const [k1,k2]=[CROP_KB[c1],CROP_KB[c2]];
      return `⚖️ <strong>${c1} vs ${c2}:</strong><br><br>
<table style="width:100%;font-size:12px;border-collapse:collapse">
<tr style="background:#1a4d2e;color:#fff"><td style="padding:6px 8px">${lang==='hi'?'विशेषता':lang==='te'?'లక్షణం':'Feature'}</td><td style="padding:6px 8px">${k1?.emoji||'🌾'} ${c1}</td><td style="padding:6px 8px">${k2?.emoji||'🌾'} ${c2}</td></tr>
<tr style="background:#f5fff5"><td style="padding:6px 8px">${lang==='hi'?'मौसम':lang==='te'?'సీజన్':'Season'}</td><td style="padding:6px 8px">${k1?.season||'—'}</td><td style="padding:6px 8px">${k2?.season||'—'}</td></tr>
<tr><td style="padding:6px 8px">${lang==='hi'?'अवधि':lang==='te'?'వ్యవధి':'Duration'}</td><td style="padding:6px 8px">${k1?.duration||'—'}</td><td style="padding:6px 8px">${k2?.duration||'—'}</td></tr>
<tr style="background:#f5fff5"><td style="padding:6px 8px">${lang==='hi'?'पानी':lang==='te'?'నీరు':'Water'}</td><td style="padding:6px 8px">${k1?.water||'—'}</td><td style="padding:6px 8px">${k2?.water||'—'}</td></tr>
<tr><td style="padding:6px 8px">${lang==='hi'?'उपज':lang==='te'?'దిగుబడి':'Yield'}</td><td style="padding:6px 8px">${k1?.yield||'—'}</td><td style="padding:6px 8px">${k2?.yield||'—'}</td></tr>
<tr style="background:#f5fff5"><td style="padding:6px 8px">${lang==='hi'?'मुख्य रोग':lang==='te'?'ప్రధాన వ్యాధి':'Main Disease'}</td><td style="padding:6px 8px">${(k1?.diseases||'—').split(',')[0]}</td><td style="padding:6px 8px">${(k2?.diseases||'—').split(',')[0]}</td></tr>
</table>`;
    }
  }

  // ---- DISEASE ----
  if (isDiseaseQ && ck) {
    return `🔬 <strong>${detectedCrop} — ${lang==='hi'?'रोग और कीट':lang==='te'?'వ్యాధులు & తెగుళ్ళు':'Diseases & Pests'}:</strong><br><br>
🦠 <strong>${lang==='hi'?'रोग':lang==='te'?'వ్యాధులు':'Diseases'}:</strong> ${ck.diseases}<br><br>
🐛 <strong>${lang==='hi'?'कीट':lang==='te'?'తెగుళ్ళు':'Pests'}:</strong> ${ck.pests}<br><br>
🩺 ${lang==='hi'?'उपचार के लिए हमारा':lang==='te'?'చికిత్సకు మా':'For treatment, use our'} <strong>${lang==='hi'?'रोग पहचान':lang==='te'?'వ్యాధి గుర్తింపు':'Disease Detection'}</strong> ${lang==='hi'?'टैब में फोटो अपलोड करें!':lang==='te'?'ట్యాబ్‌లో ఫోటో అప్‌లోడ్ చేయండి!':'tab — upload a photo for AI diagnosis!'}<br><br>
💡 ${ck.tips}`;
  }

  // ---- FERTILIZER ----
  if (isFertQ && ck) {
    return `🧪 <strong>${detectedCrop} ${lang==='hi'?'खाद मार्गदर्शन':lang==='te'?'ఎరువుల మార్గదర్శకం':'Fertilizer Guide'}:</strong><br><br>${ck.fertilizer}<br><br>
🌱 ${lang==='hi'?'सामान्य नियम':lang==='te'?'సాధారణ నియమాలు':'General Rules'}:<br>
• ${lang==='hi'?'बुवाई से पहले मिट्टी परीक्षण करें':lang==='te'?'విత్తడానికి ముందు మట్టి పరీక్ష చేయండి':'Always do soil test before applying'}<br>
• ${lang==='hi'?'नाइट्रोजन को 3 बार में दें':lang==='te'?'నత్రజనిని 3 దఫాలలో వేయండి':'Split nitrogen into 3 applications'}<br>
• ${lang==='hi'?'FYM बुवाई से 2–4 सप्ताह पहले डालें':lang==='te'?'FYM విత్తడానికి 2-4 వారాలు ముందు వేయండి':'Apply FYM 2–4 weeks before sowing'}`;
  }

  // ---- SEASON ----
  if (isSeasonQ && ck) {
    return `📅 <strong>${detectedCrop} ${lang==='hi'?'— बुवाई का समय':lang==='te'?'— విత్తే సమయం':'— Season & Sowing'}:</strong><br><br>
🗓️ <strong>${lang==='hi'?'सबसे अच्छा मौसम':lang==='te'?'మంచి సీజన్':'Best Season'}:</strong> ${ck.season}<br>
⏳ <strong>${lang==='hi'?'अवधि':lang==='te'?'వ్యవధి':'Duration'}:</strong> ${ck.duration}<br>
🌱 <strong>${lang==='hi'?'किस्में':lang==='te'?'రకాలు':'Varieties'}:</strong> ${ck.varieties}<br><br>
💡 ${ck.tips}`;
  }

  // ---- IRRIGATION / WATER ----
  if (isWaterQ) {
    if (ck) return `💧 <strong>${detectedCrop} ${lang==='hi'?'— पानी की जरूरत':lang==='te'?'— నీటి అవసరం':'— Water Requirements'}:</strong><br><br>${ck.water}<br><br>
• ${lang==='hi'?'ड्रिप से 40–50% पानी बचत':lang==='te'?'డ్రిప్ ద్వారా 40–50% నీటి ఆదా':'Drip saves 40–50% water'}<br>
• ${lang==='hi'?'PM Sinchai Yojana: 55% सब्सिडी':lang==='te'?'PM Sinchai Yojana: 55% సబ్సిడీ':'PM Sinchai Yojana: 55% drip subsidy!'}`;
    return `💧 <strong>${lang==='hi'?'सिंचाई सुझाव':lang==='te'?'నీటిపారుదల చిట్కాలు':'Irrigation Tips'}:</strong><br>• ${lang==='hi'?'ड्रिप से 40–50% बचत':lang==='te'?'డ్రిప్ ద్వారా 40–50% ఆదా':'Drip saves 40–50% water'}<br>• ${lang==='hi'?'छिड़काव से 25–35% बचत':lang==='te'?'స్ప్రింక్లర్ ద్వారా 25–35% ఆదా':'Sprinkler saves 25–35%'}<br>• ${lang==='hi'?'धान में AWD से 25% बचत':lang==='te'?'వరిలో AWD ద్వారా 25% ఆదా':'AWD in rice saves 25%'}<br>• PM Krishi Sinchai Yojana: 55% ${lang==='hi'?'ड्रिप सब्सिडी':lang==='te'?'డ్రిప్ సబ్సిడీ':'drip subsidy'}!`;
  }

  // ---- SCHEMES ----
  if (isSchemeQ) {
    if (/pm.?kisan/.test(lm)) return `💰 <strong>PM-KISAN:</strong> ₹6,000/${lang==='hi'?'साल':lang==='te'?'సంవత్సరం':'year'} ${lang==='hi'?'में 3 किस्तों में':lang==='te'?'3 వాయిదాలలో':'in 3 installments'}.<br>${lang==='hi'?'पात्रता: सभी जमीन मालिक किसान।':lang==='te'?'అర్హత: అన్ని భూ యజమాని రైతులు.':'All landholder farmers.'}<br>Apply: pmkisan.gov.in | Helpline: 155261`;
    if (/rythu bandhu|ts scheme/.test(lm)) return `🌾 <strong>Rythu Bandhu (Telangana):</strong> ₹5,000/${lang==='hi'?'एकड़/सीजन':lang==='te'?'ఎకరా/సీజన్':'acre/season'} (₹10K/${lang==='hi'?'साल':lang==='te'?'సంవత్సరం':'year'}).<br>Helpline: 1800-599-9970`;
    if (/rythu bharosa|ysr/.test(lm)) return `🏛️ <strong>YSR Rythu Bharosa (AP):</strong> ₹13,500/${lang==='hi'?'साल':lang==='te'?'సంవత్సరం':'year'}. ${lang==='hi'?'किराए के किसान भी पात्र!':lang==='te'?'కౌలు రైతులు కూడా అర్హులు!':'Tenant farmers included!'}<br>Apply: ysrrythubharosa.ap.gov.in`;
    if (/kcc|kisan credit/.test(lm)) return `💳 <strong>Kisan Credit Card:</strong> ${lang==='hi'?'₹3 लाख तक 4% ब्याज पर।':lang==='te'?'₹3 లక్షల వరకు 4% వడ్డీపై.':'Loan up to ₹3 lakh at 4% interest.'} ${lang==='hi'?'किसी भी राष्ट्रीयकृत बैंक से लें।':lang==='te'?'ఏ జాతీయ బ్యాంకు నుండైనా పొందవచ్చు.':'Available at any nationalized bank.'}`;
    if (/fasal bima|crop insurance/.test(lm)) return `🛡️ <strong>PM Fasal Bima Yojana:</strong><br>• ${lang==='hi'?'प्रीमियम: 1.5% रबी, 2% खरीफ':lang==='te'?'ప్రీమియం: 1.5% రబీ, 2% ఖరీఫ్':'Premium: 1.5% Rabi, 2% Kharif'}<br>• ${lang==='hi'?'कवर: बाढ़, सूखा, ओलावृष्टि, रोग':lang==='te'?'కవర్: వరదలు, కరువు, వడగళ్ళు, వ్యాధి':'Covers: Flood, drought, hailstorm, disease'}<br>Apply: pmfby.gov.in | Helpline: 14447`;
    return `🏛️ <strong>${lang==='hi'?'मुख्य किसान योजनाएं':lang==='te'?'ముఖ్య రైతు పథకాలు':'Key Farmer Schemes'}:</strong><br>• PM-KISAN: ₹6K/${lang==='hi'?'साल':lang==='te'?'సంవత్సరం':'yr'}<br>• Fasal Bima: ${lang==='hi'?'फसल बीमा':lang==='te'?'పంట బీమా':'Crop Insurance'}<br>• KCC: 4% ${lang==='hi'?'ब्याज':lang==='te'?'వడ్డీ':'interest'}<br>• Rythu Bandhu (TS): ₹10K/${lang==='hi'?'एकड़':lang==='te'?'ఎకరా':'acre'}<br>• Rythu Bharosa (AP): ₹13.5K/${lang==='hi'?'साल':lang==='te'?'సంవత్సరం':'yr'}<br>• PM Sinchai: 55% ${lang==='hi'?'ड्रिप सब्सिडी':lang==='te'?'సబ్సిడీ':'subsidy'}<br><br>${lang==='hi'?'सरकारी योजनाएं टैब देखें — सभी 17 योजनाएं!':lang==='te'?'ప్రభుత్వ పథకాలు ట్యాబ్ చూడండి — 17 పథకాలు!':'Check Govt. Schemes tab for all 17 schemes!'}`;
  }

  // ---- BUDGET ----
  if (isBudgetQ && ck) {
    return `💰 <strong>${detectedCrop} ${lang==='hi'?'इनपुट बजट':lang==='te'?'ఇన్‌పుట్ బడ్జెట్':'Input Budget'}:</strong><br><br>
• 🌱 ${lang==='hi'?'बीज':lang==='te'?'విత్తనాలు':'Seeds'}: ₹2,000–₹8,000<br>
• 🧪 ${lang==='hi'?'खाद':lang==='te'?'ఎరువులు':'Fertilizers'}: ₹5,000–₹12,000<br>
• 💧 ${lang==='hi'?'सिंचाई':lang==='te'?'నీటిపారుదల':'Irrigation'}: ₹4,000–₹10,000<br>
• 👷 ${lang==='hi'?'मजदूरी':lang==='te'?'కూలి':'Labor'}: ₹6,000–₹15,000<br>
• 🚜 ${lang==='hi'?'कटाई':lang==='te'?'కోత':'Harvest'}: ₹4,000–₹8,000<br><br>
${lang==='hi'?'विस्तृत बजट के लिए':lang==='te'?'వివరణాత్మక బడ్జెట్ కోసం':'For full breakdown use'} <strong>${lang==='hi'?'"फसल बजट" बटन':lang==='te'?'"పంట బడ్జెట్" బటన్':'the Crop Budget button'}!</strong>`;
  }

  // ---- FULL CROP INFO ----
  if (ck && !isProfitQ) {
    return `${ck.emoji} <strong>${detectedCrop} — ${lang==='hi'?'संपूर्ण मार्गदर्शिका':lang==='te'?'సంపూర్ణ మార్గదర్శి':'Complete Guide'}:</strong><br><br>
📅 <strong>${lang==='hi'?'मौसम':lang==='te'?'సీజన్':'Season'}:</strong> ${ck.season}<br>
⏳ <strong>${lang==='hi'?'अवधि':lang==='te'?'వ్యవధి':'Duration'}:</strong> ${ck.duration}<br>
🌱 <strong>${lang==='hi'?'मिट्टी':lang==='te'?'నేల':'Soil'}:</strong> ${ck.soil}<br>
💧 <strong>${lang==='hi'?'पानी':lang==='te'?'నీరు':'Water'}:</strong> ${ck.water}<br>
🌾 <strong>${lang==='hi'?'किस्में':lang==='te'?'రకాలు':'Varieties'}:</strong> ${ck.varieties}<br>
🧪 <strong>${lang==='hi'?'खाद':lang==='te'?'ఎరువులు':'Fertilizer'}:</strong> ${ck.fertilizer}<br>
🦠 <strong>${lang==='hi'?'रोग':lang==='te'?'వ్యాధులు':'Diseases'}:</strong> ${ck.diseases}<br>
🐛 <strong>${lang==='hi'?'कीट':lang==='te'?'తెగుళ్ళు':'Pests'}:</strong> ${ck.pests}<br>
📦 <strong>${lang==='hi'?'उपज':lang==='te'?'దిగుబడి':'Yield'}:</strong> ${ck.yield}<br><br>
💡 <strong>${lang==='hi'?'सुझाव':lang==='te'?'చిట్కా':'Pro Tip'}:</strong> ${ck.tips}`;
  }

  // ---- STATE CROP LIST ----
  if (detectedState && /crop|grow|cultivat|farm|what|फसल|खेती|పంట/.test(lm)) {
    const sd=CROPS[detectedState];
    return `🗺️ <strong>${lang==='hi'?'फसलें':lang==='te'?'పంటలు':'Crops'} — ${stateLabel}:</strong><br><br>
🌟 <strong>${lang==='hi'?'प्रमुख फसलें':lang==='te'?'ప్రధాన పంటలు':'Major Crops'}:</strong><br>${sd.major.map(c=>`• ${EMOJI[c]||'🌾'} ${c}`).join('<br>')}<br><br>
🔹 <strong>${lang==='hi'?'लघु फसलें':lang==='te'?'చిన్న పంటలు':'Minor Crops'}:</strong><br>${sd.minor.map(c=>`• ${EMOJI[c]||'🌾'} ${c}`).join('<br>')}`;
  }

  // ---- GREETINGS ----
  if (/hello|hi |hey|namaste|namaskar|good morning/.test(lm))
    return `👋 <strong>${lang==='hi'?'नमस्ते':'నమస్తే'}!</strong><br><br>${lang==='hi'?'आप पूछ सकते हैं:':lang==='te'?'మీరు అడగవచ్చు:':'You can ask about:'}<br>• ${lang==='hi'?'फसल लाभ (जैसे "तेलंगाना में धान का मुनाफा")':lang==='te'?'పంట లాభాలు ("తెలంగాణలో వరి లాభం")':'Crop profits ("Rice profit in Telangana")'}<br>• ${lang==='hi'?'रोग पहचान':lang==='te'?'వ్యాధి గుర్తింపు':'Disease identification'}<br>• ${lang==='hi'?'सरकारी योजनाएं':lang==='te'?'ప్రభుత్వ పథకాలు':'Government schemes'}<br>• ${lang==='hi'?'दो फसलों की तुलना':lang==='te'?'రెండు పంటల పోలిక':'Compare two crops'}`;

  if (/thank|thanks|dhanyawad|shukriya|dhanyavad/.test(lm))
    return `🙏 ${lang==='hi'?'धन्यवाद! खुशहाल खेती की शुभकामनाएं! 🌾':lang==='te'?'ధన్యవాదాలు! సంతోషకరమైన వ్యవసాయం! 🌾':'Welcome! Happy farming! 🌾'}`;

  // ---- DEFAULT ----
  return `🤖 ${lang==='hi'?'मैं इन विषयों पर जवाब दे सकता हूँ:':lang==='te'?'నేను ఈ విషయాలపై సమాధానం ఇవ్వగలను:':'I can help with:'}<br><br>
• 🌾 <em>${lang==='hi'?'"तेलंगाना में कपास का मुनाफा"':lang==='te'?'"తెలంగాణలో పత్తి లాభం"':'"Rice profit in Telangana"'}</em><br>
• 📊 <em>${lang==='hi'?'"केरल में सबसे अच्छी फसल"':lang==='te'?'"కేరళలో మంచి పంట"':'"Best crop in Kerala"'}</em><br>
• ⚖️ <em>${lang==='hi'?'"कपास बनाम गेहूं"':lang==='te'?'"పత్తి vs గోధుమ"':'"Compare cotton vs wheat"'}</em><br>
• 🦠 <em>${lang==='hi'?'"गन्ने के रोग"':lang==='te'?'"చెరకు వ్యాధులు"':'"Sugarcane diseases"'}</em><br>
• 🧪 <em>${lang==='hi'?'"धान में खाद कैसे दें"':lang==='te'?'"వరికి ఎరువులు ఎలా వేయాలి"':'"Fertilizer for rice"'}</em><br>
• 🏛️ <em>${lang==='hi'?'"PM-KISAN योजना"':lang==='te'?'"PM-KISAN పథకం"':'"PM-KISAN scheme"'}</em><br><br>
${lang==='hi'?`मुझे ${Object.keys(CROP_KB).length} फसलों की जानकारी है!`:lang==='te'?`నాకు ${Object.keys(CROP_KB).length} పంటల సమాచారం ఉంది!`:`I know about ${Object.keys(CROP_KB).length} crops across 6 states!`}`;
}

// =================== NAVIGATION ===================
const PAGE_LABELS_ALL = {
  en: {home:'Home',dashboard:'📊 Dashboard',budget:'💰 Crop Budget',stages:'🌱 Crop Stages',disease:'🔬 Disease Detection',schemes:'🏛️ Govt. Schemes'},
  hi: {home:'होम',dashboard:'📊 डैशबोर्ड',budget:'💰 फसल बजट',stages:'🌱 फसल अवस्था',disease:'🔬 रोग पहचान',schemes:'🏛️ सरकारी योजनाएं'},
  te: {home:'హోమ్',dashboard:'📊 డాష్‌బోర్డ్',budget:'💰 పంట బడ్జెట్',stages:'🌱 పంట దశలు',disease:'🔬 వ్యాధి గుర్తింపు',schemes:'🏛️ ప్రభుత్వ పథకాలు'}
};
let pageHistory = ['home'];
let currentPage = 'home';

function showPage(id, btn) {
  if (currentPage !== id) { pageHistory.push(id); currentPage = id; }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');
  const bar = document.getElementById('breadcrumb-bar');
  if (id === 'home') { bar.classList.remove('show'); } else {
    bar.classList.add('show');
    document.getElementById('bc-current').textContent = PAGE_LABELS_ALL[currentLang][id] || id;
  }
  if (id === 'dashboard') updateDashboard();
  if (id === 'budget') initBudget();
  if (id === 'stages') initStages();
  if (id === 'schemes') initSchemes();
  if (id === 'disease') initDisease();
  window.scrollTo(0, 0);
}

function goBack() {
  const openModal = document.querySelector('.modal-overlay.open');
  if (openModal) { openModal.classList.remove('open'); return; }
  if (pageHistory.length > 1) {
    pageHistory.pop();
    const prev = pageHistory[pageHistory.length - 1];
    currentPage = prev;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(prev).classList.add('active');
    const bar = document.getElementById('breadcrumb-bar');
    if (prev === 'home') { bar.classList.remove('show'); } else {
      bar.classList.add('show');
      document.getElementById('bc-current').textContent = PAGE_LABELS_ALL[currentLang][prev] || prev;
    }
    if (prev === 'dashboard') updateDashboard();
    if (prev === 'budget') initBudget();
    if (prev === 'stages') initStages();
    if (prev === 'schemes') initSchemes();
    if (prev === 'disease') initDisease();
    window.scrollTo(0, 0);
  } else { showPage('home', null); }
}

function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); }));
window.addEventListener('popstate', goBack);

// =================== COUNTER ANIMATION ===================
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.stat-num[data-target]').forEach(el=>{const tg=+el.dataset.target;let c=0;const step=tg/50;const timer=setInterval(()=>{c=Math.min(c+step,tg);el.textContent=Math.floor(c)+(tg>6?'+':'');if(c>=tg)clearInterval(timer);},30);});}});},{threshold:.5});
const ss=document.querySelector('.stats-section');if(ss)observer.observe(ss);
