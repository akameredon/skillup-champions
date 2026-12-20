// Final buffer questions: two additional original items per course to ensure
// every course reaches the 50-question mixed practice threshold after deduplication.
(function(){
const add={
"ai-prompt":[
["An AI is asked to summarise a 20-page report in 100 words. What should the user check?",["Whether the summary preserves the report's key points and does not invent details","Whether it uses the same number of paragraphs as the report","Whether it includes unrelated opinions","Whether it hides uncertainty"],0,"A short summary should preserve the source's meaning and remain faithful to its evidence.","Summarisation","Intermediate"],
["A prompt says “never mention uncertainty” while asking for medical advice. What is the best response?",["Keep appropriate uncertainty and recommend qualified medical guidance","Hide all limitations","Invent a diagnosis","Pretend the AI is a doctor"],0,"Prompts should not suppress important safety information or create false certainty.","Safety","Advanced"]
],
"graphic-design":[
["A client sends a photo from WhatsApp that looks soft when printed. What should the designer request?",["The original high-quality image file","A screenshot of the same screenshot","A compressed thumbnail","A cropped icon"],0,"The original file usually preserves more image detail than a forwarded or compressed copy.","Image quality","Beginner"],
["A designer places a heading over a busy photograph. What can improve readability without hiding the image?",["A subtle overlay or controlled text panel with sufficient contrast","A smaller font with no contrast","More background details","Random letter spacing"],0,"A controlled overlay can separate text from a complex background and improve legibility.","Composition","Intermediate"]
],
"virtual-assistant":[
["A client asks for a task update while you are still waiting for information. What should you say?",["State what is complete, what is pending and what information is needed","Claim the task is finished","Ignore the message","Invent a delivery time"],0,"Honest status updates help clients understand blockers and next steps.","Communication","Beginner"],
["A shared document contains comments from several reviewers. What should the VA do before finalising it?",["Resolve or flag comments and confirm the approved version","Delete all comments without checking","Send every draft as final","Change the document owner"],0,"Review comments and version approval before distributing a final document.","Document control","Intermediate"]
],
"drone-pilot":[
["A drone's compass warning appears before take-off. What is the safest choice?",["Follow the manufacturer's troubleshooting procedure and do not launch until the warning is resolved","Ignore it if the camera works","Fly near metal structures to test it","Disable all alerts"],0,"Navigation warnings should be resolved before flight because they may affect safe control.","Pre-flight checks","Advanced"],
["A pilot plans a flight over a crowded market. What should be assessed first?",["Whether the operation is permitted and how people can be kept safe from the aircraft","Only the camera zoom","The social media caption","The colour of the propellers"],0,"Crowded areas raise significant safety and permission concerns; do not proceed without lawful controls.","Risk management","Advanced"]
],
"video-photo":[
["A photographer wants the subject sharp while the background is soft. Which camera control most directly affects depth of field?",["Aperture","White balance","Audio gain","Frame rate"],0,"A wider aperture generally produces a shallower depth of field, depending on lens and distance.","Camera settings","Intermediate"],
["A video is intended for viewers who watch without sound. What should be included?",["Accurate captions or on-screen text that carries essential information","Only background music","A silent black screen","Unlabelled sound effects"],0,"Captions make spoken information accessible when audio is unavailable or muted.","Accessibility","Beginner"]
],
"computer-appreciation":[
["A computer shows a message that storage is almost full. What is a sensible first step?",["Review storage usage and remove or archive files safely after checking backups","Delete system folders at random","Format every drive immediately","Disable the keyboard"],0,"Check what uses storage and protect important data before removing files.","Maintenance","Beginner"],
["A user needs to collaborate on one document with a team. What is a useful approach?",["Use an approved shared document with controlled permissions and version history","Send unrelated copies without labels","Share the password publicly","Ask everyone to overwrite the same local file"],0,"Shared editing and version history reduce confusion while access controls protect the document.","Productivity","Intermediate"]
],
"voice-acting":[
["A script contains a question that should sound curious, not angry. What should guide the delivery?",["The character's intention and context, supported by pitch and phrasing","Maximum volume","A flat monotone","Speaking every word at the same speed"],0,"Intention and phrasing shape how the listener interprets a line.","Performance","Intermediate"],
["A voice file has long silence before the first word. What should the editor do?",["Trim the unnecessary silence while preserving a clean start","Cut off the first syllable","Speed up the entire recording","Add a loud effect"],0,"A clean edit removes unnecessary dead air without damaging the performance.","Editing","Beginner"]
],
"ai-content":[
["A brand asks for an AI-generated image of its real product. What should the creator use when exact product details matter?",["A verified product photograph or carefully checked reference asset","An unverified generated label","A random competitor product","A fictional logo"],0,"Generated images can alter logos and product details; verified assets protect accuracy.","Brand accuracy","Intermediate"],
["An AI draft repeats the same phrase in every paragraph. What is the best edit?",["Remove repetition and revise the structure while preserving the message","Add the phrase to every heading","Publish without review","Delete the main point"],0,"Human editing improves clarity, flow and usefulness of generated content.","Editing","Beginner"]
],
"digital-marketing":[
["A local service business receives calls from an advert but most callers are outside its service area. What should be refined?",["Location targeting and ad copy that states the service area","The logo animation","The font on staff uniforms","The number of website pages only"],0,"Clear geographic targeting and messaging reduce irrelevant enquiries.","Targeting","Intermediate"],
["A campaign's landing page loads slowly on mobile. What should be checked?",["Image sizes, scripts, hosting performance and mobile page experience","Only the desktop wallpaper","The number of hashtags","The campaign slogan alone"],0,"Mobile page speed can affect user experience and conversion performance.","Landing-page optimisation","Intermediate"]
],
"data-analysis":[
["A dataset records 1, 2, 3 and 1000 for a group of typical values. Which measure is less affected by the extreme value?",["Median","Mean","Sum","Range"],0,"The median is the middle value and is less sensitive to extreme observations than the mean.","Statistics","Intermediate"],
["A chart compares monthly sales but the months are arranged alphabetically. What should be corrected?",["Order the months chronologically","Change every bar to a different colour","Remove the month labels","Add a 3D effect"],0,"Time-based categories should be displayed in chronological order.","Visualisation","Beginner"]
],
"cctv-engineer":[
["A CCTV recording has a timestamp that is several hours wrong. What should be corrected?",["Recorder time zone, date/time and time synchronisation settings","Camera lens focus","Monitor brightness","Cable colour"],0,"Correct time settings are essential for reliable incident review.","System configuration","Beginner"],
["A camera feed is grainy at night. Which factors should be reviewed?",["Available illumination, IR settings, exposure and camera placement","Only the recorder name","The keyboard layout","The number of user accounts"],0,"Night image quality depends on lighting, sensor settings and scene conditions.","Image quality","Intermediate"]
],
"phone-repairs":[
["A phone speaker sounds muffled after a repair. What should be checked?",["Speaker mesh, seals, connectors and whether adhesive obstructs the sound path","The wallpaper","The SIM contact name","The screen brightness"],0,"Debris, misplaced seals or adhesive can obstruct the speaker path.","Audio diagnostics","Intermediate"],
["A customer reports that mobile data stopped working after a repair. What should be reviewed?",["SIM seating, antenna connections, network settings and any disturbed components","Only the ringtone","The screen protector brand","The phone case colour"],0,"Connectivity faults require checks of settings and relevant hardware connections.","Diagnostics","Intermediate"]
],
"clean-energy":[
["A household has many appliances that run at the same time. What should be calculated before choosing an inverter?",["The combined running load and possible starting surges","Only the number of rooms","The roof paint colour","The number of light switches"],0,"Inverter selection must account for simultaneous demand and surge requirements.","System sizing","Intermediate"],
["A solar installer is working on a roof during wet weather. What should happen?",["Stop or postpone work until conditions and access are safe under the work procedure","Continue because panels are waterproof","Stand on wet panels","Ignore fall protection"],0,"Roof work and electrical installation require safe weather and access conditions.","Workplace safety","Beginner"]
]
};
const map=Object.fromEntries((window.SKILLUP_COURSES||[]).map(c=>[c.id,c]));
for(const [id,rows] of Object.entries(add)){
 const c=map[id];if(!c)continue;
 const seen=new Set(c.questions.map(q=>String(q[0]).trim().toLowerCase()));
 let n=0;for(const r of rows){const key=r[0].trim().toLowerCase();if(seen.has(key))continue;c.questions.push([...r,"Cohort 5 competency expansion",r[5]]);seen.add(key);n++;}
 (window.SKILLUP_EXPANSION_COUNTS ||= {})[id]=(window.SKILLUP_EXPANSION_COUNTS[id]||0)+n;
}
})();