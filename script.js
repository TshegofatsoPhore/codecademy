const firstElement = document.getElementById('project1');
const firstMoreInfo = document.getElementsByClassName('rock-paper');
const secondElement = document.getElementById('project2');
const secondMoreInfo = document.getElementsByClassName('calculator-app');
const thirdElement = document.getElementById('project3');
const thirdMoreInfo = document.getElementsByClassName('coin-flip');

function showFirst(){
  if(firstMoreInfo[0].style.display === 'none'){
    firstMoreInfo[0].style.display = 'block';
  } else {
    firstMoreInfo[0].style.display = 'none';
  }
}

function showSecond(){
  if( secondMoreInfo[0].style.display === 'none'){
    secondMoreInfo[0].style.display = 'block';
  } else {
    secondMoreInfo[0].style.display = 'none';
  }
}

function showThird(){
  if( thirdMoreInfo[0].style.display === 'none'){
    thirdMoreInfo[0].style.display = 'block';
  } else {
    thirdMoreInfo[0].style.display = 'none';
  }
}

firstElement.addEventListener('click', showFirst);
secondElement.addEventListener('click', showSecond);
thirdElement.addEventListener('click', showThird);
