// SkillUp Imo Graphic Design mock exam supplied by the learner.
// Preserve as a separate 40-question source bank; existing course questions remain untouched.
(function(){
 const course=(window.SKILLUP_COURSES||[]).find(c=>c.id==="graphic-design");
 if(!course)return;
 const rows=[
["What is Graphic Design?",["Drawing on paper only","Creating visual designs like flyers, logos, posters using pictures, text and colours","Editing videos","Repairing phones"],1],
["Who is a Graphic Designer?",["A person who sells clothes","A person who creates designs for businesses","A driver","A teacher"],1],
["Which app is MOST popular for beginners to design flyers?",["Excel","Canva","CapCut","WhatsApp"],1],
["Which app is used for professional design?",["Photoshop / Illustrator / CorelDRAW","WhatsApp","TikTok","Calculator"],0],
["What is a Flyer?",["A type of phone","A small design used to advertise a business, event or product","A type of video","A type of music"],1],
["What is a Logo?",["A picture of a person","A small symbol / sign that represents a business","A type of flyer","A type of video"],1],
["What is a Poster?",["A big design used to advertise, like for church program, party, movie","A type of phone","A type of song","A type of food"],0],
["What is a Banner?",["A long/wide design used for Facebook cover, YouTube, or events","A type of phone","A type of video","A type of food"],0],
["What is Colour in design?",["The sound of design","The colours used to make design beautiful and attract people","The size of design","The text of design"],1],
["Which colours are called Primary Colours?",["Red, Blue, Yellow","Black, White, Grey","Pink, Purple, Orange","Green, Brown, Gold"],0],
["What is Font / Typography?",["The style of text / letters used in design","The colour of design","The picture in design","The size of phone"],0],
["Which font is BEST for a flyer?",["Use 10 different fonts","Use 1 or 2 clear and readable fonts","Use tiny font nobody can read","Use only capital letters"],1],
["What is an Image in design?",["A song","A picture / photo used in design","A video","A phone"],1],
["What is Background in design?",["The front text","The colour or picture behind the main design","The logo","The phone number"],1],
["What is White Space in design?",["Empty space that makes design clean and easy to read","White paint","White paper","White phone"],0],
["What is Alignment in design?",["Arranging text and pictures neatly in a straight line","Scattering things anyhow","Making design dirty","Using many colours"],0],
["What is Contrast in design?",["Using same colour for everything","Using opposite colours, e.g. black text on white background, to make it stand out","Using tiny text","Using no pictures"],1],
["Why is Contrast important?",["To confuse people","To make text easy to read and design attractive","To waste time","To make design ugly"],1],
["What is Hierarchy in design?",["Arranging most important information biggest / boldest","Making everything same size","Hiding information","Using many colours"],0],
["In a flyer, what should be the BIGGEST text?",["Phone number",'The main headline / title, e.g. "MEGA SALES"',"The date","The address"],1],
["What must a business flyer ALWAYS have?",["Only pictures","Business name, what you sell, price, phone number / WhatsApp, location","Only colours","Only logo"],1],
["What is a Template in Canva?",["A ready-made design you can edit and change","A type of phone","A type of video","A type of food"],0],
["What is an Element in Canva?",["Shapes, lines, icons, stickers you add to design","A type of phone","A type of song","A type of video"],0],
["What is a Mockup?",["A design shown on a real object like t-shirt, business card, phone to show how it will look","A fake phone","A type of video","A type of food"],0],
["What is Branding?",["Changing colours every day","Keeping same logo, colours and style for a business so people can recognize it","Using many fonts","Copying other businesses"],1],
["What is a Business Card?",["A small card with your name, business, phone number and what you do","A bank card","A SIM card","A school ID"],0],
["What is the correct size for Instagram Post in Canva?",["1080 x 1080 (Square)","100 x 100","10 x 10","5000 x 5000"],0],
["What is the correct size for WhatsApp Status / Story?",["Square","Vertical / Portrait - 1080 x 1920","Horizontal","Tiny"],1],
["What is Resolution / Quality?",["How clear or blurry a picture is","How big a phone is","How loud a video is","How long a video is"],0],
["Why should you use high-quality pictures?",["To make design blurry","To make design look professional and clear","To waste data","To confuse people"],1],
["What is Copyright in design?",["Copying any picture from Google without permission","Using only pictures you have right to use, or your own pictures","Stealing designs","Copying logos"],1],
["What should you do before sending design to client?",["Send without checking","Check spelling, phone number, price, and make sure design is clean","Delete design","Send to friends first"],1],
["What is a Revision?",["A new client","When client asks you to correct or change something in design","A type of payment","A type of app"],1],
["What is a Portfolio for a designer?",["A bag","Samples of your past designs to show clients what you can do","A phone","A certificate"],1],
["How does a Graphic Designer make money?",["By begging","By charging clients for flyers, logos, posters, banners","By watching videos","By liking posts"],1],
["What is a Colour Palette?",["A set of colours chosen for a design / business","A type of paint","A type of phone","A type of food"],0],
["Which combination is good for readability?",["Yellow text on white background","Black text on white background / White text on black background","Red text on green background","Light pink on white"],1],
['What is the use of "Download" in Canva?',["To delete design","To save design as PNG / JPG / PDF to send to client or print","To close Canva","To play music"],1],
["Which file is BEST for printing a flyer?",["PNG / PDF (High Quality)","Blurry screenshot","WhatsApp compressed image","Low quality image"],0],
['If a client says "My flyer is too crowded", what should you do?',["Add more pictures","Remove some things, add white space, make it simple and clean","Add more colours","Ignore client"],1]
 ];
 const seen=new Set(course.questions.map(q=>String(q[0]).trim().toLowerCase()));
 let added=0;
 rows.forEach((r,i)=>{
  const key=r[0].trim().toLowerCase();
  if(seen.has(key))return;
  const correct=r[2];
  const explanation="The supplied mock-exam answer key identifies this option as correct: "+r[1][correct]+".";
  course.questions.push([r[0],r[1],correct,explanation,"Graphic Design Mock Exam","beginner"]);
  seen.add(key);added++;
 });
 window.SKILLUP_GRAPHIC_DESIGN_SOURCE={total:rows.length,added,questions:rows.length};
})();
