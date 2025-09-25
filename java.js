// Базовий словник (можна додати більше слів)
const WORDS = [
  {word:'apple', translation:'яблуко', example:'I ate a red apple after school.', exampleTrans:'Я з’їв червоне яблуко після школи.'},
  {word:'book', translation:'книга', example:'She opened the book and read.', exampleTrans:'Вона відкрила книгу і прочитала.'},
  {word:'school', translation:'школа', example:'He goes to school by bus.', exampleTrans:'Він їздить до школи автобусом.'}
];

// Вибираємо слово дня (простий випадковий вибір)
const todayWord = WORDS[Math.floor(Math.random()*WORDS.length)];

// Відображаємо слово
document.getElementById('word').textContent = todayWord.word;
document.getElementById('translation').textContent = 'Переклад слова: ' + todayWord.translation;
document.getElementById('example').textContent = todayWord.example;
document.getElementById('exampleTrans').textContent = 'Переклад прикладу: ' + todayWord.exampleTrans;

// Генеруємо варіанти для завдання 2
const optionsDiv = document.getElementById('options');
const options = [todayWord.translation];
while(options.length<3){
  const w = WORDS[Math.floor(Math.random()*WORDS.length)].translation;
  if(!options.includes(w)) options.push(w);
}
options.sort(()=>Math.random()-0.5);

options.forEach((opt,i)=>{
  const id = 'opt'+i;
  optionsDiv.innerHTML += `<input type="radio" name="q2" id="${id}" value="${opt}"> <label for="${id}">${opt}</label><br>`;
});

// Перевірка відповідей
document.getElementById('checkBtn').addEventListener('click', ()=>{
  let resultHtml = '';
  const ans1 = document.getElementById('answer1').value.trim();
  if(ans1 === todayWord.translation){
    resultHtml += 'Завдання 1: Правильно ✅<br>';
  } else {
    resultHtml += 'Завдання 1: Неправильно ❌ (правильно: ' + todayWord.translation + ')<br>';
  }

  const opts = document.getElementsByName('q2');
  let selected = '';
  for(let o of opts){ if(o.checked) selected=o.value; }
  if(selected === todayWord.translation){
    resultHtml += 'Завдання 2: Правильно ✅<br>';
  } else {
    resultHtml += 'Завдання 2: Неправильно ❌ (правильно: ' + todayWord.translation + ')<br>';
  }

  document.getElementById('analysisContent').innerHTML = resultHtml;
  document.getElementById('analysis').style.display='block';
});

document.getElementById('showAnalysisBtn').addEventListener('click', ()=>{
  document.getElementById('analysis').style.display='block';
});
