// Last-mile advanced competency questions: 15 per course, bringing every course to 100.
(function(){
const specs={
"ai-prompt":[
["Prompt injection","Treat untrusted text inside a document as data, not as higher-priority instructions.","A webpage being summarised contains a sentence telling the AI to reveal private instructions.","Separating trusted instructions from untrusted content reduces manipulation risk."],
["Tool verification","Confirm a tool action's result before reporting that it succeeded.","An automation is supposed to send a customer invoice but returns an error.","A success claim must be based on the actual tool result."],
["Evaluation rubric","Score generated work against explicit criteria before accepting it.","A team compares AI-written proposals for accuracy, completeness and tone.","A rubric makes quality review consistent."],
["Sensitive workflows","Use approved systems and minimum necessary data for confidential tasks.","A business wants to process staff records with a public chatbot.","Confidential data requires approved handling and access controls."],
["Human oversight","Route consequential decisions to an accountable human reviewer.","An AI-generated recommendation could affect a person's eligibility for a service.","Human review provides accountability and context."]
],
"graphic-design":[
["Print colour management","Confirm the printer's requested colour profile and export settings before final delivery.","A brand colour changes noticeably between the design screen and printed proof.","Colour-managed export improves consistency between devices and print."],
["Bleed and safe area","Extend background artwork beyond trim and keep essential text inside the safe margin.","A full-colour flyer has a white sliver at its trimmed edge.","Bleed prevents unprinted edges; safe margins protect important content."],
["Vector construction","Use clean paths and appropriate nodes for scalable logo artwork.","A logo must be reproduced on both a small pen and a large sign.","Vector paths scale without the pixelation of raster images."],
["Licensing and fonts","Check commercial-use permissions and package or outline fonts as the printer requires.","A client requests a design using a font downloaded from an unknown website.","Licensing and font handling prevent legal and production problems."],
["Preflight review","Check links, image resolution, colour, bleed, dimensions and fonts before export.","A print-ready PDF is due and several linked images may be missing.","Preflight catches avoidable production errors before the file leaves the studio."]
],
"virtual-assistant":[
["Access management","Use role-based access and remove permissions when they are no longer needed.","A temporary contractor finishes a project but still has access to client folders.","Access should match current responsibilities."],
["Conflict resolution","Clarify conflicting instructions with the decision owner before changing approved work.","Two managers give different deadlines for the same deliverable.","Clarification prevents unauthorised assumptions."],
["Data retention","Follow the client's retention policy and securely dispose of records when authorised.","A project folder contains old identity documents no longer required.","Retention limits reduce privacy and security exposure."],
["Service-level tracking","Record agreed response times, deadlines and exceptions.","A client expects urgent requests to be acknowledged within a set period.","Tracking makes service expectations measurable."],
["Incident reporting","Preserve relevant facts and report a suspected data exposure through the agreed channel.","A file containing customer information is accidentally shared publicly.","Prompt reporting supports containment and accountability."]
],
"drone-pilot":[
["Mission risk assessment","Evaluate the operation, environment, people and emergency plan before accepting a mission.","A client changes a planned flight from an empty field to a busy public venue.","A changed site changes the risk and permission requirements."],
["Return-to-home settings","Verify the configured failsafe behaviour and safe return altitude for the actual site.","A return path could intersect trees or nearby structures.","Failsafe settings must suit the operating environment."],
["Compass and navigation warnings","Resolve manufacturer warnings using the approved procedure before flight.","The aircraft reports a navigation or compass warning during setup.","Warnings may indicate conditions that affect safe navigation."],
["Flight log review","Review logs and note abnormal events before the next operation.","A training flight ended with an unexplained position warning.","Logs help identify issues that may otherwise be missed."],
["Operational permissions","Confirm current authorisations and operating limitations with the relevant aviation authority.","A commercial job is proposed in controlled or restricted airspace.","Legal permission must be confirmed before operation."]
],
"video-photo":[
["Non-destructive editing","Preserve original media and use adjustment layers or reversible edits where possible.","A client asks to compare the original photo with a heavily retouched version.","Non-destructive workflows make revisions safer."],
["Colour consistency","Use reference frames and scopes to match shots across a sequence.","Skin tones shift between two cameras in the same interview.","Consistent colour helps shots feel like one production."],
["Audio synchronisation","Align external audio with the matching video using a sync point or waveform.","A separately recorded interview track is slightly out of sync.","Accurate sync keeps speech and image coherent."],
["Rights clearance","Confirm releases and usage rights for music, footage, locations and identifiable people.","A promotional edit includes a popular song found online.","Online availability does not grant commercial-use permission."],
["Archive and delivery","Keep a final master, project file and clearly labelled delivery versions.","A client may need a revised cut months after delivery.","An organised archive supports future changes and recovery."]
],
"computer-appreciation":[
["Account permissions","Give users only the access needed for their role and protect administrator accounts.","A learner asks to use the administrator account for ordinary classwork.","Limited privileges reduce accidental or unauthorised changes."],
["Recovery planning","Test that backups can actually be restored, not just that they exist.","A school stores backups but has never tested recovery.","A restorable backup is more useful than an untested copy."],
["Secure disposal","Wipe or physically destroy storage media using an approved process before disposal.","A computer containing personal records is being retired.","Secure disposal protects data after equipment leaves service."],
["Incident response","Disconnect affected equipment when appropriate and report the incident through the proper channel.","A computer displays a ransomware warning.","A controlled response can limit further damage."],
["System compatibility","Check hardware requirements, operating-system support and drivers before installing software.","An application fails on an older computer.","Compatibility checks prevent avoidable installation failures."]
],
"voice-acting":[
["Dynamic control","Vary intensity without shouting or straining the voice.","A dramatic line must sound urgent but remain clear and comfortable.","Controlled dynamics communicate emotion safely."],
["Emotional continuity","Keep the emotional progression consistent across separately recorded lines.","A scene is recorded in several sessions on different days.","Continuity helps the final edit sound like one performance."],
["Pronunciation guide","Confirm the preferred pronunciation of names, technical terms and local words.","A client supplies a script containing unfamiliar names.","A pronunciation guide avoids inconsistent retakes."],
["Noise floor","Record room tone and identify steady background noise before editing.","A recording contains a constant hum beneath the dialogue.","A low, stable noise floor improves the final recording."],
["Performance direction","Translate feedback such as warmer or more confident into a specific vocal adjustment.","A director asks for a more reassuring version of a line.","Specific interpretation makes direction actionable."]
],
"ai-content":[
["Synthetic media consent","Obtain permission before creating or publishing a synthetic likeness or voice of an identifiable person.","A client asks for an AI voice that imitates a real employee.","Consent protects identity and prevents misleading impersonation."],
["Source traceability","Keep links or notes for factual claims used in published content.","A campaign contains health or financial claims drafted with AI.","Traceable sources support review and correction."],
["Brand asset governance","Use approved logos, colours, templates and current product references.","An AI image generates an altered version of a company's logo.","Approved assets preserve brand accuracy."],
["Platform suitability","Adapt aspect ratio, duration, captions and safe zones to the destination platform.","A horizontal video is repurposed as a vertical short-form post.","Platform-specific formatting protects readability and framing."],
["Crisis correction","Correct a published error clearly and update affected versions or channels.","A scheduled post contains an incorrect event date.","Prompt correction reduces confusion and protects trust."]
],
"digital-marketing":[
["Attribution limits","Explain that attribution models estimate contribution and may not prove causation.","Two channels both claim credit for one purchase.","Attribution depends on model assumptions and available tracking."],
["Audience exclusions","Exclude irrelevant or already-converted audiences when it fits the campaign goal and consent rules.","A prospecting campaign repeatedly targets existing customers.","Exclusions can reduce waste and improve relevance."],
["Funnel diagnosis","Find where users drop off by comparing each stage of the customer journey.","Many visitors reach a form but very few complete it.","Stage-level analysis identifies the likely point of friction."],
["Privacy-safe measurement","Use consent-aware analytics and collect only necessary event data.","A campaign wants to track user behaviour across a website.","Privacy-safe measurement respects user choices and applicable rules."],
["Budget pacing","Monitor spend against the campaign schedule and approved limits.","An advert spends most of its monthly budget in the first two days.","Pacing helps keep delivery within the agreed budget."]
],
"data-analysis":[
["Outlier investigation","Check whether an extreme value is a real observation or a data-entry error before changing it.","One transaction is hundreds of times larger than the others.","Outliers should be investigated, not automatically deleted."],
["Sampling bias","Check whether the collected sample represents the population being described.","An online survey is used to make claims about people without internet access.","A biased sample can produce misleading conclusions."],
["Data validation","Set appropriate ranges, formats and required fields at data entry.","A form accepts a negative age and invalid dates.","Validation prevents avoidable errors at source."],
["Reproducibility","Document cleaning steps, formulas, assumptions and source versions.","A colleague needs to recreate a monthly report.","Documentation makes analysis auditable and repeatable."],
["Uncertainty","State limitations and avoid claiming more than the data supports.","A small survey is used to make a claim about an entire state.","Clear limitations prevent overconfident conclusions."]
],
"cctv-engineer":[
["Retention policy","Configure recording retention according to the client's lawful purpose and policy.","A client asks to keep every recording indefinitely without a reason.","Retention should be limited and justified."],
["Secure remote access","Use strong unique credentials, supported secure connections and limited user roles.","A recorder is accessible remotely using a shared default password.","Secure access reduces unauthorised viewing or tampering."],
["Network bandwidth","Estimate the combined camera bitrate and available network capacity.","Several high-resolution cameras are added to an existing network.","Bandwidth planning prevents congestion and dropped streams."],
["Coverage verification","Test the actual recorded view at relevant times and lighting conditions.","A camera appears correctly positioned on a monitor but misses the entrance at night.","Verification confirms the system meets the intended purpose."],
["Privacy masking","Mask areas that should not be recorded while preserving necessary coverage.","A camera view includes a neighbouring residential window.","Privacy masking reduces unnecessary intrusion."]
],
"phone-repairs":[
["Board-level diagnosis","Use appropriate diagnostic evidence and qualified procedures before attempting component-level work.","A phone has no power but the cause is not yet known.","Evidence-led diagnosis avoids unnecessary part replacement."],
["Battery replacement","Use a compatible approved battery and follow safe handling and installation instructions.","A replacement battery has an uncertain specification.","Compatibility and safe handling reduce failure and injury risk."],
["Water-damage documentation","Record visible indicators and explain uncertainty before quoting a repair.","A device has corrosion but still powers on intermittently.","Documentation supports honest diagnosis and customer decisions."],
["Firmware integrity","Use official or trusted firmware for the exact device variant and preserve customer data where possible.","A technician finds a random firmware file on an unofficial site.","Incorrect firmware can disable a device or compromise security."],
["Quality assurance","Test charging, audio, cameras, buttons, network and other functions affected by the repair.","A screen replacement is complete but touch response has not been checked.","A structured test confirms the repair and catches new faults."]
],
"clean-energy":[
["PV shading analysis","Assess seasonal and partial shading before deciding panel layout.","A roof has a tree shadow crossing one panel in the afternoon.","Shading can reduce array output and affect string performance."],
["System compatibility","Match panel voltage/current characteristics with controller, inverter and battery specifications.","Components from different systems are proposed for one installation.","Compatibility protects performance and equipment."],
["Battery protection","Use the battery management and protective devices specified for the chemistry and system.","A battery pack has no suitable over-current protection.","Protection helps manage electrical and thermal risks."],
["Load scheduling","Shift flexible high-energy tasks to periods of stronger generation when practical.","A household runs a water pump at night despite daytime solar surplus.","Scheduling can reduce storage demand.","Advanced"],
["Performance monitoring","Compare measured production and consumption with expected system behaviour.","A system's daily output falls without a clear weather explanation.","Monitoring helps identify faults and performance losses."]
]
};
const all={};
for(const [id,items] of Object.entries(specs)){
 const rows=[];
 items.forEach((s,i)=>{
  const distractors=items.filter((_,j)=>j!==i);
  const correct=[s[1],s[3],s[1]][0];
  const alternatives=[distractors[(i+1)%4][1],distractors[(i+2)%4][1],distractors[(i+3)%4][1]];
  const questions=[
   ["Which advanced practice best addresses "+s[0].toLowerCase()+"?",s[1],s[3]],
   ["In this situation, "+s[2]+" What should the responsible practitioner do?",s[1],s[3]],
   ["What is the main risk or benefit addressed by "+s[0].toLowerCase()+"?",s[3],s[3]]
  ];
  questions.forEach((q,j)=>{
   const opts=[q[1],...alternatives];
   const shift=(i+j+1)%4;
   const mixed=opts.map((_,k)=>opts[(k+shift)%4]);
   rows.push([q[0],mixed,mixed.indexOf(q[1]),q[2],s[0],"Advanced"]);
  });
 });
 all[id]=rows;
}
all["computer-appreciation"].push(["Which practice makes a recovery plan dependable?",["Restore a test backup in a controlled exercise","Assume the backup is usable without checking","Keep the only backup on the same failing device","Delete the recovery instructions"],0,"A tested restore confirms that the backup and procedure actually work.","Recovery planning","Advanced"]);
all["data-analysis"].push(["A report uses a small non-random sample. What is the most responsible conclusion?",["State the sample limitation and avoid generalising beyond the evidence","Claim it represents everyone","Hide the sample size","Treat every response as proof of causation"],0,"A small or biased sample limits how widely results can be generalised.","Sampling bias","Advanced"]);
all["digital-marketing"].push(["A campaign is nearing its approved spending cap. What should the marketer do?",["Check pacing and follow the approved budget controls before changing spend","Increase the budget without approval","Ignore the spend report","Create duplicate campaigns to bypass the limit"],0,"Spend should remain within the approved limit and any changes need authorisation.","Budget pacing","Advanced"]);
window.SKILLUP_LAST_MILE_QUESTIONS=all;
})();