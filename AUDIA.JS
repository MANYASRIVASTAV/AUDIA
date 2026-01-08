(function(){
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const meetingForm = document.getElementById('calendar-form');
const meetingList = document.getElementById('meeting-list');


// Toggle auth forms
loginBtn?.addEventListener('click', ()=>{
loginForm.classList.remove('hidden');
signupForm.classList.add('hidden');
});
signupBtn?.addEventListener('click', ()=>{
signupForm.classList.remove('hidden');
loginForm.classList.add('hidden');
});


loginForm?.addEventListener('submit',(e)=>{
e.preventDefault();
alert(`Welcome back ${document.getElementById('login-email').value}!`);
});
signupForm?.addEventListener('submit',(e)=>{
e.preventDefault();
alert(`Account created for ${document.getElementById('signup-name').value}!`);
});


meetingForm?.addEventListener('submit',(e)=>{
e.preventDefault();
const date = document.getElementById('meeting-date').value;
const time = document.getElementById('meeting-time').value;
const title = document.getElementById('meeting-title').value;
if(date && time && title){
const li = document.createElement('li');
li.textContent = `${title} — ${date} at ${time}`;
meetingList.appendChild(li);
meetingForm.reset();
}
});


// existing caption, pdf, tts logic here (unchanged)
})();