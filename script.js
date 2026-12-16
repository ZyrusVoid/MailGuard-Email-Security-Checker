const form=document.querySelector('#form'),empty=document.querySelector('#empty'),report=document.querySelector('#report');
const rules=[
['Urgent or threatening language',/\b(urgent|immediately|act now|within 24 hours|final warning|account suspended|expires today)\b/i,14,'Pressure or urgency may be used to make recipients act without checking.'],
['Password or credential request',/\b(password|passcode|login details|verify your account|confirm your account|one[- ]time code|otp)\b/i,24,'Never share passwords or one-time codes through email links or replies.'],
['Financial or payment request',/\b(bank details|credit card|payment required|wire transfer|gift card|billing information|invoice attached)\b/i,22,'Verify unexpected payment requests through a known official channel.'],
['Suspicious attachment wording',/\b(enable macros|open the attachment|download the file|attached invoice)\b/i,12,'Unexpected attachments can contain malware.'],
['Secrecy request',/\b(keep this confidential|do not tell anyone|secret transaction|do this quietly)\b/i,14,'Requests for secrecy can be a social-engineering warning sign.']
];
form.addEventListener('submit',e=>{e.preventDefault();let sender=document.querySelector('#sender').value.trim(),subject=document.querySelector('#subject').value.trim(),body=document.querySelector('#body').value.trim(),text=sender+' '+subject+' '+body,found=[],score=0;
rules.forEach(([name,pattern,points,detail])=>{if(pattern.test(text)){found.push([name,detail]);score+=points}});
let urls=body.match(/https?:\/\/[^\s<>"')]+|www\.[^\s<>"')]+/gi)||[];if(urls.length){let short=urls.some(u=>/bit\.ly|tinyurl\.com|t\.co|goo\.gl|cutt\.ly/i.test(u));found.push([short?'URL shortener detected':'Links found',short?'Shortened links hide their destination. Verify independently.':'Check the full destination domain before opening.']);score+=short?20:5}
if(sender&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)){found.push(['Unusual sender address format','Check the complete sender address carefully.']);score+=10}
if(!found.length)found.push(['No listed warning patterns detected','This does not prove the email is safe.']);
score=Math.min(100,score);document.querySelector('#score').textContent=score;
let level=score>=55?'High number of warning signs':score>=25?'Several items need review':'Few warning patterns found';document.querySelector('#level').textContent=level;
document.querySelector('#summary').textContent=score>=55?'Treat this message with caution.':score>=25?'Pause and verify the message independently.':'A low score is not proof of legitimacy.';
let list=document.querySelector('#findings');list.replaceChildren();found.forEach(([name,detail])=>{let li=document.createElement('li'),b=document.createElement('b'),small=document.createElement('small');b.textContent=name;small.textContent=detail;li.append(b,small);list.append(li)});
document.querySelector('#advice').textContent='Next step: do not click suspicious links or open unexpected attachments. Verify requests using a separate, trusted contact method.';
empty.hidden=true;report.hidden=false});
form.addEventListener('reset',()=>{empty.hidden=false;report.hidden=true});document.querySelector('#again').addEventListener('click',()=>form.reset());