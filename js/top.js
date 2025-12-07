//ガラスの色のボタン=====================================================================================

const buttons = document.querySelectorAll('.circle-garasu-button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // 他のボタンのactiveクラスを削除
    buttons.forEach(btn => btn.classList.remove('active'));

    // クリックされたボタンにactiveクラスを追加
    button.classList.add('active');

    // クリックされたボタンのテキストを取得
    const selectedValue = button.textContent;

    // 150がクリックされた場合、.garasu2の背景色を変更
    if (selectedValue === 'fff') {
      const garasu2 = document.querySelector('.garasu2');
      garasu2.style.backgroundColor = 'rgba(255, 255, 255, 0.01)'; 
    }
    if (selectedValue === 'f15a24') {
      const garasu2 = document.querySelector('.garasu2');
      garasu2.style.backgroundColor = 'rgba(241, 90, 36, 0.1)'; 
    }
    if (selectedValue === '58e0ce') {
      const garasu2 = document.querySelector('.garasu2');
      garasu2.style.backgroundColor = 'rgba(88, 224, 206, 0.1)'; 
    }

    
  });
});
