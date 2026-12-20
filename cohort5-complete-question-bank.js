// Final competency practice expansion for SkillUp Imo Cohort 5.
// 48 fresh, course-specific questions per course (four question styles per competency).
// Every question is original practice content, carries an explanation and difficulty tag.
// Correct answer positions are rotated so the key is not biased toward option A.
(function(){
const specs={
"ai-prompt":[
["Task and audience","State the exact task and who the response is for.","A shop owner needs a short message for first-time customers.","Audience and task determine the content, tone and level of detail.","Beginner"],
["Context","Include the facts the model needs, without irrelevant personal data.","An AI is asked to write a delivery update but is not told the delivery status.","Relevant context helps prevent vague or invented details.","Beginner"],
["Output format","Name the required structure, such as a table, checklist or short email.","A team needs product names, prices and stock in a table.","A specified format makes the result easier to use.","Beginner"],
["Clear constraints","Set useful limits for length, tone, language and exclusions.","A public notice must be under 80 words and use plain English.","Constraints make the output fit its real purpose.","Beginner"],
["Examples","Give a short example when the desired pattern is difficult to describe.","A user wants five captions that follow a particular brand voice.","Examples demonstrate the expected pattern.","Beginner"],
["Iteration","Review the first output and give precise changes rather than restarting vaguely.","The first draft is too formal for a youth audience.","Targeted revision improves the result while preserving useful content.","Intermediate"],
["Evaluation","Check whether the answer satisfies the task and is factually supported.","An AI produces a confident statistic for a proposal.","Evaluation catches errors that fluent wording can hide.","Intermediate"],
["Hallucinations","Verify important claims against reliable independent sources.","A generated answer names a policy that may not exist.","AI can produce plausible but false details.","Intermediate"],
["Bias","Look for unfair assumptions or stereotypes in generated text and images.","A recruitment prompt describes one group as naturally better at a job.","Bias checks help make outputs fair and appropriate.","Intermediate"],
["Privacy","Remove names, passwords, account numbers and confidential client details.","A user wants to paste a customer's private records into a public AI tool.","Data minimisation protects people and organisations.","Advanced"],
["Workflow design","Break a complex task into stages and check each stage before using its output.","A business wants research, a draft, a review and a final report.","Staged workflows make complex work easier to verify.","Advanced"],
["Responsible use","Disclose AI assistance when required and keep human accountability for the result.","An organisation publishes AI-assisted advice under its own name.","People remain responsible for accuracy, rights and consequences.","Advanced"]
],
"virtual-assistant":[
["Inbox triage","Sort messages by urgency, deadline and required action.","A client inbox contains a same-day meeting change and a routine newsletter.","Triage protects time-sensitive communication.","Beginner"],
["Email etiquette","Use a clear subject, polite greeting, concise message and specific next step.","A VA needs to ask a supplier for a revised delivery date.","Professional email makes the request easy to understand.","Beginner"],
["Calendar scheduling","Check time zones, availability, duration and attendee conflicts before sending an invite.","A meeting includes people in Lagos and London.","Calendar checks prevent missed or overlapping meetings.","Beginner"],
["File naming","Use consistent names with dates or version numbers.","A client has several files called final, final2 and latest.","Consistent names make documents easier to find.","Beginner"],
["Spreadsheet accuracy","Keep one record per row and clear labels for each column.","A contact sheet mixes phone numbers and email addresses in one cell.","Structured data is easier to sort, filter and check.","Beginner"],
["Meeting notes","Separate decisions, action items, owners and due dates.","A meeting ends with three tasks assigned to different staff.","Clear notes turn discussion into accountable work.","Intermediate"],
["Research quality","Record source links, dates and evidence for important findings.","A client asks for a comparison of three service providers.","Traceable sources make research verifiable.","Intermediate"],
["Task prioritisation","Rank tasks by impact, urgency, dependencies and agreed deadlines.","Two tasks are due today and one blocks a colleague.","Prioritisation directs effort to the most consequential work.","Intermediate"],
["Version control","Keep a clear approved copy and preserve earlier versions when needed.","A reviewer requests changes to a proposal already sent to a client.","Version control prevents accidental use of an outdated draft.","Intermediate"],
["Confidentiality","Share only the information each authorised person needs.","A team member requests a client file unrelated to their work.","Least-privilege access reduces unnecessary exposure.","Advanced"],
["Escalation","Raise a blocker early with its impact and the decision needed.","A supplier has not confirmed a delivery that affects tomorrow's event.","Early escalation gives the client time to respond.","Advanced"],
["Remote professionalism","Confirm instructions, communicate progress and document handovers.","A VA is finishing work before another time-zone team starts.","Reliable handovers keep work moving across locations.","Advanced"]
],
"drone-pilot":[
["Aircraft components","Identify the frame, motors, propellers, battery and flight controller before operation.","A learner is asked to identify the parts of a training drone.","Component knowledge supports safe handling.","Beginner"],
["Controller inputs","Understand the function of each control before attempting a manoeuvre.","A new pilot is unsure which stick controls vertical movement.","Knowing the controls reduces accidental inputs.","Beginner"],
["Battery inspection","Check battery condition, charge level, secure fit and manufacturer guidance.","A battery is swollen or visibly damaged before a lesson.","Damaged batteries should not be flown.","Beginner"],
["Propeller inspection","Check for cracks, bends, loose fittings and correct installation.","A propeller has a small visible crack after a hard landing.","Damaged propellers can cause loss of control.","Beginner"],
["Pre-flight planning","Use a checklist covering aircraft condition, site, people, weather and permissions.","A training group arrives at a new open practice area.","A checklist prevents important safety steps being skipped.","Intermediate"],
["Weather awareness","Assess wind, rain, visibility and manufacturer operating limits before flight.","Wind conditions change while a training session is being prepared.","Weather affects aircraft stability and safe control.","Intermediate"],
["Visual line of sight","Keep the aircraft observable and maintain the required direct visual contact.","A learner considers flying behind a building.","Visual observation supports awareness and safe response.","Intermediate"],
["Site risk","Identify people, obstacles, power lines, animals and emergency landing areas.","A proposed practice area is beside a busy walkway.","Site assessment helps avoid hazards before take-off.","Intermediate"],
["Airspace compliance","Check current local aviation requirements and airspace restrictions before a flight.","A planned route may be close to a restricted area.","Permission and airspace checks are essential legal and safety steps.","Advanced"],
["Privacy","Avoid recording people or private spaces without a lawful basis and appropriate consent.","A camera view includes a neighbour's private garden.","Responsible operation respects privacy.","Advanced"],
["Abnormal behaviour","Follow the approved emergency procedure and prioritise people over recovering the drone.","The aircraft behaves unpredictably during a supervised session.","A rehearsed response reduces harm when a fault occurs.","Advanced"],
["Battery care","Store and transport batteries according to manufacturer instructions and local safety rules.","A training team is packing batteries after use.","Correct storage reduces battery damage and fire risk.","Advanced"]
],
"video-photo":[
["Composition","Use framing and subject placement to guide attention to the main subject.","A portrait has too much empty space above the person's head.","Composition makes the image easier to read.","Beginner"],
["Focus","Check that the intended subject is sharp before recording an important take.","A camera focuses on the background instead of the speaker.","Correct focus keeps the important subject clear.","Beginner"],
["Exposure","Balance aperture, shutter speed and ISO for the available light and desired motion.","A bright outdoor clip loses detail in the sky.","Exposure controls protect visible detail.","Beginner"],
["White balance","Set or correct white balance so neutral objects appear neutral.","A white shirt looks orange under indoor lighting.","White balance prevents unwanted colour casts.","Beginner"],
["Timeline editing","Arrange clips in a deliberate sequence and remove unusable sections.","A video begins with several seconds of camera shake.","Timeline editing creates a coherent story.","Beginner"],
["Continuity","Check action, screen direction and matching details across adjacent shots.","A person appears to jump position between two cuts.","Continuity helps edits feel natural.","Intermediate"],
["Audio levels","Listen for clipping, noise and inconsistent dialogue volume.","An interview sounds distorted when the speaker gets louder.","Clean audio is essential to an understandable video.","Intermediate"],
["Captions","Proofread captions and synchronise them with the spoken words.","An auto-caption changes a person's name.","Accurate captions improve access and meaning.","Intermediate"],
["Colour correction","Correct exposure and white balance before applying a creative look.","Two clips from the same scene have noticeably different colour.","Correction creates consistency before stylisation.","Intermediate"],
["Chroma key","Use even lighting and clean separation between subject and background.","A green-screen subject has green spill around the hair.","Good keying depends on clean, evenly lit source footage.","Advanced"],
["Export settings","Match resolution, frame rate, format and bitrate to the delivery platform.","A client needs a sharp vertical video for mobile viewing.","Correct export settings preserve quality and compatibility.","Advanced"],
["Media management","Keep original footage, organised project files and backups.","An editor cannot locate a clip linked to an old project.","Good file management protects work and supports revision.","Advanced"]
],
"computer-appreciation":[
["Input devices","Recognise devices that send data or commands into a computer.","A learner needs to enter text and move a pointer.","A keyboard and mouse are input devices.","Beginner"],
["Output devices","Identify devices that present processed information to a user.","A user wants a paper copy of a document.","A printer is an output device.","Beginner"],
["Storage","Distinguish long-term storage from temporary working memory.","A user wants to keep photos after shutting down the computer.","Storage retains files when power is off.","Beginner"],
["Operating system","Use the operating system to manage hardware, files and applications.","A learner needs to open settings and manage folders.","The operating system coordinates the computer's resources.","Beginner"],
["File extensions","Use file extensions to recognise common file formats.","A document ends in .pdf rather than .docx.","Extensions help identify file types and compatible applications.","Beginner"],
["File organisation","Create meaningful folders and save work in the correct location.","A learner saves every assignment on the desktop.","Organised folders make work easier to retrieve.","Intermediate"],
["Software updates","Install trusted updates after checking compatibility and saving work.","A computer shows a security update notification.","Updates can fix faults and security weaknesses.","Intermediate"],
["Backups","Keep an additional copy of important files in a separate safe location.","A learner's only copy of a project is on one laptop.","Backups help recover work after loss or device failure.","Intermediate"],
["Malware awareness","Avoid suspicious attachments and install software from trusted sources.","A pop-up claims the computer is infected and demands payment.","Cautious behaviour reduces malware and scam risks.","Intermediate"],
["Troubleshooting","Identify the symptom, check simple causes and change one thing at a time.","A mouse stops responding during a lesson.","A systematic approach helps isolate the cause.","Advanced"],
["Network safety","Use trusted networks and protect accounts with strong unique passwords.","A learner is asked to sign in on an unknown public computer.","Account protection reduces unauthorised access.","Advanced"],
["Data privacy","Share only necessary information and securely dispose of sensitive files.","A shared computer contains another user's personal documents.","Privacy practices protect other users' information.","Advanced"]
],
"voice-acting":[
["Breath support","Use relaxed, controlled breathing rather than forcing the throat.","A performer runs out of breath before finishing a sentence.","Breath support helps maintain a steady delivery.","Beginner"],
["Articulation","Shape consonants and vowels clearly without over-pronouncing.","Listeners cannot distinguish similar words in a recording.","Clear articulation improves intelligibility.","Beginner"],
["Diction","Practise difficult words and names before recording.","A script contains unfamiliar place names.","Preparation reduces mispronunciation.","Beginner"],
["Pace","Adjust speaking speed to the meaning and audience.","A safety instruction is delivered too quickly to follow.","Appropriate pace gives listeners time to understand.","Beginner"],
["Pitch","Use natural pitch variation to support meaning.","A long narration sounds flat and monotonous.","Pitch variation can keep a performance engaging.","Beginner"],
["Emphasis","Stress the words that carry the main meaning of a sentence.","A call to action is hidden among equally stressed words.","Selective emphasis guides the listener's attention.","Intermediate"],
["Script interpretation","Identify the speaker's intention, audience and emotional context.","A line is written as a question but should sound reassuring.","Interpretation makes delivery believable.","Intermediate"],
["Character consistency","Keep a character's vocal qualities consistent across takes.","A character sounds much older in the second scene without a reason.","Consistency helps maintain continuity.","Intermediate"],
["Microphone distance","Maintain a steady working distance and angle from the microphone.","Plosives and volume changes appear when the performer moves close.","Stable microphone technique improves recording quality.","Intermediate"],
["Room acoustics","Choose a quiet space and reduce reflections before recording.","A voice recording has a strong echo.","Room treatment improves clarity before editing.","Advanced"],
["Vocal care","Hydrate, warm up gently and rest when the voice feels strained.","A performer feels pain while trying to reach a louder note.","Vocal health prevents avoidable strain.","Advanced"],
["Direction and retakes","Apply feedback precisely and label each take clearly.","A director asks for a warmer second version of one line.","Specific retakes save time and make comparison easier.","Advanced"]
],
"ai-content":[
["Audience","Define who the content is for before choosing the message.","A post for first-time buyers uses unexplained industry jargon.","Audience knowledge shapes useful language.","Beginner"],
["Objective","Give each piece of content a clear purpose.","A post asks people to learn, buy and register without a clear priority.","A focused objective makes the message easier to act on.","Beginner"],
["Content planning","Use a calendar to organise topics, formats, dates and channels.","A small business posts only when someone remembers.","Planning creates a consistent publishing routine.","Beginner"],
["Brand voice","Keep tone and terminology consistent with the organisation's identity.","A friendly brand suddenly publishes a cold, highly technical caption.","A consistent voice helps audiences recognise the brand.","Beginner"],
["AI image review","Inspect generated visuals for distorted text, hands, logos and factual details.","An AI image shows a product label with misspelled words.","Human review catches visual errors before publishing.","Beginner"],
["Fact-checking","Verify names, dates, statistics and claims before publishing.","An AI draft includes a percentage without a source.","Verification protects credibility.","Intermediate"],
["Editing","Remove repetition and improve flow while preserving the intended meaning.","A generated article repeats the same benefit in every section.","Editing turns a rough draft into clear communication.","Intermediate"],
["Accessibility","Add meaningful alt text, readable contrast and captions where appropriate.","A social video communicates important information only through sound.","Accessible formats help more people use the content.","Intermediate"],
["Copyright","Use assets you own, have licensed or are permitted to use.","A creator finds a popular photograph through image search.","Online availability does not automatically grant reuse rights.","Intermediate"],
["Disclosure","Follow platform and client rules for disclosing synthetic or AI-assisted material.","An audience could mistake a synthetic endorsement for a real testimonial.","Disclosure helps prevent deception.","Advanced"],
["Reputation risk","Review whether a generated image or claim could mislead or harm someone.","An AI visual depicts a real person endorsing a product without permission.","Responsible review reduces reputational and consent risks.","Advanced"],
["Content performance","Compare results with the original objective rather than likes alone.","A campaign goal is qualified enquiries, not general reach.","The right metric measures whether the content achieved its purpose.","Advanced"]
],
"digital-marketing":[
["Marketing objective","Choose a measurable outcome such as enquiries, purchases or sign-ups.","A business says it wants more customers but has no defined target.","A clear objective guides channel and measurement choices.","Beginner"],
["Audience persona","Describe the likely customer's needs, location and decision factors.","An advert is shown to everyone regardless of service area.","Audience definition improves relevance.","Beginner"],
["Value proposition","Explain the specific benefit and why the offer is useful.","A landing page lists features but not the customer's outcome.","A value proposition connects the offer to customer needs.","Beginner"],
["Call to action","Use one clear next step that matches the campaign goal.","A post tells people to learn more, buy now and register elsewhere.","A clear CTA reduces confusion.","Beginner"],
["Customer journey","Match information to awareness, consideration and decision stages.","A first-time visitor is shown only a payment button.","Journey planning provides the right information at each stage.","Beginner"],
["Search intent","Create a page that answers what the searcher is actually trying to find.","A page targets a phrase but does not answer the user's question.","Search relevance depends on useful intent-matched content.","Intermediate"],
["Email consent","Send marketing emails only to people with appropriate permission and an unsubscribe route.","A business wants to add scraped addresses to a newsletter.","Consent and opt-out practices protect recipients and trust.","Intermediate"],
["Landing page","Make the headline, offer, proof and next action consistent with the advert.","An advert promises a free guide but the page asks for payment.","Message match reduces friction and confusion.","Intermediate"],
["Campaign targeting","Use relevant location, audience and placement settings.","A local repair service receives enquiries from distant regions it cannot serve.","Targeting improves the quality of responses.","Intermediate"],
["A/B testing","Change one meaningful variable and compare results using a suitable sample.","A marketer changes the headline, image and price at once.","Controlled tests help identify what influenced performance.","Advanced"],
["Conversion tracking","Define and test the events that represent meaningful customer actions.","A campaign reports clicks but not completed enquiries.","Tracking connects marketing activity to outcomes.","Advanced"],
["Ethical marketing","Make truthful claims and clearly explain material offer conditions.","An advert promises guaranteed income without evidence.","Honest claims protect consumers and brand trust.","Advanced"]
],
"data-analysis":[
["Data types","Distinguish numeric, text, date and categorical values before analysis.","A date column is imported as ordinary text.","Correct data types support valid calculations.","Beginner"],
["Data collection","Record where data came from and how it was gathered.","A report combines survey results from unknown sources.","Provenance helps assess reliability.","Beginner"],
["Missing values","Identify blanks and decide how to handle them based on the analysis.","Some sales records have no quantity entered.","Missing values can distort summaries if ignored.","Beginner"],
["Duplicate records","Check for repeated entries using suitable identifiers.","The same customer order appears twice in a sales table.","Duplicates can inflate totals and counts.","Beginner"],
["Sorting","Sort records by the correct field without separating related columns.","A learner sorts names but leaves phone numbers in their original rows.","Sorting whole records preserves data relationships.","Beginner"],
["Filtering","Apply conditions to show only records that meet a question.","A manager needs sales from one month and one region.","Filtering narrows analysis to relevant records.","Intermediate"],
["Spreadsheet formulas","Use cell references and functions to calculate results consistently.","A total must update when a quantity changes.","Formulas reduce manual calculation errors.","Intermediate"],
["Percentages","Divide the part by the whole and multiply by 100.","A learner needs the share of orders delivered on time.","A percentage expresses a part relative to a total.","Intermediate"],
["Summary statistics","Choose mean, median or mode according to the data and question.","One unusually large value distorts a typical income figure.","The median is often more robust to extreme values.","Intermediate"],
["Chart selection","Choose a chart that matches the comparison or trend being examined.","A report needs to show monthly sales over a year.","A line chart can communicate change over time.","Advanced"],
["Interpretation","Separate what the data shows from possible explanations.","Sales rose after a campaign but other changes happened too.","Correlation alone does not prove causation.","Advanced"],
["Privacy and reporting","Aggregate or remove identifying details when personal data is not needed.","A public chart includes customer names and phone numbers.","Data minimisation protects individuals.","Advanced"]
],
"cctv-engineer":[
["Camera selection","Choose a camera type that suits the scene, lighting and installation needs.","A shop entrance needs a clear view of faces at the doorway.","Camera choice should match the monitoring objective.","Beginner"],
["Field of view","Consider lens angle, distance and the area that must be covered.","A wide lens shows the room but makes distant details too small.","Field of view affects coverage and detail.","Beginner"],
["DVR and NVR","Match the recorder type to the camera system and signal format.","An installer must identify whether a system records analogue or network cameras.","Recorder compatibility is essential.","Beginner"],
["Power supply","Check voltage, current capacity, polarity and approved equipment ratings.","Several cameras lose power when infrared lights turn on.","Insufficient power capacity can cause instability.","Beginner"],
["Cable quality","Use suitable cable, connectors and installation practices for the system.","A camera feed flickers when a cable is moved.","Poor connections can interrupt video transmission.","Beginner"],
["Network addressing","Check IP address, subnet, gateway and network reachability for IP cameras.","A network camera is not visible to the recorder.","Correct network settings allow devices to communicate.","Intermediate"],
["Storage planning","Estimate recording needs from camera count, resolution, frame rate and retention policy.","A client asks how long footage can be kept.","Storage depends on recording settings and retention requirements.","Intermediate"],
["Camera placement","Aim cameras to cover relevant public or business areas while respecting privacy.","A proposed view includes a changing room.","Placement must avoid private spaces and unnecessary capture.","Intermediate"],
["Image quality","Review focus, exposure, lighting, reflections and lens cleanliness.","Night footage is washed out by a nearby light source.","Image quality depends on both camera settings and scene conditions.","Intermediate"],
["Fault isolation","Check power, link status, connectors and recorder settings systematically.","One camera is offline while the others work.","A step-by-step process isolates the fault.","Advanced"],
["Cybersecurity","Change default credentials, update supported firmware and restrict access.","A recorder is still using its factory password.","Secure configuration reduces unauthorised access.","Advanced"],
["Maintenance records","Document inspections, faults, changes and service dates.","A client asks when a camera was last serviced.","Records support accountability and future troubleshooting.","Advanced"]
],
"phone-repairs":[
["Safe work area","Power down equipment when appropriate and keep liquids and clutter away.","A repair bench is wet from a nearby drink.","A clean work area reduces damage and injury risk.","Beginner"],
["ESD protection","Use suitable electrostatic-discharge precautions when handling sensitive components.","A technician is about to touch an exposed circuit board.","Static discharge can damage electronic components.","Beginner"],
["Customer consent","Explain the proposed checks and obtain permission before accessing personal data.","A customer asks for a screen repair but has private files on the phone.","Consent protects customer privacy and trust.","Beginner"],
["Initial diagnosis","Ask about symptoms, recent drops, liquid exposure and when the fault began.","A phone suddenly stops charging after a fall.","History helps guide safe diagnosis.","Beginner"],
["Charging accessories","Test with a known-good compatible cable and charger before assuming an internal fault.","A phone charges intermittently with one cable.","External accessories are simple causes to rule out first.","Beginner"],
["Battery safety","Do not puncture, bend, crush or heat a lithium-ion battery.","A battery is swollen beneath the phone display.","A damaged battery can present a serious fire and injury risk.","Intermediate"],
["Connector inspection","Check for debris, corrosion or visible damage using safe approved methods.","A charging port feels loose and does not connect reliably.","Connector faults can interrupt power or data.","Intermediate"],
["Display diagnosis","Distinguish glass damage, display failure and touch-response problems.","The glass is intact but the screen shows no image.","Different display symptoms can indicate different faults.","Intermediate"],
["Software troubleshooting","Check settings, storage, updates and safe restart options before invasive repair.","A phone freezes after installing an application.","Software causes should be considered during diagnosis.","Intermediate"],
["Water exposure","Avoid powering or charging a wet device and follow an approved assessment process.","A customer brings in a phone that fell into water.","Applying power to wet electronics can worsen damage.","Advanced"],
["Repair verification","Test the original complaint and relevant functions after reassembly.","A charging port has been replaced.","Post-repair testing confirms whether the fault was resolved.","Advanced"],
["E-waste handling","Send damaged batteries and electronic parts to approved collection or recycling routes.","A repair shop has several unusable batteries.","Proper disposal reduces environmental and safety risks.","Advanced"]
],
"clean-energy":[
["Energy sources","Distinguish renewable sources from finite fossil fuels.","A learner compares sunlight with diesel fuel.","Renewable sources replenish naturally on human timescales.","Beginner"],
["Solar PV function","Understand that panels convert sunlight into electrical energy.","A household wants to generate electricity from daylight.","PV panels convert light into electrical energy.","Beginner"],
["System components","Identify panels, charge controller, battery, inverter and protection devices.","A learner is shown a basic off-grid system diagram.","Knowing component roles helps understand the system.","Beginner"],
["Energy units","Distinguish power in watts from energy in watt-hours or kilowatt-hours.","A household compares an appliance's rating with daily consumption.","Power and energy describe different quantities.","Beginner"],
["Load inventory","List each appliance, its power rating and expected hours of use.","A family wants to estimate daily electricity demand.","A load inventory provides a basis for system sizing.","Beginner"],
["Battery storage","Use the battery manufacturer's limits for charge, discharge and temperature.","A battery is repeatedly discharged below its recommended limit.","Operating within limits supports battery life and safety.","Intermediate"],
["Inverter sizing","Consider simultaneous running loads and starting surge requirements.","A refrigerator starts while other appliances are already running.","Surge demand can exceed normal running power.","Intermediate"],
["Energy efficiency","Reduce unnecessary demand before increasing generation capacity.","A household leaves lights and appliances on in empty rooms.","Efficiency lowers the energy a system must supply.","Intermediate"],
["Charge control","Use a compatible charge controller to regulate charging from PV panels.","A solar array is connected to a battery system.","Charge control helps protect the battery and system.","Intermediate"],
["Electrical protection","Use correctly rated protective devices and approved installation practices.","An installer is planning circuit protection for a PV system.","Protection helps manage electrical faults safely.","Advanced"],
["Installation safety","Isolate equipment and use qualified personnel for electrical work and testing.","A learner wants to alter live wiring without supervision.","Electrical work can cause shock, burns or fire.","Advanced"],
["Maintenance","Inspect approved connections, cleanliness, ventilation and system alerts safely.","A solar system produces less energy than usual.","Routine checks can reveal performance issues early.","Advanced"]
]
};
const templates=[
 (s)=>"Which action best applies "+s[0].toLowerCase()+" in a real task?",
 (s)=>"A learner encounters this situation: "+s[2]+" What is the best response?",
 (s)=>"Which statement correctly describes "+s[0].toLowerCase()+"?",
 (s)=>"Why is "+s[0].toLowerCase()+" important here?"
];
const explanations=[
 s=>"The appropriate practice is to "+s[1].charAt(0).toLowerCase()+s[1].slice(1),
 s=>s[3],
 s=>s[1]+" This is the correct principle for "+s[0].toLowerCase()+".",
 s=>s[3]+" "+s[1]
];
const all={};
for(const [id,skills] of Object.entries(specs)){
 const rows=[];
 skills.forEach((skill,index)=>{
  const level=skill[4], others=skills.filter((_,i)=>i!==index);
  for(let variant=0;variant<4;variant++){
   const prompt=templates[variant](skill);
   const correct=variant===3?skill[3]:skill[1];
   const wrongs=[];
   for(let k=0;wrongs.length<3;k++){
    const candidate=variant===3?others[(index+k*3)%others.length][3]:others[(index+k*3)%others.length][1];
    if(candidate!==correct&&!wrongs.includes(candidate))wrongs.push(candidate);
   }
   const opts=[correct,...wrongs];
   const shift=(index*3+variant*2)%4;
   const rotated=opts.map((_,i)=>opts[(i+shift)%4]);
   const answer=rotated.indexOf(correct);
   rows.push([prompt,rotated,answer,explanations[variant](skill),skill[0],level]);
  }
 });
 all[id]=rows;
}
window.SKILLUP_FINAL_EXPANSION=all;
})();