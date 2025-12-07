// スムーススクロール
//参考URL https://ics.media/entry/191211/
const paginations = document.querySelectorAll(".pagination a");
paginations.forEach(pagination => {
  pagination.addEventListener("click", e => {
    e.preventDefault();
    const targetId = e.target.hash;
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Intersection Observer
const sections = document.querySelectorAll(".section");
const observerRoot = document.querySelector(".fullPageScroll");
const options = {
  root: observerRoot,
  rootMargin: "-50% 0px",
  threshold: 0
};
const observer = new IntersectionObserver(doWhenIntersect, options);
sections.forEach(section => {
  observer.observe(section);
});

/**
 * 交差したときに呼び出す関数
 * @param entries - IntersectionObserverEntry IntersectionObserverが交差したときに渡されるオブジェクトです。
 */
function doWhenIntersect(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      activatePagination(entry.target);
    }
  });
}

/**
 * ページネーションの大きさを変える関数
 * @param element - HTMLElement 現在表示中のスライドのHTML要素を引数に取ります。
 */
function activatePagination(element) {
  const currentActiveIndex = document.querySelector("#pagination .active");
  if (currentActiveIndex !== null) {
    currentActiveIndex.classList.remove("active");
  }
  const newActiveIndex = document.querySelector(`a[href='#${element.id}']`);
  newActiveIndex.classList.add("active");
}


//スライダー ----------------------------------------------------------------------------

$('.slider').slick({
  autoplay: true,//▲自動的に動き出すか。初期値はfalse。
  infinite: true,//✖️スライドをループさせるかどうか。初期値はtrue。
  speed: 500,//▲スライドのスピード。
  slidesToShow: 3, // ○表示するスライド数
  slidesToScroll: 1,//○1回のスクロールで1枚の写真を移動して見せる
  prevArrow: '<div class="slick-prev"></div>',//▲矢印部分PreviewのHTMLを変更
  nextArrow: '<div class="slick-next"></div>',//▲矢印部分NextのHTMLを変更

  centerMode: true, // ○真ん中の画像を中央に配置
  variableWidth: true,//✖️幅の違う画像の高さを揃えて表示
  dots: true, // ○下部のドットを表示
  // adaptiveHeight:true //高さの自動調整 無くてよし
});



//----------------------------------------------------------------------------




