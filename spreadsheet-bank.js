// Curated core questions from the user-supplied workbook.
// The workbook repeats these 10 core questions across 77 scenario-labelled sets.
// Repeated copies are intentionally not counted as additional unique questions.
window.SKILLUP_SPREADSHEET_BANK = {
"ai-prompt":[
["What is zero-shot prompting?",["Fine-tuning a model","Few-shot prompting","Training from scratch","Asking an AI to perform a task without providing any examples"],3,"Zero-shot prompting asks the model to perform a task without examples."],
["Which technique asks an AI to work through intermediate steps before answering?",["Token truncation","Temperature scaling","Chain-of-Thought prompting","Zero-shot prompting"],2,"Chain-of-Thought prompting requests intermediate reasoning steps; users should still verify the final answer."],
["What does the temperature setting influence in a language model?",["Maximum word count","Model file size","Internet speed","Randomness in generated responses"],3,"Lower settings generally make outputs more predictable; higher settings generally increase variation."],
["What is a system prompt used for?",["Clearing browser cache","Compiling code","Setting the AI's role, tone and behavioural instructions","Encrypting passwords"],2,"A system prompt establishes high-level instructions and boundaries for the assistant."],
["What is an AI hallucination?",["A server going offline","A black-and-white image","A plausible-sounding but inaccurate or fabricated output","A refusal to answer"],2,"AI-generated claims can be incorrect even when expressed confidently; check important facts."],
["What is few-shot prompting?",["Deleting chat history","Limiting output to three words","Running several models at once","Providing a few examples in the prompt"],3,"Examples demonstrate the pattern or format expected in the response."],
["What is a token in a large language model?",["A cryptocurrency coin","A USB security key","A chunk of text processed by the model","A verified user badge"],2,"Tokens are units of text, such as word pieces or punctuation, processed by a language model."],
["Why use delimiters such as triple quotes or XML tags in a prompt?",["To make AI faster","To compress text","To separate instructions from supplied data","To bypass safety filters"],2,"Delimiters clarify boundaries between instructions and data; they do not by themselves prevent prompt injection."],
["What is Retrieval-Augmented Generation (RAG)?",["Connecting a model to relevant external information before it answers","Compressing video","Generating passwords","Training only on images"],0,"RAG retrieves relevant material from connected sources to help ground a response; retrieval quality still matters."],
["What is prompt injection?",["Translating a prompt","Saving a prompt as a template","An input designed to make an AI ignore its intended instructions","Adding memory to a GPU"],2,"Prompt injection attempts to override an application's intended instructions through untrusted input."]
],
"graphic-design":[
["Which colour mode is commonly used for print production?",["HEX","RGB","CMYK","HSL"],2,"CMYK uses cyan, magenta, yellow and key (black) inks for print workflows."],
["Which colour mode is commonly used for digital screens?",["RGB","Grayscale","CMYK","Pantone Spot"],0,"Screens create colour using red, green and blue light."],
["What does DPI stand for in print design?",["Dots Per Inch","Dynamic Print Interface","Digital Pixel Index","Design Page Integration"],0,"DPI describes printer dot density; image resolution is often specified separately in pixels per inch."],
["What is kerning in typography?",["Adjusting space between a particular pair of letters","Adjusting line spacing","Right-aligning text","Changing font weight"],0,"Kerning corrects uneven-looking gaps between individual character pairs."],
["What is leading in typography?",["Paragraph width","Space between letters","Vertical spacing between lines","The first letter of a chapter"],2,"Leading is the distance between lines of type."],
["Which file format supports transparency for common web graphics?",["TXT","JPG","PNG","BMP"],2,"PNG supports an alpha channel for transparent areas."],
["What is a key advantage of vector graphics?",["They cannot be edited","They can be scaled without pixelation","They are best for every photograph","They only use black and white"],1,"Vector artwork uses paths and shapes, so it can be resized without the pixelation of raster images."],
["What is visual hierarchy?",["Adding borders around every word","Arranging elements to communicate their relative importance","Putting all images at the bottom","Using one font size everywhere"],1,"Size, contrast and placement guide the viewer toward the most important information."],
["What is bleed in print layout?",["Removing every margin","A red gradient","Ink smudging","Extending artwork beyond the trim edge"],3,"Bleed helps prevent unwanted white edges after printed material is trimmed."],
["What is negative space in a design?",["A dark colour","An error in the artwork","The empty space around and between elements","A drop shadow"],2,"Negative space gives elements room to breathe and improves clarity."]
],
"virtual-assistant":[
["Which tool is commonly used to schedule meetings across time zones?",["WinRAR","VLC","Calendly","Audacity"],2,"Scheduling tools such as Calendly let invitees choose available times and handle time-zone differences."],
["What does inbox zero mean?",["Having no email subscribers","Blocking all email","Deleting every message unread","Keeping the inbox empty or manageable through regular processing"],3,"Messages are processed by replying, delegating, archiving or scheduling follow-up."],
["Which workflow method uses columns such as To Do, Doing and Done?",["Kanban","Six Sigma","DevOps","Waterfall"],0,"Kanban boards make work stages and task progress visible."],
["What does NDA mean in client onboarding?",["New Digital Account","Non-Disclosure Agreement","Network Delivery Agent","National Data Archive"],1,"A non-disclosure agreement sets rules for protecting confidential information."],
["What is buffer time in calendar management?",["Deleting cancelled events","Time offline every weekend","A short gap between meetings for preparation or delays","An overtime calculation"],2,"Buffer time reduces the risk of back-to-back meetings and gives room for transitions."],
["Which Google Workspace tool is designed for collaborative spreadsheets?",["Google Keep","Google Forms","Google Slides","Google Sheets"],3,"Google Sheets supports shared spreadsheet editing and collaboration."],
["What does CRM stand for?",["Client Resource Manual","Cloud Routing Module","Creative Report Maker","Customer Relationship Management"],3,"A CRM system helps track customer details, interactions and sales or support activity."],
["What is a safer way to handle a client's login credentials?",["Use an approved password manager with delegated access","Send passwords by public group chat","Put them in an open document","Reuse one password for every client"],0,"Use approved secure access-sharing methods and avoid exposing passwords in plain text."],
["What are meeting minutes?",["A written summary of discussions, decisions and action items","An audio file","A countdown timer","The length of the meeting"],0,"Minutes help participants remember decisions, responsibilities and deadlines."],
["Which status tells a team that a virtual assistant is available?",["Archived","Active or Online","Out of Office","Do Not Disturb"],1,"Clear availability status helps colleagues know when to contact someone."]
],
"drone-pilot":[
["What does UAV stand for?",["Universal Aviation Vector","Upper Air Velocity","Unrestricted Aerial View","Unmanned Aerial Vehicle"],3,"UAV means unmanned aerial vehicle, commonly called a drone."],
["Which sensor can help a drone estimate altitude using air pressure?",["Hygrometer","Photodiode","Thermometer","Barometer"],3,"A barometer measures air pressure, which can help a flight controller estimate altitude."],
["What is the main function of a drone gimbal?",["Stabilising the camera","Increasing propeller speed","Boosting GPS signal","Charging the battery"],0,"A gimbal counteracts aircraft movement to keep the camera footage steadier."],
["What does VLOS mean in drone operations?",["Variable Lift Output Speed","Visual Line of Sight","Video Link Over Satellite","Vertical Landing Operating System"],1,"Visual line of sight means the pilot can maintain unaided visual contact with the aircraft, subject to applicable rules."],
["Which battery type is common in consumer drones?",["Nickel-Cadmium","Lead-Acid","Alkaline AA","Lithium Polymer (LiPo)"],3,"LiPo batteries offer high power relative to their weight and require careful handling."],
["What does Return to Home usually do?",["Waits until the battery dies","Immediately switches off motors","Returns the drone toward a recorded home point","Flies to the nearest airport"],2,"Return-to-Home is a programmed recovery feature; pilots must configure and monitor it safely."],
["What is yaw in drone movement?",["Rotation around the vertical axis","Tilting sideways","Moving forward or backward","Climbing vertically"],0,"Yaw changes the direction the drone's nose points."],
["What does the Kp-index measure?",["Wind speed","Geomagnetic activity that can affect satellite navigation","Camera focus","Battery voltage"],1,"High geomagnetic activity can disturb GNSS signals; pilots should consult current operational guidance."],
["What is a no-fly zone?",["An indoor flight arena","A free Wi-Fi area","A place with no wind","Airspace where flights are prohibited or require authorisation"],3,"Restricted airspace may include airports and other protected locations; check current aviation rules."],
["What belongs in a pre-flight inspection?",["Propellers, battery, controls, navigation status and weather","Only the memory card brand","Only the carrying case","Only screen brightness"],0,"A systematic pre-flight check helps identify equipment, battery and environmental risks."]
],
"video-photo":[
["What does FPS mean in video editing?",["Full Pixel Saturation","Focal Point Scale","Frames Per Second","File Processing Speed"],2,"Frames per second describes how many frames are displayed each second."],
["What is B-roll?",["A background audio track","Supplementary footage used with the main footage","Rejected blurry footage","The end credits"],1,"B-roll adds context and visual variety to the main story."],
["What is the Rule of Thirds?",["Using only three colours","Taking three photographs","Splitting a video into three parts","Dividing the frame into a 3 by 3 grid to guide composition"],3,"Placing subjects near grid lines or intersections can create a balanced composition."],
["What does ISO control in a camera?",["Lens focal length","Shutter duration","Sensor sensitivity to light","Battery percentage"],2,"Higher ISO can brighten an image but may also increase visible image noise."],
["What is colour grading?",["Adding subtitles","Adjusting audio volume","Styling colours and tones to create a consistent look or mood","Converting every clip to black and white"],2,"Colour grading shapes the visual style after basic exposure and colour correction."],
["What is a jump cut?",["An abrupt edit between similar shots of the same subject","A slow zoom out","Flipping footage upside down","A fade to black"],0,"Jump cuts can shorten pauses and create a fast-paced editing style."],
["Which format can preserve camera sensor data for flexible editing?",["JPEG","RAW","WEBP","GIF"],1,"RAW files retain substantial image data for later exposure and colour adjustments."],
["What does aperture affect besides exposure?",["Audio bitrate","Depth of field","Frame rate","Memory card speed"],1,"A wider aperture generally creates a shallower depth of field and more background blur."],
["What is keyframing in video editing?",["Setting points that define changes to properties over time","Locking the timeline","Exporting a screenshot","Deleting unused clips"],0,"Keyframes animate properties such as position, scale and opacity."],
["Which dimensions represent Full HD video?",["1920 × 1080","1280 × 720","640 × 480","3840 × 2160"],0,"1920 by 1080 pixels is commonly called Full HD or 1080p."]
],
"computer-appreciation":[
["Which component is often called the brain of a computer?",["Monitor","CPU","Hard drive","Power supply"],1,"The central processing unit executes instructions and performs calculations."],
["What is the main difference between RAM and ROM?",["RAM is external; ROM is a keyboard","RAM is temporary working memory; ROM is non-volatile memory","They are identical","RAM stores movies; ROM connects Wi-Fi"],1,"RAM is generally volatile working memory; ROM is non-volatile and commonly stores firmware."],
["Which shortcut copies selected text or files in Windows?",["Ctrl + P","Alt + F4","Ctrl + C","Ctrl + Z"],2,"Ctrl + C copies selected content; Ctrl + V pastes it."],
["What is an operating system?",["A word-processing document","A motherboard cable","Only an antivirus scanner","System software that manages hardware and software resources"],3,"Windows, macOS and Linux are examples of operating systems."],
["Which of these is an input device?",["Keyboard","Monitor","Speaker","Printer"],0,"A keyboard sends typed information into a computer."],
["What does URL stand for?",["User Registration List","Uniform Resource Locator","Unified Random Logic","Universal Routing Link"],1,"A URL is the address used to locate a resource on the web."],
["What is cloud storage?",["Printing files on paper","Saving files on remote internet-connected servers","Saving files in the Recycle Bin","Using only a USB drive"],1,"Cloud storage lets users store and access files through an internet service."],
["Which extension commonly identifies a modern Microsoft Word document?",[".pptx",".xlsx",".mp3",".docx"],3,"The .docx extension is used by modern Microsoft Word documents."],
["What is phishing?",["Speeding up downloads","Updating an operating system","Cleaning computer dust","A deceptive message designed to steal information or access"],3,"Phishing impersonates a trusted source to trick people into revealing data or clicking unsafe links."],
["What does Ctrl + Z usually do?",["Undo the last action","Zoom in","Close a window","Save a file"],0,"Undo reverses the most recent supported edit or action."]
],
"voice-acting":[
["What is a pop filter used for in voice recording?",["Charging a microphone","Adding echo","Reducing bursts of air from P and B sounds","Changing room temperature"],2,"A pop filter reduces plosive bursts reaching the microphone."],
["What is acoustic treatment in a recording space?",["Increasing speaker volume","Adding background music","Using absorptive materials to reduce reflections and echo","Blocking outside traffic only"],2,"Acoustic treatment reduces room reflections and reverberation in recordings."],
["What is cold reading in voice acting?",["Reading without emotion","Performing a script with little or no prior rehearsal","Whispering into the microphone","Recording in a cold room"],1,"Cold reading tests how well a performer interprets unfamiliar copy."],
["What is pacing in voiceover delivery?",["Measuring file size","Walking around the studio","The speed and rhythm of spoken words","Adjusting microphone height"],2,"Pacing affects clarity, emphasis and the mood of a performance."],
["Why do voice actors keep hydrated?",["To permanently deepen the voice","To clean the microphone","To replace warm-ups","To help reduce dry mouth and support comfortable speaking"],3,"Adequate hydration supports vocal comfort; individual preferences about water temperature vary."],
["What is the proximity effect with a directional microphone?",["More bass when speaking very close to the microphone","Feedback from speakers","Loss of stereo width","Phone battery drain"],0,"Close microphone placement can increase low-frequency response on many directional microphones."],
["What is a demo reel?",["A short showcase of a voice actor's range and styles","A script template","A microphone stand","A blank tape"],0,"A demo reel lets potential clients hear representative performances."],
["What is inflection in speech?",["Clearing the throat","Changes in pitch and tone that help convey meaning or emotion","Breathing loudly","Speaking in a monotone"],1,"Changes in pitch can signal emphasis, emotion or whether a phrase is a question."],
["Which format is commonly used for high-quality uncompressed voice recordings?",["WAV","MP3","OGG","AAC"],0,"WAV can store uncompressed PCM audio and is widely used in production workflows."],
["What is gain staging?",["Setting audio levels to avoid clipping and excessive noise","Speeding up playback","Adding autotune","Exporting stereo tracks"],0,"Good gain staging keeps recording levels healthy without clipping or unnecessary noise."]
],
"ai-content":[
["What is a sound workflow for AI-assisted content creation?",["Publish without reviewing","Human planning, AI drafting, then human fact-checking and editing","Avoid all editing","Copy raw AI output blindly"],1,"Human oversight improves accuracy, originality and consistency with the intended voice."],
["How can a creator guide an AI to maintain a consistent brand voice?",["Request one-word answers","Avoid describing the audience","Provide style guidance and suitable examples","Use random instructions each time"],2,"Style guidance and examples help establish tone, vocabulary and structure."],
["What is content repurposing?",["Translating into dead languages","Deleting old posts","Copying competitors word for word","Adapting one core piece into formats such as a blog, video script and social posts"],3,"Repurposing adapts useful material for different audiences and channels."],
["Why fact-check AI-written articles before publishing?",["It automatically increases word count","Search engines ban verified facts","AI can invent statistics, dates or citations","AI refuses to write numbers"],2,"Check claims and citations against reliable sources before publication."],
["What is text-to-speech AI used for?",["Transcribing speech into text","Compressing PDFs","Generating 3D models","Turning written scripts into spoken audio"],3,"Text-to-speech converts written text into generated speech."],
["What is a hook in a short-form video script?",["The file name","An opening designed to capture attention","The background music volume","The final subscribe button"],1,"A clear opening gives viewers a reason to keep watching."],
["Which aspect ratio is commonly used for vertical short-form videos?",["4:3","1:1","16:9","9:16"],3,"A 9:16 frame fills a typical phone screen in portrait orientation."],
["What is AI upscaling?",["Converting video to audio","Removing a background","Increasing resolution while reconstructing image detail","Reducing frame rate"],2,"Upscaling creates a larger image or video; results should still be checked for artefacts."],
["What is an audience persona?",["Ignoring reader needs","Using jargon for everyone","A description of the intended audience that guides content","Writing only about the creator"],2,"An audience persona summarises reader needs, goals and context to guide communication."],
["What copyright issue can arise with purely AI-generated works?",["Some jurisdictions may require human authorship for copyright protection","Copyright always lasts 500 years","AI companies automatically own every idea","All AI content is illegal"],0,"Copyright treatment varies by jurisdiction; human creative contribution and local law matter."]
],
"digital-marketing":[
["What does SEO stand for?",["Site Encryption Order","Sales Execution Online","Social Engagement Outreach","Search Engine Optimisation"],3,"SEO improves a website's visibility in unpaid search results."],
["What does CTR mean in digital advertising?",["Click-Through Rate","Cost To Run","Customer Target Ratio","Content Traffic Reach"],0,"CTR is the proportion of impressions that result in clicks."],
["What is a conversion in digital marketing?",["Viewing an ad without clicking","Logging out of social media","Completing a desired action such as buying or signing up","Changing a PDF to Word"],2,"A conversion is an action that supports the campaign's goal."],
["What is A/B testing?",["Comparing two versions to see which performs better","Running ads only on two days","Deleting half a campaign","Emailing people whose names start with A or B"],0,"A/B testing compares variants, ideally changing one key element at a time."],
["What is the difference between organic and paid traffic?",["Organic is only mobile; paid is desktop","Organic requires ad spend; paid is free","Organic comes from unpaid discovery; paid comes from advertising","There is no difference"],2,"Organic traffic comes from unpaid discovery; paid traffic is generated through advertising spend."],
["What is a call to action (CTA)?",["A privacy footer","A complaint hotline","A prompt telling the audience what to do next","An unsubscribed email"],2,"A CTA gives the audience a clear next step, such as registering or shopping."],
["What does CPC mean in pay-per-click advertising?",["Channel Promotion Code","Content Per Campaign","Cost Per Click","Customer Purchase Count"],2,"CPC is the amount paid for each ad click."],
["What is an email lead magnet?",["A fridge magnet","A spam filter","An unverified phone list","A useful free resource offered in exchange for an email address"],3,"A checklist or guide can encourage interested visitors to subscribe."],
["What is retargeting?",["Blocking repeat visitors","Changing a logo weekly","Showing ads to people who previously visited or engaged with a brand","Emailing random strangers"],2,"Retargeting can reconnect with people who have already shown interest."],
["Which metric counts how many times an ad is displayed?",["Churn rate","Conversions","Impressions","Bounce rate"],2,"Impressions count ad displays, whether or not someone clicks."]
],
"data-analysis":[
["Which Excel function calculates the arithmetic mean of a range?",["=SUM()","=AVERAGE()","=COUNT()","=MEDIAN()"],1,"AVERAGE adds the selected numeric values and divides by the number of values."],
["What is the median of a dataset?",["The sum of all values","The middle value after sorting the data","The difference between maximum and minimum","The most frequent value"],1,"The median is the central value in ordered data and is less affected by extreme outliers than the mean."],
["Which SQL clause filters rows using a condition?",["WHERE","SELECT","GROUP BY","ORDER BY"],0,"WHERE filters records according to a condition."],
["What is data cleaning?",["Finding and correcting inaccurate, duplicate, incomplete or inconsistent data","Changing chart colours","Deleting the whole database","Printing spreadsheets"],0,"Cleaning improves data quality before analysis."],
["Which chart is commonly used to show a trend over time?",["Scatter plot","Pie chart","Line chart","Radar chart"],2,"A line chart makes changes over an ordered time sequence easy to see."],
["What does VLOOKUP do in Excel?",["Creates a pivot chart","Sorts text","Deletes duplicates","Looks for a value in the first column and returns a related value from the same row"],3,"VLOOKUP searches vertically in the first column of a range and returns a value from a specified column."],
["What is a PivotTable used for?",["Drawing shapes","Encrypting a workbook","Summarising and analysing data by grouping fields","Checking spelling"],2,"PivotTables summarise large datasets using totals, counts and other aggregations."],
["What is an outlier in statistics?",["A value that differs markedly from most observations","A missing column heading","A sorted list","The dataset average"],0,"An outlier may reflect an error or a genuine unusual observation and should be investigated."],
["Which SQL command retrieves data from a table?",["SELECT","DROP","DELETE","INSERT"],0,"SELECT returns chosen columns and rows from a database query."],
["What is correlation?",["Proof that one variable causes another","A measure of how two variables move together","A database backup","A chart type"],1,"Correlation describes association; it does not by itself establish causation."]
],
"cctv-engineer":[
["What does CCTV stand for?",["Cloud Camera Tracking View","Central Camera Transmission Video","Continuous Cable TV","Closed-Circuit Television"],3,"CCTV video is transmitted to a limited set of monitors or recording devices."],
["What does PoE mean in IP camera installations?",["Pixel Output Enhancement","Point of Entry","Port of Exit","Power over Ethernet"],3,"PoE can carry electrical power and network data over one Ethernet cable."],
["What is a common difference between an NVR and a DVR?",["DVRs only work wirelessly","There is no difference","NVRs work with IP cameras; DVRs commonly record analogue camera signals","NVRs cannot use hard drives"],2,"NVR systems record network video streams; DVR systems commonly encode analogue camera feeds."],
["Which cable is commonly used with analogue HD CCTV cameras?",["VGA","Fibre patch cable only","RG59 coaxial cable","HDMI"],2,"RG59 coaxial cable is commonly used to carry analogue video signals."],
["What does IR mean in a night-vision camera?",["Internal Recording","Infrared","Instant Replay","Image Resolution"],1,"Infrared illumination helps cameras capture images in low-light conditions."],
["What is a BNC connector commonly used for?",["Connecting coaxial video cable","Powering a mains outlet","Connecting a Wi-Fi router","Connecting an HDMI display"],0,"BNC connectors provide a locking connection for coaxial video systems."],
["What does an IP66 or IP67 rating describe on a camera housing?",["Battery hours","Internet address","Protection against dust and water ingress","Megapixel count"],2,"IP ratings describe enclosure protection against solids and water under specified test conditions."],
["Why use a surveillance-rated hard drive in a recorder?",["It needs no power","It stores audio only","It is designed for continuous video-writing workloads","It is always physically smaller"],2,"Surveillance drives are designed for sustained recording workloads."],
["What does focal length affect on a CCTV lens?",["Field of view and image magnification","Storage capacity","Power cable length","Glass thickness"],0,"A shorter focal length generally gives a wider field of view; a longer one gives a narrower view."],
["What is the purpose of a UPS in a CCTV installation?",["Providing backup power during an outage","Cleaning camera lenses","Increasing internet speed","Increasing frame rate"],0,"A UPS can keep cameras and recording equipment running briefly during a power interruption."]
],
"phone-repairs":[
["What helps protect phone circuit boards from static electricity during repair?",["Hot glue gun","ESD wrist strap and anti-static mat","Standard pliers","Hammer"],1,"Electrostatic discharge can damage sensitive electronic components."],
["Which device commonly converts wall AC power into regulated DC for phone charging?",["Charging adapter","Loudspeaker","Proximity sensor","Vibration motor"],0,"A suitable charging adapter supplies regulated DC power to the phone."],
["What is a multimeter used for in phone repair?",["Flashing firmware","Measuring voltage, resistance and continuity","Heating screen adhesive","Polishing glass"],1,"A multimeter helps diagnose electrical faults and check circuit paths."],
["What is a safe first step before disconnecting internal phone flex cables?",["Connect the charger","Disconnect the battery using the proper procedure","Heat the battery","Pull the cable forcefully"],1,"Power should be isolated before working on internal connectors, following the device's service guidance."],
["What is a hot-air rework station used for?",["Inflating screen protectors","Drying clothes","Heating solder for surface-mount component work","Cooling a processor"],2,"Controlled hot air is used by trained technicians for soldering and desoldering surface-mount components."],
["What does reballing mean in micro-soldering?",["Replacing screen glass","Cleaning a charging port","Resetting a phone","Replacing solder balls on a BGA chip before reattachment"],3,"Reballing renews the solder connections beneath a ball-grid-array component."],
["What is commonly used to clean suitable electronic board residue?",["Tap water","High-purity isopropyl alcohol","Window cleaner","Cooking oil"],1,"Appropriate high-purity isopropyl alcohol can remove some flux residues; use safe procedures and manufacturer guidance."],
["What symptom can indicate a faulty digitizer?",["Blurry rear camera","No vibration","Crackling speaker","The display shows an image but touch input fails or behaves inaccurately"],3,"The digitizer detects touch, so a fault can affect touch response while the image remains visible."],
["Why must a swollen lithium-ion battery never be punctured?",["It may ignite, vent hazardous gases or cause a fire","It weakens Wi-Fi","It damages a screen protector","It deletes photos"],0,"A damaged lithium-ion battery can enter thermal runaway; do not puncture or compress it."],
["What does continuity testing check?",["Speaker loudness","Screen brightness","Whether an electrical path is complete","Storage capacity"],2,"A continuity test checks whether a conductive path is connected."]
],
"clean-energy":[
["What do solar photovoltaic panels convert into electrical energy?",["Sunlight","Water pressure","Geothermal steam","Wind speed"],0,"PV cells convert light energy into direct-current electricity."],
["What is the primary role of a solar inverter?",["Storing electricity overnight","Cooling batteries","Converting DC electricity into AC electricity for compatible appliances","Cleaning panels"],2,"Many household appliances use AC while solar panels produce DC."],
["What does a solar charge controller do?",["Connects TV antennas","Regulates charging from panels to protect batteries","Converts AC to DC","Measures humidity"],1,"A charge controller manages charging and helps prevent battery overcharge."],
["Which battery chemistry is commonly selected for long cycle life in modern solar storage?",["Flooded lead-acid","Zinc-carbon","Alkaline","Lithium iron phosphate (LiFePO4)"],3,"LiFePO4 batteries often offer long cycle life when used within their specified limits."],
["What is depth of discharge (DoD)?",["Panel tilt angle","Inverter weight","Pole burial depth","The percentage of a battery's capacity that has been used"],3,"Depth of discharge describes how much of the battery's usable capacity has been taken out."],
["What does kWh measure?",["Instantaneous voltage","Electrical energy used or generated over time","Sunlight temperature","Wire thickness"],1,"One kilowatt-hour is the energy used by a 1,000-watt load running for one hour."],
["What should determine the orientation and tilt of solar panels at a site?",["Site location, sun path, shading and system design","Avoiding rainfall","Prevailing wind direction only","Inverter brand"],0,"Panel orientation and tilt should be designed for the site's latitude, sun path, shading and energy goals."],
["What is shading loss in a solar array?",["Reduced output when shadows cover part of a panel or array","Paint fading","Night-time standby","Panels cooling down"],0,"Shading can reduce output, sometimes affecting other modules in the same electrical string."],
["What is a difference between off-grid and hybrid solar systems?",["Off-grid operates independently of the utility grid; hybrid can combine solar, storage and grid power","They are identical","Hybrid systems never use solar","Off-grid systems never use batteries"],0,"A hybrid system can coordinate several energy sources, while an off-grid system is designed to operate independently."],
["Which device protects a DC solar circuit against overcurrent?",["Ordinary light switch","Rubber mat","Cable tie","A correctly rated DC fuse or circuit breaker"],3,"DC-rated protective devices interrupt unsafe overcurrent; selection and installation require qualified design."]
]
};
